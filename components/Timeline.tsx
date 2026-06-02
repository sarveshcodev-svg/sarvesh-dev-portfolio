"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const milestones = [
  {
    year: "2023",
    title: "Started taking code seriously",
    desc: "Moved past tutorial hell. Built my first real thing — a CLI tool nobody asked for. It was terrible. I learned a lot.",
  },
  {
    year: "2024",
    title: "First freelance work",
    desc: "Took on a small business website. Spent way too long on the footer. Client was happy though, and that felt good.",
  },
  {
    year: "2024",
    title: "Went full-stack",
    desc: "Got tired of only touching the frontend. Learned Postgres, built APIs, started caring about data modeling.",
  },
  {
    year: "2025",
    title: "Built Portfolio V1",
    desc: "Overengineered a Three.js portfolio. It was fun but kind of missed the point. This site is the correction.",
  },
  {
    year: "2026",
    title: "Building OG Hub & Lumen",
    desc: "Working on real products now. Still learning, still breaking things, but the things I break are more interesting.",
  },
];

export default function Timeline() {
  return (
    <section className="w-full px-6 md:px-24 py-32 md:py-48">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8">
        <div className="md:col-span-4">
          <span className="section-label">Experience</span>
          <p className="text-sm text-muted/50 mt-3 max-w-[200px]">
            Not a résumé. Just the honest timeline of how I got here.
          </p>
        </div>
        <div className="md:col-span-8">
          <div>
            {milestones.map((item, i) => (
              <TimelineItem key={i} item={item} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function TimelineItem({
  item,
  index,
}: {
  item: { year: string; title: string; desc: string };
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      className="timeline-item"
      initial={{ opacity: 0, y: 12 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.08, ease: "easeOut" }}
    >
      <span className="text-xs text-muted/40 font-mono">{item.year}</span>
      <h3 className="font-display text-base md:text-lg font-medium mt-1">
        {item.title}
      </h3>
      <p className="text-sm text-muted/60 leading-relaxed mt-2 max-w-md">
        {item.desc}
      </p>
    </motion.div>
  );
}
