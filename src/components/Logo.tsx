import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  size?: "sm" | "md" | "lg";
}

export const Logo = ({ className, size = "md" }: LogoProps) => {
  const sizes = {
    sm: "w-8 h-8",
    md: "w-10 h-10",
    lg: "w-12 h-12",
  };

  return (
    <motion.a
      href="#"
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={cn("flex items-center gap-2", className)}
    >
      {/* Icon Logo */}
      <div className={cn(
        "relative rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center font-bold text-primary-foreground",
        sizes[size],
        size === "sm" && "text-sm rounded-lg",
        size === "md" && "text-base",
        size === "lg" && "text-lg"
      )}>
        <span className="relative z-10">E</span>
        {/* Subtle glow */}
        <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-primary to-accent blur-md opacity-50" />
      </div>
      
      {/* Text - only show on larger sizes */}
      {size !== "sm" && (
        <span className="font-semibold text-foreground hidden sm:block">
          Ednilson<span className="text-primary">.</span>
        </span>
      )}
    </motion.a>
  );
};
