import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";

const reviews = [
  {
    text: "Fantastic job. Turned my 12 year old car into a brand new car. Paid £70 full valet and it's fantastic.",
    author: "James O",
    stars: 5,
  },
  {
    text: "Attention to detail was great and they clearly take pride in their work.",
    author: "Graham Fisher",
    stars: 5,
  },
  {
    text: "Quick but thorough job, great value.",
    author: "Matt Howells",
    stars: 5,
  },
  {
    text: "Very friendly staff and a brilliant clean every time.",
    author: "Happy Customer",
    stars: 5,
  },
];

const ReviewsSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [currentIndex, setCurrentIndex] = useState(0);

  const next = () => setCurrentIndex((p) => (p + 1) % reviews.length);
  const prev = () => setCurrentIndex((p) => (p - 1 + reviews.length) % reviews.length);

  return (
    <section id="reviews" className="section-padding dark-section" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-4"
        >
          <span className="text-sm font-semibold tracking-widest uppercase text-aqua-glow mb-4 block">
            Testimonials
          </span>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold mb-3">
            What Our Customers <span className="aqua-gradient-text">Say</span>
          </h2>
          <div className="flex items-center justify-center gap-2 mb-12">
            <div className="flex gap-0.5">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={18} className={i < 4 ? "fill-yellow-400 text-yellow-400" : "fill-yellow-400/50 text-yellow-400/50"} />
              ))}
            </div>
            <span className="text-secondary-foreground/70 text-sm">4.6 from 75 Google Reviews</span>
          </div>
        </motion.div>

        {/* Desktop grid */}
        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {reviews.map((r, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="review-card flex flex-col"
            >
              <div className="flex gap-0.5 mb-3">
                {[...Array(r.stars)].map((_, j) => (
                  <Star key={j} size={14} className="fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-secondary-foreground/80 text-sm leading-relaxed flex-1 mb-4">"{r.text}"</p>
              <span className="text-aqua-glow text-sm font-medium">— {r.author}</span>
            </motion.div>
          ))}
        </div>

        {/* Mobile carousel */}
        <div className="md:hidden">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="review-card"
          >
            <div className="flex gap-0.5 mb-3">
              {[...Array(reviews[currentIndex].stars)].map((_, j) => (
                <Star key={j} size={14} className="fill-yellow-400 text-yellow-400" />
              ))}
            </div>
            <p className="text-secondary-foreground/80 text-sm leading-relaxed mb-4">"{reviews[currentIndex].text}"</p>
            <span className="text-aqua-glow text-sm font-medium">— {reviews[currentIndex].author}</span>
          </motion.div>
          <div className="flex justify-center gap-4 mt-6">
            <button onClick={prev} className="p-2 rounded-full border border-aqua-glow/30 text-aqua-glow hover:bg-aqua-glow/10 transition-colors">
              <ChevronLeft size={20} />
            </button>
            <button onClick={next} className="p-2 rounded-full border border-aqua-glow/30 text-aqua-glow hover:bg-aqua-glow/10 transition-colors">
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ReviewsSection;
