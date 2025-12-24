"use client";

import { motion, useMotionValue, useSpring, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

const PHRASES = [
  { domain: "writing", challenge: "starting again" },
  { domain: "coding", challenge: "regaining context" },
  { domain: "building", challenge: "facing the void" },
  { domain: "creating", challenge: "the blank page" },
];

export default function Hero() {
  const [showText, setShowText] = useState(false);
  const [phraseIndex, setPhraseIndex] = useState(0);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  
  // Smooth out the mouse movement for the ripple effect origin or just track it
  const springX = useSpring(mouseX, { stiffness: 50, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 50, damping: 20 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    window.addEventListener("mousemove", handleMouseMove);
    
    // Fade in text after a delay
    const timer = setTimeout(() => setShowText(true), 1500);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      clearTimeout(timer);
    };
  }, [mouseX, mouseY]);

  useEffect(() => {
    if (!showText) return;

    const interval = setInterval(() => {
      setPhraseIndex((prev) => (prev + 1) % PHRASES.length);
    }, 4000); // Change every 4 seconds

    return () => clearInterval(interval);
  }, [showText]);

  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Ripple Effect Container - following mouse */}
      <motion.div 
        className="absolute pointer-events-none w-64 h-64 rounded-full bg-typewriter-black/5 blur-3xl"
        style={{ x: springX, y: springY, translateX: "-50%", translateY: "-50%" }}
      />

      <div className="flex flex-col items-center z-10 px-4">
        {/* Blinking Cursor - Initially center stage */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="relative"
        >
          {!showText && (
             <span className="inline-block w-[2px] h-8 bg-typewriter-black animate-[blink_1s_step-end_infinite]" />
          )}
        </motion.div>

        {/* The Text */}
        {showText && (
          <motion.h1 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            className="text-3xl md:text-5xl font-serif text-typewriter-black text-center tracking-wide leading-normal"
          >
            The hardest part of{" "}
            <motion.span 
              layout
              className="inline-flex flex-col relative h-[1.2em] overflow-hidden align-top text-left min-w-[3ch] text-terracotta"
            >
               <AnimatePresence mode="popLayout" initial={false}>
                 <motion.span 
                   key={PHRASES[phraseIndex].domain}
                   layout
                   initial={{ y: "100%", opacity: 0 }}
                   animate={{ y: 0, opacity: 1 }}
                   exit={{ y: "-100%", opacity: 0 }}
                   transition={{ duration: 0.5, ease: "easeInOut" }}
                   className="block whitespace-nowrap origin-left"
                 >
                   {PHRASES[phraseIndex].domain}
                 </motion.span>
               </AnimatePresence>
            </motion.span>
            {" "}is{" "}
             <motion.span 
               layout
               className="inline-flex flex-col relative h-[1.2em] overflow-hidden align-top text-left min-w-[8ch]"
             >
               <AnimatePresence mode="popLayout" initial={false}>
                 <motion.span 
                   key={PHRASES[phraseIndex].challenge}
                   layout
                   initial={{ y: "100%", opacity: 0 }}
                   animate={{ y: 0, opacity: 1 }}
                   exit={{ y: "-100%", opacity: 0 }}
                   transition={{ duration: 0.5, ease: "easeInOut", delay: 0.1 }}
                   className="block whitespace-nowrap origin-left"
                 >
                   {PHRASES[phraseIndex].challenge}
                 </motion.span>
               </AnimatePresence>
            </motion.span>
            <span className="inline-block w-[2px] h-8 ml-1 bg-typewriter-black animate-[blink_1s_step-end_infinite] align-middle" />
          </motion.h1>
        )}
      </div>
      
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: showText ? 0.5 : 0 }}
        transition={{ delay: 3, duration: 1 }}
        className="absolute bottom-10 text-sm font-sans uppercase tracking-widest opacity-50"
      >
        Scroll to Begin
      </motion.div>
    </section>
  );
}

