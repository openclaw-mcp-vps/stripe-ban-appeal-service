import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Stripe Appeal Pro — Stripe Account Suspension Appeal Service",
  description: "Get your Stripe account reinstated fast. Expert templates, step-by-step guidance, and document support for Stripe ban appeals."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="b84ffa24-11f4-44f5-8c84-1e971fa4a142"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">
        {children}
      </body>
    </html>
  );
}
