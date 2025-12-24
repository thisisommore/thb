"use client";

import { motion } from "framer-motion";

export default function Header() {
  return (
    <header className="fixed top-0 left-0 w-full z-50 p-6 flex justify-between items-center pointer-events-none mix-blend-difference text-havana-white">
      <div className="font-serif font-bold text-xl pointer-events-auto cursor-pointer">
        THB.
      </div>
    </header>
  );
}

