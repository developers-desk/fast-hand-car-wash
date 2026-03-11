import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Star, Car, PoundSterling, Zap, Users, MapPin } from "lucide-react";

const reasons = [
  { icon: Star, title: "4.6 Star Rating", desc: "Consistently rated highly by customers" },
  { icon: Car, title: "Showroom Fresh", desc: "Cars leave looking brand new" },
  { icon: PoundSterling, title: "Competitive Pricing", desc: "Fair and transparent prices" },
  { icon: Zap, title: "Fast Service", desc: "Efficient without cutting corners" },
  { icon: Users, title: "Friendly Team", desc: "Professional and welcoming staff" },
  { icon: MapPin, title: "Convenient Location", desc: "Easy to find in Shipley" },
];

const WhyChooseUs = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="section-padding bg-background" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="text-sm font-semibold tracking-widest uppercase text-aqua-glow mb-4 block">
            Why Us
          </span>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-foreground">
            Why Choose <span className="aqua-gradient-text">Fast Hand</span>
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((r, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass-card-light p-6 text-center group hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
            >
              <div className="w-14 h-14 rounded-2xl mx-auto mb-4 flex items-center justify-center bg-aqua-glow/10 group-hover:bg-aqua-glow/20 transition-colors">
                <r.icon size={28} className="text-aqua-glow" />
              </div>
              <h3 className="font-heading font-semibold text-lg mb-1 text-foreground">{r.title}</h3>
              <p className="text-muted-foreground text-sm">{r.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
