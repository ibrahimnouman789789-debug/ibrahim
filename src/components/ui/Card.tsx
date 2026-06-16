"use client";

import React, { useRef } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface CardProps {
  children: React.ReactNode;
  className?: string;
  animate?: boolean;
  hoverGlow?: boolean;
  onClick?: () => void;
}

export default function Card({
  children,
  className,
  animate = true,
  hoverGlow = true,
  onClick,
}: CardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current || !hoverGlow) return;
    const card = cardRef.current;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    card.style.setProperty("--x", `${x}px`);
    card.style.setProperty("--y", `${y}px`);
  };

  const sharedProps = {
    ref: cardRef,
    onMouseMove: handleMouseMove,
    onClick,
    className: cn(
      "glass glow-card rounded-2xl p-6 transition-all duration-300 border border-card-border overflow-hidden",
      hoverGlow && "hover:-translate-y-1 hover:border-primary/20 hover:shadow-xl hover:shadow-primary/5",
      onClick && "cursor-pointer",
      className
    ),
  };

  if (animate) {
    return (
      <motion.div
        {...sharedProps}
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.5, ease: "easeOut" as const }}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <div {...sharedProps}>
      {children}
    </div>
  );
}
