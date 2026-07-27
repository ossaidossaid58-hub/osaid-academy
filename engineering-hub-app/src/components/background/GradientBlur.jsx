import { motion } from "framer-motion";

export default function GradientBlur() {
  return (
    <>
      <motion.div
        animate={{
          x: [0, 250, -150, 0],
          y: [0, -120, 80, 0],
          scale: [1, 1.2, 1.4, 1],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute left-0 top-0 h-[700px] w-[700px] rounded-full bg-cyan-500/20 blur-[170px]"
      />

      <motion.div
        animate={{
          x: [0, -180, 180, 0],
          y: [0, 120, -100, 0],
          scale: [1.3, 1, 1.2, 1],
        }}
        transition={{
          duration: 24,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute right-0 top-32 h-[650px] w-[650px] rounded-full bg-blue-600/20 blur-[170px]"
      />

      <motion.div
        animate={{
          x: [0, 120, -120, 0],
          y: [0, -60, 100, 0],
        }}
        transition={{
          duration: 22,
          repeat: Infinity,
        }}
        className="absolute bottom-0 left-1/3 h-[500px] w-[500px] rounded-full bg-sky-400/10 blur-[150px]"
      />
    </>
  );
}