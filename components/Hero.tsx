'use client';

import { motion } from 'framer-motion';
import CalEmbedButton from './CalEmbedButton';

export default function Hero() {
  const words = ['Digitalni', 'rast', 'kreće', 'ovdje.'];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.3,
      },
    },
  };

  const wordVariants = {
    hidden: { 
      opacity: 0,
      y: 60,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
      },
    },
  };

  return (
    <section className="min-h-screen flex items-center justify-center pt-16 relative overflow-hidden">
      {/* Floating geometric fragments */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Large squares */}
        <motion.div
          animate={{
            y: [0, -40, 0],
            rotate: [0, 8, 0],
            scale: [1, 1.05, 1],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute top-1/4 left-1/4 w-40 h-40 border-2 border-black/15 dark:border-white/15 rotate-45"
        />
        <motion.div
          animate={{
            y: [0, 50, 0],
            rotate: [0, -8, 0],
            scale: [1, 1.05, 1],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: 1,
          }}
          className="absolute top-1/3 right-1/4 w-32 h-32 border-2 border-black/15 dark:border-white/15 rotate-12"
        />
        <motion.div
          animate={{
            y: [0, -35, 0],
            rotate: [0, 12, 0],
            scale: [1, 1.05, 1],
          }}
          transition={{
            duration: 7,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: 2,
          }}
          className="absolute bottom-1/3 left-1/3 w-24 h-24 border-2 border-black/15 dark:border-white/15 -rotate-12"
        />
        
        {/* Medium squares */}
        <motion.div
          animate={{
            x: [0, 30, 0],
            y: [0, -25, 0],
            rotate: [0, -10, 0],
          }}
          transition={{
            duration: 9,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: 0.5,
          }}
          className="absolute top-1/5 right-1/3 w-20 h-20 border-2 border-black/12 dark:border-white/12 rotate-45"
        />
        <motion.div
          animate={{
            x: [0, -25, 0],
            y: [0, 30, 0],
            rotate: [0, 15, 0],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: 1.5,
          }}
          className="absolute bottom-1/4 right-1/5 w-20 h-20 border-2 border-black/12 dark:border-white/12 rotate-30"
        />
        
        {/* Small squares */}
        <motion.div
          animate={{
            y: [0, -20, 0],
            rotate: [0, 20, 0],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: 0.8,
          }}
          className="absolute top-2/5 left-1/5 w-12 h-12 border-2 border-black/10 dark:border-white/10 rotate-45"
        />
        <motion.div
          animate={{
            y: [0, 25, 0],
            rotate: [0, -20, 0],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: 1.2,
          }}
          className="absolute top-3/5 right-1/6 w-12 h-12 border-2 border-black/10 dark:border-white/10 -rotate-30"
        />
        <motion.div
          animate={{
            x: [0, 20, 0],
            y: [0, -15, 0],
            rotate: [0, 25, 0],
          }}
          transition={{
            duration: 7,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: 2.5,
          }}
          className="absolute bottom-1/5 left-2/5 w-10 h-10 border-2 border-black/10 dark:border-white/10 rotate-15"
        />
        
        {/* Background blur circles */}
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.4, 0.6, 0.4],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute top-1/2 right-1/3 w-48 h-48 bg-black/8 dark:bg-white/8 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1, 1.15, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: 1,
          }}
          className="absolute bottom-1/3 left-1/4 w-36 h-36 bg-black/6 dark:bg-white/6 rounded-full blur-2xl"
        />
        <motion.div
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.35, 0.55, 0.35],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: 2,
          }}
          className="absolute top-1/4 right-1/5 w-32 h-32 bg-black/5 dark:bg-white/5 rounded-full blur-2xl"
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        {/* Kinetic Typography Heading */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="mb-8"
        >
          <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-tight" style={{ wordSpacing: '0.3em' }}>
            {words.map((word, index) => (
              <motion.span
                key={index}
                variants={wordVariants}
                className="inline-block mr-4 sm:mr-6 md:mr-8 last:mr-0"
              >
                {word}
              </motion.span>
            ))}
          </h1>
        </motion.div>

        {/* Subheading */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="text-lg sm:text-xl md:text-2xl max-w-3xl mx-auto mb-12 opacity-80 leading-relaxed"
        >
          Tvoj obrt zaslužuje web stranicu iz 2026. godine. Izrađujemo ultra-brze, moderne i SEO optimizirane web stranice za male poduzetnike u Zagrebu.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.5 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <motion.a
            href="#kontakt"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 bg-[#0A0A0A] dark:bg-[#FAFAFA] text-[#FAFAFA] dark:text-[#0A0A0A] rounded-full font-semibold text-lg transition-all hover:shadow-lg"
          >
            Zatraži ponudu
          </motion.a>
          <motion.a
            href="#cijene"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 border-2 border-[#0A0A0A] dark:border-[#FAFAFA] rounded-full font-semibold text-lg transition-all hover:bg-[#0A0A0A] dark:hover:bg-[#FAFAFA] hover:text-[#FAFAFA] dark:hover:text-[#0A0A0A]"
          >
            Pogledaj pakete
          </motion.a>
          <CalEmbedButton />
        </motion.div>
      </div>
    </section>
  );
}
