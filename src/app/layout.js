'use client';

import "./globals.css";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function RootLayout({ children }) {
  const pathname = usePathname();

  const linkClass = (path) =>
    pathname === path
      ? "font-bold text-blue-600"
      : "text-gray-600 hover:text-blue-500";

  return (
    <html lang="id">
      <body className="bg-gray-50 text-gray-900">
        <nav className="p-4 bg-white shadow-md flex gap-6">
          <Link href="/" className={linkClass("/")}>
            Home
          </Link>

          <Link href="/blog" className={linkClass("/blog")}>
            Blog
          </Link>

          <Link href="/about" className={linkClass("/about")}>
            About
          </Link>
        </nav>

        <main className="container mx-auto p-4">
          {children}
        </main>
      </body>
    </html>
  );
}
