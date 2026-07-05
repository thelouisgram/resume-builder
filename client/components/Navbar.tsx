"use client";
import React from "react";
import Link from "next/link";
import Image from "next/image";

const Navbar = () => {
  return (
    <div className="shadow bg-white">
      <nav className="flex items-center justify-between max-w-7xl mx-auto px-4 py-3.5 text-slate-800">
        <Link href="/">
          <Image
            src="/logo.svg"
            alt="Resume Builder"
            width={98}
            height={32}
            className="object-contain cursor-pointer"
          />
        </Link>
        <Link
          href="/"
          className="text-sm text-slate-500 hover:text-slate-800 transition-colors"
        >
          Home
        </Link>
      </nav>
    </div>
  );
};

export default Navbar;
