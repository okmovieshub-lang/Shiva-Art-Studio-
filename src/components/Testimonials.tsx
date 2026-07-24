import { motion } from 'motion/react';
import { Star, Quote } from 'lucide-react';
import { Testimonial } from '../types';

const testimonials: Testimonial[] = [
  {
    id: '1',
    name: 'Priya & Rahul',
    role: 'Wedding Couple',
    rating: 5,
    content: 'Shiva Art Studio made our wedding day unforgettable. The cinematic film feels like a movie, and every photo belongs in a magazine. Highly recommend their professional team!',
  },
  {
    id: '2',
    name: 'Anjali Sharma',
    role: 'Bride',
    rating: 5,
    content: 'The level of dedication and creativity they brought to our pre-wedding shoot was exceptional. They made us feel so comfortable, and the final pictures are absolutely breathtaking.',
  },
  {
    id: '3',
    name: 'Vikram Singh',
    role: 'Groom',
    rating: 5,
    content: 'Choosing Shiva Art Studio was the best decision for our wedding. The luxury album is a piece of art. Timely delivery and a completely hassle-free experience.',
  },
  {
    id: '4',
    name: 'Neha & Amit',
    role: 'Wedding Couple',
    rating: 5,
    content: 'From the haldi ceremony to the reception, they captured every tiny detail beautifully. The team is friendly, professional, and incredibly talented.',
  },
];

export default function Testimonials() {
  return (
    <section className="py-24 bg-cream relative overflow-hidden">
      {/* Decorative quotes */}
      <div className="absolute top-20 left-10 text-gold/5 transform -rotate-12 pointer-events-none">
        <Quote size={200} />
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm font-bold uppercase tracking-widest text-gold mb-3"
          >
            Testimonials
          </motion.h2>
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-display text-4xl md:text-5xl font-bold text-charcoal leading-tight"
          >
            Client Love
          </motion.h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonials.map((t, index) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white p-8 rounded-2xl shadow-lg border border-gold/10 relative"
            >
              <div className="flex text-gold mb-6">
                {[...Array(t.rating)].map((_, i) => (
                  <Star key={i} size={18} fill="currentColor" />
                ))}
              </div>
              <p className="text-charcoal/80 text-lg font-light italic mb-8 relative z-10">
                "{t.content}"
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center text-gold font-bold text-xl font-display">
                  {t.name.charAt(0)}
                </div>
                <div>
                  <h5 className="font-bold text-charcoal">{t.name}</h5>
                  <span className="text-sm text-gold uppercase tracking-wider font-semibold">{t.role}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
