import { motion } from 'framer-motion';
import { formatCurrency } from '../utils/calculations';

const priceCards = [
  {
    title: 'Executive Office',
    cost: 15000,
    valueAdded: 20000,
    description: 'Professional workspace solution',
  },
  {
    title: 'Garden Studio',
    cost: 22000,
    valueAdded: 30000,
    description: 'Versatile multi-purpose space',
  },
  {
    title: 'Luxury Annexe',
    cost: 35000,
    valueAdded: 60000,
    description: 'Premium living space addition',
  },
];

export default function PriceValueEstimator() {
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
            Price & Value Estimator
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {priceCards.map((card, index) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              className="bg-gray-900 p-8 rounded-xl shadow-lg border border-gray-800 cursor-pointer relative overflow-hidden group"
            >
              {/* Purple glow on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-purple-600/0 to-purple-800/0 group-hover:from-purple-600/20 group-hover:to-purple-800/20 transition-all duration-300 rounded-xl"></div>
              
              <div className="relative z-10">
                <h3 className="text-2xl font-bold text-white mb-2">{card.title}</h3>
                <p className="text-gray-400 mb-6">{card.description}</p>
                
                <div className="space-y-4">
                  <div className="bg-gray-800 p-4 rounded-lg border border-gray-700">
                    <div className="text-sm text-gray-400 mb-1">Cost</div>
                    <div className="text-2xl font-bold text-gray-300">
                      {formatCurrency(card.cost)}
                      {card.cost >= 35000 && <span className="text-lg">+</span>}
                    </div>
                  </div>
                  
                  <div className="bg-gradient-to-br from-green-500/20 to-green-600/20 p-4 rounded-lg border border-green-500/30">
                    <div className="text-sm text-gray-300 mb-1">Value Added</div>
                    <div className="text-2xl font-bold text-green-400">
                      +{formatCurrency(card.valueAdded)}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

