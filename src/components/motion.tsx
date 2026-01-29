"use client";

import { motion, type Variants } from "framer-motion";

export const MotionDiv = motion.div;

export const filmNoirVariant: Variants = {
  hidden: { opacity: 0, y: 10 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { 
      duration: 0.7, 
      ease: "easeInOut" 
    }
  },
};
