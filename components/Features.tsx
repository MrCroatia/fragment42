'use client';

import { motion } from 'framer-motion';
import { Zap, MapPin, Shield, Palette } from 'lucide-react';

export default function Features() {
  const features = [
    {
      icon: Zap,
      title: 'Munjevita brzina.',
      description: '100/100 na Google PageSpeedu. Vaši klijenti ne čekaju učitavanje, oni kupuju.',
      size: 'large',
    },
    {
      icon: MapPin,
      title: 'Lokalni SEO.',
      description: 'Optimizirano da vas pronađu na Googleu u Zagrebu i okolici.',
      size: 'small',
    },
    {
      icon: Shield,
      title: 'Nema BS pristupa.',
      description: 'Vi vodite svoj posao, mi brinemo o kodu i dizajnu. Sve je transparentno.',
      size: 'small',
    },
    {
      icon: Palette,
      title: 'Moderni dizajn.',
      description: 'Zaboravite zastarjele teme. Koristimo tehnologiju 2026. godine.',
      size: 'small',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
      },
    },
  };

  return (
    <section id="usluge" className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight mb-4">
            Zašto odabrati fragment42?
          </h2>
        </motion.div>

        {/* Bento Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 gap-4 auto-rows-fr"
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className={`
                p-8 rounded-2xl border border-black/5 dark:border-white/5
                bg-[#FAFAFA] dark:bg-[#0A0A0A]
                hover:scale-[1.02] hover:border-black/10 dark:hover:border-white/10
                transition-all duration-300
                ${feature.size === 'large' ? 'md:col-span-2' : ''}
              `}
            >
              <div className="mb-6">
                <feature.icon className="w-12 h-12" />
              </div>
              <h3 className="text-2xl font-bold mb-3 tracking-tight">
                {feature.title}
              </h3>
              <p className="opacity-70 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
