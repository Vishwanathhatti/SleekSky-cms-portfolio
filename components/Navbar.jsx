'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function Navbar({ navbar }) {
  if (!navbar) return null;

  const { logo, title, nav_items } = navbar;
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white border-b">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex h-16 items-center justify-between">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            {logo?.url && (
              <img
                src={logo.url}
                alt={title}
                className="h-8 w-8"
              />
            )}
            <span className="font-bold text-lg">
              {title}
            </span>
          </Link>

          {/* Desktop Menu */}
          <nav className="hidden md:flex gap-8">
            {nav_items?.map((item) => (
              <Link
                key={item._id}
                href={item.url}
                className="text-gray-700 hover:text-indigo-600 transition"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Mobile Toggle */}
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden text-gray-700"
          >
            ☰
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden border-t bg-white">
          <nav className="flex flex-col px-4 py-4 gap-4">
            {nav_items?.map((item) => (
              <Link
                key={item._id}
                href={item.url}
                onClick={() => setOpen(false)}
                className="text-gray-700 hover:text-indigo-600"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
