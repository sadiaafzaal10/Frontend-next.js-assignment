import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "../app/globals.css"

export default function RootLayout({
  children,
}: {
  children: React.ReactNode; // children comes automatically from Next.js pages
}) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
