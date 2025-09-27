"use client";

import { useState, Suspense, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { register } from "@/lib/api-clients/auth";
import useUserStore from "@/store/userStore";
import toast from "react-hot-toast";
import { useSearchParams } from "next/navigation";

function RegisterForm() {
  const router = useRouter();
  const { setAuth } = useUserStore();
  const searchParams = useSearchParams();
  const invitation = searchParams.get("invitation");
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
    terms: false,
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const value =
      e.target.type === "checkbox" ? e.target.checked : e.target.value;
    setFormData({
      ...formData,
      [e.target.name]: value,
    });
  };

  const validateForm = () => {
    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match");
      return false;
    }
    if (formData.password.length < 8) {
      setError("Password must be at least 8 characters long");
      return false;
    }
    if (!formData.terms) {
      setError("You must accept the terms and conditions");
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!validateForm()) return;

    setLoading(true);

    try {
      const response = await register(
        formData.firstName,
        formData.lastName,
        formData.email,
        formData.password,
        invitation
      );

      if (response && response.data) {
        const { user, token } = response.data;

        if (token) {
          setAuth(user, token);
          try {
            await fetch("/api/set-token", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ token }),
            });
          } catch (err) {
            console.warn("Failed to set token cookie", err);
          }
        }

        toast.success(
          response.message || "Account registered successfully! 🎉"
        );
        // If the backend requires email verification, route to verification page
        if (user && user.isVerified === false) {
          router.push(
            "/email-verification?email=" + encodeURIComponent(user.email)
          );
        } else if (user) {
          if (user.isOnboarded) {
            router.push("/dashboard");
          } else {
            router.push("/onboarding");
          }
        }
      } else {
        const errorMsg =
          response?.error || response?.message || "Registration failed";
        setError(errorMsg);
        toast.error(errorMsg);
      }
    } catch (error) {
      const errorMsg = error.message || "Network error. Please try again.";
      setError(errorMsg);
      toast.error(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      {/* Logo/Brand */}
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-primary-blue">INVENTORY</h1>
        <p className="text-secondary-gray mt-2">Create your account</p>
      </div>

      {/* Error Message */}
      {error && (
        <div className="mb-6 p-4 bg-error-light border border-error rounded-lg">
          <p className="text-error-dark text-sm">{error}</p>
        </div>
      )}

      {/* Registration Form */}
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="firstName"
              className="block text-sm font-medium text-charcoal mb-2"
            >
              First Name
            </label>
            <input
              type="text"
              id="firstName"
              name="firstName"
              value={formData.firstName}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 border border-light-gray rounded-lg focus:ring-2 focus:ring-primary-blue focus:border-primary-blue transition-colors text-gray-800 focus:outline-none"
              placeholder="Enter first name"
            />
          </div>
          <div>
            <label
              htmlFor="lastName"
              className="block text-sm font-medium text-charcoal mb-2"
            >
              Last Name
            </label>
            <input
              type="text"
              id="lastName"
              name="lastName"
              value={formData.lastName}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 border border-light-gray rounded-lg focus:ring-2 focus:ring-primary-blue focus:border-primary-blue transition-colors text-gray-800 focus:outline-none"
              placeholder="Enter last name"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="email"
            className="block text-sm font-medium text-charcoal mb-2"
          >
            Email Address
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 border border-light-gray rounded-lg focus:ring-2 focus:ring-primary-blue focus:border-primary-blue transition-colors text-gray-800 focus:outline-none"
            placeholder="Enter your email"
          />
        </div>

        <div>
          <label
            htmlFor="password"
            className="block text-sm font-medium text-charcoal mb-2"
          >
            Password
          </label>
          <input
            type="password"
            id="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 border border-light-gray rounded-lg focus:ring-2 focus:ring-primary-blue focus:border-primary-blue transition-colors text-gray-800 focus:outline-none"
            placeholder="Create a password"
          />
          <p className="text-xs text-secondary-gray mt-1">
            Must be at least 8 characters long
          </p>
        </div>

        <div>
          <label
            htmlFor="confirmPassword"
            className="block text-sm font-medium text-charcoal mb-2"
          >
            Confirm Password
          </label>
          <input
            type="password"
            id="confirmPassword"
            name="confirmPassword"
            value={formData.confirmPassword}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 border border-light-gray rounded-lg focus:ring-2 focus:ring-primary-blue focus:border-primary-blue transition-colors text-gray-800 focus:outline-none"
            placeholder="Confirm your password"
          />
        </div>

        <div className="flex items-center">
          <input
            id="terms"
            name="terms"
            type="checkbox"
            checked={formData.terms}
            onChange={handleChange}
            required
            className="h-4 w-4 text-teal-accent focus:ring-teal-accent border-light-gray rounded"
          />
          <label
            htmlFor="terms"
            className="ml-2 block text-sm text-secondary-gray"
          >
            I agree to the{" "}
            <Link
              href="/terms"
              className="text-teal-accent hover:text-teal-light font-medium"
            >
              Terms of Service
            </Link>{" "}
            and{" "}
            <Link
              href="/privacy"
              className="text-teal-accent hover:text-teal-light font-medium"
            >
              Privacy Policy
            </Link>
          </label>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="btn-primary w-full py-3 px-4 rounded-lg font-semibold focus:outline-none focus:ring-2 focus:ring-primary-blue focus:ring-offset-2 transition-all duration-200 disabled:opacity-50"
        >
          {loading ? (
            <div className="flex items-center justify-center">
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
              Creating account...
            </div>
          ) : (
            "Create Account"
          )}
        </button>
      </form>

      {/* Sign in link */}
      <div className="mt-6 text-center">
        <p className="text-secondary-gray">
          Already have an account?{" "}
          <Link
            href="/login"
            className="text-teal-accent hover:text-teal-light font-medium"
          >
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}

export default function RegisterPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary-blue via-primary-blue to-teal-accent">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white mx-auto mb-4"></div>
            <p className="text-white">Loading...</p>
          </div>
        </div>
      }
    >
      <RegisterForm />
    </Suspense>
  );
}
