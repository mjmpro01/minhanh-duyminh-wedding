"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

export default function Navigation() {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const links = [
    { href: "/", label: "Trang Chủ" },
    { href: "/schedule", label: "Lịch Trình" },
    { href: "/rsvp", label: "RSVP" },
    { href: "/gallery", label: "Thư Viện" },
    { href: "/registry", label: "Sổ Quà" },
  ];

  return (
    <nav className="bg-white/95 backdrop-blur-md shadow-lg sticky top-0 z-50 border-b-2 border-green-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 sm:h-20">
          <Link href="/" className="flex items-center gap-2 text-xl sm:text-2xl md:text-3xl font-display font-bold text-gray-800 hover:scale-105 transition-transform">
            <span className="text-2xl sm:text-3xl">💚</span>
            <span className="font-dancing bg-gradient-to-r from-green-600 to-gray-800 bg-clip-text text-transparent">
              Minh Anh & Duy Minh
            </span>
          </Link>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 rounded-md text-gray-700 hover:text-green-700 hover:bg-green-50 transition-colors"
          >
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              {isMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>

          {/* Desktop menu */}
          <div className="hidden md:flex space-x-6 lg:space-x-8">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`${
                  pathname === link.href
                    ? "text-green-700 font-semibold border-b-2 border-green-600"
                    : "text-gray-700 hover:text-green-600"
                } px-3 py-2 text-sm lg:text-base font-medium transition-all duration-300 hover:scale-110`}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        {/* Mobile menu */}
        {isMenuOpen && (
          <div className="md:hidden pb-4 animate-slide-up">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsMenuOpen(false)}
                className={`${
                  pathname === link.href
                    ? "text-green-700 bg-gradient-to-r from-green-50 to-gray-50 font-semibold border-l-4 border-green-600"
                    : "text-gray-700 hover:text-green-600 hover:bg-green-50"
                } block px-4 py-3 rounded-lg text-base font-medium transition-all duration-300`}
              >
                {link.label}
              </Link>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
}
