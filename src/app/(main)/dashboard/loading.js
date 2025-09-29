// Simple Loading component used by Next.js app router while a route is loading.
// Uses Tailwind CSS classes used across the project.

export default function Loading() {
  return (
    <div className="min-h-screen bg-page flex items-center justify-center">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-blue mx-auto mb-4"></div>
        <p className="text-secondary-gray">Loading</p>
      </div>
    </div>
  );
}
