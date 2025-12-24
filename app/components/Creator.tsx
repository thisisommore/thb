"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { Sun } from "lucide-react";

export default function Creator() {
  const [showSignup, setShowSignup] = useState(false);

  const handleStart = () => {
    setShowSignup(true);
  };

  return (
    <footer className="py-24 bg-typewriter-black text-havana-white relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10 flex flex-col items-center text-center">
        
        <motion.div 
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.8 }}
           className="max-w-2xl mb-16 space-y-6"
        >
          <h2 className="text-3xl md:text-4xl font-serif">Why this exists.</h2>
          <p className="font-sans text-lg md:text-xl text-havana-white/70 leading-relaxed">
            Hustle culture screams "Do more."
            <br />
            We whisper "Do less."
          </p>
          <p className="font-sans text-lg md:text-xl text-havana-white/70 leading-relaxed">
            It works. It is simple. Try it.
          </p>
        </motion.div>

        {!showSignup ? (
          <motion.button
            onClick={handleStart}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="group relative px-8 py-4 bg-havana-white text-typewriter-black font-serif text-xl font-bold tracking-wider rounded-sm overflow-hidden"
          >
            <span className="relative z-10">Start Tomorrow</span>
            <motion.div 
              className="absolute inset-0 bg-gulf-stream transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-500 ease-out" 
              style={{ zIndex: 0 }}
            />
            <span className="relative z-10 group-hover:text-white transition-colors">Start Tomorrow</span>
          </motion.button>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full max-w-md bg-havana-white text-typewriter-black p-8 rounded-lg shadow-2xl"
          >
             {/* Sun Rise Animation */}
             <motion.div 
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 1, type: "spring" }}
                className="flex justify-center mb-6"
             >
                <Sun className="w-16 h-16 text-terracotta" />
             </motion.div>

             <h3 className="text-2xl font-serif mb-4">You are ready.</h3>
             <p className="mb-6 text-sm text-typewriter-black/60">
               Tomorrow is a new day.
             </p>
          </motion.div>
        )}

        <div className="mt-24 text-xs text-havana-white/30 font-mono">
           © {new Date().getFullYear()} The Hemingway Bridge.
        </div>
      </div>
    </footer>
  );
}

