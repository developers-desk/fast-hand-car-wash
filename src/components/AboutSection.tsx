import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { CheckCircle } from "lucide-react";

const highlights = [
  "Professional hand car washing",
  "Interior and exterior valeting",
  "Friendly and experienced team",
  "Great value for money",
  "Quick turnaround times",
];

const AboutSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="section-padding bg-background" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="max-w-3xl mx-auto text-center mb-12"
        >
          <span className="text-sm font-semibold tracking-widest uppercase text-aqua-glow mb-4 block">
            About Us
          </span>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold mb-6 text-foreground">
            About Fast Hand Car Wash & Valeting <span className="aqua-gradient-text">LTD</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <p className="text-muted-foreground leading-relaxed mb-4">
              Fast Hand Car Wash & Valeting LTD provides professional vehicle cleaning services in Shipley,
              delivering exceptional results at competitive prices. Located in Tong Park Industrial Estate,
              the business has built a strong reputation for efficient service, attention to detail, and
              friendly staff.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Customers consistently highlight the showroom-fresh finish their vehicles receive. Whether
              it's a quick wash or a full valet, the team focuses on quality, speed, and customer
              satisfaction.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="space-y-4"
          >
            {highlights.map((h, i) => (
              <div key={i} className="flex items-center gap-3 p-3 rounded-xl bg-muted/50">
                <CheckCircle size={20} className="text-aqua-glow flex-shrink-0" />
                <span className="text-foreground font-medium">{h}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
