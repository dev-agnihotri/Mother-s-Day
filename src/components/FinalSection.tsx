import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

const FinalSection = () => {
  const [revealed, setRevealed] = useState(false);

  return (
    <section className="relative min-h-screen py-20 px-6 flex flex-col items-center justify-center bg-gradient-to-b from-secondary/20 to-background">
      {/* Section Title */}
      <motion.div
        className="text-center mb-12"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4 }}
      >
        <h2 className="text-xl md:text-2xl font-hindi text-muted-foreground leading-relaxed mb-2">
          Agar Maa yeh dekh rahi hoti...
        </h2>
        <p className="text-sm text-muted-foreground/70">
          (tap karein)
        </p>
      </motion.div>

      {/* Interactive Reveal Button */}
      <motion.button
        onClick={() => setRevealed(true)}
        className="relative group sparkle"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.3 }}
        disabled={revealed}
      >
        {/* Glowing Circle */}
        <div className={`
          w-48 h-48 rounded-full 
          bg-gradient-to-br from-primary via-warmth to-primary 
          flex items-center justify-center
          shadow-2xl
          transition-all duration-500
          ${revealed ? 'opacity-0 scale-0' : 'group-hover:shadow-primary group-hover:scale-110'}
        `}>
          {/* Heart Icon */}
          <motion.div
            className="text-white drop-shadow-2xl"
            animate={!revealed ? { scale: [1, 1.2, 1], rotate: [0, 10, -10, 0] } : {}}
            transition={{ repeat: Infinity, duration: 1.5 }}
          >
            <svg width="64" height="64" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          </motion.div>
        </div>

        {/* Sparkle Effects */}
        <motion.div
          className="absolute inset-0 pointer-events-none"
          animate={!revealed ? { rotate: 360 } : {}}
          transition={{ repeat: Infinity, duration: 15, ease: "linear" }}
        >
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 bg-primary/40 rounded-full"
              style={{
                left: `${50 + 45 * Math.cos((i * Math.PI * 2) / 6)}%`,
                top: `${50 + 45 * Math.sin((i * Math.PI * 2) / 6)}%`,
              }}
              animate={{ scale: [0.5, 1, 0.5], opacity: [0.3, 0.7, 0.3] }}
              transition={{ repeat: Infinity, duration: 1.5, delay: i * 0.2 }}
            />
          ))}
        </motion.div>
      </motion.button>

      {/* Revealed Message */}
      <AnimatePresence>
        {revealed && (
          <motion.div
            className="absolute inset-0 flex flex-col items-center justify-center bg-background/95 px-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            {/* Maa's Voice */}
            <motion.div
              className="text-center max-w-sm"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.5 }}
            >
              <motion.div
                className="mb-8 text-primary/60"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.5, duration: 0.3, type: "spring" }}
              >
                <svg width="48" height="48" viewBox="0 0 24 24" fill="currentColor" className="mx-auto">
                  <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                </svg>
              </motion.div>

              <motion.p
                className="text-2xl md:text-3xl font-handwritten text-foreground leading-relaxed mb-6"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.7, duration: 0.5 }}
              >
                "Tu bas khush reh beta...
                <br />
                <span className="text-primary">wahi kaafi hai.</span>"
              </motion.p>

              <motion.p
                className="text-muted-foreground font-hindi text-sm"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2, duration: 1 }}
              >
                — Maa
              </motion.p>
            </motion.div>

            {/* Floating Hearts */}
            {[...Array(5)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute text-primary/30"
                style={{
                  left: `${20 + i * 15}%`,
                  bottom: '20%',
                }}
                initial={{ y: 0, opacity: 0 }}
                animate={{ 
                  y: -100 - Math.random() * 100, 
                  opacity: [0, 0.5, 0],
                  x: Math.sin(i) * 20
                }}
                transition={{ 
                  delay: 1.5 + i * 0.3, 
                  duration: 3,
                  repeat: Infinity,
                  repeatDelay: 2
                }}
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                </svg>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Footer */}
      <motion.div
        className="absolute bottom-6 text-center"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 1, duration: 1 }}
      >
        <p className="text-xs text-muted-foreground/60 font-hindi">
          Made with ❤️ for every Maa
        </p>
      </motion.div>
    </section>
  );
};

export default FinalSection;