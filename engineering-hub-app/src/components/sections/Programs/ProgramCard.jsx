import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function ProgramCard({ program }) {
  return (
    <motion.div
      whileHover={{
        y: -10,
        rotateX: 4,
        rotateY: -4,
        scale: 1.03,
      }}
      transition={{ duration: 0.25 }}
      className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl"
      style={{ transformStyle: "preserve-3d" }}
    >
      <div
        className={`mb-8 h-16 w-16 rounded-2xl bg-gradient-to-br ${program.color}`}
      />

      <h3 className="text-3xl font-bold">
        {program.title}
      </h3>

      <p className="mt-3 text-slate-400">
        {program.level}
      </p>

      <div className="mt-8 flex items-center justify-between">

        <span className="text-cyan-400 font-semibold">
          {program.students} طالب
        </span>

        <ArrowRight
          className="transition group-hover:translate-x-1"
          size={20}
        />

      </div>

      <div className="absolute inset-0 opacity-0 transition duration-500 group-hover:opacity-100">
        <div className="absolute -top-20 right-0 h-40 w-40 rounded-full bg-cyan-500/20 blur-3xl" />
      </div>
    </motion.div>
  );
}