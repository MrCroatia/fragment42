'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar } from 'lucide-react';
import { useTheme } from 'next-themes';
import Cal from '@calcom/embed-react';

interface CalEmbedButtonProps {
  buttonText?: string;
  className?: string;
}

export default function CalEmbedButton({ 
  buttonText = 'Rezerviraj besplatne konzultacije',
  className = ''
}: CalEmbedButtonProps) {
  const [isOpen, setIsOpen] = useState(false);
  const { theme, systemTheme } = useTheme();
  const currentTheme = theme === 'system' ? systemTheme : theme;

  return (
    <>
      <motion.button
        onClick={() => setIsOpen(true)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className={`flex items-center gap-2 px-8 py-4 border-2 border-[#0A0A0A] dark:border-[#FAFAFA] rounded-full font-semibold text-lg transition-all hover:bg-[#0A0A0A] dark:hover:bg-[#FAFAFA] hover:text-[#FAFAFA] dark:hover:text-[#0A0A0A] hover:shadow-lg ${className}`}
      >
        <Calendar className="w-5 h-5" />
        {buttonText}
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/50 dark:bg-white/50 backdrop-blur-sm"
            onClick={() => setIsOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="relative w-full max-w-3xl h-[80vh] sm:h-[700px] bg-[#FAFAFA] dark:bg-[#0A0A0A] rounded-2xl shadow-2xl overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setIsOpen(false)}
                className="absolute top-4 right-4 z-10 p-2 rounded-full bg-black/5 dark:bg-white/5 hover:bg-black/10 dark:hover:bg-white/10 transition-colors"
              >
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
              <div className="w-full h-full">
                <Cal
                  calLink="https://www.cal.eu/petar-zlwruy/15min"
                  style={{ width: '100%', height: '100%', background: 'transparent' }}
                  config={{
                    theme: currentTheme === 'dark' ? 'dark' : 'light',
                  }}
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
