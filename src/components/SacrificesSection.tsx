import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";

const sacrifices = [
  "Sabse baad mein khaaya.",
  "Sabse kam soyi.",
  "Sabse zyada socha.",
  "Apni pasand ka kabhi nahi banaya.",
  "Beemar hoke bhi kaam kiya.",
  "Thaki hoke bhi muskurayi.",
  "Apni khushi chhod di, hamari ke liye.",
];

const SacrificesSection = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });
  const [revealedIndex, setRevealedIndex] = useState(-1);

  useEffect(() => {
    if (isInView) {
      const interval = setInterval(() => {
        setRevealedIndex((prev) => {
          if (prev >= sacrifices.length - 1) {
            clearInterval(interval);
            return prev;
          }
          return prev + 1;
        });
      }, 400);

      return () => clearInterval(interval);
    }
  }, [isInView]);

  return (
    <section 
      ref={containerRef}
      className="relative min-h-screen py-20 px-6 flex flex-col items-center justify-center paper-texture"
    >
      {/* Section Title */}
      <motion.div
        className="text-center mb-16"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="text-xl md:text-2xl font-hindi leading-relaxed">
          <span className="bg-gradient-to-r from-warmth via-primary to-warmth bg-clip-text text-transparent font-medium" style={{ WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            Woh cheezein jo humne
          </span>
          <br />
          <span className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-primary to-warmth bg-clip-text text-transparent" style={{ WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>✨ kabhi notice nahi ki... ✨</span>
        </h2>
      </motion.div>

      {/* Sacrifice Lines */}
      <div className="max-w-sm mx-auto space-y-8">
        {sacrifices.map((line, index) => (
          <motion.div
            key={index}
            className="relative sparkle"
            initial={{ opacity: 0, x: -30 }}
            animate={index <= revealedIndex ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.3, ease: "easeOut" }}
          >
            {/* Line Content */}
            <div className="flex items-start gap-4">
              {/* Bullet Point */}
              <motion.div
                className="flex-shrink-0 w-3 h-3 mt-2 rounded-full bg-primary/60"
                initial={{ scale: 0 }}
                animate={index <= revealedIndex ? { scale: 1 } : {}}
                transition={{ delay: 0.1, duration: 0.2, type: "spring" }}
              />
              
              {/* Text */}
              <p className="text-lg md:text-xl font-hindi text-foreground leading-relaxed">
                {line}
              </p>
            </div>

            {/* Glow Effect on Reveal */}
            {index === revealedIndex && (
              <motion.div
                className="absolute -inset-4 rounded-lg bg-primary/10 -z-10"
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, 0.5, 0] }}
                transition={{ duration: 0.5 }}
              />
            )}
          </motion.div>
        ))}
      </div>

      {/* Emotional Pause */}
      {revealedIndex >= sacrifices.length - 1 && (
        <motion.div
          className="mt-16 text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
        >
          <p className="text-muted-foreground font-hindi text-sm">
            ...aur phir bhi usne kabhi kuch nahi maanga.
          </p>
        </motion.div>
      )}

      {/* Decorative Corner Elements */}
      <motion.div
        className="absolute bottom-10 left-6 text-primary/20"
        animate={{ opacity: [0.2, 0.4, 0.2] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        <svg width="40" height="40" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
        </svg>
      </motion.div>
    </section>
  );
};

export default SacrificesSection;