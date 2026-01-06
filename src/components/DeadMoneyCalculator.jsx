import { useState } from 'react';
import { motion } from 'framer-motion';
import { calculateDeadMoney, formatCurrency } from '../utils/calculations';

export default function DeadMoneyCalculator() {
  const [housePrice, setHousePrice] = useState(550000);
  const deadMoney = calculateDeadMoney(housePrice);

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
            The "Dead Money" Calculator
          </h2>
          <p className="text-xl text-gray-400">
            See how much money you burn by moving house
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="bg-gray-900 p-8 rounded-xl shadow-lg border border-gray-800"
        >
          <div className="mb-8">
            <div className="flex justify-between items-center mb-4">
              <label className="text-xl font-bold text-white">
                Target House Price
              </label>
              <span className="text-3xl font-black text-purple-400 calculation-display">
                {formatCurrency(housePrice)}
              </span>
            </div>
            <input
              type="range"
              min={200000}
              max={800000}
              step={10000}
              value={housePrice}
              onChange={(e) => setHousePrice(parseFloat(e.target.value))}
              className="slider"
            />
            <div className="flex justify-between text-sm text-gray-500 mt-2">
              <span>{formatCurrency(200000)}</span>
              <span>{formatCurrency(800000)}</span>
            </div>
          </div>

          {/* Breakdown */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            <div className="bg-gray-800 p-4 rounded-lg border border-gray-700">
              <div className="text-sm text-gray-400 mb-1">Estate Agent Fees</div>
              <div className="text-xl font-bold text-gray-300">
                {formatCurrency(deadMoney.estateAgentFees)}
              </div>
              <div className="text-xs text-gray-500 mt-1">1.5% of price</div>
            </div>
            <div className="bg-gray-800 p-4 rounded-lg border border-gray-700">
              <div className="text-sm text-gray-400 mb-1">LBTT (Tax)</div>
              <div className="text-xl font-bold text-gray-300">
                {formatCurrency(deadMoney.lbtt)}
              </div>
              <div className="text-xs text-gray-500 mt-1">Scottish bands</div>
            </div>
            <div className="bg-gray-800 p-4 rounded-lg border border-gray-700">
              <div className="text-sm text-gray-400 mb-1">Legal/Moving Fees</div>
              <div className="text-xl font-bold text-gray-300">
                {formatCurrency(deadMoney.legalMovingFees)}
              </div>
              <div className="text-xs text-gray-500 mt-1">Fixed cost</div>
            </div>
          </div>

          {/* Total Dead Money - Large Red Counter */}
          <motion.div
            key={deadMoney.total}
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.3 }}
            className="text-center"
          >
            <div className="text-sm text-gray-400 mb-2 font-semibold uppercase tracking-wider">
              Total Dead Money
            </div>
            <div 
              className="text-6xl md:text-7xl font-black text-red-500 calculation-display mb-2"
              style={{
                textShadow: '0 0 20px rgba(239, 68, 68, 0.8), 0 0 40px rgba(239, 68, 68, 0.5)',
              }}
            >
              {formatCurrency(deadMoney.total)}
            </div>
            <p className="text-lg text-gray-400">
              You will lose {formatCurrency(deadMoney.total)} just to get the keys.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

