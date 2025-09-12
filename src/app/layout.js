// app/layout.jsx
import "./globals.css";
import Header from "@/components/header/Header";
import Footer from "@/components/footer/Footer";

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
        {/* Sticky header */}
        <Header />

        {/* Page content */}
        <main className="pt-20 min-h-screen">{children}</main>

        {/* Footer */}
        <Footer />
      </body>
    </html>
  );
}