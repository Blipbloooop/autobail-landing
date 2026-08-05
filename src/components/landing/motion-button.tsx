"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

/** Button avec micro-interaction hover/tap, cohérente sur toute la landing. */
export const MotionButton = motion.create(Button);
