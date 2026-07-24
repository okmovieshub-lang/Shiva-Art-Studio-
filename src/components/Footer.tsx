import { Camera, Instagram, Facebook, Youtube } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-charcoal text-white pt-20 pb-10 border-t-4 border-gold">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand */}
          <div className="space-y-6">
            <a href="#" className="flex items-center gap-2 group inline-flex">
              <div className="p-2 rounded-full bg-gold/10 text-gold group-hover:bg-gold group-hover:text-white transition-colors">
                <Camera size={24} />
              </div>
              <span className="font-display text-2xl font-bold tracking-tight text-white">
                Shiva Art Studio
              </span>
            </a>
            <p className="text-white/60 font-light leading-relaxed">
              Capturing beautiful moments and creating timeless memories for over a decade in Agra.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-gold hover:text-white transition-all text-white/80">
                <Instagram size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-gold hover:text-white transition-all text-white/80">
                <Facebook size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-gold hover:text-white transition-all text-white/80">
                <Youtube size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-lg mb-6 text-white font-display">Quick Links</h4>
            <ul className="space-y-3">
              {['Home', 'About Us', 'Services', 'Portfolio', 'Packages', 'Contact'].map((link) => (
                <li key={link}>
                  <a href={`#${link.toLowerCase().replace(' ', '-')}`} className="text-white/60 hover:text-gold transition-colors font-light flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-gold/50" /> {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-bold text-lg mb-6 text-white font-display">Services</h4>
            <ul className="space-y-3">
              {['Wedding Photography', 'Cinematography', 'Pre Wedding', 'Drone Coverage', 'Luxury Albums'].map((link) => (
                <li key={link}>
                  <a href="#services" className="text-white/60 hover:text-gold transition-colors font-light flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-gold/50" /> {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact info */}
          <div>
            <h4 className="font-bold text-lg mb-6 text-white font-display">Contact Details</h4>
            <ul className="space-y-4 text-white/60 font-light">
              <li>
                <strong className="text-white block mb-1">Address:</strong>
                9A/1 Near Sanatan Dharam Mandir, Gwalior Road, Agra, UP 282001
              </li>
              <li>
                <strong className="text-white block mb-1">Phone:</strong>
                <a href="tel:+918881675007" className="hover:text-gold transition-colors">+91 88816 75007</a>
              </li>
              <li>
                <strong className="text-white block mb-1">Website:</strong>
                <a href="https://shivaartstudio.in" target="_blank" rel="noreferrer" className="hover:text-gold transition-colors">shivaartstudio.in</a>
              </li>
            </ul>
          </div>

        </div>

        <div className="pt-8 border-t border-white/10 text-center flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-white/40 font-light">
          <p>&copy; {new Date().getFullYear()} Shiva Art Studio. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
