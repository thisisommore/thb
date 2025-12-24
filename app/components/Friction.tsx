"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function Friction() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const words = [
    { text: "Procrastination", x: -100, rotate: -5 },
    { text: "Resistance", x: 100, rotate: 5 },
    { text: "Dread", x: -50, rotate: -2 },
    { text: "Anxiety", x: 80, rotate: 3 },
    { text: "Perfectionism", x: 0, rotate: 0 },
  ];
  
  // Parallax effects for words
  const y1 = useTransform(scrollYProgress, [0, 0.5], [100, 0]);
  const opacity = useTransform(scrollYProgress, [0, 0.3], [0, 1]);

  return (
    <section 
      ref={containerRef} 
      className="min-h-screen flex flex-col items-center justify-center py-20 bg-gradient-to-b from-havana-white to-[#E5E1D8]"
    >
      <div className="max-w-4xl mx-auto text-center relative px-4">
        <motion.div style={{ opacity }} className="mb-12">
           <h2 className="text-2xl md:text-3xl font-serif text-typewriter-black/80 mb-4">
             Why is the blank page so heavy?
           </h2>
           <p className="font-sans text-lg md:text-xl text-typewriter-black/60 max-w-xl mx-auto">
             When you empty the well today, you leave nothing for tomorrow. 
             Starting from zero requires immense energy.
           </p>
        </motion.div>

        <div className="relative h-[400px] w-full flex items-center justify-center">
          {words.map((word, i) => (
            <motion.div
              key={i}
              className="absolute text-4xl md:text-7xl font-serif font-bold text-typewriter-black/90 tracking-tighter"
              initial={{ y: 200, opacity: 0 }}
              whileInView={{ 
                y: 0, 
                opacity: 1,
                x: word.x,
                rotate: word.rotate
              }}
              viewport={{ once: false, amount: 0.5 }}
              transition={{ 
                duration: 0.8, 
                delay: i * 0.1, 
                type: "spring",
                stiffness: 50
              }}
            >
              {word.text}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

