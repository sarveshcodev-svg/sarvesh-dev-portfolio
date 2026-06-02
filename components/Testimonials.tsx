"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const testimonials = [
  {
    quote:
      "Sarvesh doesn't just build what you ask for — he thinks about what you actually need. Pushed back on some of my ideas (politely), and the result was way better for it.",
    name: "Arjun Mehta",
    role: "Founder, small SaaS startup",
  },
  {
    quote:
      "Worked with him on a tight deadline. No drama, no excuses. He shipped clean code and was easy to talk to. Would hire again without thinking twice.",
    name: "Priya Nair",
    role: "Product designer",
  },
  {
    quote:
      "I've worked with devs who over-complicate everything. Sarvesh is the opposite — he finds the simplest solution that works and moves on. Refreshing.",
    name: "David Chen",
    role: "Engineering lead",
  },
];

export default function Testimonials() {
  return (
    <section className="w-full px-6 md:px-24 py-32 md:py-48">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8">
        <div className="md:col-span-4">
          <span className="section-label">Kind words</span>
          <p className="text-sm text-muted/50 mt-3 max-w-[200px]">
            From people I&apos;ve had the chance to work with.
          </p>
        </div>
        <div className="md:col-span-8">
          <div>
            {testimonials.map((t, i) => (
              <TestimonialRow key={i} testimonial={t} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function TestimonialRow({
  testimonial,
  index,
}: {
  testimonial: { quote: string; name: string; role: string };
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-40px" });

  return (
    <motion.div
      ref={ref}
      className="testimonial-row"
      initial={{ opacity: 0 }}
      animate={isInView ? { opacity: 1 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
    >
      <p className="text-base md:text-lg leading-relaxed text-foreground/80 max-w-lg">
        &ldquo;{testimonial.quote}&rdquo;
      </p>
      <div className="mt-4 flex items-baseline gap-3">
        <span className="text-sm font-medium">{testimonial.name}</span>
        <span className="text-xs text-muted/40">{testimonial.role}</span>
      </div>
    </motion.div>
  );
}
