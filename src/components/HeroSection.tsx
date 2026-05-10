import { motion } from "framer-motion";
import heroSunrise from "@/assets/hero-sunrise.jpg";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen w-full overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <motion.img
          src={heroSunrise}
          alt="Subah ki dhoop"
          className="h-full w-full object-cover"
          initial={{ scale: 1.1, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/30 to-background" />
      </div>

      {/* Light Rays Animation */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.5 }}
      >
        <div className="absolute top-0 left-1/4 w-32 h-full bg-gradient-to-b from-primary/20 to-transparent transform -skew-x-12 animate-light-ray" />
        <div className="absolute top-0 left-1/2 w-24 h-full bg-gradient-to-b from-warmth/15 to-transparent transform -skew-x-12 animate-light-ray" style={{ animationDelay: "1s" }} />
      </motion.div>

      {/* Floating Hearts */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-primary/30"
            initial={{ y: '100vh', x: `${Math.random() * 100}%`, scale: 0 }}
            animate={{
              y: '-10vh',
              scale: [0, 1, 1, 0],
              rotate: [0, 180, 360],
              opacity: [0, 0.6, 0.6, 0]
            }}
            transition={{
              duration: 8 + Math.random() * 4,
              repeat: Infinity,
              delay: i * 1.5,
              ease: "easeInOut"
            }}
            style={{ left: `${10 + i * 12}%` }}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          </motion.div>
        ))}
      </div>

      {/* Diya Glow Effect */}
      <motion.div
        className="absolute bottom-1/3 left-1/2 transform -translate-x-1/2 w-32 h-32 rounded-full diya-glow"
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.5, duration: 0.8, ease: "easeOut" }}
      >
        <div className="w-full h-full rounded-full bg-gradient-radial from-diya/40 via-primary/20 to-transparent animate-diya-flicker" />
      </motion.div>

      {/* Hook Text */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-6 text-center">
        <motion.div
          className="max-w-sm mx-auto"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.6, ease: "easeOut" }}
        >
          {/* Decorative Element */}
          <motion.div
            className="mb-6 text-primary/70"
            initial={{ scale: 0, rotate: -30 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ delay: 1, duration: 0.5, ease: "easeOut" }}
          >
            <svg className="w-12 h-12 mx-auto" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" opacity="0" />
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          </motion.div>

          {/* Main Hook Line */}
          <motion.h1
            className="text-2xl md:text-3xl font-hindi font-medium leading-relaxed text-black text-warm-shadow"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 0.5 }}
          >
            <span className="block mb-2 text-black text-lg">❝</span>
            <span className="text-black">Usne kabhi bola nahi</span>
            <br />
            <span className="text-black font-semibold">'main thak gayi hoon'</span>
            <br />
            <span className="text-black">…par woh thi.</span>
            <span className="block mt-2 text-black text-lg">❞</span>
          </motion.h1>
        </motion.div>

        {/* Scroll Button */}
        <motion.button
          onClick={() => window.scrollTo({ top: window.innerHeight, behavior: 'smooth' })}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-primary via-warmth to-primary hover:shadow-2xl text-white font-semibold transition-all duration-300 cursor-pointer border-2 border-white/50 shadow-lg"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.5, duration: 0.5 }}
          whileHover={{ scale: 1.1, rotate: [0, -2, 2, 0] }}
          whileTap={{ scale: 0.9 }}
        >
          <motion.span
            className="text-base font-hindi font-semibold"
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ repeat: Infinity, duration: 2 }}
          >
            ❤️ Aage Badhein ❤️
          </motion.span>
          <motion.svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            animate={{ y: [0, 5, 0] }}
            transition={{ repeat: Infinity, duration: 1.2, ease: "easeInOut" }}
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </motion.svg>
        </motion.button>
      </div>
    </section>
  );
};

export default HeroSection;