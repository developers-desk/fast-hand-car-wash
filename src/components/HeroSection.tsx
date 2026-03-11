import { motion } from "framer-motion";
import { MapPin, Phone, Star, Car, CreditCard } from "lucide-react";
import heroImage from "@/assets/hero-car.jpg";

const infoCards = [
  { icon: Star, text: "4.6 Rating (75 Reviews)", color: "text-yellow-400" },
  { icon: Car, text: "Professional Hand Car Wash", color: "text-aqua-glow" },
  { icon: MapPin, text: "Tong Park Industrial Estate, Shipley", color: "text-aqua-soft" },
  { icon: CreditCard, text: "Card & Contactless Accepted", color: "text-aqua-glow" },
];

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden dark-section">
      {/* Background image */}
      <div className="absolute inset-0">
        <img src={heroImage} alt="Professional car wash" className="w-full h-full object-cover opacity-40" />
        <div className="absolute inset-0 bg-gradient-to-b from-dark-surface/80 via-dark-surface/60 to-dark-surface" />
      </div>

      {/* Floating bubbles */}
      {[...Array(6)].map((_, i) => (
        <div
          key={i}
          className="bubble"
          style={{
            width: `${20 + i * 15}px`,
            height: `${20 + i * 15}px`,
            left: `${10 + i * 15}%`,
            top: `${20 + i * 10}%`,
            animationDelay: `${i * 0.8}s`,
          }}
        />
      ))}

      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 pt-24 pb-16 w-full">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl"
        >
          <h1 className="font-heading text-4xl md:text-5xl lg:text-7xl font-bold leading-tight mb-6">
            Professional Hand Car Wash & Valeting in{" "}
            <span className="aqua-gradient-text">Shipley</span>
          </h1>
          <p className="text-lg md:text-xl text-secondary-foreground/70 mb-8 max-w-2xl">
            Delivering showroom-fresh results with expert care, attention to detail, and great value.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mb-12">
            <a
              href="https://www.google.com/maps/dir//Fast+hand+car+wash+%26+valeting+LTD,+Tong+Park+Industrial+Estate,+Baildon,+Shipley+BD17+7QD"
              target="_blank"
              rel="noopener noreferrer"
              className="aqua-glow-btn px-8 py-3.5 rounded-xl text-base flex items-center justify-center gap-2"
            >
              <MapPin size={18} /> Get Directions
            </a>
            <a
              href="tel:+447426391960"
              className="px-8 py-3.5 rounded-xl text-base font-semibold border border-aqua-glow/40 text-aqua-glow hover:bg-aqua-glow/10 transition-all duration-300 flex items-center justify-center gap-2"
            >
              <Phone size={18} /> Call Now
            </a>
          </div>
        </motion.div>

        {/* Info cards */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {infoCards.map((card, i) => (
            <div key={i} className="glass-card px-4 py-3 flex items-center gap-3">
              <card.icon size={20} className={card.color} />
              <span className="text-sm text-secondary-foreground/80">{card.text}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
