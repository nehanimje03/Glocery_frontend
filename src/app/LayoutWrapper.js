"use client";

import { usePathname } from "next/navigation";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

export default function LayoutWrapper({ children }) {
  const pathname = usePathname();

  const authPages = ["/login", "/signup"];

  const isAuthPage = authPages.includes(pathname);

  if (isAuthPage) {
    return children;
  }

  return (
    <>
      <Navbar />

      <main className="min-h-screen max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {children}
      </main>

      <Footer />
    </>
  );
}
