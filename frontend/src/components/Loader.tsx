import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RiLeafLine } from 'react-icons/ri';

export default function Loader() {
  const messages = [
    'Analyzing plant image...',
    'Detecting disease patterns...',
    'Processing with AI...',
  ];

  const [currentMsg, setCurrentMsg] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentMsg((prev) => (prev + 1) % messages.length);
    }, 2500);
    return () => clearInterval(interval);
  }, [messages.length]);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="flex flex-col items-center justify-center py-16 px-8"
    >
      {/* Scanning animation */}
      <div className="relative w-28 h-28 mb-8">
        {/* Outer pulsing ring */}
        <motion.div
          animate={{
            scale: [1, 1.4, 1],
            opacity: [0.3, 0, 0.3],
          }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute inset-0 rounded-full border-2 border-primary-400"
        />
        {/* Middle pulsing ring */}
        <motion.div
          animate={{
            scale: [1, 1.25, 1],
            opacity: [0.5, 0, 0.5],
          }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut', delay: 0.3 }}
          className="absolute inset-2 rounded-full border-2 border-primary-500"
        />
        {/* Inner circle */}
        <div className="absolute inset-4 rounded-full gradient-bg flex items-center justify-center shadow-glow-lg animate-pulse-glow">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
          >
            <RiLeafLine className="h-10 w-10 text-white" />
          </motion.div>
        </div>
        {/* Scan line */}
        <motion.div
          animate={{ top: ['0%', '100%', '0%'] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-primary-400 to-transparent"
          style={{ position: 'absolute' }}
        />
      </div>

      {/* Animated text — one message at a time */}
      <div className="text-center">
        <motion.p
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="text-lg font-semibold gradient-text mb-3"
        >
          AI Analysis in Progress
        </motion.p>
        <div className="h-6 flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.p
              key={currentMsg}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3 }}
              className="text-sm text-gray-500"
            >
              {messages[currentMsg]}
            </motion.p>
          </AnimatePresence>
        </div>
      </div>

      {/* Progress dots */}
      <div className="flex space-x-2 mt-6">
        {[0, 1, 2].map((i) => (
          <motion.div
            key={i}
            animate={{
              scale: [1, 1.3, 1],
              backgroundColor: ['#86efac', '#16a34a', '#86efac'],
            }}
            transition={{
              duration: 1,
              repeat: Infinity,
              delay: i * 0.2,
            }}
            className="w-2.5 h-2.5 rounded-full bg-primary-300"
          />
        ))}
      </div>
    </motion.div>
  );
}

