import Link from "next/link";
import React from "react";
import Image from "next/image";

const Footer: React.FC = () => {
  return (
    <footer className="border-t border-slate-200 py-12 px-6 md:px-16 text-sm text-gray-500">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <Link href="/">
          <Image src="/logo.svg" alt="Resume Builder" width={98} height={32} />
        </Link>

        <p className="text-center max-w-sm">
          Build professional resumes locally in your browser. Free, private, and
          no account required.
        </p>

        <div className="flex items-center gap-6">
          <Link href="/app" className="hover:text-green-600 transition-colors">
            Dashboard
          </Link>
          <Link href="#features" className="hover:text-green-600 transition-colors">
            Features
          </Link>
        </div>
      </div>

      <p className="text-center mt-8 text-xs text-slate-400">
        © 2026 Adeyeye Adesanoye
      </p>
    </footer>
  );
};

export default Footer;
