export default function AuthLayout({ children }) {
  return (
    <div className="min-h-screen bg-page flex items-center justify-center p-4">
      {/* Subtle background pattern */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage:
            'radial-gradient(circle at 2px 2px, rgba(30, 58, 95, 0.1) 1px, transparent 0)',
          backgroundSize: '50px 50px',
        }}
      />
      
      {/* Background decorative elements - much more subtle */}
      <div className="absolute top-10 left-10 w-32 h-32 bg-teal-accent/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-10 right-10 w-40 h-40 bg-secondary-blue/5 rounded-full blur-3xl"></div>
      <div className="absolute top-1/3 right-1/4 w-20 h-20 bg-primary-blue/5 rounded-full blur-2xl"></div>
      
      <div className="w-full max-w-md relative z-10">
        <div className="bg-container-primary rounded-2xl shadow-lg p-8 border border-light-gray">
          {children}
        </div>
      </div>
    </div>
  );
}