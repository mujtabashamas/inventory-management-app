'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { login, getMe } from '@/lib/api-clients/auth';
import useUserStore from '@/store/userStore';
import toast from 'react-hot-toast';

export default function LoginPage() {
  const router = useRouter();
  const { setAuth, onboarded } = useUserStore();
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await login(formData.email, formData.password);

      // Backend usually returns { message, data: { user, token }, error }
      let user = response?.data?.user;
      let token = response?.data?.token;

      // If backend didn't return data but returned a success message, try to recover by calling getMe
      if (!user && response?.message && /login successful/i.test(response.message)) {
        try {
          const meResp = await getMe();
          user = meResp?.data?.user || null;
        } catch (meErr) {
          // ignore - we'll handle below
        }
      }

      if (user) {
        // Store user and token (token may be null if cookie-based)
        setAuth(user, token || null);

        // Best-effort: set token cookie if token present
        if (token) {
          try {
            await fetch('/api/set-token', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ token }),
            });
          } catch (cookieErr) {
            console.warn('Failed to set token cookie', cookieErr);
          }
        }

        // Clear any previous error
        setError('');

        // Use explicit check icon (JSX) to avoid styling being interpreted as error
        toast.success(response?.message || 'Login successful!', { icon: <span>✅</span> });

        // Debug: Log user object to see what role is being returned
        console.log('User object after login:', user);
        console.log('User role:', user.role);

        // If user isn't verified, send them to the email verification flow
        if (!user.isVerified) {
          console.log('User not verified — redirecting to email verification');
          router.push('/email-verification?email=' + encodeURIComponent(user.email));
        } else {
          // Role-based redirect after successful login
          if (user.role === 'admin') {
            console.log('Redirecting admin to admin dashboard');
            router.push('/admin/dashboard');
          } else {
            console.log('Redirecting user to regular dashboard');
            router.push('/dashboard');
          }
        }
      } else {
        const errorMsg = response?.error || response?.message || 'Login failed';
        setError(errorMsg);
        toast.error(errorMsg);
      }
    } catch (error) {
      const errorMsg = error.message || 'Network error. Please try again.';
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
        <h1 className="text-3xl font-bold text-primary-blue">
          INVENTORY
        </h1>
        <p className="text-secondary-gray mt-2">Sign in to your account</p>
      </div>

      {/* Error Message */}
      {error && (
        <div className="mb-6 p-4 bg-error-light border border-error rounded-lg">
          <p className="text-error-dark text-sm">{error}</p>
        </div>
      )}

      {/* Login Form */}
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-charcoal mb-2">
            Email Address
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 border border-light-gray rounded-lg focus:ring-2 focus:ring-primary-blue focus:border-primary-blue transition-colors focus:outline-none text-gray-800"
            placeholder="Enter your email"
          />
        </div>

        <div>
          <label htmlFor="password" className="block text-sm font-medium text-charcoal mb-2">
            Password
          </label>
          <input
            type="password"
            id="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 border border-light-gray rounded-lg focus:ring-2 focus:ring-primary-blue focus:border-primary-blue transition-colors focus:outline-none text-gray-800"
            placeholder="Enter your password"
          />
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <input
              id="remember"
              name="remember"
              type="checkbox"
              className="h-4 w-4 text-teal-accent focus:ring-teal-accent border-light-gray rounded"
            />
            <label htmlFor="remember" className="ml-2 block text-sm text-secondary-gray">
              Remember me
            </label>
          </div>
          <Link
            href="/forgot-password"
            className="text-sm text-teal-accent hover:text-teal-light font-medium"
          >
            Forgot password?
          </Link>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="btn-primary w-full py-3 px-4 rounded-lg font-semibold focus:outline-none focus:ring-2 focus:ring-primary-blue focus:ring-offset-2 transition-all duration-200 disabled:opacity-50"
        >
          {loading ? (
            <div className="flex items-center justify-center">
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
              Signing in...
            </div>
          ) : (
            'Sign In'
          )}
        </button>
      </form>

      {/* Sign up link */}
      <div className="mt-6 text-center">
        <p className="text-secondary-gray">
          Don't have an account?{' '}
          <Link href="/register" className="text-teal-accent hover:text-teal-light font-medium">
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
}