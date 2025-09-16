'use client';

import { useState, useEffect, useRef, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { verifyEmail, verifyEmailCode, resendVerification } from '@/lib/api-clients/auth';
import useUserStore from '@/store/userStore';

function EmailVerificationContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { setUser, onboarded } = useUserStore();
  const email = searchParams.get('email');
  const token = searchParams.get('token');

  const [loading, setLoading] = useState(false);
  const [resendLoading, setResendLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');
  const [resendSuccess, setResendSuccess] = useState(false);
  const [digits, setDigits] = useState(Array(6).fill(''));
  const refs = useRef([]);
  const [manualVerifyLoading, setManualVerifyLoading] = useState(false);

  useEffect(() => {
    if (token) {
      handleVerifyEmail(token);
    }
  }, [token]);

  const handleVerifyEmail = async (verificationToken) => {
    setLoading(true);
    setError('');

    try {
      await verifyEmail(verificationToken);
  setSuccess(true);
  // After verification, send first-time users to onboarding
  router.push('/onboarding');
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleResendVerification = async () => {
    if (!email) {
      setError('Email is required to resend verification');
      return;
    }

    setResendLoading(true);
    setError('');
    setResendSuccess(false);

    try {
      await resendVerification(email);
      setResendSuccess(true);
    } catch (error) {
      setError(error.message);
    } finally {
      setResendLoading(false);
    }
  };

  const handleManualVerify = async (e) => {
    e.preventDefault();
    const code = digits.join('');
    if (!code || code.length < 6) {
      setError('Please enter the 6-digit verification code');
      return;
    }

    setManualVerifyLoading(true);
    setError('');

    try {
      // Use the new API that accepts email + code
      await verifyEmailCode(email, code);
  setSuccess(true);
  // After manual verification, send first-time users to onboarding
  router.push('/onboarding');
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
          <h1 className="text-3xl font-bold text-primary-blue">
            INVENTORY
          </h1>
          <p className="text-secondary-gray mt-2">Verifying your email</p>
        </div>

        {/* Loading State */}
        <div className="text-center">
          <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-info-light mb-6">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-blue"></div>
          </div>

          <h2 className="text-xl font-semibold text-charcoal mb-4">Verifying...</h2>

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
          <h1 className="text-3xl font-bold text-primary-blue">
            INVENTORY
          </h1>
          <p className="text-secondary-gray mt-2">Email verified successfully</p>
        </div>

        {/* Success Message */}
        <div className="text-center">
          <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-success-light mb-6">
            <svg className="h-8 w-8 text-success" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>

          <h2 className="text-xl font-semibold text-charcoal mb-4">Account Created!</h2>

          <p className="text-secondary-gray mb-8">
            Your account has been created successfully. You can now sign in with your credentials.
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
      {/* Logo/Brand */}
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-primary-blue">
          INVENTORY
        </h1>
        <p className="text-secondary-gray mt-2">Verify your email</p>
      </div>

      {/* Main Content */}
      <div className="text-center">
        <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-info-light mb-6">
          <svg className="h-8 w-8 text-primary-blue" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
          </svg>
        </div>

        <h2 className="text-xl font-semibold text-charcoal mb-4">Check your email</h2>

        <p className="text-secondary-gray mb-8">
          {email ? (
            <>We've sent a 6-digit verification code to <strong>{email}</strong>. Please enter the code below to verify your account.</>
          ) : (
            'We\'ve sent a 6-digit verification code to your email address. Please enter the code below to verify your account.'
          )}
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
            <p className="text-success-dark text-sm">Verification email sent successfully!</p>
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
                  const paste = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6);
                  if (!paste) return;
                  const next = Array(6).fill('');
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
                      const val = e.target.value.replace(/\D/g, '').slice(-1);
                      const next = [...digits];
                      next[i] = val;
                      setDigits(next);
                      if (val && refs.current[i + 1]) refs.current[i + 1].focus();
                    }}
                    onKeyDown={(e) => {
                      if (e.key === 'Backspace' && !digits[i] && i > 0) {
                        const prev = [...digits];
                        prev[i - 1] = '';
                        setDigits(prev);
                        refs.current[i - 1]?.focus();
                      }
                      if (e.key === 'ArrowLeft' && i > 0) refs.current[i - 1]?.focus();
                      if (e.key === 'ArrowRight' && i < 5) refs.current[i + 1]?.focus();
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
                'Verify Code'
              )}
            </button>
          </form>
        </div>

        {/* Resend Email */}
        <div className="space-y-4">
          <div className="text-center space-y-3">
            <p className="text-sm text-secondary-gray">
              Didn't receive the code? Check your spam folder.
            </p>
            <button
              onClick={handleResendVerification}
              disabled={resendLoading || !email}
              className="inline-flex items-center justify-center px-6 py-2.5 text-sm font-medium text-teal-accent bg-white border border-teal-accent rounded-lg hover:bg-teal-accent hover:text-white focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-teal-accent transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed shadow-sm"
            >
              {resendLoading ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-current mr-2"></div>
                  Sending...
                </>
              ) : (
                'Resend Code'
              )}
            </button>
          </div>

          <Link
            href="/login"
            className="btn-primary inline-block w-full py-3 px-4 rounded-lg font-semibold focus:outline-none focus:ring-2 focus:ring-primary-blue focus:ring-offset-2 transition-all duration-200 text-center"
          >
            Back to Sign In
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function EmailVerificationPage() {
  return (
    <Suspense fallback={
      <div>
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-primary-blue">
            INVENTORY
          </h1>
          <p className="text-secondary-gray mt-2">Loading...</p>
        </div>
        <div className="text-center">
          <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-info-light mb-6">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-blue"></div>
          </div>
        </div>
      </div>
    }>
      <EmailVerificationContent />
    </Suspense>
  );
}