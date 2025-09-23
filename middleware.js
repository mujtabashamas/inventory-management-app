import { NextResponse } from "next/server";

/**
 * This middleware function is responsible for protecting routes and redirecting
 * users to the login page if they are not logged in, or if their session has
 * expired. It also prevents logged in users from accessing the login and
 * register pages.
 *
 * The following routes are protected:
 * - /dashboard*
 *
 * If a user is logged in, they are redirected to the dashboard if they try to
 * access the login, register, or forgot-password pages.
 *
 * The middleware function also sets a query parameter `fromAuthRedirect=1` on
 * the redirect URL to signal to the client that this is an auth redirect. The
 * client can then use this to skip the verify-token check to avoid a double
 * call.
 */
export async function middleware(request) {
  const { pathname } = request.nextUrl;
  const token = request.cookies.get("auth_token")?.value;

  console.log(
    "Middleware - Pathname:",
    pathname,
    "Token:",
    token ? "Present" : "Absent"
  );

  // If user is logged in, prevent access to /login, /register, and /forgot-password
  if (
    (pathname === "/login" ||
      pathname === "/register" ||
      pathname === "/forgot-password") &&
    token
  ) {
    // Verify token
    const verifyRes = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/auth/me`,
      {
        method: "GET",
        headers: {
          Cookie: `auth_token=${token}`,
        },
        cache: "no-store",
      }
    );

    if (verifyRes.ok) {
      const verifyData = await verifyRes.json();

      console.log(verifyData.data);

      if (verifyData.data?.user?.role === "admin") {
        // Redirect admin users to /admin
        const adminUrl = new URL("/admin", request.url);
        adminUrl.searchParams.set("fromAuthRedirect", "1");
        return NextResponse.redirect(adminUrl);
      } else {
        if (verifyData.data?.user?.isOnboarded) {
          // Redirect to dashboard
          const dashboardUrl = new URL("/dashboard", request.url);
          dashboardUrl.searchParams.set("fromAuthRedirect", "1");
          return NextResponse.redirect(dashboardUrl);
        } else {
          // Redirect to onboard
          const onboardUrl = new URL("/onboarding", request.url);
          onboardUrl.searchParams.set("fromAuthRedirect", "1");
          return NextResponse.redirect(onboardUrl);
        }
      }
    } else {
      // Delete the auth_token cookie if invalid/expired
      const response = NextResponse.next();
      response.cookies.set("auth_token", "", {
        httpOnly: true,
        secure: process.env.NEXT_PUBLIC_ENVIROMENT.includes("dev")
          ? false
          : true,
        path: "/",
        sameSite: "lax",
        maxAge: 0,
      });
      return response;
    }
  }

  // Protect /dashboard routes
  if (pathname.startsWith("/dashboard")) {
    if (!token) {
      return NextResponse.redirect(new URL("/login", request.url));
    }
    // // If redirected from auth page, skip verify-token check to avoid double call
    // if (request.nextUrl.searchParams.get('fromAuthRedirect') === '1') {
    //   return NextResponse.next();
    // }
    // Call the verify-token API route
    const verifyRes = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/auth/me`,
      {
        method: "GET",
        headers: {
          Cookie: `auth_token=${token}`,
        },
        cache: "no-store",
      }
    );
    if (!verifyRes.ok) {
      // Delete the auth_token cookie if invalid/expired
      const response = NextResponse.redirect(new URL("/login", request.url));
      response.cookies.set("auth_token", "", {
        httpOnly: true,
        secure: process.env.NEXT_PUBLIC_ENVIROMENT.includes("dev")
          ? false
          : true,
        path: "/",
        sameSite: "lax",
        maxAge: 0,
      });
      return response;
    }
    const verifyData = await verifyRes.json();

    // console.log("verifyData", verifyData);
    // Check if email is verified, if not redirect to verify-email page

    if (verifyData.data?.user?.role === "admin") {
      // Redirect admin users away from dashboard to /admin
      const adminUrl = new URL("/admin", request.url);
      adminUrl.searchParams.set("fromAuthRedirect", "1");
      return NextResponse.redirect(adminUrl);
    }

    if (!verifyData.data?.user?.isVerified) {
      const verifyEmailUrl = new URL(
        `/email-verification?email=${encodeURIComponent(
          verifyData.data?.email || ""
        )}`,
        request.url
      );
      verifyEmailUrl.searchParams.set("fromAuthRedirect", "1");
      return NextResponse.redirect(verifyEmailUrl);
    }
  }

  // Protect /admin routes
  if (pathname.startsWith("/admin")) {
    if (!token) {
      return NextResponse.redirect(new URL("/login", request.url));
    }
    // If redirected from auth page, skip verify-token check to avoid double call
    if (request.nextUrl.searchParams.get("fromAuthRedirect") === "1") {
      return NextResponse.next();
    }
    // Call the verify-token API route
    const verifyRes = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/auth/me`,
      {
        method: "GET",
        headers: {
          Cookie: `auth_token=${token}`,
        },
        cache: "no-store",
      }
    );

    if (!verifyRes.ok) {
      // Delete the auth_token cookie if invalid/expired
      const response = NextResponse.redirect(new URL("/login", request.url));
      response.cookies.set("auth_token", "", {
        httpOnly: true,
        secure:
          process.env.NEXT_PUBLIC_ENVIROMENT.includes("dev") === "production",
        path: "/",
        sameSite: "lax",
        maxAge: 0,
      });
      return response;
    }
    const verifyData = await verifyRes.json();

    if (!verifyData.data?.user?.role === "admin") {
      // Non-admins should not access /admin, redirect to dashboard
      const dashboardUrl = new URL("/dashboard", request.url);
      dashboardUrl.searchParams.set("fromAuthRedirect", "1");
      return NextResponse.redirect(dashboardUrl);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/dashboard/:path*",
    "/admin/:path*",
    "/login",
    "/register",
    "/forgot-password",
    "/onboarding",
  ],
};
