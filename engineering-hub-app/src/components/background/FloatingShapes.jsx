import { motion } from "framer-motion";

const shapes = [...Array(12)];

export default function FloatingShapes() {
  return (
    <>
      {shapes.map((_, index) => (
        <motion.div
          key={index}
          animate={{
            y: [0, -30, 0],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 8 + index,
            repeat: Infinity,
          }}
          className="absolute rounded-xl border border-cyan-400/10 bg-white/5 backdrop-blur-xl"
          style={{
            width: 18 + index * 3,
            height: 18 + index * 3,
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
        />
      ))}
    </>
  );
}