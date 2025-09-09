import Link from 'next/link';

export default function UnauthorizedPage() {
  return (
    <div className="min-h-screen bg-page flex items-center justify-center px-4">
      <div className="max-w-md w-full">
        <div className="bg-container-primary rounded-xl shadow-lg p-8 text-center border border-light-gray">
          {/* Icon */}
          <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-error-light mb-6">
            <svg className="h-8 w-8 text-error" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
            </svg>
          </div>
          
          {/* Content */}
          <h1 className="text-2xl font-bold text-primary-blue mb-4">
            Access Denied
          </h1>
          
          <p className="text-secondary-gray mb-8">
            You don't have permission to access this page. Please contact your administrator if you believe this is an error.
          </p>

          {/* Actions */}
          <div className="space-y-4">
            <Link
              href="/"
              className="btn-primary w-full inline-block py-3 px-4 rounded-lg font-semibold focus:outline-none focus:ring-2 focus:ring-primary-blue focus:ring-offset-2 transition-all duration-200"
            >
              Go to Home
            </Link>
            
            <Link
              href="/dashboard"
              className="btn-secondary w-full inline-block py-3 px-4 rounded-lg font-semibold focus:outline-none focus:ring-2 focus:ring-primary-blue focus:ring-offset-2 transition-all duration-200"
            >
              Back to Dashboard
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
