import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Droplets, Car, Sparkles, Eye, Flower2 } from "lucide-react";

const services = [
  {
    icon: Droplets,
    title: "Exterior Hand Wash",
    desc: "Thorough exterior cleaning including wheels, tires, and bodywork for a spotless finish.",
  },
  {
    icon: Car,
    title: "Interior Cleaning",
    desc: "Vacuuming, dashboard cleaning, and interior detailing to refresh your vehicle.",
  },
  {
    icon: Sparkles,
    title: "Full Valeting",
    desc: "Complete inside and outside cleaning that leaves your car looking showroom fresh.",
  },
  {
    icon: Eye,
    title: "Detailing Services",
    desc: "Extra attention to detail including polishing, tire shine, and finishing touches.",
  },
  {
    icon: Flower2,
    title: "Complimentary Air Freshener",
    desc: "Every service includes a free air freshener to leave your car smelling fresh.",
  },
];

const ServicesSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="services" className="section-padding dark-section" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="text-sm font-semibold tracking-widest uppercase text-aqua-glow mb-4 block">
            Our Services
          </span>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold">
            What We <span className="aqua-gradient-text">Offer</span>
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="service-card group"
            >
              <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 bg-aqua-glow/10 group-hover:bg-aqua-glow/20 transition-colors">
                <s.icon size={24} className="text-aqua-glow" />
              </div>
              <h3 className="font-heading text-xl font-semibold mb-2 text-secondary-foreground">{s.title}</h3>
              <p className="text-secondary-foreground/60 text-sm leading-relaxed">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
