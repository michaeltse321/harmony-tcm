import { Link } from "react-router-dom";
import { Leaf, Mail, MapPin, Phone, ArrowRight } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-charcoal text-beige/80 pt-24 pb-12 mt-auto relative overflow-hidden">
      {/* Massive Background Typography */}
      <div className="absolute top-0 left-0 w-full overflow-hidden opacity-[0.03] pointer-events-none select-none flex items-center justify-center -translate-y-1/4">
        <span className="font-serif font-bold whitespace-nowrap text-[25vw] leading-none">HARMONY</span>
      </div>

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-16 md:gap-8 mb-24">
          
          {/* Brand & Intro (Larger column) */}
          <div className="md:col-span-5 flex flex-col gap-8">
            <Link to="/" className="flex items-center gap-3 text-beige hover:text-white transition-colors group">
              <div className="w-12 h-12 rounded-full bg-sage/20 flex items-center justify-center group-hover:bg-sage/40 transition-colors">
                <Leaf className="w-6 h-6 text-sage" />
              </div>
              <span className="font-serif text-3xl font-bold tracking-wide">
                Harmony TCM
              </span>
            </Link>
            <p className="text-lg leading-relaxed max-w-md font-light text-beige/70">
              Restoring your body's natural balance through traditional Chinese medicine, acupuncture, and holistic healing practices.
            </p>
            <Link to="/contact" className="inline-flex items-center gap-3 text-sage font-medium uppercase tracking-widest text-sm hover:text-white transition-colors group mt-4">
              <span className="border-b border-sage pb-1 group-hover:border-white">Begin Your Journey</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
            </Link>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-2 md:col-start-7">
            <h3 className="font-serif text-xl text-beige mb-8">Explore</h3>
            <ul className="flex flex-col gap-4 text-base font-light">
              <li><Link to="/" className="hover:text-sage transition-colors">Home</Link></li>
              <li><Link to="/about" className="hover:text-sage transition-colors">Our Practice</Link></li>
              <li><Link to="/services" className="hover:text-sage transition-colors">Treatments</Link></li>
              <li><Link to="/contact" className="hover:text-sage transition-colors">Booking</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="md:col-span-3 md:col-start-10">
            <h3 className="font-serif text-xl text-beige mb-8">Connect</h3>
            <ul className="flex flex-col gap-6 text-base font-light">
              <li className="flex items-start gap-4">
                <MapPin className="w-5 h-5 text-sage shrink-0 mt-1" />
                <span>123 Healing Way, Suite 4B<br/>Wellness City, CA 90210</span>
              </li>
              <li className="flex items-center gap-4">
                <Phone className="w-5 h-5 text-sage shrink-0" />
                <span>(555) 123-4567</span>
              </li>
              <li className="flex items-center gap-4">
                <Mail className="w-5 h-5 text-sage shrink-0" />
                <a href="mailto:info@harmonytcm.com" className="hover:text-sage transition-colors">info@harmonytcm.com</a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6 text-sm font-light text-beige/50">
          <p>&copy; {new Date().getFullYear()} Harmony TCM Clinic. All rights reserved.</p>
          <div className="flex gap-8">
            <Link to="/privacy" className="hover:text-sage transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-sage transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}