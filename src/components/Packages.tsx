import { motion } from 'motion/react';
import { PackageData } from '../types';
import { CheckCircle2 } from 'lucide-react';

const packages: PackageData[] = [
  {
    id: 'silver',
    name: 'Silver Package',
    features: [
      '1 Traditional Photographer',
      '1 Candid Photographer',
      '1 Traditional Videographer',
      'Soft Copies of all Photos',
      'Edited Highlight Video (3-5 mins)',
      '1 Standard Wedding Album (30 pages)',
      'Event Coverage up to 8 Hours'
    ]
  },
  {
    id: 'gold',
    name: 'Gold Package',
    isPopular: true,
    features: [
      '1 Traditional Photographer',
      '2 Candid Photographers',
      '1 Traditional Videographer',
      '1 Cinematic Videographer',
      'Drone Photography (Venue)',
      'Pre-Wedding Shoot (1 Day)',
      'Soft Copies & Color Graded Photos',
      'Cinematic Wedding Film (15-20 mins)',
      '2 Premium Layflat Albums (40 pages)',
      'Event Coverage up to 12 Hours'
    ]
  },
  {
    id: 'platinum',
    name: 'Platinum Package',
    features: [
      '2 Traditional Photographers',
      '2 Candid Photographers',
      '2 Cinematic Videographers',
      'Drone Photography & Videography',
      'Pre-Wedding Shoot (2 Days + Outfit)',
      'Same Day Edit Video',
      'Cinematic Wedding Film (25-30 mins)',
      'Instagram Reels (5 Videos)',
      '3 Luxury Canvera Albums (50 pages)',
      'Unlimited Coverage'
    ]
  }
];

export default function Packages() {
  return (
    <section id="packages" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm font-bold uppercase tracking-widest text-gold mb-3"
          >
            Packages
          </motion.h2>
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-display text-4xl md:text-5xl font-bold text-charcoal leading-tight mb-4"
          >
            Transparent Pricing, Premium Value
          </motion.h3>
          <p className="text-charcoal/60 font-light">Custom packages available upon consultation to perfectly match your specific requirements and events.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
          {packages.map((pkg, index) => (
            <motion.div
              key={pkg.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
              className={`relative rounded-3xl p-8 lg:p-10 transition-all duration-300 ${
                pkg.isPopular 
                  ? 'bg-charcoal text-white shadow-2xl scale-105 lg:scale-110 z-10 border border-gold/30' 
                  : 'bg-cream text-charcoal shadow-lg border border-gold/10 hover:border-gold/30'
              }`}
            >
              {pkg.isPopular && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-gold text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider shadow-md">
                  Most Popular
                </div>
              )}
              
              <div className="text-center mb-8 border-b border-gray-200/20 pb-8">
                <h4 className={`font-display text-3xl font-bold mb-2 ${pkg.isPopular ? 'text-gold' : 'text-charcoal'}`}>
                  {pkg.name}
                </h4>
                <p className={`text-sm ${pkg.isPopular ? 'text-white/60' : 'text-charcoal/60'}`}>
                  Comprehensive coverage for your special day
                </p>
              </div>

              <ul className="space-y-4 mb-10">
                {pkg.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle2 size={20} className={`shrink-0 mt-0.5 ${pkg.isPopular ? 'text-gold' : 'text-gold'}`} />
                    <span className={`font-light ${pkg.isPopular ? 'text-white/90' : 'text-charcoal/80'}`}>
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              <a 
                href="#contact"
                className={`block w-full text-center py-4 rounded-full font-bold transition-all duration-300 ${
                  pkg.isPopular
                    ? 'bg-gold text-white hover:bg-white hover:text-charcoal'
                    : 'bg-charcoal text-white hover:bg-gold'
                }`}
              >
                Inquire Pricing
              </a>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
