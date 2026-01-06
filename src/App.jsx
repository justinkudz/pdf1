import GridBackground from './components/GridBackground';
import AnimatedGradientBackground from './components/AnimatedGradientBackground';
import Hero from './components/Hero';
import DeadMoneyCalculator from './components/DeadMoneyCalculator';
import TaxLoopholeMatrix from './components/TaxLoopholeMatrix';
import QualityCheck from './components/QualityCheck';
import PriceValueEstimator from './components/PriceValueEstimator';
import CTA from './components/CTA';

function App() {
  return (
    <div className="min-h-screen relative">
      <GridBackground />
      <AnimatedGradientBackground />
      
      <div className="relative z-10">
        <Hero />
        <DeadMoneyCalculator />
        <TaxLoopholeMatrix />
        <QualityCheck />
        <PriceValueEstimator />
        
        {/* Add padding bottom to account for sticky CTA */}
        <div className="h-32"></div>
      </div>
      
      <CTA />
    </div>
  );
}

export default App;

