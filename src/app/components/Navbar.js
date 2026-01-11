"use client";

import { useState } from "react";
import Link from "next/link";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="bg-gray-900 text-white sticky top-0 z-50 shadow-md">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* LOGO */}
        <Link href="/" className="text-xl font-bold">
          MyApp
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-8 text-lg">
          <Link href="/about" className="hover:text-gray-300 transition">
            About
          </Link>
          <Link href="/?page=1" className="hover:text-gray-300 transition">
            Users
          </Link>
          <Link href="/search" className="hover:text-gray-300 transition">
            Search User
          </Link>
        </div>

        {/* Hamburger Button */}
        <button
          className="md:hidden focus:outline-none"
          onClick={() => setOpen(!open)}
        >
          <div className="w-7 h-1 bg-white mb-1 rounded"></div>
          <div className="w-7 h-1 bg-white mb-1 rounded"></div>
          <div className="w-7 h-1 bg-white rounded"></div>
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden bg-gray-800 transition-all duration-300 overflow-hidden ${
          open ? "max-h-40 py-4" : "max-h-0 py-0"
        }`}
      >
        <Link
          onClick={() => setOpen(false)}
          href="/about"
          className="block px-6 py-2 text-lg hover:bg-gray-700"
        >
          About
        </Link>

        <Link
          onClick={() => setOpen(false)}
          href="/?page=1"
          className="block px-6 py-2 text-lg hover:bg-gray-700"
        >
          Users
        </Link>

        <Link
          onClick={() => setOpen(false)}
          href="/search"
          className="block px-6 py-2 text-lg hover:bg-gray-700"
        >
          Search User
        </Link>
      </div>
    </nav>
  );
}
