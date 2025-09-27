// Simple Loading component used by Next.js app router while a route is loading.
// Uses Tailwind CSS classes used across the project.

export default async function Loading() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-white">
      <div className="flex flex-col items-center gap-4">
        <svg
          className="animate-spin h-12 w-12 text-blue-600"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <circle
            className="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="4"
          ></circle>
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
          ></path>
        </svg>

        <div className="text-center">
          <p className="text-sm font-medium text-gray-700">Loading…</p>
          <p className="text-xs text-gray-400">Please wait</p>
        </div>
      </div>
    </div>
  );
}
