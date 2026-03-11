import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { MapPin, Phone } from "lucide-react";
import ctaImage from "@/assets/cta-car.jpg";

const CTASection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="relative py-24 md:py-32 overflow-hidden" ref={ref}>
      <div className="absolute inset-0">
        <img src={ctaImage} alt="Shining car" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-dark-surface/90 via-dark-surface/70 to-dark-surface/50" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto text-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="font-heading text-3xl md:text-5xl lg:text-6xl font-bold mb-6 text-secondary-foreground">
            Give Your Car The Shine{" "}
            <span className="aqua-gradient-text">It Deserves</span>
          </h2>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:+447426391960"
              className="aqua-glow-btn px-8 py-3.5 rounded-xl text-base flex items-center justify-center gap-2"
            >
              <Phone size={18} /> Call Now
            </a>
            <a
              href="https://www.google.com/maps/dir//Fast+hand+car+wash+%26+valeting+LTD,+Tong+Park+Industrial+Estate,+Baildon,+Shipley+BD17+7QD"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3.5 rounded-xl text-base font-semibold border border-aqua-glow/40 text-aqua-glow hover:bg-aqua-glow/10 transition-all duration-300 flex items-center justify-center gap-2"
            >
              <MapPin size={18} /> Get Directions
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTASection;
