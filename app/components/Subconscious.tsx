"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function Subconscious() {
  const [bubbles, setBubbles] = useState<Array<{ size: number; x: number; y: number; duration: number; delay: number }>>([]);

  useEffect(() => {
    // Generate random bubbles only on the client
    setBubbles(
      Array.from({ length: 15 }).map(() => ({
        size: Math.random() * 40 + 10,
        x: Math.random() * 100,
        y: Math.random() * 100,
        duration: Math.random() * 20 + 10,
        delay: Math.random() * 5,
      }))
    );
  }, []);

  return (
    <section className="relative min-h-screen bg-gulf-stream text-havana-white py-24 overflow-hidden">
      {/* Background Floating Elements */}
      {bubbles.map((bubble, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full bg-havana-white/10 blur-sm"
          style={{
            width: bubble.size,
            height: bubble.size,
            left: `${bubble.x}%`,
            top: `${bubble.y}%`,
          }}
          animate={{
            y: [0, -100, 0],
            x: [0, Math.random() * 50 - 25, 0],
            opacity: [0.1, 0.3, 0.1],
          }}
          transition={{
            duration: bubble.duration,
            repeat: Infinity,
            ease: "easeInOut",
            delay: bubble.delay,
          }}
        />
      ))}

      <div className="container mx-auto px-6 relative z-10 flex flex-col md:flex-row items-center justify-between h-full">
        <div className="md:w-1/2 mb-12 md:mb-0">
          <motion.h2 
             initial={{ opacity: 0, x: -20 }}
             whileInView={{ opacity: 1, x: 0 }}
             transition={{ duration: 0.8 }}
             className="text-4xl md:text-5xl font-serif mb-6 leading-tight"
          >
            While you sleep, the bridge builds itself.
          </motion.h2>
          <motion.div 
             initial={{ opacity: 0 }}
             whileInView={{ opacity: 1 }}
             transition={{ delay: 0.3, duration: 0.8 }}
             className="text-lg md:text-xl font-sans text-havana-white/80 space-y-6"
          >
            <p>
              This is the Zeigarnik Effect: our brains hold onto interrupted tasks. 
              By parking on a downhill slope, you engage your diffuse mode thinking.
            </p>
            <p>
              Your subconscious continues to work on the problem, connecting dots 
              that your conscious mind couldn't reach.
            </p>
          </motion.div>
        </div>

        {/* The Diagram: Deep Water to Surface */}
        <div className="md:w-1/2 h-[500px] relative border-l-2 border-havana-white/20 ml-0 md:ml-12 pl-12 flex flex-col justify-end">
          
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-t from-gulf-stream to-transparent opacity-50 pointer-events-none" />
          
          <div className="absolute top-10 -left-3 text-sm font-mono text-havana-white/50 rotate-90 origin-left">
            SURFACE (CONSCIOUS)
          </div>
          <div className="absolute bottom-10 -left-3 text-sm font-mono text-havana-white/50 rotate-90 origin-left">
            DEEP (SUBCONSCIOUS)
          </div>

          {/* Thoughts rising */}
          {[1, 2, 3].map((item) => (
            <motion.div
              key={item}
              className="bg-havana-white/90 rounded-full flex items-center justify-center text-gulf-stream font-serif font-bold text-xl shadow-lg"
              style={{
                width: 60 + item * 20,
                height: 60 + item * 20,
              }}
              initial={{ y: 200, opacity: 0, scale: 0.5 }}
              whileInView={{ 
                y: -300 + (item * 80), 
                opacity: 1, 
                scale: 1 
              }}
              transition={{
                duration: 4,
                delay: item * 1.5,
                repeat: Infinity,
                repeatType: "reverse",
                ease: "easeInOut"
              }}
            >
              ?
            </motion.div>
          ))}
          
          <motion.div
             className="absolute top-20 right-10 bg-terracotta text-havana-white px-6 py-3 rounded-lg font-serif italic shadow-xl"
             initial={{ opacity: 0, scale: 0.8 }}
             whileInView={{ opacity: 1, scale: 1 }}
             transition={{ delay: 4, duration: 0.5 }}
          >
            "Aha!"
          </motion.div>
        </div>
      </div>
    </section>
  );
}

