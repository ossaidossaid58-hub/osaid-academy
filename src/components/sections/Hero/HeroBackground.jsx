import { motion } from "framer-motion";

export default function HeroBackground() {
  return (
    <>
      {/* Main Background */}

      <div className="absolute inset-0 bg-[#050816]" />

      {/* Blueprint Grid */}

      <div
        className="
          absolute
          inset-0
          opacity-[0.05]
          [background-image:linear-gradient(rgba(255,255,255,.15)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.15)_1px,transparent_1px)]
          [background-size:60px_60px]
        "
      />

      {/* Top Aurora */}

      <motion.div
        animate={{
          scale: [1, 1.15, 1],
          opacity: [0.35, 0.7, 0.35],
        }}
        transition={{
          repeat: Infinity,
          duration: 8,
          ease: "easeInOut",
        }}
        className="
          absolute
          left-1/2
          -top-56
          h-[650px]
          w-[650px]
          -translate-x-1/2
          rounded-full
          bg-cyan-500/20
          blur-[180px]
        "
      />

      {/* Left Glow */}

      <motion.div
        animate={{
          y: [0, 60, 0],
        }}
        transition={{
          repeat: Infinity,
          duration: 9,
          ease: "easeInOut",
        }}
        className="
          absolute
          -left-40
          top-1/3
          h-[420px]
          w-[420px]
          rounded-full
          bg-blue-600/15
          blur-[150px]
        "
      />

      {/* Right Glow */}

      <motion.div
        animate={{
          y: [0, -60, 0],
        }}
        transition={{
          repeat: Infinity,
          duration: 10,
          ease: "easeInOut",
        }}
        className="
          absolute
          -right-40
          bottom-10
          h-[420px]
          w-[420px]
          rounded-full
          bg-cyan-400/15
          blur-[150px]
        "
      />

      {/* Horizontal Lines */}

      {[...Array(8)].map((_, index) => (
        <motion.div
          key={index}
          animate={{
            opacity: [0.05, 0.25, 0.05],
          }}
          transition={{
            repeat: Infinity,
            duration: 4 + index,
          }}
          className="
            absolute
            left-0
            h-px
            w-full
            bg-cyan-400/20
          "
          style={{
            top: `${10 + index * 10}%`,
          }}
        />
      ))}

      {/* Vertical Lines */}

      {[...Array(8)].map((_, index) => (
        <motion.div
          key={`v-${index}`}
          animate={{
            opacity: [0.05, 0.15, 0.05],
          }}
          transition={{
            repeat: Infinity,
            duration: 5 + index,
          }}
          className="
            absolute
            top-0
            w-px
            h-full
            bg-cyan-400/10
          "
          style={{
            left: `${10 + index * 10}%`,
          }}
        />
      ))}

      {/* Floating Dots */}

      {[...Array(35)].map((_, index) => (
        <motion.span
          key={index}
          animate={{
            y: [0, -20, 0],
            opacity: [0.2, 0.8, 0.2],
          }}
          transition={{
            repeat: Infinity,
            duration: 3 + Math.random() * 4,
            delay: Math.random() * 2,
          }}
          className="absolute rounded-full bg-cyan-400"
          style={{
            width: `${2 + Math.random() * 5}px`,
            height: `${2 + Math.random() * 5}px`,
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
        />
      ))}

      {/* Radial Light */}

      <div
        className="
          absolute
          inset-0
          bg-[radial-gradient(circle_at_center,rgba(34,211,238,.08),transparent_65%)]
        "
      />
    </>
  );
}