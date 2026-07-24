import { motion } from 'motion/react';
import { Service } from '../types';

const servicesList: string[] = [
  'Wedding Photography',
  'Wedding Cinematography',
  'Pre Wedding Shoot',
  'Engagement Photography',
  'Haldi Photography',
  'Mehendi Photography',
  'Sangeet Coverage',
  'Reception Photography',
  'Maternity Photography',
  'Baby Shoot',
  'Family Portraits',
  'Drone Photography',
  'Wedding Albums',
  'Instagram Reels',
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-charcoal text-white relative overflow-hidden">
      {/* Decorative bg */}
      <div className="absolute top-0 right-0 -mt-20 -mr-20 w-[500px] h-[500px] bg-gold/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 -mb-20 -ml-20 w-[400px] h-[400px] bg-rose/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="sticky top-32"
            >
              <h2 className="text-sm font-bold uppercase tracking-widest text-gold mb-3">Our Services</h2>
              <h3 className="font-display text-4xl md:text-5xl font-bold mb-6 leading-tight">
                Comprehensive Photography Solutions
              </h3>
              <p className="text-white/70 font-light text-lg mb-8">
                From pre-wedding butterflies to the grand reception, we cover every aspect of your celebration with cinematic flair and editorial precision.
              </p>
              <a 
                href="#contact"
                className="inline-flex items-center justify-center px-8 py-4 bg-white text-charcoal hover:bg-gold hover:text-white rounded-full font-semibold transition-colors duration-300 shadow-lg"
              >
                Inquire Now
              </a>
            </motion.div>
          </div>

          <div className="lg:col-span-7">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {servicesList.map((service, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                  className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm hover:bg-white/10 hover:border-gold/50 transition-all duration-300 flex items-center group cursor-pointer"
                >
                  <div className="w-2 h-2 rounded-full bg-gold mr-4 group-hover:scale-150 transition-transform" />
                  <span className="font-medium text-white/90 group-hover:text-gold transition-colors">{service}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
