import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import paperTexture from "@/assets/paper-texture.jpg";

const letterContent = [
  "Maa,",
  "",
  "Pata nahi kaise likhuun yeh sab...",
  "Tere saath itna waqt guzra,",
  "Par kabhi bola nahi — shukriya.",
  "",
  "Tu subah uthti thi, sabse pehle.",
  "Raat ko soti thi, sabse baad mein.",
  "Beech mein... sirf hum the, teri priority.",
  "",
  "Teri chai mein woh pyaar tha,",
  "Jo duniya ki kisi recipe mein nahi.",
  "Tere haathon ki roti mein woh ghar tha,",
  "Jo kahin aur nahi milta.",
  "",
  "Main jaanta/jaanti hoon...",
  "Tune apni khwahishein chhod di,",
  "Taaki meri puri ho sakein.",
  "",
  "Yeh letter chhota hai,",
  "Par dil bada hai — sirf tere liye.",
  "",
  "— Tera bachcha ❤️"
];

const LetterSection = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });
  const [visibleLines, setVisibleLines] = useState<number>(0);

  useEffect(() => {
    if (isInView) {
      const interval = setInterval(() => {
        setVisibleLines((prev) => {
          if (prev >= letterContent.length) {
            clearInterval(interval);
            return prev;
          }
          return prev + 1;
        });
      }, 150);

      return () => clearInterval(interval);
    }
  }, [isInView]);

  return (
    <section className="relative min-h-screen py-16 px-4 bg-gradient-to-br from-primary/10 via-warmth/20 to-secondary/30" ref={containerRef}>
      {/* Section Title */}
      <motion.div
        className="text-center mb-12"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4 }}
      >
        <h2 className="text-xl font-hindi text-muted-foreground">
          Maa ke liye ek chhoti si chitthi...
        </h2>
      </motion.div>

      {/* Letter Card */}
      <motion.div
        className="relative max-w-md mx-auto"
        initial={{ opacity: 0, rotateX: 10 }}
        whileInView={{ opacity: 1, rotateX: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4, delay: 0.1 }}
      >
        {/* Paper Background */}
        <div className="relative rounded-lg overflow-hidden shadow-2xl">
          <img
            src={paperTexture}
            alt=""
            className="absolute inset-0 w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-paper/90" />
          
          {/* Letter Content */}
          <div className="relative p-8 md:p-10">
            {/* Decorative Corner */}
            <div className="absolute top-4 right-4 w-16 h-16">
              <motion.div
                className="w-full h-full"
                animate={{ rotate: [0, 5, -5, 0] }}
                transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              >
                <svg viewBox="0 0 100 100" className="w-full h-full text-primary/30">
                  <path
                    d="M50 0 C55 30, 70 45, 100 50 C70 55, 55 70, 50 100 C45 70, 30 55, 0 50 C30 45, 45 30, 50 0"
                    fill="currentColor"
                  />
                </svg>
              </motion.div>
            </div>

            {/* Letter Lines */}
            <div className="space-y-3 font-handwritten text-lg md:text-xl text-ink leading-relaxed">
              {letterContent.map((line, index) => (
                <motion.p
                  key={index}
                  className={`${line === "" ? "h-4" : ""} ${index === 0 ? "text-2xl font-semibold text-primary" : ""}`}
                  initial={{ opacity: 0, x: -20 }}
                  animate={index < visibleLines ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                >
                  {line}
                </motion.p>
              ))}
            </div>

            {/* Writing Cursor */}
            {visibleLines < letterContent.length && isInView && (
              <motion.span
                className="inline-block w-0.5 h-6 bg-ink ml-1 animate-blink"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              />
            )}
          </div>

          {/* Paper Edge Effect */}
          <div className="absolute bottom-0 left-0 right-0 h-8 bg-gradient-to-t from-accent/20 to-transparent" />
        </div>

        {/* Decorative Marigold */}
        <motion.div
          className="absolute -bottom-6 -right-4 w-20 h-20 text-primary"
          initial={{ scale: 0, rotate: -30 }}
          whileInView={{ scale: 1, rotate: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 1, type: "spring" }}
        >
          <svg viewBox="0 0 100 100" fill="currentColor" className="drop-shadow-lg">
            <circle cx="50" cy="50" r="15" className="text-diya" fill="currentColor" />
            {[...Array(12)].map((_, i) => (
              <ellipse
                key={i}
                cx="50"
                cy="20"
                rx="12"
                ry="20"
                fill="currentColor"
                opacity={0.9 - i * 0.02}
                transform={`rotate(${i * 30} 50 50)`}
              />
            ))}
          </svg>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default LetterSection;