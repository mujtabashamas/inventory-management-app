// app/layout.jsx
import "./globals.css";
import Header from "@/components/header/Header";
import Footer from "@/components/footer/Footer";
import AuthProvider from "@/providers/AuthProvider";
import { Toaster } from 'react-hot-toast';

export const metadata = {
  title: "INVENTORY",
  description: "INVENTORY frontend",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className="antialiased font-sans bg-page text-charcoal"
      >
        <AuthProvider>
          {/* Sticky header */}
          <Header />

          {/* Page content */}
          <main className="pt-20 min-h-screen">{children}</main>
          <Toaster position="top-center" reverseOrder={false} />

          {/* Footer */}
          <Footer />
        </AuthProvider>
      </body>
    </html>
  );
}