"use client";

import { motion, type HTMLMotionProps } from "framer-motion";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost";

const variantStyles: Record<Variant, string> = {
  primary:
    "bg-[#E2C799] text-[#070709] hover:bg-[#ebd4ab] shadow-[0_0_28px_rgba(226,199,153,0.18)] font-medium",
  secondary:
    "bg-white/[0.04] text-[#F4F4F6] border border-white/12 hover:border-[#E2C799]/45 hover:bg-white/[0.07]",
  ghost:
    "text-[#A1A6B3] hover:text-[#F4F4F6] hover:bg-white/[0.05] border border-transparent",
};

const baseStyles =
  "inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm tracking-tight transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E2C799]/70 focus-visible:ring-offset-2 focus-visible:ring-offset-[#070709] cursor-pointer";

interface LinkActionProps extends HTMLMotionProps<"a"> {
  variant?: Variant;
  children: ReactNode;
}

export function ActionLink({
  variant = "primary",
  className,
  children,
  ...props
}: LinkActionProps) {
  return (
    <motion.a
      whileHover={{ y: -1.5 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: "spring", stiffness: 420, damping: 28 }}
      className={cn(baseStyles, variantStyles[variant], className)}
      {...props}
    >
      {children}
    </motion.a>
  );
}

interface ButtonActionProps extends HTMLMotionProps<"button"> {
  variant?: Variant;
  children: ReactNode;
}

export function ActionButton({
  variant = "primary",
  className,
  children,
  ...props
}: ButtonActionProps) {
  return (
    <motion.button
      whileHover={{ y: -1.5 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: "spring", stiffness: 420, damping: 28 }}
      className={cn(baseStyles, variantStyles[variant], className)}
      {...props}
    >
      {children}
    </motion.button>
  );
}
