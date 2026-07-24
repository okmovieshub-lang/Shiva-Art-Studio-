import { motion } from 'motion/react';
import { CalendarHeart, MessageCircleHeart, Camera, PenTool, Image as ImageIcon } from 'lucide-react';

const steps = [
  { id: '01', icon: MessageCircleHeart, title: 'Book Consultation', desc: 'Reach out to us and share your vision, dates, and requirements.' },
  { id: '02', icon: CalendarHeart, title: 'Plan Your Shoot', desc: 'We collaborate to plan locations, outfits, and event timelines.' },
  { id: '03', icon: Camera, title: 'Photography & Cinematography', desc: 'We capture your special days with absolute professionalism and creativity.' },
  { id: '04', icon: PenTool, title: 'Professional Editing', desc: 'Our team meticulously edits and color grades every selected moment.' },
  { id: '05', icon: ImageIcon, title: 'Album & Final Delivery', desc: 'Receive your premium albums, cinematic films, and high-res photos.' },
];

export default function Process() {
  return (
    <section className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm font-bold uppercase tracking-widest text-gold mb-3"
          >
            How It Works
          </motion.h2>
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-display text-4xl md:text-5xl font-bold text-charcoal leading-tight"
          >
            Our Simple Process
          </motion.h3>
        </div>

        <div className="relative">
          {/* Connecting Line (Desktop) */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-gold/30 to-transparent -translate-y-1/2 z-0" />
          
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-10">
            {steps.map((step, index) => (
              <motion.div
                key={step.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                className="relative z-10 flex flex-col items-center text-center"
              >
                <div className="w-20 h-20 rounded-full bg-cream border-4 border-white shadow-xl flex items-center justify-center text-gold mb-6 relative group">
                  <step.icon size={32} strokeWidth={1.5} className="group-hover:scale-110 transition-transform duration-300" />
                  <div className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-charcoal text-white text-xs font-bold flex items-center justify-center">
                    {step.id}
                  </div>
                </div>
                <h4 className="font-semibold text-lg text-charcoal mb-3">{step.title}</h4>
                <p className="text-sm text-charcoal/60 font-light">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
