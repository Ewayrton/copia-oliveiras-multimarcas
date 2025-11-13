'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      <div className="max-w-6xl mx-auto px-4 flex items-center justify-between h-16">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <svg className="w-8 h-8" style={{ color: '#B7904B' }} viewBox="0 0 24 24" fill="currentColor">
            <path d="M18.92 6.01C18.72 5.42 18.16 5 17.5 5h-11c-.66 0-1.21.42-1.42 1.01L3 12v8c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1h12v1c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-8l-2.08-5.99zM6.5 16c-.83 0-1.5-.67-1.5-1.5S5.67 13 6.5 13s1.5.67 1.5 1.5S7.33 16 6.5 16zm11 0c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zM5 11l1.5-4.5h11L19 11H5z" />
          </svg>
          <span className="text-2xl font-bold text-gray-800" style={{ fontFamily: 'Georgia, serif' }}>
            Oliveira's
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          <Link href="/" className="text-gray-700 font-medium hover:text-amber-600 transition">
            Início
          </Link>
          <Link href="/estoque" className="text-gray-700 font-medium hover:text-amber-600 transition">
            Estoque
          </Link>
          <Link href="/vender" className="text-gray-700 font-medium hover:text-amber-600 transition">
            Vender
          </Link>
        </nav>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-2xl"
        >
          {menuOpen ? '✕' : '☰'}
        </button>
      </div>

      {/* Mobile Navigation */}
      {menuOpen && (
        <nav className="md:hidden bg-white border-t border-gray-200 p-4">
          <Link href="/" className="block py-2 text-gray-700 hover:text-amber-600">
            Início
          </Link>
          <Link href="/estoque" className="block py-2 text-gray-700 hover:text-amber-600">
            Estoque
          </Link>
          <Link href="/vender" className="block py-2 text-gray-700 hover:text-amber-600">
            Vender
          </Link>
        </nav>
      )}
    </header>
  );
}
