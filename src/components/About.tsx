import { motion } from 'motion/react';

export default function About() {
  return (
    <section id="about" className="py-24 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Images Grid */}
          <div className="relative">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="grid grid-cols-2 gap-4"
            >
              <img 
                src="https://images.unsplash.com/photo-1606800052052-a08af7148866?q=80&w=2940&auto=format&fit=crop" 
                alt="Wedding Couple Ceremony" 
                className="rounded-2xl shadow-xl w-full h-[300px] object-cover mt-12"
              />
              <img 
                src="https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=2940&auto=format&fit=crop" 
                alt="Wedding Rings" 
                className="rounded-2xl shadow-xl w-full h-[300px] object-cover"
              />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white p-6 rounded-full shadow-2xl z-10 border border-cream">
                <div className="text-center">
                  <div className="text-4xl font-display font-bold text-gold mb-1">10+</div>
                  <div className="text-xs font-bold uppercase tracking-wider text-charcoal/60">Years<br/>Experience</div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h2 className="text-sm font-bold uppercase tracking-widest text-gold mb-3">About Us</h2>
            <h3 className="font-display text-4xl md:text-5xl font-bold text-charcoal mb-6 leading-tight">
              Capturing love stories with elegance and perfection.
            </h3>
            
            <div className="space-y-6 text-charcoal/70 text-lg font-light">
              <p>
                <strong className="font-semibold text-charcoal">Shiva Art Studio</strong> is a professional photography studio based in Agra. We specialize in Wedding Photography, Pre-Wedding Shoots, Engagement Photography, Cinematic Wedding Films, Maternity Shoots and Family Photography.
              </p>
              <p>
                With over 10 years of experience, our creative team captures every emotion, smile and unforgettable moment with perfection. We blend traditional techniques with modern artistic vision to deliver stunning visuals.
              </p>
              <p className="text-xl font-display italic text-rose border-l-4 border-gold pl-6 py-2">
                "Our mission is to create timeless memories that families can cherish forever."
              </p>
            </div>
            
            <div className="mt-10">
              <img src="https://upload.wikimedia.org/wikipedia/commons/f/fa/Signature_of_John_Hancock.svg" alt="Signature" className="h-12 opacity-50" />
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
