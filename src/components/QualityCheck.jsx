import { useState } from 'react';
import { motion } from 'framer-motion';

export default function QualityCheck() {
  const [selected, setSelected] = useState('cedar'); // 'summerhouse' or 'cedar'

  return (
    <section className="min-h-screen flex items-center justify-center px-4 py-20 relative z-10">
      <div className="max-w-4xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-4">
            Don't Build a Liability
          </h2>
        </motion.div>

        {/* Toggle */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="bg-gray-900 p-2 rounded-xl border border-gray-800 mb-8 flex gap-2"
        >
          <button
            onClick={() => setSelected('summerhouse')}
            className={`flex-1 py-4 px-6 rounded-lg font-bold transition-all ${
              selected === 'summerhouse'
                ? 'bg-red-500/20 text-red-400 border-2 border-red-500/50'
                : 'bg-gray-800 text-gray-400 border-2 border-transparent'
            }`}
          >
            Summerhouse (Cheap)
          </button>
          <button
            onClick={() => setSelected('cedar')}
            className={`flex-1 py-4 px-6 rounded-lg font-bold transition-all ${
              selected === 'cedar'
                ? 'bg-green-500/20 text-green-400 border-2 border-green-500/50'
                : 'bg-gray-800 text-gray-400 border-2 border-transparent'
            }`}
          >
            Cedar Spec (Asset)
          </button>
        </motion.div>

        {/* Content Card */}
        <motion.div
          key={selected}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-gray-900 p-8 rounded-xl shadow-lg border border-gray-800"
        >
          {/* Lifespan Bar Chart */}
          <div className="mb-8">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold text-white">Lifespan</h3>
              <span className={`text-2xl font-black ${selected === 'summerhouse' ? 'text-red-500' : 'text-green-400'}`}>
                {selected === 'summerhouse' ? '5 Years' : '50 Years'}
              </span>
            </div>
            <div className="relative h-12 bg-gray-800 rounded-lg overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: selected === 'summerhouse' ? '10%' : '100%' }}
                transition={{ duration: 1, ease: 'easeOut' }}
                className={`h-full ${
                  selected === 'summerhouse'
                    ? 'bg-gradient-to-r from-red-600 to-red-500'
                    : 'bg-gradient-to-r from-green-600 to-green-500'
                }`}
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <span className={`text-sm font-bold ${
                  selected === 'summerhouse' ? 'text-red-200' : 'text-green-200'
                }`}>
                  {selected === 'summerhouse' ? 'Rot Risk' : 'Mortgageable Asset'}
                </span>
              </div>
            </div>
          </div>

          {/* Checklist */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-white mb-4">Specifications</h3>
            
            {/* EPDM Rubber Roof */}
            <div className="flex items-center justify-between p-4 bg-gray-800 rounded-lg border border-gray-700">
              <span className="text-gray-300 font-medium">EPDM Rubber Roof</span>
              {selected === 'cedar' ? (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="w-8 h-8 bg-green-500/20 rounded-full flex items-center justify-center"
                >
                  <svg className="w-5 h-5 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                </motion.div>
              ) : (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="w-8 h-8 bg-red-500/20 rounded-full flex items-center justify-center"
                >
                  <svg className="w-5 h-5 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </motion.div>
              )}
            </div>

            {/* Vapour Control */}
            <div className="flex items-center justify-between p-4 bg-gray-800 rounded-lg border border-gray-700">
              <span className="text-gray-300 font-medium">Vapour Control</span>
              {selected === 'cedar' ? (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="w-8 h-8 bg-green-500/20 rounded-full flex items-center justify-center"
                >
                  <svg className="w-5 h-5 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                </motion.div>
              ) : (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="w-8 h-8 bg-red-500/20 rounded-full flex items-center justify-center"
                >
                  <svg className="w-5 h-5 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </motion.div>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

