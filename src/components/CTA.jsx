import { motion } from 'framer-motion';

export default function CTA() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="fixed bottom-0 left-0 right-0 z-50 bg-gray-900/95 backdrop-blur-md border-t border-gray-800 shadow-2xl"
    >
      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-center md:text-left">
            <p className="text-xl md:text-2xl font-bold text-white">
              Stop Guessing. Get a Strategy Call.
            </p>
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="animated-gradient-button text-white font-bold py-4 px-8 rounded-xl text-lg md:text-xl transition-all"
          >
            Book Site Survey
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}

