import { Star, MapPin, Phone, Clock } from "lucide-react";

const Footer = () => {
  return (
    <footer className="dark-section border-t border-secondary-foreground/10">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-12 md:py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <h3 className="font-heading font-bold text-lg mb-3 text-secondary-foreground">
              Fast Hand <span className="aqua-gradient-text">Car Wash</span>
            </h3>
            <p className="text-secondary-foreground/50 text-sm leading-relaxed">
              Professional Hand Car Wash & Valeting LTD. Delivering showroom-fresh results in Shipley.
            </p>
          </div>

          <div>
            <h4 className="font-heading font-semibold text-sm uppercase tracking-wider text-secondary-foreground/60 mb-3">
              Address
            </h4>
            <div className="flex gap-2 text-secondary-foreground/70 text-sm">
              <MapPin size={16} className="text-aqua-glow flex-shrink-0 mt-0.5" />
              <span>
                Tong Park Industrial Estate<br />
                Shipley BD17 7QD<br />
                United Kingdom
              </span>
            </div>
          </div>

          <div>
            <h4 className="font-heading font-semibold text-sm uppercase tracking-wider text-secondary-foreground/60 mb-3">
              Contact & Hours
            </h4>
            <div className="space-y-2 text-sm text-secondary-foreground/70">
              <div className="flex gap-2 items-center">
                <Phone size={14} className="text-aqua-glow" />
                <a href="tel:+447426391960" className="hover:text-aqua-glow transition-colors">+44 7426 391960</a>
              </div>
              <div className="flex gap-2 items-start">
                <Clock size={14} className="text-aqua-glow mt-0.5" />
                <span>Mon–Sat: 8:30 AM – 6:00 PM<br />Sun: 8:30 AM – 5:30 PM</span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-heading font-semibold text-sm uppercase tracking-wider text-secondary-foreground/60 mb-3">
              Rating
            </h4>
            <div className="flex items-center gap-1 mb-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={14} className={i < 4 ? "fill-yellow-400 text-yellow-400" : "fill-yellow-400/50 text-yellow-400/50"} />
              ))}
            </div>
            <span className="text-secondary-foreground/70 text-sm">4.6 / 5 (75 Reviews)</span>
          </div>
        </div>

        <div className="border-t border-secondary-foreground/10 mt-10 pt-6 text-center">
          <p className="text-secondary-foreground/40 text-xs">
            © {new Date().getFullYear()} Fast Hand Car Wash & Valeting LTD. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
