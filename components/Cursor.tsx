"use client";

import { useEffect, useState, useCallback } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

type CursorVariant = "default" | "text" | "link" | "section";

export default function Cursor() {
  const [variant, setVariant] = useState<CursorVariant>("default");

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Smooth, steady spring — not bouncy, not laggy
  const springConfig = { damping: 35, stiffness: 250, mass: 0.4 };
  const cursorX = useSpring(mouseX, springConfig);
  const cursorY = useSpring(mouseY, springConfig);

  const getVariant = useCallback((target: HTMLElement): CursorVariant => {
    // Links and buttons
    if (
      target.tagName === "A" ||
      target.tagName === "BUTTON" ||
      target.closest("a") ||
      target.closest("button")
    ) {
      return "link";
    }

    // Headings and paragraphs — text cursor
    const textTags = ["H1", "H2", "H3", "H4", "H5", "H6", "P", "SPAN", "LI"];
    if (textTags.includes(target.tagName)) {
      return "text";
    }

    // Interactive rows (services, notes)
    if (
      target.closest(".service-row") ||
      target.closest(".note-row")
    ) {
      return "section";
    }

    return "default";
  }, []);

  useEffect(() => {
    const moveCursor = (e: MouseEvent) => {
      mouseX.set(e.clientX - 12);
      mouseY.set(e.clientY - 12);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      setVariant(getVariant(target));
    };

    window.addEventListener("mousemove", moveCursor);
    window.addEventListener("mouseover", handleMouseOver);

    return () => {
      window.removeEventListener("mousemove", moveCursor);
      window.removeEventListener("mouseover", handleMouseOver);
    };
  }, [mouseX, mouseY, getVariant]);

  // Size and style per variant
  const sizes: Record<CursorVariant, number> = {
    default: 24,
    text: 4,
    link: 48,
    section: 36,
  };

  const size = sizes[variant];

  return (
    <>
      {/* Main cursor ring */}
      <motion.div
        className="fixed top-0 left-0 rounded-full pointer-events-none z-[10000] mix-blend-difference border-solid"
        style={{
          x: cursorX,
          y: cursorY,
        }}
        animate={{
          width: size,
          height: size,
          backgroundColor:
            variant === "link"
              ? "rgba(255,255,255,0.9)"
              : variant === "text"
              ? "rgba(255,255,255,0.8)"
              : variant === "section"
              ? "rgba(255,255,255,0.06)"
              : "rgba(255,255,255,0)",
          borderWidth: variant === "link" || variant === "text" ? 0 : 1,
          borderColor: "rgba(255,255,255,0.3)",
          // Keep origin centered
          marginLeft: -(size - 24) / 2,
          marginTop: -(size - 24) / 2,
        }}
        transition={{
          type: "tween",
          duration: 0.25,
          ease: [0.25, 0.1, 0.25, 1],
        }}
      />
      {/* Center dot — always visible unless hovering link */}
      <motion.div
        className="fixed top-0 left-0 w-1 h-1 bg-white rounded-full pointer-events-none z-[10001] mix-blend-difference"
        style={{
          x: useSpring(mouseX, { stiffness: 800, damping: 45 }),
          y: useSpring(mouseY, { stiffness: 800, damping: 45 }),
          translateX: 11,
          translateY: 11,
        }}
        animate={{
          opacity: variant === "link" || variant === "text" ? 0 : 1,
          scale: variant === "section" ? 2 : 1,
        }}
        transition={{ duration: 0.2 }}
      />
    </>
  );
}
