import { motion, useScroll, useTransform } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Leaf, Sparkles, Wind } from "lucide-react";
import { useRef } from "react";

export default function Home() {
  const easeOutQuint: [number, number, number, number] = [0.16, 1, 0.3, 1];
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  const fadeInUp = {
    hidden: { opacity: 0, y: 60 },
    visible: { opacity: 1, y: 0, transition: { duration: 1.2, ease: easeOutQuint } },
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const services = [
    {
      title: "Acupuncture",
      desc: "Restore energy flow and alleviate pain with precise, gentle needle therapy.",
      icon: Sparkles,
      link: "/services#acupuncture"
    },
    {
      title: "Herbal Medicine",
      desc: "Custom-blended natural remedies tailored to support your body's unique healing process.",
      icon: Leaf,
      link: "/services#herbal"
    },
    {
      title: "Cupping Therapy",
      desc: "Promote circulation and relieve muscle tension through traditional suction methods.",
      icon: Wind,
      link: "/services#cupping"
    }
  ];

  return (
    <div className="w-full bg-beige" ref={containerRef}>
      {/* Hero Section */}
      <section className="relative h-screen min-h-[700px] flex flex-col justify-end overflow-hidden pb-12 md:pb-24">
        {/* Parallax Background Image */}
        <motion.div 
          className="absolute inset-0 z-0 w-full h-[120%]"
          style={{ y }}
        >
          <img 
            src="https://coreva-normal.trae.ai/api/ide/v1/text_to_image?prompt=A%20cinematic%2C%20ultra-realistic%2C%20highly%20detailed%2C%20macro%20shot%20of%20a%20serene%20zen%20garden%20with%20smooth%20dark%20stones%2C%20a%20subtle%20wisp%20of%20incense%20smoke%2C%20soft%20warm%20sunlight%20filtering%20through%20bamboo%20leaves%2C%20muted%20sage%20green%20and%20beige%20tones%2C%208k%20resolution%2C%20photorealistic&image_size=landscape_16_9" 
            alt="Zen Garden" 
            className="w-full h-full object-cover"
          />
          {/* Gradient Overlay for Text Readability */}
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/40 to-transparent" />
        </motion.div>

        <motion.div 
          style={{ opacity }}
          className="container relative z-10 mx-auto px-6 md:px-12 flex flex-col items-start"
        >
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="w-full"
          >
            <motion.div variants={fadeInUp} className="mb-4">
              <span className="text-sageLight uppercase tracking-[0.4em] text-xs md:text-sm font-semibold">
                Find Your Balance
              </span>
            </motion.div>
            
            <motion.h1
              variants={fadeInUp}
              className="text-fluid-title font-serif font-bold text-white mb-6 leading-[1.1] max-w-5xl"
            >
              Healing Through <br/>
              <span className="italic font-light text-beigeDark">Nature's Harmony.</span>
            </motion.h1>
            
            <div className="flex flex-col md:flex-row md:items-end justify-between w-full gap-8">
              <motion.p
                variants={fadeInUp}
                className="text-base md:text-lg text-beige/80 max-w-xl leading-relaxed font-light"
              >
                Discover the ancient wisdom of Traditional Chinese Medicine. 
                We treat the root cause, not just the symptoms, bringing your body back to its natural state of wellness.
              </motion.p>
              
              <motion.div variants={fadeInUp} className="shrink-0">
                <Link
                  to="/contact"
                  className="group relative inline-flex items-center justify-center bg-sage text-white px-8 py-4 rounded-full uppercase tracking-widest text-xs md:text-sm font-medium overflow-hidden transition-all hover:scale-105"
                >
                  <span className="absolute inset-0 w-full h-full bg-white/20 scale-0 rounded-full group-hover:scale-100 transition-transform duration-500 ease-out" />
                  <span className="relative z-10">Book an Appointment</span>
                </Link>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* Marquee Section */}
      <div className="bg-sage text-white py-4 overflow-hidden flex whitespace-nowrap border-y border-sageDark/20 w-full">
        <motion.div 
          className="flex items-center text-sm md:text-base uppercase tracking-[0.3em] font-medium w-max"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
        >
          {/* Repeat twice for seamless infinite scroll (each child is 50% width) */}
          {[...Array(2)].map((_, groupIndex) => (
            <div key={groupIndex} className="flex items-center">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="flex items-center pr-8 gap-8">
                  <span>Acupuncture</span>
                  <span className="w-1.5 h-1.5 bg-white/50 rounded-full" />
                  <span>Herbal Medicine</span>
                  <span className="w-1.5 h-1.5 bg-white/50 rounded-full" />
                  <span>Cupping</span>
                  <span className="w-1.5 h-1.5 bg-white/50 rounded-full" />
                  <span>Tui Na Massage</span>
                  <span className="w-1.5 h-1.5 bg-white/50 rounded-full" />
                </div>
              ))}
            </div>
          ))}
        </motion.div>
      </div>

      {/* Philosophy Section */}
      <section className="py-24 md:py-32 bg-beige relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-white/40 via-transparent to-transparent" />
        
        <div className="container mx-auto px-6 md:px-12 relative z-10">
          <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 items-center">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={staggerContainer}
              className="w-full lg:w-1/2 order-2 lg:order-1"
            >
              <motion.h2 variants={fadeInUp} className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-charcoal mb-8 leading-tight">
                The Philosophy of <br/>
                <span className="italic font-light text-sage">Yin & Yang</span>
              </motion.h2>
              <motion.p variants={fadeInUp} className="text-charcoal/70 leading-relaxed mb-6 text-lg font-light">
                In Traditional Chinese Medicine, health is achieved when the body's opposing forces—Yin and Yang—are in perfect harmony. Illness occurs when this delicate balance is disrupted.
              </motion.p>
              <motion.p variants={fadeInUp} className="text-charcoal/70 leading-relaxed mb-10 text-lg font-light">
                Our approach is holistic. By carefully observing your body's signals, we develop a personalized treatment plan designed to unblock stagnation, nourish deficiencies, and restore your natural vitality.
              </motion.p>
              <motion.div variants={fadeInUp}>
                <Link to="/about" className="inline-flex items-center gap-3 text-charcoal font-medium uppercase tracking-widest text-sm hover:text-sage transition-colors group">
                  <span className="border-b border-charcoal pb-1 group-hover:border-sage">Discover Our Practice</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
                </Link>
              </motion.div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, clipPath: "polygon(0 0, 0 0, 0 100%, 0% 100%)" }}
              whileInView={{ opacity: 1, clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)" }}
              viewport={{ once: true }}
              transition={{ duration: 1.5, ease: easeOutQuint }}
              className="w-full lg:w-1/2 order-1 lg:order-2"
            >
              <div className="aspect-[4/5] w-full max-w-lg mx-auto rounded-[2rem] overflow-hidden shadow-2xl relative">
                <img 
                  src="https://coreva-normal.trae.ai/api/ide/v1/text_to_image?prompt=Interior%20design%20of%20a%20luxury%20traditional%20Chinese%20medicine%20clinic%2C%20modern%20wabi-sabi%20aesthetic%2C%20natural%20wood%2C%20beige%20plaster%20walls%2C%20bonsai%20tree%2C%20soft%20ambient%20lighting%2C%20highly%20detailed%2C%20architectural%20photography&image_size=portrait_4_3" 
                  alt="Clinic Interior" 
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-1000"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Preview Section */}
      <section className="py-24 md:py-32 bg-white rounded-t-[3rem] shadow-[0_-20px_40px_rgba(0,0,0,0.02)] relative z-20">
        <div className="container mx-auto px-6 md:px-12">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 md:mb-24 gap-8">
            <div className="max-w-2xl">
              <h2 className="text-4xl md:text-6xl font-serif font-bold text-charcoal mb-6">Our Healing <span className="italic font-light">Modalities</span></h2>
              <p className="text-charcoal/70 font-light text-lg">
                Time-tested therapies customized to address your specific physical, emotional, and energetic needs.
              </p>
            </div>
            <Link
              to="/services"
              className="hidden md:inline-flex items-center gap-2 text-charcoal border border-charcoal/20 px-6 py-3 rounded-full uppercase tracking-widest text-xs font-medium hover:border-sage hover:text-sage transition-all"
            >
              View All Services
            </Link>
          </div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="grid md:grid-cols-3 gap-8"
          >
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <motion.div
                  key={index}
                  variants={fadeInUp}
                  className="group relative bg-beige p-8 md:p-12 rounded-[2rem] overflow-hidden transition-all duration-500 hover:bg-charcoal hover:-translate-y-2"
                >
                  <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-5 transition-opacity duration-500">
                    <Icon className="w-32 h-32 text-charcoal group-hover:text-white" />
                  </div>
                  
                  <div className="relative z-10">
                    <div className="w-14 h-14 rounded-full bg-white flex items-center justify-center mb-8 group-hover:bg-sage transition-colors duration-500 shadow-sm">
                      <Icon className="w-6 h-6 text-charcoal group-hover:text-white transition-colors duration-500" />
                    </div>
                    <h3 className="text-2xl font-serif font-bold text-charcoal mb-4 group-hover:text-white transition-colors duration-500">{service.title}</h3>
                    <p className="text-charcoal/70 mb-10 font-light leading-relaxed min-h-[80px] group-hover:text-beige/70 transition-colors duration-500">
                      {service.desc}
                    </p>
                    <Link to={service.link} className="inline-flex items-center gap-2 text-charcoal text-sm uppercase tracking-widest font-medium group-hover:text-sageLight transition-colors">
                      Read More
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
          
          <div className="mt-12 md:hidden">
             <Link
                to="/services"
                className="w-full flex justify-center items-center gap-2 text-charcoal border border-charcoal/20 px-6 py-4 rounded-full uppercase tracking-widest text-xs font-medium hover:border-sage hover:text-sage transition-all"
              >
                View All Services
              </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
