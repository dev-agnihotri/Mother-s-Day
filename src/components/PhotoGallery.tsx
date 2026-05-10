import { motion } from "framer-motion";
import maaHands from "@/assets/maa-hands.jpg";
import maaSmile from "@/assets/maa-smile.jpg";
import maaCooking from "@/assets/maa-cooking.jpg";

const photos = [
  {
    src: maaSmile,
    caption: "Woh muskaan jo har dard bhula de"
  },
  {
    src: maaHands,
    caption: "Woh haath jo hamesha thaam lete hain"
  },
  {
    src: maaCooking,
    caption: "Woh khana jisme pyaar ghula hota hai"
  }
];

const PhotoGallery = () => {
  return (
    <section className="relative py-20 px-4 bg-gradient-to-b from-secondary/30 via-primary/5 to-secondary/30 overflow-hidden">
      {/* Decorative Sparkles */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-primary rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              scale: [0, 1, 0],
              opacity: [0, 1, 0],
              rotate: [0, 180, 360],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: i * 0.3,
            }}
          />
        ))}
      </div>
      {/* Section Title */}
      <motion.div
        className="text-center mb-16"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4 }}
      >
        <motion.h2
          className="text-4xl md:text-5xl font-handwritten bg-gradient-to-r from-primary via-warmth to-primary bg-clip-text text-transparent mb-2 drop-shadow-lg"
          initial={{ scale: 0.9, rotate: -5 }}
          whileInView={{ scale: 1, rotate: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.3, delay: 0.1, type: "spring" }}
          animate={{ y: [0, -5, 0] }}
          style={{ WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}
        >
          ✨ Maa — bas Maa ❤️ ✨
        </motion.h2>
        <p className="text-muted-foreground font-hindi text-sm">
          Kuch lamhe jo yaad ban gaye
        </p>
      </motion.div>

      {/* Photo Grid */}
      <div className="max-w-lg mx-auto space-y-12">
        {photos.map((photo, index) => (
          <motion.div
            key={index}
            className="relative group sparkle"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
          >
            {/* Photo Frame */}
            <div className="relative overflow-hidden rounded-xl shadow-2xl hover:shadow-primary/50 transition-shadow duration-300">
              {/* Polaroid Style Border */}
              <div className="bg-paper p-3 pb-16 rounded-xl border-4 border-gradient-to-r from-primary/30 to-warmth/30">
                <motion.div
                  className="relative overflow-hidden rounded-lg aspect-[4/3]"
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.3 }}
                >
                  <motion.img
                    src={photo.src}
                    alt={photo.caption}
                    className="w-full h-full object-cover"
                    initial={{ scale: 1.1 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                  />
                  
                  {/* Soft Overlay on Hover */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  />
                </motion.div>

                {/* Caption - Handwritten Style */}
                <motion.p
                  className="absolute bottom-4 left-0 right-0 text-center font-handwritten text-lg text-ink px-4"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + index * 0.1, duration: 0.3 }}
                >
                  {photo.caption}
                </motion.p>
              </div>
            </div>

            {/* Decorative Tape */}
            <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 w-16 h-6 bg-primary/40 rounded-sm rotate-[-2deg] shadow-sm" />
          </motion.div>
        ))}
      </div>

      {/* Decorative Elements */}
      <motion.div
        className="absolute top-20 left-4 w-8 h-8 text-warmth/40"
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
      >
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
        </svg>
      </motion.div>

      <motion.div
        className="absolute bottom-20 right-4 w-6 h-6 text-primary/30"
        animate={{ y: [0, -10, 0] }}
        transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
      >
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
        </svg>
      </motion.div>
    </section>
  );
};

export default PhotoGallery;