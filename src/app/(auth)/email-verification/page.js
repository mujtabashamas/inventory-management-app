"use client";

import { useState, useEffect, useRef, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { verifyEmailCode, resendVerification } from "@/lib/api-clients/auth";
import useUserStore from "@/store/userStore";
import toast from "react-hot-toast";

function EmailVerificationContent() {
  const router = useRouter();
  const { user } = useUserStore();

  const searchParams = useSearchParams();
  const email = searchParams.get("email");

  const [code, setCode] = useState(["", "", "", "", "", ""]);
  const [loading, setLoading] = useState(false);
  const [resendLoading, setResendLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");
  const [resendSuccess, setResendSuccess] = useState(false);
  const [digits, setDigits] = useState(Array(6).fill(""));
  const refs = useRef([]);
  const [manualVerifyLoading, setManualVerifyLoading] = useState(false);

  const handleCodeChange = (index, value) => {
    if (!/^\d?$/.test(value)) return; // only single digit numbers
    const newCode = [...code];
    newCode[index] = value;
    setCode(newCode);

    if (value && index < 5) {
      const nextInput = document.getElementById(`code-${index + 1}`);
      if (nextInput) nextInput.focus();
    }
  };

  const handleKeyDown = (index, e) => {
    if (e.key === "Backspace" && !code[index] && index > 0) {
      const prevInput = document.getElementById(`code-${index - 1}`);
      if (prevInput) prevInput.focus();
    }
  };

  const handleVerifyLoginCode = async () => {
    const verificationCode = code.join("");
    if (verificationCode.length !== 6) {
      setError("Please enter the complete 6-digit code");
      toast.error("Please enter the complete 6-digit code");
      return;
    }

    setLoading(true);
    setError("");

    try {
      // Use the email + code verification instead of token
      await verifyEmailCode(email, verificationCode);
      setSuccess(true);
      // After verification, send first-time users to onboarding
      if (user && user.isOnboarded) {
        router.push("/dashboard");
      } else {
        router.push("/onboarding");
      }
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleResendVerification = async () => {
    if (!email) {
      toast.error("Email is required");
      return;
    }

    setResendLoading(true);
    setError("");

    try {
      await resendVerification(email);
      toast.success("Verification code resent successfully!");
    } catch (err) {
      toast.error(err.message || "Failed to resend code");
    } finally {
      setResendLoading(false);
    }
  };

  const handleManualVerify = async (e) => {
    e.preventDefault();
    const code = digits.join("");
    if (!code || code.length < 6) {
      setError("Please enter the 6-digit verification code");
      return;
    }

    setManualVerifyLoading(true);
    setError("");

    try {
      // Use the new API that accepts email + code
      await verifyEmailCode(email, code);
      setSuccess(true);
      // After manual verification, send first-time users to onboarding
      if (user && user.isOnboarded) {
        router.push("/dashboard");
      } else {
        router.push("/onboarding");
      }
    } catch (error) {
      setError(error.message);
    } finally {
      setManualVerifyLoading(false);
    }
  };

  if (loading) {
    return (
      <div>
        {/* Logo/Brand */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-primary-blue">INVENTORY</h1>
          <p className="text-secondary-gray mt-2">Verifying your email</p>
        </div>

        {/* Loading State */}
        <div className="text-center">
          <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-info-light mb-6">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-blue"></div>
          </div>

          <h2 className="text-xl font-semibold text-charcoal mb-4">
            Verifying...
          </h2>

          <p className="text-secondary-gray">
            Please wait while we verify your email address.
          </p>
        </div>
      </div>
    );
  }

  if (success) {
    return (
      <div>
        {/* Logo/Brand */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-primary-blue">INVENTORY</h1>
          <p className="text-secondary-gray mt-2">
            Email verified successfully
          </p>
        </div>

        {/* Success Message */}
        <div className="text-center">
          <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-success-light mb-6">
            <svg
              className="h-8 w-8 text-success"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 13l4 4L19 7"
              />
            </svg>
          </div>

          <h2 className="text-xl font-semibold text-charcoal mb-4">
            Account Created!
          </h2>

          <p className="text-secondary-gray mb-8">
            Your account has been created successfully. You can now sign in with
            your credentials.
          </p>

          <Link
            href="/login"
            className="btn-primary inline-block w-full py-3 px-4 rounded-lg font-semibold focus:outline-none focus:ring-2 focus:ring-primary-blue focus:ring-offset-2 transition-all duration-200 text-center"
          >
            Continue to Sign In
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* Logo */}
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-primary-blue">INVENTORY</h1>
        <p className="text-secondary-gray mt-2">Enter verification code</p>
      </div>

      {/* Icon */}
      <div className="text-center">
        <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-info-light mb-6">
          <svg
            className="h-8 w-8 text-primary-blue"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
            />
          </svg>
        </div>

        <h2 className="text-xl font-semibold text-charcoal mb-4">
          Verify your login
        </h2>

        <p className="text-secondary-gray mb-8">
          We've sent a 6-digit verification code to <strong>{email}</strong>.
          Please enter the code below to verify your account.
        </p>

        {/* Error Message */}
        {error && (
          <div className="mb-6 p-4 bg-error-light border border-error rounded-lg">
            <p className="text-error-dark text-sm">{error}</p>
          </div>
        )}

        {/* Success Message for Resend */}
        {resendSuccess && (
          <div className="mb-6 p-4 bg-success-light border border-success rounded-lg">
            <p className="text-success-dark text-sm">
              Verification email sent successfully!
            </p>
          </div>
        )}

        {/* Manual Verification Code Input */}
        <div className="mb-8">
          <form onSubmit={handleManualVerify} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-charcoal mb-2">
                Enter verification code
              </label>

              <div
                className="flex items-center justify-center gap-3"
                onPaste={(e) => {
                  const paste = e.clipboardData
                    .getData("text")
                    .replace(/\D/g, "")
                    .slice(0, 6);
                  if (!paste) return;
                  const next = Array(6).fill("");
                  for (let i = 0; i < paste.length; i++) next[i] = paste[i];
                  setDigits(next);
                  // focus the next empty input
                  const firstEmpty = paste.length < 6 ? paste.length : 5;
                  setTimeout(() => refs.current[firstEmpty]?.focus(), 0);
                }}
              >
                {digits.map((d, i) => (
                  <input
                    key={i}
                    ref={(el) => (refs.current[i] = el)}
                    type="text"
                    inputMode="numeric"
                    pattern="[0-9]*"
                    maxLength={1}
                    value={d}
                    onChange={(e) => {
                      const val = e.target.value.replace(/\D/g, "").slice(-1);
                      const next = [...digits];
                      next[i] = val;
                      setDigits(next);
                      if (val && refs.current[i + 1])
                        refs.current[i + 1].focus();
                    }}
                    onKeyDown={(e) => {
                      if (e.key === "Backspace" && !digits[i] && i > 0) {
                        const prev = [...digits];
                        prev[i - 1] = "";
                        setDigits(prev);
                        refs.current[i - 1]?.focus();
                      }
                      if (e.key === "ArrowLeft" && i > 0)
                        refs.current[i - 1]?.focus();
                      if (e.key === "ArrowRight" && i < 5)
                        refs.current[i + 1]?.focus();
                    }}
                    className="w-12 h-12 text-center text-lg font-medium border border-light-gray  text-black rounded-md focus:ring-2 focus:ring-primary-blue"
                    disabled={manualVerifyLoading}
                  />
                ))}
              </div>
            </div>

            <button
              type="submit"
              disabled={manualVerifyLoading || !digits.every((c) => c)}
              className="btn-primary w-full py-3 px-4 rounded-lg font-semibold focus:outline-none focus:ring-2 focus:ring-primary-blue focus:ring-offset-2 transition-all duration-200 disabled:opacity-50"
            >
              {manualVerifyLoading ? (
                <div className="flex items-center justify-center">
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                  Verifying...
                </div>
              ) : (
                "Verify Code"
              )}
            </button>
          </form>
        </div>

        {/* Verify Button */}
        {/* <button
          onClick={handleVerifyLoginCode}
          disabled={loading || code.join('').length !== 6}
          className="btn-primary w-full py-3 px-4 rounded-lg font-semibold focus:outline-none focus:ring-2 focus:ring-primary-blue focus:ring-offset-2 transition-all duration-200 disabled:opacity-50 mb-6"
        >
          {loading ? (
            <div className="flex items-center justify-center">
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
              Verifying...
            </div>
          ) : (
            'Verify & Sign In'
          )}
        </button> */}

        {/* Resend */}
        <div className="space-y-4">
          <p className="text-sm text-secondary-gray">
            Didn't receive the code? Check your spam folder or{" "}
            <button
              onClick={handleResendVerification}
              disabled={resendLoading}
              className="text-teal-accent hover:text-teal-light font-medium disabled:opacity-50"
            >
              {resendLoading ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-current mr-2"></div>
                  Sending...
                </>
              ) : (
                "Resend Code"
              )}
            </button>
          </p>
        </div>

        <p className="text-xs text-secondary-gray">
          Code expires in 10 minutes
        </p>

        <Link
          href="/login"
          className="text-sm text-teal-accent hover:text-teal-light font-medium"
        >
          Back to Sign In
        </Link>
      </div>
    </div>
  );
}

export default function EmailVerificationPage() {
  return (
    <Suspense
      fallback={
        <div className="text-center">
          <h1 className="text-3xl font-bold text-primary-blue">INVENTORY</h1>
          <p className="text-secondary-gray mt-2">Loading...</p>
          <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-info-light mt-6">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-blue"></div>
          </div>
        </div>
      }
    >
      <EmailVerificationContent />
    </Suspense>
  );
}
