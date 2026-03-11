import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { MapPin, Clock, Phone, CreditCard } from "lucide-react";

const LocationSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="location" className="section-padding bg-background" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="text-sm font-semibold tracking-widest uppercase text-aqua-glow mb-4 block">
            Visit Us
          </span>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-foreground">
            Find <span className="aqua-gradient-text">Us</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="rounded-2xl overflow-hidden aspect-video lg:aspect-auto lg:min-h-[400px] shadow-lg"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2353.25632473898!2d-1.743255887424667!3d53.85608983634596!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x487be3352e1f37ad%3A0x8a64e1c5ffb76fe3!2sFast%20hand%20car%20wash%20%26%20valeting%20LTD!5e0!3m2!1sen!2sin!4v1773233900277!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: "350px" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Fast Hand Car Wash Location"
            />
          </motion.div>

          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="space-y-6"
          >
            <div className="glass-card-light p-6 flex gap-4">
              <MapPin size={24} className="text-aqua-glow flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-heading font-semibold text-lg text-foreground mb-1">Location</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Front Yard<br />
                  Tong Park Industrial Estate<br />
                  Baildon, Shipley BD17 7QD<br />
                  United Kingdom
                </p>
              </div>
            </div>

            <div className="glass-card-light p-6 flex gap-4" id="contact">
              <Clock size={24} className="text-aqua-glow flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-heading font-semibold text-lg text-foreground mb-1">Opening Hours</h3>
                <p className="text-muted-foreground text-sm">
                  Monday – Saturday: 8:30 AM – 6:00 PM<br />
                  Sunday: 8:30 AM – 5:30 PM
                </p>
              </div>
            </div>

            <div className="glass-card-light p-6 flex gap-4">
              <Phone size={24} className="text-aqua-glow flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-heading font-semibold text-lg text-foreground mb-1">Contact</h3>
                <a href="tel:+447426391960" className="text-aqua-glow hover:underline text-sm">
                  +44 7426 391960
                </a>
              </div>
            </div>

            <div className="glass-card-light p-6 flex gap-4">
              <CreditCard size={24} className="text-aqua-glow flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-heading font-semibold text-lg text-foreground mb-1">Payment Methods</h3>
                <p className="text-muted-foreground text-sm">
                  Credit Card · Debit Card · Contactless / NFC
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <a
                href="tel:+447426391960"
                className="aqua-glow-btn px-6 py-3 rounded-xl text-sm flex-1 text-center"
              >
                Call Now
              </a>
              <a
                href="https://www.google.com/maps/dir//Fast+hand+car+wash+%26+valeting+LTD,+Tong+Park+Industrial+Estate,+Baildon,+Shipley+BD17+7QD"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 rounded-xl text-sm flex-1 text-center font-semibold border border-aqua-glow/40 text-aqua-glow hover:bg-aqua-glow/10 transition-all duration-300"
              >
                Get Directions
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default LocationSection;
