import { motion } from 'motion/react';
import { 
  Award, 
  Users, 
  Camera, 
  Lightbulb, 
  Video, 
  Zap, 
  BookOpen, 
  IndianRupee,
  Clapperboard,
  Scissors
} from 'lucide-react';

const reasons = [
  { icon: Award, title: '10+ Years Experience', desc: 'A decade of mastering the art of wedding photography.' },
  { icon: Users, title: '1000+ Happy Clients', desc: 'Trusted by hundreds of couples to capture their big day.' },
  { icon: Camera, title: 'Professional Team', desc: 'Highly skilled photographers and cinematographers.' },
  { icon: Lightbulb, title: 'Creative Direction', desc: 'Unique concepts and artistic poses for every shoot.' },
  { icon: Scissors, title: 'Premium Editing', desc: 'Flawless retouching and color grading for a luxury feel.' },
  { icon: Video, title: 'Drone Photography', desc: 'Breathtaking aerial shots of your wedding venue.' },
  { icon: Clapperboard, title: 'Cinematic Wedding Films', desc: 'Movie-like storytelling of your special moments.' },
  { icon: Zap, title: 'Fast Delivery', desc: 'Timely delivery of your photos and videos.' },
  { icon: BookOpen, title: 'Luxury Albums', desc: 'Premium, custom-designed layflat wedding albums.' },
  { icon: IndianRupee, title: 'Affordable Packages', desc: 'Value-packed pricing without compromising quality.' },
];

export default function WhyChooseUs() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm font-bold uppercase tracking-widest text-gold mb-3"
          >
            Why Choose Us
          </motion.h2>
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-display text-4xl md:text-5xl font-bold text-charcoal leading-tight"
          >
            The Shiva Art Studio Difference
          </motion.h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
          {reasons.map((reason, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="p-6 rounded-2xl bg-cream border border-gold/10 hover:border-gold/30 hover:shadow-xl transition-all duration-300 group flex flex-col items-center text-center"
            >
              <div className="w-14 h-14 rounded-full bg-white flex items-center justify-center text-gold mb-4 group-hover:scale-110 transition-transform duration-300 shadow-sm">
                <reason.icon size={24} strokeWidth={1.5} />
              </div>
              <h4 className="font-semibold text-charcoal mb-2">{reason.title}</h4>
              <p className="text-sm text-charcoal/60 font-light">{reason.desc}</p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
