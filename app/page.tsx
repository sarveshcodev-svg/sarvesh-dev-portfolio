"use client";

import { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import ThemeToggle from "@/components/ThemeToggle";
import Timeline from "@/components/Timeline";
import ContactForm from "@/components/ContactForm";

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeNote, setActiveNote] = useState<number | null>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
  });

  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-66.66%"]);

  return (
    <main className="relative w-full bg-background selection:bg-foreground selection:text-background">

      {/* Nav */}
      <nav className="fixed top-0 left-0 w-full p-6 md:p-8 flex justify-between items-center z-50 mix-blend-difference">
        <h1 className="font-display font-bold text-lg tracking-tight">Sarvesh Sharma</h1>
        <div className="flex gap-6 md:gap-8 text-xs uppercase tracking-[0.2em] font-medium items-center">
          <a href="#about" className="nav-link">About</a>
          <a href="#work" className="nav-link">Work</a>
          <a href="#thinking" className="nav-link">Thinking</a>
          <a href="#contact" className="nav-link">Contact</a>
          <ThemeToggle />
        </div>
      </nav>

      {/* Hero */}
      <section className="h-screen w-full flex flex-col justify-end px-6 md:px-24 pb-24 relative overflow-hidden">
        {/* Portrait overlay */}
        <div className="absolute right-0 bottom-0 w-[45vw] md:w-[30vw] h-[85vh] pointer-events-none select-none z-0">
          <Image
            src="/images/hero-portrait.png"
            alt="Sarvesh Sharma"
            fill
            className="object-contain object-bottom opacity-50 md:opacity-60 brightness-[1.3]"
            priority
          />
        </div>

        <div className="relative z-10">
          <div className="overflow-hidden">
            <motion.h1
              initial={{ y: "100%" }}
              animate={{ y: "0%" }}
              transition={{ duration: 0.9, ease: [0.33, 1, 0.68, 1] }}
              className="font-display text-[12vw] md:text-[10vw] leading-[0.85] tracking-tighter"
            >
              I build things
            </motion.h1>
          </div>
          <div className="overflow-hidden">
            <motion.h1
              initial={{ y: "100%" }}
              animate={{ y: "0%" }}
              transition={{ duration: 0.9, ease: [0.33, 1, 0.68, 1], delay: 0.08 }}
              className="font-display text-[12vw] md:text-[10vw] leading-[0.85] tracking-tighter text-muted"
            >
              for the web.
            </motion.h1>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mt-12 flex flex-col md:flex-row md:items-end md:justify-between gap-6"
          >
            <p className="max-w-sm text-sm text-muted leading-relaxed">
              Software engineer based in India. I care about
              clean code, honest design, and building things
              that actually work well.
            </p>
            <p className="text-xs text-muted/50 tracking-widest uppercase">
              Available for freelance — June 2026
            </p>
          </motion.div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="w-full px-6 md:px-24 py-32 md:py-48">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8">
          <div className="md:col-span-4">
            <span className="section-label">About</span>
          </div>
          <div className="md:col-span-8">
            <p className="text-xl md:text-2xl leading-relaxed text-foreground/90 max-w-2xl">
              I&apos;m Sarvesh — a developer who fell into code through curiosity and stayed
              because of the craft. I don&apos;t have a grand origin story. I just genuinely
              enjoy the process of turning an idea into something you can use.
            </p>
            <p className="mt-8 text-base text-muted leading-relaxed max-w-2xl">
              I&apos;ve spent the last few years working across the stack — from component
              libraries and design systems to backend APIs and database schemas. I&apos;m not
              loyal to any framework. I pick whatever makes the most sense for the problem.
              If something doesn&apos;t need React, it doesn&apos;t get React.
            </p>
            <p className="mt-6 text-base text-muted leading-relaxed max-w-2xl">
              When I&apos;m not coding, I&apos;m probably reading about systems thinking, arguing
              about typography, or going down some rabbit hole about how things are made.
            </p>
          </div>
        </div>
      </section>

      {/* Quote */}
      <section className="w-full px-6 md:px-24 py-16 md:py-24 text-center">
        <p className="font-display text-lg md:text-xl text-muted/40 italic max-w-md mx-auto leading-relaxed">
          Most people wait for permission. I just started building and figured it out along the way.
        </p>
      </section>

      {/* Divider */}
      <div className="w-full px-6 md:px-24">
        <div className="h-px" style={{ background: 'var(--border)' }} />
      </div>

      {/* Experience / Timeline */}
      <Timeline />

      {/* Divider */}
      <div className="w-full px-6 md:px-24">
        <div className="h-px" style={{ background: 'var(--border)' }} />
      </div>

      {/* What I Do */}
      <section className="w-full px-6 md:px-24 py-32 md:py-48">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8">
          <div className="md:col-span-4">
            <span className="section-label">What I do</span>
          </div>
          <div className="md:col-span-8">
            <div className="space-y-0">
              {[
                { num: "01", title: "Web Development", desc: "Full-stack applications, from database to deploy. Next.js, Node, Postgres — whatever fits." },
                { num: "02", title: "Interface Design", desc: "I design in the browser. No Figma handoff theater. Clean layouts that respect the content." },
                { num: "03", title: "Creative Development", desc: "The weird stuff. Generative visuals, interactive experiments, things that make people pause." },
                { num: "04", title: "Technical Writing", desc: "Documentation, blog posts, technical breakdowns. Making complex ideas readable." },
              ].map((service) => (
                <div key={service.num} className="service-row group">
                  <span className="text-xs text-muted/40 font-mono w-8 shrink-0">{service.num}</span>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-display text-lg md:text-xl font-semibold group-hover:text-foreground transition-colors duration-300">{service.title}</h3>
                  </div>
                  <p className="text-sm text-muted max-w-xs hidden md:block opacity-0 group-hover:opacity-100 transition-opacity duration-300">{service.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="w-full px-6 md:px-24">
        <div className="h-px" style={{ background: 'var(--border)' }} />
      </div>

      {/* Selected Work - Horizontal Scroll */}
      <section id="work" className="w-full px-6 md:px-24 pt-32 md:pt-48 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8 mb-16">
          <div className="md:col-span-4">
            <span className="section-label">Selected Work</span>
          </div>
          <div className="md:col-span-8">
            <p className="text-base text-muted max-w-lg">
              A few projects I&apos;ve worked on recently. Some are shipped products,
              some are experiments, all of them taught me something.
            </p>
          </div>
        </div>
      </section>

      <section ref={containerRef} className="h-[300vh] relative">
        <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center">
          <motion.div style={{ x }} className="flex gap-8 md:gap-16 px-6 md:px-24 w-[300vw]">

            {/* Project 1 */}
            <div className="w-[85vw] md:w-[55vw] shrink-0 group">
              <div className="w-full aspect-[16/10] relative overflow-hidden bg-zinc-900">
                <Image
                  src="/images/og-hub.jpg"
                  alt="OG Hub - cybersecurity workspace"
                  fill
                  className="object-cover opacity-70 group-hover:opacity-90 transition-opacity duration-500"
                />
              </div>
              <div className="mt-6 flex flex-col gap-2">
                <div className="flex justify-between items-baseline">
                  <h2 className="font-display text-2xl md:text-3xl font-bold">OG Hub</h2>
                  <span className="text-xs text-muted/50 tracking-widest">2026</span>
                </div>
                <p className="text-sm text-muted leading-relaxed max-w-md">
                  A community platform for creators. Real-time collaboration, content pipelines,
                  and a feed algorithm that doesn&apos;t try to ruin your attention span.
                </p>
                <div className="flex gap-3 mt-2">
                  <span className="tag">Next.js</span>
                  <span className="tag">Supabase</span>
                  <span className="tag">Realtime</span>
                </div>
              </div>
            </div>

            {/* Project 2 */}
            <div className="w-[85vw] md:w-[55vw] shrink-0 group">
              <div className="w-full aspect-[16/10] relative overflow-hidden bg-zinc-900">
                <Image
                  src="https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=1200&auto=format&fit=crop&q=80"
                  alt="Code on a monitor screen in a dim workspace"
                  fill
                  className="object-cover opacity-70 group-hover:opacity-90 transition-opacity duration-500"
                />
              </div>
              <div className="mt-6 flex flex-col gap-2">
                <div className="flex justify-between items-baseline">
                  <h2 className="font-display text-2xl md:text-3xl font-bold">Portfolio V1</h2>
                  <span className="text-xs text-muted/50 tracking-widest">2025</span>
                </div>
                <p className="text-sm text-muted leading-relaxed max-w-md">
                  My first portfolio site. Overengineered in the best way possible. Three.js scene,
                  custom scroll physics, and way too many hours on the cursor animation.
                </p>
                <div className="flex gap-3 mt-2">
                  <span className="tag">Three.js</span>
                  <span className="tag">GSAP</span>
                  <span className="tag">WebGL</span>
                </div>
              </div>
            </div>

            {/* Project 3 */}
            <div className="w-[85vw] md:w-[55vw] shrink-0 group">
              <div className="w-full aspect-[16/10] relative overflow-hidden bg-zinc-900">
                <Image
                  src="https://images.unsplash.com/photo-1517842645767-c639042777db?w=1200&auto=format&fit=crop&q=80"
                  alt="Open notebook with handwritten notes on a wooden desk"
                  fill
                  className="object-cover opacity-70 group-hover:opacity-90 transition-opacity duration-500"
                />
              </div>
              <div className="mt-6 flex flex-col gap-2">
                <div className="flex justify-between items-baseline">
                  <h2 className="font-display text-2xl md:text-3xl font-bold">Lumen</h2>
                  <span className="text-xs text-muted/50 tracking-widest">2026</span>
                </div>
                <p className="text-sm text-muted leading-relaxed max-w-md">
                  A lightweight note-taking app that doesn&apos;t pretend to be a second brain.
                  Markdown-first, offline-capable, no signup required.
                </p>
                <div className="flex gap-3 mt-2">
                  <span className="tag">React</span>
                  <span className="tag">IndexedDB</span>
                  <span className="tag">PWA</span>
                </div>
              </div>
            </div>

          </motion.div>
        </div>
      </section>

      {/* Divider */}
      <div className="w-full px-6 md:px-24">
        <div className="h-px" style={{ background: 'var(--border)' }} />
      </div>

      {/* Thinking / Notes */}
      <section id="thinking" className="w-full px-6 md:px-24 py-32 md:py-48">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8">
          <div className="md:col-span-4">
            <span className="section-label">Thinking</span>
            <p className="text-sm text-muted/50 mt-3 max-w-[200px]">
              Things I&apos;ve been mulling over. Not polished essays — more like notes to self.
            </p>
          </div>
          <div className="md:col-span-8">
            <div className="space-y-0">
              {[
                {
                  title: "On overengineering portfolios",
                  date: "May 2026",
                  body: "There's a weird arms race happening with developer portfolios. Everyone's adding WebGL backgrounds and page transitions that take 3 seconds. I think the best portfolio is one that loads fast and shows your work clearly. (Yes, I'm aware of the irony.)",
                },
                {
                  title: "Why I stopped using component libraries",
                  date: "Apr 2026",
                  body: "Shadcn, Chakra, MUI — I've used them all. They're great for shipping fast. But I realized I was spending more time fighting their abstractions than I would've spent writing the CSS myself. Now I just write what I need.",
                },
                {
                  title: "The database is the product",
                  date: "Mar 2026",
                  body: "Most startup MVPs fail not because of bad UIs but because the data model is wrong. I've started every new project by sketching the schema first. If the tables make sense, the app usually follows.",
                },
                {
                  title: "Attention to detail vs. shipping",
                  date: "Feb 2026",
                  body: "I used to obsess over pixel-perfect spacing. Now I obsess over whether the feature actually solves the problem. The spacing still matters — I just do it at the end instead of the beginning.",
                },
              ].map((note, i) => (
                <div
                  key={i}
                  className="note-row cursor-pointer"
                  onClick={() => setActiveNote(activeNote === i ? null : i)}
                >
                  <div className="flex justify-between items-baseline py-6">
                    <h3 className="font-display text-base md:text-lg font-medium">{note.title}</h3>
                    <div className="flex items-center gap-4">
                      <span className="text-xs text-muted/40">{note.date}</span>
                      <span className="text-muted/30 text-lg font-light transition-transform duration-300" style={{ transform: activeNote === i ? 'rotate(45deg)' : 'rotate(0deg)' }}>+</span>
                    </div>
                  </div>
                  <div
                    className="overflow-hidden transition-all duration-500 ease-out"
                    style={{
                      maxHeight: activeNote === i ? '200px' : '0px',
                      opacity: activeNote === i ? 1 : 0,
                    }}
                  >
                    <p className="text-sm text-muted/70 leading-relaxed pb-6 max-w-lg">
                      {note.body}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>


      {/* Divider */}
      <div className="w-full px-6 md:px-24">
        <div className="h-px" style={{ background: 'var(--border)' }} />
      </div>

      {/* Colophon / Tools */}
      <section className="w-full px-6 md:px-24 py-32 md:py-48">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8">
          <div className="md:col-span-4">
            <span className="section-label">Colophon</span>
          </div>
          <div className="md:col-span-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div>
                <h4 className="text-xs uppercase tracking-[0.2em] text-muted/40 mb-4">Stack</h4>
                <ul className="space-y-2 text-sm text-muted">
                  <li>Next.js / React</li>
                  <li>TypeScript</li>
                  <li>Tailwind CSS</li>
                  <li>Framer Motion</li>
                  <li>Vercel</li>
                </ul>
              </div>
              <div>
                <h4 className="text-xs uppercase tracking-[0.2em] text-muted/40 mb-4">Typography</h4>
                <ul className="space-y-2 text-sm text-muted">
                  <li>Syne — headings</li>
                  <li>Inter — body</li>
                </ul>
                <h4 className="text-xs uppercase tracking-[0.2em] text-muted/40 mb-4 mt-8">Design principles</h4>
                <ul className="space-y-2 text-sm text-muted">
                  <li>Content over decoration</li>
                  <li>Honest over impressive</li>
                  <li>Readable over clever</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="w-full px-6 md:px-24">
        <div className="h-px" style={{ background: 'var(--border)' }} />
      </div>

      {/* Contact */}
      <section id="contact" className="w-full px-6 md:px-24 py-32 md:py-48">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8">
          <div className="md:col-span-4">
            <span className="section-label">Get in touch</span>
          </div>
          <div className="md:col-span-8">
            <p className="text-xl md:text-2xl leading-relaxed text-foreground/90 max-w-xl mb-12">
              I&apos;m always open to interesting conversations and new projects.
              If you have something in mind, or just want to say hi — reach out.
            </p>
            <ContactForm />
          </div>
        </div>
      </section>

      {/* Quote */}
      <section className="w-full px-6 md:px-24 py-24 md:py-32 text-center">
        <p className="font-display text-lg md:text-xl text-muted/40 italic max-w-lg mx-auto leading-relaxed">
          &ldquo;The details are not the details. They make the design.&rdquo;
        </p>
        <span className="text-xs text-muted/20 mt-4 block tracking-widest">— Charles Eames</span>
      </section>

      {/* Footer */}
      <footer className="w-full px-6 md:px-24 py-10" style={{ borderTop: '1px solid var(--border)' }}>
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="flex gap-6">
            <a href="https://github.com" className="text-sm text-muted/60 hover:text-foreground transition-colors duration-200">GitHub</a>
            <a href="https://twitter.com" className="text-sm text-muted/60 hover:text-foreground transition-colors duration-200">Twitter</a>
            <a href="https://linkedin.com" className="text-sm text-muted/60 hover:text-foreground transition-colors duration-200">LinkedIn</a>
          </div>
          <span className="text-sm text-muted/40">© 2026 Sarvesh Sharma</span>
        </div>
        <div className="mt-8 pt-6 text-center" style={{ borderTop: '1px solid var(--border)' }}>
          <p className="text-[11px] text-muted/20 tracking-wide">
            Sarvesh Sharma™ · All rights reserved
          </p>
        </div>
      </footer>

    </main>
  );
}
