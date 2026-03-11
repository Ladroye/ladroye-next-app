"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, User } from "lucide-react";

const navLinks = [
  { label: "Acheter", href: "#proprietes", highlight: true },
  { label: "Propriétés", href: "/annonces" },
  { label: "À propos", href: "#apropos" },
  { label: "Agents", href: "#equipe" },
  { label: "Notre agence", href: "#mission" },
  { label: "FAQ", href: "#faq" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-gray-100">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16 md:h-[72px]">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 shrink-0">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-sm">L</span>
          </div>
          <span className="text-lg font-bold text-gray-900">
            Ladroye <span className="text-primary">Immobilier</span>
          </span>
        </Link>

        {/* Desktop nav */}
        <ul className="hidden lg:flex items-center gap-1 ml-8">
          {navLinks.map((link) => (
            <li key={link.label}>
              {link.highlight ? (
                <Link
                  href={link.href}
                  className="px-4 py-1.5 text-sm font-medium bg-primary text-white rounded-full hover:bg-primary-dark transition-colors"
                >
                  {link.label}
                </Link>
              ) : (
                <Link
                  href={link.href}
                  className="px-3 py-2 text-sm font-medium text-gray-500 hover:text-gray-900 transition-colors"
                >
                  {link.label}
                </Link>
              )}
            </li>
          ))}
        </ul>

        {/* Sign in */}
        <div className="hidden lg:flex items-center">
          <button className="inline-flex items-center gap-2 px-5 py-2.5 border border-gray-200 text-sm font-medium text-gray-700 rounded-full hover:bg-gray-50 transition-colors">
            <User size={16} />
            Connexion
          </button>
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="lg:hidden p-2 text-gray-600 hover:text-gray-900"
          aria-label="Menu"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-gray-100 px-4 pb-4">
          <ul className="space-y-1 pt-2">
            {navLinks.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`block px-4 py-3 text-sm font-medium rounded-lg transition-colors ${
                    link.highlight
                      ? "bg-primary/10 text-primary"
                      : "text-gray-600 hover:text-primary hover:bg-gray-50"
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <button className="mt-3 w-full flex items-center justify-center gap-2 px-5 py-2.5 border border-gray-200 text-sm font-medium text-gray-700 rounded-full hover:bg-gray-50 transition-colors">
            <User size={16} />
            Connexion
          </button>
        </div>
      )}
    </header>
  );
}
