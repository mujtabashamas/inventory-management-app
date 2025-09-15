'use client';

import { useState, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { verifyLoginCode, resendLoginCode } from '@/lib/api-clients/auth';
import useUserStore from '@/store/userStore';
import toast from 'react-hot-toast';

function EmailVerificationContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { setUser, onboarded } = useUserStore();
  const email = searchParams.get('email');

  const [code, setCode] = useState(['', '', '', '', '', '']);
  const [loading, setLoading] = useState(false);
  const [resendLoading, setResendLoading] = useState(false);
  const [error, setError] = useState('');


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
    if (e.key === 'Backspace' && !code[index] && index > 0) {
      const prevInput = document.getElementById(`code-${index - 1}`);
      if (prevInput) prevInput.focus();
    }
  };

  const handleVerifyLoginCode = async () => {
    const verificationCode = code.join('');
    if (verificationCode.length !== 6) {
      setError('Please enter the complete 6-digit code');
      toast.error('Please enter the complete 6-digit code');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const response = await verifyLoginCode(email, verificationCode);
      if (response.data) {
        setUser(response.data.user);
        toast.success('Login successful! 🎉');

        // Role-based navigation
        if (response.data.user.role === 'admin') {
          router.push('/admin/dashboard');
        } else {
          if (!onboarded) {
            router.push("/onboarding")
          } else {
            router.push('/dashboard');
          }
        }

      }
    } catch (err) {
      setError(err.message || 'Verification failed');
      toast.error(err.message || 'Verification failed');
    } finally {
      setLoading(false);
    }
  };

  const handleResendVerification = async () => {
    if (!email) {
      toast.error('Email is required');
      return;
    }

    setResendLoading(true);
    setError('');

    try {
      await resendLoginCode(email);
      toast.success('Verification code resent successfully!');
    } catch (err) {
      toast.error(err.message || 'Failed to resend code');
    } finally {
      setResendLoading(false);
    }
  };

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
          We've sent a 6-digit verification code to <strong>{email}</strong>. Please enter the code below to verify your account.
        </p >

        {/* Error */}
        {
          error && (
            <div className="mb-6 p-4 bg-error-light border border-error rounded-lg">
              <p className="text-error-dark text-sm">{error}</p>
            </div>
          )
        }

        {/* OTP Input */}
        <div className="flex justify-center gap-3 mb-8">
          {code.map((digit, index) => (
            <input
              key={index}
              id={`code-${index}`}
              type="text"
              maxLength="1"
              value={digit}
              onChange={(e) => handleCodeChange(index, e.target.value)}
              onKeyDown={(e) => handleKeyDown(index, e)}
              className="w-12 h-12 text-center text-xl font-semibold border border-light-gray rounded-lg focus:ring-2 focus:ring-primary-blue focus:border-primary-blue transition-colors focus:outline-none text-gray-800"
              placeholder="0"
            />
          ))}
        </div>

        {/* Verify Button */}
        <button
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
        </button>

        {/* Resend */}
        <div className="space-y-4">
          <p className="text-sm text-secondary-gray">
            Didn't receive the code? Check your spam folder or{' '}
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
                'Resend Code'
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
      </div >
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
