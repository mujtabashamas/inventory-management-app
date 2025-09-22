// app/layout.jsx
import "./globals.css";
import { Toaster } from 'react-hot-toast';
import ConditionalLayout from '@/components/ConditionalLayout';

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
        <ConditionalLayout>{children}</ConditionalLayout>
        <Toaster position="top-center" reverseOrder={false} />
      </body>
    </html>
  );
}