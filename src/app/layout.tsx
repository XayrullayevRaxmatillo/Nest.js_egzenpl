import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "ExpenseFlow | Xarajatlar boshqaruvi",
  description: "Shaxsiy xarajatlarni boshqarish tizimi",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="uz">
      <body>
        <div className="shell">
          <header className="topbar">
            <Link href="/" className="brand">
              <span className="brand-mark">E</span> ExpenseFlow
            </Link>
            <nav className="nav">
              <Link href="/">Bosh sahifa</Link>
              <Link href="/expenses">Xarajatlar</Link>
            </nav>
          </header>
          {children}
          <footer className="footer">
            © 2026 ExpenseFlow · Xarajatlaringiz ustidan nazorat
          </footer>
        </div>
      </body>
    </html>
  );
}
