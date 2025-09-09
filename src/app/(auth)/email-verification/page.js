'use client';

import { useState, useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';

function EmailVerificationContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const email = searchParams.get('email');
  const token = searchParams.get('token');
  
  const [loading, setLoading] = useState(false);
  const [resendLoading, setResendLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');
  const [resendSuccess, setResendSuccess] = useState(false);

  useEffect(() => {
    // If there's a token in the URL, verify it automatically
    if (token) {
      verifyEmail(token);
    }
  }, [token]);

  const verifyEmail = async (verificationToken) => {
    setLoading(true);
    setError('');

    try {
      const response = await fetch('/api/auth/verify-email', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ token: verificationToken }),
      });

      const data = await response.json();

      if (response.ok) {
        setSuccess(true);
        // Redirect to login after 3 seconds
        setTimeout(() => {
          router.push('/login');
        }, 3000);
      } else {
        setError(data.message || 'Verification failed');
      }
    } catch (error) {
      setError('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const resendVerification = async () => {
    setResendLoading(true);
    setError('');
    setResendSuccess(false);

    try {
      const response = await fetch('/api/auth/resend-verification', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email }),
      });

      const data = await response.json();

      if (response.ok) {
        setResendSuccess(true);
      } else {
        setError(data.message || 'Failed to resend verification email');
      }
    } catch (error) {
      setError('Network error. Please try again.');
    } finally {
      setResendLoading(false);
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
          
          <h2 className="text-xl font-semibold text-charcoal mb-4">Verification complete!</h2>
          
          <p className="text-secondary-gray mb-8">
            Your email has been successfully verified. You will be redirected to the login page shortly.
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
            <>We've sent a verification link to <strong>{email}</strong>. Please check your email and click the link to verify your account.</>
          ) : (
            'We\'ve sent a verification link to your email address. Please check your email and click the link to verify your account.'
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

        {/* Resend Email */}
        <div className="space-y-4">
          <p className="text-sm text-secondary-gray">
            Didn't receive the email? Check your spam folder or{' '}
            <button 
              onClick={resendVerification}
              disabled={resendLoading || !email}
              className="text-teal-accent hover:text-teal-light font-medium disabled:opacity-50"
            >
              {resendLoading ? 'Sending...' : 'resend it'}
            </button>
          </p>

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
