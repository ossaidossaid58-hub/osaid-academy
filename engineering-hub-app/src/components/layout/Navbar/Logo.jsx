import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";
import { Link } from "react-router-dom";

export default function Logo() {
  return (
    <Link to="/" className="group flex items-center gap-4">
      <motion.div
        whileHover={{
          rotate: -8,
          scale: 1.08,
        }}
        transition={{
          type: "spring",
          stiffness: 300,
        }}
        className="
          relative
          flex
          h-14
          w-14
          items-center
          justify-center
          overflow-hidden
          rounded-2xl
          border
          border-cyan-400/20
          bg-gradient-to-br
          from-cyan-400
          via-sky-500
          to-blue-700
          shadow-[0_0_40px_rgba(34,211,238,.25)]
        "
      >
        <GraduationCap
          size={28}
          className="relative z-10 text-white"
        />

        <div
          className="
            absolute
            inset-0
            opacity-0
            transition-opacity
            duration-500
            group-hover:opacity-100
            bg-white/10
          "
        />
      </motion.div>

      <div className="leading-tight">

        <h1
          className="
            text-2xl
            font-black
            tracking-tight
            text-white
          "
        >
          Engineering
        </h1>

        <span
          className="
            bg-gradient-to-r
            from-cyan-400
            to-sky-400
            bg-clip-text
            text-sm
            font-bold
            text-transparent
            tracking-[0.25em]
          "
        >
          HUB
        </span>

      </div>
    </Link>
  );
}