/**
 * Format currency to GBP format
 */
export function formatCurrency(amount) {
  return new Intl.NumberFormat('en-GB', {
    style: 'currency',
    currency: 'GBP',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

/**
 * Calculate LBTT (Land and Buildings Transaction Tax) for Scotland
 * Based on 2026 Scottish tax bands:
 * - 0% on first £145,000
 * - 2% on £145,001 to £250,000
 * - 5% on £250,001 to £325,000
 * - 10% on amount over £325,000
 */
export function calculateLBTT(price) {
  if (price <= 145000) {
    return 0;
  }
  
  let tax = 0;
  
  if (price > 145000) {
    const taxableAmount = Math.min(price, 250000) - 145000;
    tax += taxableAmount * 0.02;
  }
  
  if (price > 250000) {
    const taxableAmount = Math.min(price, 325000) - 250000;
    tax += taxableAmount * 0.05;
  }
  
  if (price > 325000) {
    const taxableAmount = price - 325000;
    tax += taxableAmount * 0.10;
  }
  
  return Math.round(tax);
}

/**
 * Calculate total "dead money" when moving house
 * Includes: Estate Agent Fees (1.5%), LBTT, Legal/Moving Fees (£4,000)
 */
export function calculateDeadMoney(housePrice) {
  const estateAgentFees = housePrice * 0.015; // 1.5%
  const lbtt = calculateLBTT(housePrice);
  const legalMovingFees = 4000; // Fixed
  
  return {
    estateAgentFees: Math.round(estateAgentFees),
    lbtt,
    legalMovingFees,
    total: Math.round(estateAgentFees + lbtt + legalMovingFees),
  };
}

