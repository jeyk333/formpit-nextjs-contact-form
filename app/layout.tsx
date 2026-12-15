import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Contact",
  description: "A simple contact page. Messages are delivered by Formpit.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
