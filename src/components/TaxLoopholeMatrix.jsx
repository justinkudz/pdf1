import { motion } from 'framer-motion';
import AnimatedGradientText from './AnimatedGradientText';
import { formatCurrency } from '../utils/calculations';

export default function TaxLoopholeMatrix() {
  return (
    <section className="min-h-screen flex items-center justify-center px-4 py-20 relative z-10">
      <div className="max-w-6xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-4">
            The <AnimatedGradientText>8% Loophole</AnimatedGradientText>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Card A - The Mistake */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="bg-gray-900 p-8 rounded-xl shadow-lg border-2 border-red-500/30 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-red-500/10 rounded-full blur-3xl"></div>
            <div className="relative z-10">
              <div className="flex items-center justify-center mb-6">
                <div className="w-16 h-16 bg-red-500/20 rounded-full flex items-center justify-center">
                  <svg className="w-10 h-10 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                  </svg>
                </div>
              </div>
              <h3 className="text-2xl font-bold text-white mb-4 text-center">
                Buying a 2nd Flat
              </h3>
              <div className="text-center mb-6">
                <div className="text-4xl font-black text-gray-300 mb-2">
                  {formatCurrency(200000)}
                </div>
                <div className="text-sm text-gray-500">Purchase Price</div>
              </div>
              <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-4 text-center">
                <div className="text-sm text-gray-400 mb-1">Tax (LBTT + ADS)</div>
                <div 
                  className="text-3xl font-black text-red-500"
                  style={{
                    textShadow: '0 0 10px rgba(239, 68, 68, 0.6)',
                  }}
                >
                  {formatCurrency(17100)}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Card B - The Cedar Strategy */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="bg-gray-900 p-8 rounded-xl shadow-lg border-2 border-green-500/30 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-green-500/10 rounded-full blur-3xl"></div>
            <div className="relative z-10">
              <div className="flex items-center justify-center mb-6">
                <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center">
                  <svg className="w-10 h-10 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
              </div>
              <h3 className="text-2xl font-bold text-white mb-4 text-center">
                Building an Annexe
              </h3>
              <div className="text-center mb-6">
                <div className="text-4xl font-black text-gray-300 mb-2">
                  {formatCurrency(90000)}
                </div>
                <div className="text-sm text-gray-500">Build Cost</div>
              </div>
              <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-4 text-center">
                <div className="text-sm text-gray-400 mb-1">Tax</div>
                <div 
                  className="text-3xl font-black text-green-400"
                  style={{
                    textShadow: '0 0 20px rgba(74, 222, 128, 0.8), 0 0 40px rgba(74, 222, 128, 0.5)',
                  }}
                >
                  {formatCurrency(0)}
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-8 text-center"
        >
          <p className="text-xl md:text-2xl text-gray-300">
            Save <span className="text-green-400 font-bold">{formatCurrency(17100)}</span> in taxes immediately by building on your own land.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

