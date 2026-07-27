import { motion } from "framer-motion";

import Container from "@/components/ui/Container/Container";

import HeroBackground from "./HeroBackground";
import HeroContent from "./HeroContent";
import HeroVisual from "./HeroVisual";
import HeroStats from "./HeroStats";

export default function Hero() {
  return (
    <section
      id="hero"
      className="
        relative
        min-h-screen
        overflow-hidden
        bg-[#050816]
        pt-28
        pb-24
      "
    >
      {/* Background */}

      <HeroBackground />

      {/* Main Glow */}

      <div
        className="
          absolute
          left-1/2
          top-0
          h-[700px]
          w-[700px]
          -translate-x-1/2
          rounded-full
          bg-cyan-500/10
          blur-[180px]
        "
      />

      {/* Secondary Glow */}

      <div
        className="
          absolute
          -left-40
          top-1/3
          h-[400px]
          w-[400px]
          rounded-full
          bg-blue-600/10
          blur-[140px]
        "
      />

      <div
        className="
          absolute
          -right-40
          bottom-0
          h-[450px]
          w-[450px]
          rounded-full
          bg-cyan-400/10
          blur-[150px]
        "
      />

      <Container>

        <div
          className="
            relative
            z-10
            grid
            min-h-[80vh]
            items-center
            gap-16
            lg:grid-cols-2
          "
        >

          {/* Left */}

          <motion.div
            initial={{
              opacity: 0,
              x: -40,
            }}
            animate={{
              opacity: 1,
              x: 0,
            }}
            transition={{
              duration: .7,
            }}
          >
            <HeroContent />
          </motion.div>

          {/* Right */}

          <motion.div
            initial={{
              opacity: 0,
              x: 40,
            }}
            animate={{
              opacity: 1,
              x: 0,
            }}
            transition={{
              duration: .8,
              delay: .15,
            }}
          >
            <HeroVisual />
          </motion.div>

        </div>

        <motion.div
          initial={{
            opacity: 0,
            y: 50,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            duration: .7,
          }}
          className="mt-10"
        >
          <HeroStats />
        </motion.div>

      </Container>
    </section>
  );
}