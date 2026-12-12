import Link from "next/link";
import { Suspense } from "react";
import { AuthButton } from "@/components/auth/auth-button";

export default function Navbar() {
  return (
    <header className="w-full border-b border-foreground/10">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5">

        {/* Logo */}
        <Link href="/" className="text-lg font-bold">
          Vaishanavi PG
        </Link>

        {/* Navigation Links */}
        <div className="flex items-center gap-6 text-sm font-medium">
          <Link href="/" className="hover:text-primary transition-colors">
            Home
          </Link>

          <Link href="/aboutus" className="hover:text-primary transition-colors">
            About
          </Link>

          <Link href="/facilities" className="hover:text-primary transition-colors">
            Facilities
          </Link>

          <Link href="/contactus" className="hover:text-primary transition-colors">
            Contact
          </Link>
        </div>

        {/* Authentication */}
        <Suspense fallback={<div>Loading account...</div>}>
          <AuthButton />
        </Suspense>

      </nav>
    </header>
  );
}