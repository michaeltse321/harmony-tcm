import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export default function Services() {
  const easeOutQuint: [number, number, number, number] = [0.16, 1, 0.3, 1];
  const services = [
    {
      id: "acupuncture",
      title: "Acupuncture",
      subtitle: "Restore energy flow & alleviate pain",
      image: "https://coreva-normal.trae.ai/api/ide/v1/text_to_image?prompt=Macro%20photography%20of%20traditional%20silver%20acupuncture%20needles%20resting%20on%20a%20soft%20beige%20silk%20cloth%2C%20shallow%20depth%20of%20field%2C%20elegant%2C%20serene%2C%20cinematic%20lighting%2C%20photorealistic&image_size=landscape_4_3",
      description: "A core component of Traditional Chinese Medicine, acupuncture involves the insertion of extremely thin needles through your skin at strategic points on your body. By balancing the flow of energy or life force — known as Qi — it prompts the body's natural healing response.",
      benefits: [
        "Relieves chronic pain and migraines",
        "Reduces stress and anxiety",
        "Improves sleep quality",
        "Boosts immune system function"
      ]
    },
    {
      id: "herbal",
      title: "Herbal Medicine",
      subtitle: "Custom-blended natural remedies",
      image: "https://coreva-normal.trae.ai/api/ide/v1/text_to_image?prompt=A%20beautiful%20minimalist%20arrangement%20of%20traditional%20Chinese%20medicinal%20herbs%2C%20dried%20roots%2C%20and%20goji%20berries%20in%20small%20handmade%20ceramic%20bowls%20on%20a%20textured%20stone%20surface%2C%20soft%20natural%20lighting%2C%20photorealistic&image_size=landscape_4_3",
      description: "Chinese herbal medicine uses custom-blended formulas made from plants, minerals, and other natural substances to address the underlying causes of illness. Each prescription is tailored specifically to your unique constitution and current state of health.",
      benefits: [
        "Balances internal organ functions",
        "Provides natural allergy relief",
        "Supports digestive health",
        "Enhances energy levels safely"
      ]
    },
    {
      id: "cupping",
      title: "Cupping Therapy",
      subtitle: "Promote circulation & relieve tension",
      image: "https://coreva-normal.trae.ai/api/ide/v1/text_to_image?prompt=Traditional%20glass%20cupping%20therapy%20cups%20elegantly%20arranged%20on%20a%20bamboo%20mat%2C%20soft%20glowing%20light%20reflecting%20off%20the%20glass%2C%20peaceful%20spa%20environment%2C%20photorealistic%2C%20high-end&image_size=landscape_4_3",
      description: "An ancient form of alternative medicine in which a therapist puts special cups on your skin for a few minutes to create suction. This process expands the capillaries and increases the amount of fluid entering and leaving tissues, promoting profound healing.",
      benefits: [
        "Releases deep muscle tension",
        "Improves blood flow and circulation",
        "Promotes cellular repair",
        "Aids in lymphatic detoxification"
      ]
    },
    {
      id: "tuina",
      title: "Tui Na Massage",
      subtitle: "Therapeutic meridian bodywork",
      image: "https://coreva-normal.trae.ai/api/ide/v1/text_to_image?prompt=A%20serene%20spa%20environment%2C%20soft%20warm%20lighting%2C%20minimal%20beige%20and%20wood%20textures%2C%20representing%20holistic%20massage%20and%20healing%2C%20blurred%20background%2C%20highly%20aesthetic%2C%20photorealistic&image_size=landscape_4_3",
      description: "A therapeutic form of massage that uses rhythmic compression techniques along different energy channels of the body to establish harmonious flow of Qi. It is often used in conjunction with acupuncture and other TCM modalities.",
      benefits: [
        "Alleviates joint stiffness",
        "Speeds recovery from sports injuries",
        "Corrects structural misalignments",
        "Relaxes the nervous system"
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-beige">
      {/* Editorial Header */}
      <div className="pt-32 md:pt-48 pb-16 md:pb-24 container mx-auto px-6 md:px-12 border-b border-charcoal/10">
        <div className="max-w-4xl">
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-sage uppercase tracking-[0.3em] text-sm font-semibold mb-6"
          >
            Clinical Offerings
          </motion.p>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold text-charcoal mb-8 leading-[0.9]"
          >
            Healing <br/>
            <span className="italic font-light text-charcoal/70">Modalities</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg md:text-2xl text-charcoal/80 font-light leading-relaxed max-w-2xl"
          >
            A curated selection of time-honored treatments, thoughtfully applied to restore your body's natural equilibrium.
          </motion.p>
        </div>
      </div>

      {/* Sticky Scroll Section */}
      <div className="container mx-auto px-6 md:px-12 py-24">
        <div className="flex flex-col gap-32 md:gap-48">
          {services.map((service, index) => {
            const isEven = index % 2 === 1;
            
            return (
              <div 
                key={service.id}
                id={service.id}
                className={`flex flex-col lg:flex-row gap-12 lg:gap-24 items-center ${isEven ? 'lg:flex-row-reverse' : ''}`}
              >
                {/* Image Side - Sticky on Desktop */}
                <div className="w-full lg:w-1/2 relative">
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 1.2, ease: easeOutQuint }}
                    className="aspect-[4/3] md:aspect-[3/4] w-full rounded-[2rem] overflow-hidden shadow-2xl sticky top-32"
                  >
                    <img 
                      src={service.image} 
                      alt={service.title} 
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-[2s]"
                    />
                  </motion.div>
                </div>

                {/* Content Side */}
                <div className="w-full lg:w-1/2 flex flex-col justify-center">
                  <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8 }}
                  >
                    <div className="flex items-baseline gap-4 mb-6 border-b border-charcoal/10 pb-6">
                      <span className="text-4xl font-serif text-sageLight italic leading-none">0{index + 1}</span>
                      <h2 className="text-4xl md:text-5xl font-serif font-bold text-charcoal leading-none">{service.title}</h2>
                    </div>
                    
                    <h3 className="text-xl font-serif italic text-charcoal/70 mb-8">
                      {service.subtitle}
                    </h3>
                    
                    <p className="text-charcoal/80 text-lg font-light leading-relaxed mb-12">
                      {service.description}
                    </p>

                    <div className="mb-12">
                      <h4 className="text-sm uppercase tracking-widest font-semibold text-charcoal mb-6">
                        Clinical Benefits
                      </h4>
                      <ul className="flex flex-col gap-4">
                        {service.benefits.map((benefit, i) => (
                          <li key={i} className="flex items-start gap-4 text-charcoal/80 font-light text-lg">
                            <span className="w-1.5 h-1.5 rounded-full bg-sage mt-2.5 shrink-0" />
                            <span>{benefit}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <Link 
                      to="/contact"
                      className="group relative inline-flex items-center justify-center bg-transparent text-charcoal border border-charcoal px-8 py-4 rounded-full uppercase tracking-widest text-xs font-medium overflow-hidden transition-all hover:border-sage"
                    >
                      <span className="absolute inset-0 w-full h-full bg-sage scale-0 rounded-full group-hover:scale-100 transition-transform duration-500 ease-out origin-center" />
                      <span className="relative z-10 group-hover:text-white transition-colors duration-300">Book This Treatment</span>
                    </Link>
                  </motion.div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
