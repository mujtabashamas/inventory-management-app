import { NextResponse } from 'next/server';

export async function POST() {
  try {
    // Create response
    const response = NextResponse.json({
      success: true,
      data: { message: 'Logged out successfully' }
    });

    // Clear the auth token cookie
    response.cookies.set('auth-token', '', {
      domain: process.env.NEXT_PUBLIC_DOMAIN,
      httpOnly: true,
      secure: process.env.NEXT_PUBLIC_ENV === 'prod',
      sameSite: 'lax',
      maxAge: 0, // Expire immediately
      path: '/',
    });

    return response;
  } catch (error) {
    console.error('Logout error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to logout' },
      { status: 500 }
    );
  }
}
