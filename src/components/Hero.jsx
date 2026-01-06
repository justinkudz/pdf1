import { motion } from 'framer-motion';
import AnimatedGradientText from './AnimatedGradientText';
import ShootingStarLine from './ShootingStarLine';

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center px-4 py-20 relative z-10">
      <div className="max-w-5xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <ShootingStarLine className="mb-8" delay={0.3} />
          
          <h1 className="text-6xl md:text-7xl lg:text-8xl font-black text-white mb-6 leading-tight">
            The 20% Rule.
          </h1>
          
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-8">
            <AnimatedGradientText>
              Why Moving House in 2026 is a Financial Mistake.
            </AnimatedGradientText>
          </h2>
          
          {/* Large glowing 20% statistic card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="inline-block mb-8"
          >
            <div 
              className="bg-gradient-to-br from-purple-600/20 to-purple-800/20 border-2 border-purple-600/50 rounded-2xl p-8 md:p-12 shadow-2xl"
              style={{
                boxShadow: '0 0 40px rgba(107, 92, 231, 0.5), 0 0 80px rgba(107, 92, 231, 0.3)',
              }}
            >
              <div className="text-8xl md:text-9xl font-black text-purple-400 mb-2">
                20%
              </div>
              <div className="text-xl md:text-2xl text-gray-300 font-semibold">
                Property Value Increase
              </div>
            </div>
          </motion.div>
          
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto leading-relaxed"
          >
            A Garden Annexe adds <span className="text-purple-400 font-bold">20-30%</span> to your property value. 
            A standard extension adds only <span className="text-gray-500">10%</span>.
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}

