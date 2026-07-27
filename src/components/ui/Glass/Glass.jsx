import clsx from "clsx";
import { motion } from "framer-motion";

export default function Glass({
  children,
  className = "",
  blur = "backdrop-blur-2xl",
  padding = "p-6",
  rounded = "rounded-3xl",
  border = true,
  hover = true,
}) {
  return (
    <motion.div
      whileHover={
        hover
          ? {
              y: -4,
              scale: 1.01,
            }
          : {}
      }
      transition={{ duration: 0.25 }}
      className={clsx(
        "relative overflow-hidden",
        rounded,
        padding,
        blur,
        "bg-white/5",
        border && "border border-white/10",
        "shadow-[0_10px_50px_rgba(0,0,0,.35)]",
        className
      )}
    >
      {/* Glow */}
      <div className="pointer-events-none absolute -top-32 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-cyan-400/10 blur-3xl" />

      {/* Light Reflection */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-transparent" />

      <div className="relative z-10">
        {children}
      </div>
    </motion.div>
  );
}