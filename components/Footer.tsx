'use client';

import { motion } from 'framer-motion';

export default function Footer() {
  return (
    <footer id="kontakt" className="py-24 px-4 sm:px-6 lg:px-8 border-t border-black/5 dark:border-white/5">
      <div className="max-w-7xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight mb-4">
            Spremni za idući korak?
          </h2>
          <p className="text-lg sm:text-xl opacity-70 max-w-2xl mx-auto leading-relaxed">
            Javite se i modernizirajte svoj digitalni identitet u 7 dana.
          </p>
        </motion.div>

        <motion.a
          href="mailto:hello@fragment42.hr"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="inline-block text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight hover:opacity-70 transition-opacity break-all"
        >
          hello@fragment42.hr
        </motion.a>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 pt-8 border-t border-black/5 dark:border-white/5"
        >
          <p className="text-sm opacity-50">
            © 2026 fragment42.hr - Web studio iz Zagreba.
          </p>
        </motion.div>
      </div>
    </footer>
  );
}
