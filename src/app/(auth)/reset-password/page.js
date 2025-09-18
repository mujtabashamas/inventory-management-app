'use client';

import { useState, useEffect, Suspense, useRef } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import toast from 'react-hot-toast';

function ResetPasswordContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const token = searchParams.get('token');
  const email = searchParams.get('email');

  const [formData, setFormData] = useState({
    password: '',
    confirmPassword: ''
  });
  // For code-based reset when token isn't provided
  const [codeDigits, setCodeDigits] = useState(['', '', '', '', '', '']);
  const codeRefs = useRef([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Initialize refs array
  useEffect(() => {
    codeRefs.current = codeRefs.current.slice(0, 6);
  }, []);

  // Ensure codeDigits always contain only numeric characters
  useEffect(() => {
    const sanitized = codeDigits.map((d) => (d || '').toString().replace(/[^0-9]/g, ''));
    if (sanitized.join('') !== codeDigits.join('')) {
      setCodeDigits(sanitized);
    }
  }, [codeDigits]);

  useEffect(() => {
    if (!token && !email) {
      setError('Invalid or missing reset token or email');
    }
  }, [token, email]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const validateForm = () => {
    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return false;
    }
    if (formData.password.length < 8) {
      setError('Password must be at least 8 characters long');
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!validateForm()) return;

    setLoading(true);

    try {
      // Use token if available, otherwise use 6-digit code
      const resetToken = token || codeDigits.join('');

      if (!resetToken || (!token && resetToken.length !== 6)) {
        setError('Please enter the 6-digit reset code');
        setLoading(false);
        return;
      }

      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/auth/reset-password`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          token: resetToken,
          password: formData.password
        }),
      });

      const data = await response.json();

      if (response.ok) {
        toast.success('Password reset successfully!');
        // Redirect to login page immediately
        router.push('/login');
      } else {
        const errorMsg = data.message || 'Failed to reset password';
        setError(errorMsg);
        toast.error(errorMsg);
      }
    } catch (error) {
      const errorMsg = 'Network error. Please try again.';
      setError(errorMsg);
      toast.error(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  if (!token) {
    return (
      <div>
        <style jsx>{`
          input[type='tel']:-webkit-autofill,
          input[type='tel']:-webkit-autofill:focus,
          input[type='tel']:-webkit-autofill:hover {
            -webkit-box-shadow: 0 0 0px 1000px white inset !important;
            box-shadow: 0 0 0px 1000px white inset !important;
            -webkit-text-fill-color: #000 !important;
          }
        `}</style>
        {/* Logo/Brand */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-primary-blue">
            INVENTORY
          </h1>
          <p className="text-secondary-gray mt-2">Enter reset code</p>
        </div>

        {/* Error Message */}
        {error && (
          <div className="mb-6 p-4 bg-error-light border border-error rounded-lg">
            <p className="text-error-dark text-sm">{error}</p>
          </div>
        )}

        <div className="text-center">
          <p className="text-secondary-gray mb-8">
            Enter the 6-digit code we sent to <strong>{email}</strong> and create a new password.
          </p>

          {/* Form for entering code + new password */}
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-charcoal mb-2">Reset Code</label>
              <div className="flex gap-2 justify-center mb-4">
                {codeDigits.map((digit, index) => (
                  <input
                    key={index}
                    ref={(el) => (codeRefs.current[index] = el)}
                    type="tel"
                    inputMode="numeric"
                    pattern="\d*"
                    maxLength={1}
                    value={digit}
                    name={`otp-${index}`}
                    autoComplete={index === 0 ? 'one-time-code' : 'off'}
                    autoCorrect="off"
                    spellCheck="false"
                    onInput={(e) => {
                      // Strip non-digits immediately (catches autofill cases)
                      const clean = e.target.value.replace(/[^0-9]/g, '');
                      if (clean !== e.target.value) {
                        e.target.value = clean.slice(-1) || '';
                      }
                    }}
                    onChange={(e) => {
                      // Only allow single digits
                      const val = e.target.value.replace(/[^0-9]/g, '');
                      const newDigits = [...codeDigits];
                      newDigits[index] = val.slice(-1) || '';
                      setCodeDigits(newDigits);

                      // Move to next input if current input has value and not the last input
                      if (val && index < 5) {
                        setTimeout(() => codeRefs.current[index + 1]?.focus(), 0);
                      }
                      // If last input is filled, blur it to remove focus
                      if (val && index === 5) {
                        setTimeout(() => codeRefs.current[index]?.blur(), 0);
                      }
                    }}
                    onKeyDown={(e) => {
                      if (e.key === 'Backspace') {
                        if (!codeDigits[index] && index > 0) {
                          // If current box is empty and backspace is pressed, go to previous box
                          codeRefs.current[index - 1]?.focus();
                        } else if (codeDigits[index]) {
                          // If current box has value, clear it first
                          const newDigits = [...codeDigits];
                          newDigits[index] = '';
                          setCodeDigits(newDigits);
                        }
                      }
                    }}
                    onPaste={(e) => {
                      e.preventDefault();
                      const paste = e.clipboardData.getData('text');
                      const digits = paste.replace(/[^0-9]/g, '').slice(0, 6).split('');

                      const newDigits = [...codeDigits];
                      digits.forEach((digit, i) => {
                        if (i < 6) newDigits[i] = digit;
                      });
                      setCodeDigits(newDigits);

                      // Focus the next empty box or blur if all filled
                      const nextEmptyIndex = newDigits.findIndex(d => d === '');
                      if (nextEmptyIndex !== -1) {
                        codeRefs.current[nextEmptyIndex]?.focus();
                      } else {
                        codeRefs.current[5]?.blur();
                      }
                    }}
                    className="w-12 h-12 text-center border border-gray-300 text-black rounded-md focus:outline-none focus:border-gray-400 transition-colors bg-white"
                    style={{ WebkitAppearance: 'none', MozAppearance: 'textfield' }}
                  />
                ))}
              </div>
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-charcoal mb-2">
                New Password
              </label>
              <input
                type="password"
                id="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border border-light-gray text-black rounded-lg focus:ring-2 focus:ring-primary-blue focus:border-primary-blue transition-colors"
                placeholder="Enter new password"
              />
              <p className="text-xs text-secondary-gray mt-1">Must be at least 8 characters long</p>
            </div>

            <div>
              <label htmlFor="confirmPassword" className="block text-sm font-medium text-charcoal mb-2">
                Confirm New Password
              </label>
              <input
                type="password"
                id="confirmPassword"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border border-light-gray text-black rounded-lg focus:ring-2 focus:ring-primary-blue focus:border-primary-blue transition-colors"
                placeholder="Confirm new password"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full py-3 px-4 rounded-lg font-semibold focus:outline-none focus:ring-2 focus:ring-primary-blue focus:ring-offset-2 transition-all duration-200 disabled:opacity-50"
            >
              {loading ? (
                <div className="flex items-center justify-center">
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                  Updating password...
                </div>
              ) : (
                'Update Password'
              )}
            </button>
          </form>

          {/* Back to login */}
          <div className="mt-6 text-center">
            <Link
              href="/login"
              className="text-teal-accent hover:text-teal-light font-medium text-sm"
            >
              ← Back to Sign In
            </Link>
          </div>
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
        <p className="text-secondary-gray mt-2">Create new password</p>
      </div>

      {/* Error Message */}
      {error && (
        <div className="mb-6 p-4 bg-error-light border border-error rounded-lg">
          <p className="text-error-dark text-sm">{error}</p>
        </div>
      )}

      {/* Reset Password Form */}
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label htmlFor="password" className="block text-sm font-medium text-charcoal mb-2">
            New Password
          </label>
          <input
            type="password"
            id="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 border border-light-gray rounded-lg focus:ring-2 focus:ring-primary-blue focus:border-primary-blue transition-colors"
            placeholder="Enter new password"
          />
          <p className="text-xs text-secondary-gray mt-1">Must be at least 8 characters long</p>
        </div>

        <div>
          <label htmlFor="confirmPassword" className="block text-sm font-medium text-charcoal mb-2">
            Confirm New Password
          </label>
          <input
            type="password"
            id="confirmPassword"
            name="confirmPassword"
            value={formData.confirmPassword}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 border border-light-gray rounded-lg focus:ring-2 focus:ring-primary-blue focus:border-primary-blue transition-colors"
            placeholder="Confirm new password"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="btn-primary w-full py-3 px-4 rounded-lg font-semibold focus:outline-none focus:ring-2 focus:ring-primary-blue focus:ring-offset-2 transition-all duration-200 disabled:opacity-50"
        >
          {loading ? (
            <div className="flex items-center justify-center">
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
              Updating password...
            </div>
          ) : (
            'Update Password'
          )}
        </button>
      </form>

      {/* Back to login */}
      <div className="mt-6 text-center">
        <Link
          href="/login"
          className="text-teal-accent hover:text-teal-light font-medium text-sm"
        >
          ← Back to Sign In
        </Link>
      </div>
    </div>
  );
}

export default function ResetPasswordPage() {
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
      <ResetPasswordContent />
    </Suspense>
  );
}
