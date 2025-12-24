"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function Bridge() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end end"],
  });

  const pathLength = useTransform(scrollYProgress, [0, 0.6], [0, 1]);
  const dottedOpacity = useTransform(scrollYProgress, [0.6, 0.8], [0, 1]);

  return (
    <section 
      ref={containerRef} 
      className="min-h-[150vh] flex flex-col items-center relative py-20 bg-havana-white"
    >
      <div className="sticky top-0 h-screen w-full flex flex-col items-center justify-center">
        
        <div className="text-center mb-12 max-w-2xl px-6">
           <motion.h2 
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             transition={{ duration: 0.8 }}
             className="text-4xl md:text-6xl font-serif text-typewriter-black mb-6"
           >
             The Hemingway Bridge
           </motion.h2>
           <motion.p 
             initial={{ opacity: 0 }}
             whileInView={{ opacity: 1 }}
             transition={{ delay: 0.3, duration: 0.8 }}
             className="text-xl md:text-2xl font-serif text-terracotta italic"
           >
             "Stop when you are going good. Stop when you know what happens next."
           </motion.p>
        </div>

        <div className="relative w-full max-w-4xl h-64 md:h-96">
          <svg 
            viewBox="0 0 800 300" 
            className="w-full h-full overflow-visible"
            preserveAspectRatio="xMidYMid meet"
          >
            {/* The Solid Bridge Part - Stops before the end */}
            <motion.path
              d="M 50,250 Q 200,250 250,150 T 450,150"
              fill="transparent"
              strokeWidth="4"
              stroke="var(--color-typewriter-black)"
              strokeLinecap="round"
              style={{ pathLength }}
            />
            
            {/* The Gap / Dotted Line */}
            <motion.path
              d="M 460,150 L 750,150"
              fill="transparent"
              strokeWidth="4"
              stroke="var(--color-terracotta)"
              strokeLinecap="round"
              strokeDasharray="10 10"
              style={{ opacity: dottedOpacity }}
            />
            
            {/* Bridge Support Pillars (simple lines) */}
            <motion.path 
               d="M 250,150 L 250,280"
               stroke="var(--color-typewriter-black)"
               strokeWidth="2"
               style={{ pathLength, opacity: pathLength }}
            />
             <motion.path 
               d="M 450,150 L 450,280"
               stroke="var(--color-typewriter-black)"
               strokeWidth="2"
               style={{ pathLength, opacity: pathLength }}
            />
          </svg>
        </div>
        
        <motion.div 
            style={{ opacity: dottedOpacity }}
            className="mt-8 text-center max-w-lg px-4"
        >
            <p className="font-sans text-lg text-typewriter-black/70">
              By leaving the sentence unfinished, you build a bridge to tomorrow. 
              The gap isn't empty; it's magnetic. It pulls you back in.
            </p>
        </motion.div>
      </div>
    </section>
  );
}

