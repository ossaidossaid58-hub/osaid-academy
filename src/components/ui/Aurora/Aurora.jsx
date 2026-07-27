import { motion } from "framer-motion";

export default function Aurora() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10">

      <motion.div
        animate={{
          x: [0, 200, -150, 0],
          y: [0, -120, 100, 0],
          scale: [1, 1.3, 1, 1.2],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute -top-40 left-0 w-[700px] h-[700px] rounded-full bg-cyan-500/20 blur-[140px]"
      />

      <motion.div
        animate={{
          x: [0, -200, 180, 0],
          y: [0, 120, -80, 0],
          scale: [1, 1.4, 1.1, 1],
        }}
        transition={{
          duration: 22,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-20 right-0 w-[650px] h-[650px] rounded-full bg-blue-600/20 blur-[150px]"
      />

      <motion.div
        animate={{
          x: [0, 120, -100, 0],
          y: [0, -80, 150, 0],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute bottom-0 left-1/3 w-[500px] h-[500px] rounded-full bg-sky-400/10 blur-[120px]"
      />
    </div>
  );
}