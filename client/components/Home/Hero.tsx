"use client";
import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Download,
  Edit3,
  LayoutTemplate,
  Shield,
} from "lucide-react";

const Hero = () => {
  const [menuOpen, setMenuOpen] = React.useState(false);

  return (
    <>
      <nav className="z-50 flex items-center justify-between w-full py-4 px-6 md:px-16 lg:px-24 xl:px-40 text-sm">
        <Link href="/">
          <Image
            src="/logo.svg"
            alt="Resume Builder"
            width={98}
            height={32}
            className="object-contain cursor-pointer"
          />
        </Link>

        <div className="hidden md:flex items-center gap-8 text-slate-800">
          <Link href="#features" className="hover:text-green-600 transition">
            Features
          </Link>
          <Link href="#how-it-works" className="hover:text-green-600 transition">
            How it works
          </Link>
        </div>

        <Link
          href="/app"
          className="hidden md:block px-6 py-2 bg-green-600 hover:bg-green-700 active:scale-95 transition-all rounded-full text-white"
        >
          Start building
        </Link>

        <button
          onClick={() => setMenuOpen(true)}
          className="md:hidden active:scale-90 transition"
          aria-label="Open menu"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="26"
            height="26"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M4 5h16M4 12h16M4 19h16" />
          </svg>
        </button>
      </nav>

      {menuOpen && (
        <div className="fixed inset-0 z-100 bg-black/60 backdrop-blur flex flex-col items-center justify-center text-lg gap-8 md:hidden">
          <Link href="#features" className="text-white" onClick={() => setMenuOpen(false)}>
            Features
          </Link>
          <Link href="#how-it-works" className="text-white" onClick={() => setMenuOpen(false)}>
            How it works
          </Link>
          <Link
            href="/app"
            className="px-6 py-2 bg-green-600 text-white rounded-full"
            onClick={() => setMenuOpen(false)}
          >
            Start building
          </Link>
          <button
            onClick={() => setMenuOpen(false)}
            className="text-white border border-white/40 rounded-full px-4 py-1"
          >
            Close
          </button>
        </div>
      )}

      <section className="relative flex flex-col items-center justify-center px-4 md:px-16 lg:px-24 xl:px-40 pt-16 pb-24 text-black">
        <div className="absolute top-20 -z-10 left-1/4 size-72 sm:size-96 bg-green-300 blur-[100px] opacity-30" />

        <div className="inline-flex items-center gap-2 text-sm text-green-700 bg-green-100 rounded-full px-4 py-1.5 mb-8">
          <Shield className="size-4" />
          <span>100% local — your data stays in your browser</span>
        </div>

        <h1 className="text-4xl md:text-6xl font-semibold max-w-4xl text-center leading-tight md:leading-[1.15]">
          Build a professional resume{" "}
          <span className="bg-linear-to-r from-green-700 to-green-500 bg-clip-text text-transparent">
            in minutes
          </span>
        </h1>

        <p className="max-w-xl text-center text-base md:text-lg text-slate-600 my-8">
          Create, edit, and download polished resumes with beautiful templates.
          No account required — everything saves automatically to your device.
        </p>

        <div className="flex flex-col sm:flex-row items-center gap-4">
          <Link
            href="/app"
            className="bg-green-600 hover:bg-green-700 text-white rounded-full px-9 h-12 flex items-center transition-colors font-medium"
          >
            Create my resume
          </Link>
          <Link
            href="#how-it-works"
            className="flex items-center gap-2 border border-slate-300 hover:bg-green-50 transition rounded-full px-7 h-12 text-slate-700"
          >
            See how it works
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-20 max-w-3xl w-full">
          {[
            { icon: Edit3, label: "Edit every section" },
            { icon: LayoutTemplate, label: "4 pro templates" },
            { icon: Download, label: "Download as PDF" },
            { icon: Shield, label: "Private & local" },
          ].map(({ icon: Icon, label }) => (
            <div
              key={label}
              className="flex flex-col items-center gap-2 p-4 rounded-xl bg-white/70 border border-slate-200"
            >
              <Icon className="size-5 text-green-600" />
              <span className="text-xs text-center text-slate-600">{label}</span>
            </div>
          ))}
        </div>
      </section>
    </>
  );
};

export default Hero;
