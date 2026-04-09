'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, ArrowRight, ArrowLeft } from 'lucide-react';
import CalEmbedButton from './CalEmbedButton';

export default function Footer() {
  const [formStep, setFormStep] = useState(0);
  const [formData, setFormData] = useState({
    projectType: '',
    existingWebsite: '',
    email: '',
    phone: '',
  });

  const projectTypes = ['Web vizitka', 'Kompletna stranica', 'Webshop'];
  const existingOptions = ['Da', 'Ne'];

  const handleNext = () => {
    if (formStep < 2) setFormStep(formStep + 1);
  };

  const handleBack = () => {
    if (formStep > 0) setFormStep(formStep - 1);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log('Form submitted:', formData);
    // Reset form
    setFormStep(0);
    setFormData({ projectType: '', existingWebsite: '', email: '', phone: '' });
  };

  return (
    <footer id="kontakt" className="py-24 px-4 sm:px-6 lg:px-8 border-t border-black/5 dark:border-white/5">
      <div className="max-w-7xl mx-auto">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight mb-4">
            Spremni za idući korak?
          </h2>
          <p className="text-lg sm:text-xl opacity-70 max-w-2xl mx-auto leading-relaxed">
            Javite se i modernizirajte svoj digitalni identitet u 7 dana.
          </p>
        </motion.div>

        {/* Massive Contact Typography */}
        <div className="text-center mb-16">
          <motion.a
            href="mailto:fragment42design@gmail.com"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="block text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight hover:opacity-70 transition-all break-all mb-8"
          >
            fragment42design@gmail.com
          </motion.a>
          
          <motion.a
            href="tel:+385981921895"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="block text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight hover:opacity-70 transition-all"
          >
            +385 98 192 1895
          </motion.a>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
          <motion.a
            href="https://wa.me/385981921895"
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-2 px-8 py-4 bg-[#25D366] text-white rounded-full font-semibold text-lg transition-all hover:shadow-lg"
          >
            <MessageCircle className="w-5 h-5" />
            Brzi upit putem WhatsAppa
          </motion.a>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            <CalEmbedButton />
          </motion.div>
        </div>

        {/* Multi-step Project Estimator Form */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="max-w-2xl mx-auto"
        >
          <div className="p-8 rounded-2xl border border-black/5 dark:border-white/5 bg-[#FAFAFA] dark:bg-[#0A0A0A]">
            <h3 className="text-2xl font-bold tracking-tight mb-6 text-center">
              Brza procjena projekta
            </h3>
            
            <form onSubmit={handleSubmit}>
              <AnimatePresence mode="wait">
                {/* Step 1: Project Type */}
                {formStep === 0 && (
                  <motion.div
                    key="step1"
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -50 }}
                    transition={{ duration: 0.3 }}
                  >
                    <p className="text-lg mb-6 text-center">Što trebate?</p>
                    <div className="grid grid-cols-1 gap-4">
                      {projectTypes.map((type) => (
                        <motion.button
                          key={type}
                          type="button"
                          onClick={() => setFormData({ ...formData, projectType: type })}
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          className={`p-4 rounded-xl border-2 transition-all text-left ${
                            formData.projectType === type
                              ? 'border-[#0A0A0A] dark:border-[#FAFAFA] bg-[#0A0A0A]/5 dark:bg-[#FAFAFA]/5'
                              : 'border-black/10 dark:border-white/10 hover:border-black/20 dark:hover:border-white/20'
                          }`}
                        >
                          {type}
                        </motion.button>
                      ))}
                    </div>
                  </motion.div>
                )}

                {/* Step 2: Existing Website */}
                {formStep === 1 && (
                  <motion.div
                    key="step2"
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -50 }}
                    transition={{ duration: 0.3 }}
                  >
                    <p className="text-lg mb-6 text-center">Imate li već postojeći web?</p>
                    <div className="grid grid-cols-2 gap-4">
                      {existingOptions.map((option) => (
                        <motion.button
                          key={option}
                          type="button"
                          onClick={() => setFormData({ ...formData, existingWebsite: option })}
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          className={`p-4 rounded-xl border-2 transition-all ${
                            formData.existingWebsite === option
                              ? 'border-[#0A0A0A] dark:border-[#FAFAFA] bg-[#0A0A0A]/5 dark:bg-[#FAFAFA]/5'
                              : 'border-black/10 dark:border-white/10 hover:border-black/20 dark:hover:border-white/20'
                          }`}
                        >
                          {option}
                        </motion.button>
                      ))}
                    </div>
                  </motion.div>
                )}

                {/* Step 3: Contact Info */}
                {formStep === 2 && (
                  <motion.div
                    key="step3"
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -50 }}
                    transition={{ duration: 0.3 }}
                  >
                    <p className="text-lg mb-6 text-center">Gdje da pošaljemo ponudu?</p>
                    <div className="space-y-4">
                      <input
                        type="email"
                        placeholder="Email adresa"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full p-4 rounded-xl border-2 border-black/10 dark:border-white/10 bg-transparent focus:border-[#0A0A0A] dark:focus:border-[#FAFAFA] outline-none transition-all"
                        required
                      />
                      <input
                        type="tel"
                        placeholder="Broj telefona"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full p-4 rounded-xl border-2 border-black/10 dark:border-white/10 bg-transparent focus:border-[#0A0A0A] dark:focus:border-[#FAFAFA] outline-none transition-all"
                      />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Navigation Buttons */}
              <div className="flex justify-between mt-8">
                {formStep > 0 && (
                  <motion.button
                    type="button"
                    onClick={handleBack}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex items-center gap-2 px-6 py-3 border-2 border-black/10 dark:border-white/10 rounded-full transition-all hover:border-black/20 dark:hover:border-white/20"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    Natrag
                  </motion.button>
                )}
                
                {formStep < 2 ? (
                  <motion.button
                    type="button"
                    onClick={handleNext}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className={`flex items-center gap-2 px-6 py-3 bg-[#0A0A0A] dark:bg-[#FAFAFA] text-[#FAFAFA] dark:text-[#0A0A0A] rounded-full transition-all ml-auto ${
                      formStep === 0 ? 'ml-auto' : ''
                    }`}
                    disabled={formStep === 0 && !formData.projectType}
                  >
                    Dalje
                    <ArrowRight className="w-4 h-4" />
                  </motion.button>
                ) : (
                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex items-center gap-2 px-6 py-3 bg-[#0A0A0A] dark:bg-[#FAFAFA] text-[#FAFAFA] dark:text-[#0A0A0A] rounded-full transition-all ml-auto"
                    disabled={!formData.email || !formData.phone}
                  >
                    Zatraži ponudu
                    <ArrowRight className="w-4 h-4" />
                  </motion.button>
                )}
              </div>
            </form>
          </div>
        </motion.div>

        {/* Copyright */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-16 pt-8 border-t border-black/5 dark:border-white/5 text-center"
        >
          <p className="text-sm opacity-50">
            © 2026 fragment42.hr - Web studio iz Zagreba.
          </p>
        </motion.div>
      </div>
    </footer>
  );
}
