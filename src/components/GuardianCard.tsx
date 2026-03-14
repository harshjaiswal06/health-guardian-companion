import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import React from "react";

interface GuardianCardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
}

const GuardianCard = ({ children, className, hover = true }: GuardianCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, ease: [0.2, 0, 0, 1] }}
      whileHover={hover ? { y: -4 } : undefined}
      className={cn(
        "bg-card rounded-2xl border border-border/50 shadow-card p-6",
        className
      )}
    >
      {children}
    </motion.div>
  );
};

export default GuardianCard;
