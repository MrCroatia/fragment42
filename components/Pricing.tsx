'use client';

import { motion } from 'framer-motion';

export default function Pricing() {
  const packages = [
    {
      name: 'Fragment Start',
      price: 'od 400 €',
      description: 'Idealno za obrtnike koji trebaju modernu digitalnu vizitku.',
      features: [
        'One-pager dizajn',
        'Kontakt forma',
        'Osnovni SEO',
        'Responzivno za mobitele',
      ],
      highlighted: false,
    },
    {
      name: 'Fragment Business',
      price: 'od 800 €',
      description: 'Sve što ozbiljna tvrtka treba za dominaciju na Googleu.',
      features: [
        'Do 5 podstranica',
        'Napredni SEO',
        'Blog sekcija',
        'CMS za samostalno uređivanje',
        'Povezivanje s Google My Business',
      ],
      highlighted: true,
    },
    {
      name: 'Fragment Commerce',
      price: 'Na upit',
      description: 'Moderan i brz webshop za prodaju proizvoda.',
      features: [
        'Kartično plaćanje',
        'Upravljanje zalihama',
        'Neograničen broj proizvoda',
      ],
      highlighted: false,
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
    <section id="cijene" className="py-24 px-4 sm:px-6 lg:px-8">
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
            Paketi prilagođeni vašem poslovanju.
          </h2>
        </motion.div>

        {/* Pricing Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch"
        >
          {packages.map((pkg, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className={`
                relative p-8 rounded-2xl border flex flex-col
                bg-[#FAFAFA] dark:bg-[#0A0A0A]
                hover:scale-[1.02] transition-all duration-300
                ${pkg.highlighted 
                  ? 'border-[#0A0A0A] dark:border-[#FAFAFA] shadow-xl' 
                  : 'border-black/5 dark:border-white/5'
                }
              `}
            >
              {pkg.highlighted && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-[#0A0A0A] dark:bg-[#FAFAFA] text-[#FAFAFA] dark:text-[#0A0A0A] text-sm font-semibold rounded-full">
                  Najpopularnije
                </div>
              )}
              
              <div className="mb-6">
                <h3 className="text-2xl font-bold tracking-tight mb-2">
                  {pkg.name}
                </h3>
                <p className="text-3xl font-bold mb-2">{pkg.price}</p>
                <p className="opacity-70 text-sm">{pkg.description}</p>
              </div>

              <ul className="space-y-3 mb-8 flex-1">
                {pkg.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-start">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#0A0A0A] dark:bg-[#FAFAFA] mt-2 mr-3 flex-shrink-0" />
                    <span className="opacity-80">{feature}</span>
                  </li>
                ))}
              </ul>

              <motion.a
                href="#kontakt"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`
                  block text-center py-3 px-6 rounded-full font-semibold transition-all
                  ${pkg.highlighted
                    ? 'bg-[#0A0A0A] dark:bg-[#FAFAFA] text-[#FAFAFA] dark:text-[#0A0A0A]'
                    : 'border-2 border-[#0A0A0A] dark:border-[#FAFAFA] hover:bg-[#0A0A0A] dark:hover:bg-[#FAFAFA] hover:text-[#FAFAFA] dark:hover:text-[#0A0A0A]'
                  }
                `}
              >
                Zatraži ponudu
              </motion.a>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
