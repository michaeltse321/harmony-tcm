import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { useState } from "react";

export default function Contact() {
  const [formStatus, setFormStatus] = useState<"idle" | "submitting" | "success">("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus("submitting");
    setTimeout(() => {
      setFormStatus("success");
    }, 1500);
  };

  return (
    <div className="pt-28 md:pt-32 pb-16 md:pb-24 min-h-screen bg-beige">
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center max-w-3xl mx-auto mb-12 md:mb-20">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-serif font-bold text-charcoal mb-4 md:mb-6"
          >
            Begin Your Healing Journey
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-base md:text-lg text-charcoal/80 font-light leading-relaxed"
          >
            Reach out to schedule an appointment or to learn more about how Traditional Chinese Medicine can support your well-being.
          </motion.p>
        </div>

        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 max-w-6xl mx-auto">
          {/* Contact Info */}
          <motion.div 
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="w-full lg:w-1/3 flex flex-col gap-10"
          >
            <div>
              <h2 className="text-2xl font-serif font-bold text-charcoal mb-6">Contact Information</h2>
              <ul className="flex flex-col gap-6">
                <li className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-sage/10 flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-sage" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-charcoal mb-1">Clinic Location</h4>
                    <p className="text-charcoal/70 font-light leading-relaxed">
                      123 Healing Way, Suite 4B<br/>
                      Wellness City, CA 90210
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-sage/10 flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5 text-sage" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-charcoal mb-1">Phone Number</h4>
                    <p className="text-charcoal/70 font-light">(555) 123-4567</p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-sage/10 flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5 text-sage" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-charcoal mb-1">Email Address</h4>
                    <a href="mailto:info@harmonytcm.com" className="text-sage hover:text-sageDark transition-colors font-light">info@harmonytcm.com</a>
                  </div>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-serif font-bold text-charcoal mb-6">Opening Hours</h2>
              <ul className="flex flex-col gap-4">
                <li className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-sage/10 flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5 text-sage" />
                  </div>
                  <div className="w-full">
                    <div className="flex justify-between text-charcoal/80 font-light border-b border-charcoal/10 pb-2 mb-2">
                      <span>Mon - Fri</span>
                      <span>9:00 AM - 6:00 PM</span>
                    </div>
                    <div className="flex justify-between text-charcoal/80 font-light border-b border-charcoal/10 pb-2 mb-2">
                      <span>Saturday</span>
                      <span>10:00 AM - 4:00 PM</span>
                    </div>
                    <div className="flex justify-between text-charcoal/80 font-light">
                      <span>Sunday</span>
                      <span>Closed</span>
                    </div>
                  </div>
                </li>
              </ul>
            </div>
          </motion.div>

          {/* Booking Form */}
          <motion.div 
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6 }}
            className="w-full lg:w-2/3 bg-white p-6 sm:p-8 md:p-12 rounded-3xl shadow-sm border border-charcoal/5"
          >
            <h2 className="text-2xl font-serif font-bold text-charcoal mb-8">Request an Appointment</h2>
            
            {formStatus === "success" ? (
              <div className="h-full min-h-[400px] flex flex-col items-center justify-center text-center">
                <div className="w-20 h-20 bg-sage/10 rounded-full flex items-center justify-center mb-6">
                  <div className="w-10 h-10 bg-sage rounded-full flex items-center justify-center text-white">
                    ✓
                  </div>
                </div>
                <h3 className="text-2xl font-serif font-bold text-charcoal mb-4">Request Received</h3>
                <p className="text-charcoal/70 font-light max-w-md">
                  Thank you for reaching out. We will contact you shortly to confirm your appointment details.
                </p>
                <button 
                  onClick={() => setFormStatus("idle")}
                  className="mt-8 text-sage uppercase tracking-widest text-sm font-semibold hover:text-sageDark transition-colors"
                >
                  Book Another Session
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-2">
                    <label htmlFor="firstName" className="text-sm font-semibold text-charcoal">First Name</label>
                    <input required type="text" id="firstName" className="px-4 py-3 bg-beige/30 border border-charcoal/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-sage/50 focus:border-sage/50 transition-all font-light" placeholder="Jane" />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label htmlFor="lastName" className="text-sm font-semibold text-charcoal">Last Name</label>
                    <input required type="text" id="lastName" className="px-4 py-3 bg-beige/30 border border-charcoal/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-sage/50 focus:border-sage/50 transition-all font-light" placeholder="Doe" />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-2">
                    <label htmlFor="email" className="text-sm font-semibold text-charcoal">Email Address</label>
                    <input required type="email" id="email" className="px-4 py-3 bg-beige/30 border border-charcoal/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-sage/50 focus:border-sage/50 transition-all font-light" placeholder="jane@example.com" />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label htmlFor="phone" className="text-sm font-semibold text-charcoal">Phone Number</label>
                    <input required type="tel" id="phone" className="px-4 py-3 bg-beige/30 border border-charcoal/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-sage/50 focus:border-sage/50 transition-all font-light" placeholder="(555) 000-0000" />
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="service" className="text-sm font-semibold text-charcoal">Interested Service</label>
                  <select id="service" className="px-4 py-3 bg-beige/30 border border-charcoal/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-sage/50 focus:border-sage/50 transition-all font-light text-charcoal/80 appearance-none">
                    <option value="general">General Consultation</option>
                    <option value="acupuncture">Acupuncture</option>
                    <option value="herbal">Herbal Medicine</option>
                    <option value="cupping">Cupping Therapy</option>
                    <option value="tuina">Tui Na Massage</option>
                  </select>
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="message" className="text-sm font-semibold text-charcoal">Additional Notes (Optional)</label>
                  <textarea id="message" rows={4} className="px-4 py-3 bg-beige/30 border border-charcoal/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-sage/50 focus:border-sage/50 transition-all font-light resize-none" placeholder="Please describe any specific concerns or preferred times..."></textarea>
                </div>

                <button 
                  type="submit" 
                  disabled={formStatus === "submitting"}
                  className="mt-4 bg-sage text-white px-8 py-4 rounded-xl uppercase tracking-widest text-sm font-medium hover:bg-sageDark transition-all shadow-md hover:shadow-xl disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {formStatus === "submitting" ? "Submitting..." : "Submit Request"}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
}