import { motion } from "framer-motion";
import { Award, BookOpen } from "lucide-react";

export default function About() {
  const easeOutQuint: [number, number, number, number] = [0.16, 1, 0.3, 1];
  const fadeInUp = {
    hidden: { opacity: 0, y: 60 },
    visible: { opacity: 1, y: 0, transition: { duration: 1.2, ease: easeOutQuint } },
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Philosophy Header */}
      <div className="pt-32 md:pt-48 pb-16 md:pb-24 container mx-auto px-6 md:px-12 border-b border-charcoal/10">
        <div className="max-w-4xl">
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-sage uppercase tracking-[0.3em] text-sm font-semibold mb-6"
          >
            Our Philosophy
          </motion.p>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold text-charcoal mb-8 leading-[0.9]"
          >
            Rooted in <br/>
            <span className="italic font-light text-charcoal/70">Tradition</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg md:text-2xl text-charcoal/80 font-light leading-relaxed max-w-2xl"
          >
            At Harmony TCM Clinic, we believe that true health is not merely the absence of disease, but a state of vibrant balance between body, mind, and spirit.
          </motion.p>
        </div>
      </div>

      {/* Practitioner Section */}
      <div className="bg-beigeDark/20 py-24 md:py-32">
        <div className="container mx-auto px-6 md:px-12">
          <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 items-center">
            <motion.div 
              initial={{ opacity: 0, filter: "blur(10px)" }}
              whileInView={{ opacity: 1, filter: "blur(0px)" }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1.5, ease: "easeOut" }}
              className="w-full lg:w-5/12"
            >
              <div className="aspect-[3/4] w-full rounded-[2rem] overflow-hidden shadow-2xl">
                 <img 
                   src="https://coreva-normal.trae.ai/api/ide/v1/text_to_image?prompt=Portrait%20of%20a%20wise%2C%20calm%20traditional%20Chinese%20medicine%20practitioner%20in%20a%20modern%20minimalist%20clinic%2C%20soft%20natural%20lighting%2C%20professional%2C%20cinematic%2C%20highly%20detailed%2C%208k&image_size=portrait_3_4" 
                   alt="Dr. Wei Chen" 
                   className="w-full h-full object-cover"
                 />
              </div>
            </motion.div>
            
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              className="w-full lg:w-7/12"
            >
              <motion.h2 variants={fadeInUp} className="text-4xl md:text-5xl font-serif font-bold text-charcoal mb-2">Dr. Wei Chen</motion.h2>
              <motion.p variants={fadeInUp} className="text-sage uppercase tracking-widest text-sm font-semibold mb-8">Lead Practitioner, L.Ac., DAOM</motion.p>
              
              <motion.p variants={fadeInUp} className="text-charcoal/80 text-lg md:text-xl font-light leading-relaxed mb-6">
                With over 20 years of clinical experience, Dr. Chen brings a wealth of knowledge passed down through generations. After completing rigorous training in Beijing and obtaining a Doctorate in Acupuncture and Oriental Medicine (DAOM) in the US, he bridges the gap between ancient wisdom and modern integrative care.
              </motion.p>
              <motion.p variants={fadeInUp} className="text-charcoal/80 text-lg md:text-xl font-light leading-relaxed mb-12">
                His approach is highly personalized, focusing on identifying the root cause of systemic imbalances rather than just treating superficial symptoms.
              </motion.p>

              <motion.div variants={fadeInUp} className="grid sm:grid-cols-2 gap-8 border-t border-charcoal/10 pt-8">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center shrink-0 shadow-sm">
                    <Award className="w-5 h-5 text-sage" />
                  </div>
                  <div>
                    <h4 className="font-serif font-bold text-charcoal mb-1 text-xl">Board Certified</h4>
                    <p className="text-sm text-charcoal/70 font-light leading-relaxed">NCCAOM Diplomate of Oriental Medicine</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center shrink-0 shadow-sm">
                    <BookOpen className="w-5 h-5 text-sage" />
                  </div>
                  <div>
                    <h4 className="font-serif font-bold text-charcoal mb-1 text-xl">Extensive Training</h4>
                    <p className="text-sm text-charcoal/70 font-light leading-relaxed">Beijing University of Chinese Medicine</p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Clinic Environment Grid */}
      <div className="container mx-auto px-6 md:px-12 py-24 md:py-32">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div className="max-w-2xl">
            <h2 className="text-4xl md:text-6xl font-serif font-bold text-charcoal mb-6">A Sanctuary for <span className="italic font-light">Healing</span></h2>
            <p className="text-charcoal/70 text-lg font-light leading-relaxed">
              We have intentionally designed our clinic to be a refuge from the noise of daily life. From the moment you walk in, the environment itself begins the healing process.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 auto-rows-[300px]">
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="md:col-span-8 md:row-span-2 rounded-[2rem] overflow-hidden relative group"
          >
            <img 
              src="https://coreva-normal.trae.ai/api/ide/v1/text_to_image?prompt=Interior%20design%20of%20a%20luxury%20traditional%20Chinese%20medicine%20clinic%20waiting%20area%2C%20modern%20wabi-sabi%20aesthetic%2C%20natural%20wood%2C%20beige%20plaster%20walls%2C%20soft%20ambient%20lighting%2C%20highly%20detailed%2C%20architectural%20photography&image_size=landscape_16_9" 
              alt="Waiting Area" 
              className="w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-105"
            />
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="md:col-span-4 md:row-span-1 rounded-[2rem] overflow-hidden relative group"
          >
            <img 
              src="https://coreva-normal.trae.ai/api/ide/v1/text_to_image?prompt=Close%20up%20of%20a%20bonsai%20tree%20and%20incense%20burner%20in%20a%20minimalist%20zen%20clinic%2C%20soft%20lighting%2C%20photorealistic&image_size=landscape_4_3" 
              alt="Details" 
              className="w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-105"
            />
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="md:col-span-4 md:row-span-1 rounded-[2rem] overflow-hidden relative group bg-sage p-8 flex flex-col justify-center"
          >
            <h3 className="text-3xl font-serif font-bold text-white mb-4 italic">Breathe.</h3>
            <p className="text-white/80 font-light text-lg">Leave the stress of the outside world at the door.</p>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
