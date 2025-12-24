"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { Send, Sun } from "lucide-react";

export default function Application() {
  const [text, setText] = useState("");
  const [showWarning, setShowWarning] = useState(false);
  const [parked, setParked] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const val = e.target.value;
    if (val.endsWith(".") || val.endsWith(";")) {
      setShowWarning(true);
      setTimeout(() => setShowWarning(false), 2000);
      // Don't allow the period
      return;
    }
    setText(val);
  };

  const handlePark = () => {
    setParked(true);
  };

  return (
    <section className="min-h-screen py-24 bg-havana-white text-typewriter-black flex flex-col items-center">
      
      {/* Split Screen Comparison */}
      <div className="container mx-auto px-6 mb-24">
        <h2 className="text-3xl md:text-5xl font-serif text-center mb-16">The Methodology</h2>
        
        <div className="grid md:grid-cols-2 gap-12">
          {/* The Amateur */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="p-8 border border-typewriter-black/10 bg-white/50 rounded-lg"
          >
            <h3 className="text-xl font-serif mb-4 text-typewriter-black/60">The Amateur</h3>
            <p className="font-mono text-lg mb-4">"I will push until I am empty."</p>
            <div className="h-px w-full bg-typewriter-black/10 my-4"/>
            <p className="text-terracotta font-sans">Result: Dread the next morning.</p>
          </motion.div>

          {/* The Professional */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="p-8 border-2 border-typewriter-black bg-white shadow-xl rounded-lg transform md:-rotate-1"
          >
            <h3 className="text-xl font-serif mb-4 font-bold">The Professional</h3>
            <p className="font-mono text-lg mb-4">"I will stop when I know what happens next."</p>
            <div className="h-px w-full bg-typewriter-black/20 my-4"/>
            <p className="text-gulf-stream font-sans font-bold">Result: Immediate flow the next morning.</p>
          </motion.div>
        </div>
      </div>

      {/* Interactive Demo */}
      <div className="w-full max-w-2xl px-6">
        <motion.div 
           initial={{ opacity: 0, y: 30 }}
           whileInView={{ opacity: 1, y: 0 }}
           className="bg-white border border-typewriter-black p-8 rounded shadow-2xl relative"
        >
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-gulf-stream to-terracotta" />
          
          <h3 className="font-serif text-3xl mb-4 italic text-typewriter-black">The Practice.</h3>
          <p className="font-sans text-base text-typewriter-black/70 mb-8 leading-relaxed">
            Type a sentence or line of code below, but <strong className="text-typewriter-black">don't finish it</strong>. 
            We won't let you type a period or semicolon.
          </p>

          {!parked ? (
            <>
              <div className="relative">
                <textarea
                  value={text}
                  onChange={handleChange}
                  placeholder="Start working here..."
                  className="w-full h-32 p-4 font-mono text-lg bg-havana-white/30 border border-typewriter-black/20 focus:border-gulf-stream focus:outline-none resize-none rounded"
                />
                {showWarning && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="absolute bottom-4 right-4 text-terracotta text-sm font-bold bg-white px-2 py-1 rounded shadow"
                  >
                    Don't finish it!
                  </motion.div>
                )}
              </div>

              <motion.button
                onClick={handlePark}
                disabled={text.length < 5}
                className="mt-4 w-full py-4 bg-typewriter-black text-havana-white font-sans uppercase tracking-widest hover:bg-typewriter-black/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Park for Tomorrow
              </motion.button>
            </>
          ) : (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="h-48 flex flex-col items-center justify-center text-center space-y-4"
            >
              <motion.div
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: "spring", duration: 1.5 }}
              >
                <Sun className="w-16 h-16 text-gulf-stream" />
              </motion.div>
              <h4 className="text-xl font-serif">Bridge Built.</h4>
              <p className="text-typewriter-black/70">
                Your subconscious is now working on the rest.
                <br/>
                See you tomorrow.
              </p>
              
              <button 
                onClick={() => { setParked(false); setText(""); }}
                className="text-sm text-terracotta underline hover:text-terracotta/80 mt-4"
              >
                Try again
              </button>
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>
  );
}

