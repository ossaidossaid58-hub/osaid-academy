import { motion } from "framer-motion";
import { Star, Users, BookOpen, ArrowLeft } from "lucide-react";

export default function CourseCard({ course }) {
  return (
    <motion.div
      whileHover={{
        y: -12,
        scale: 1.02,
      }}
      transition={{ duration: 0.25 }}
      className="overflow-hidden rounded-3xl border border-white/10 bg-slate-900/60 backdrop-blur-xl"
    >
      <div className="relative h-56 overflow-hidden">

        <img
          src={course.image}
          alt={course.title}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent" />

      </div>

      <div className="p-8">

        <span className="rounded-full bg-cyan-500/20 px-4 py-2 text-xs text-cyan-300">
          {course.level}
        </span>

        <h3 className="mt-5 text-2xl font-bold">
          {course.title}
        </h3>

        <p className="mt-3 text-slate-400">
          {course.instructor}
        </p>

        <div className="mt-8 flex justify-between text-sm text-slate-400">

          <span className="flex items-center gap-2">
            <Users size={16} />
            {course.students}
          </span>

          <span className="flex items-center gap-2">
            <BookOpen size={16} />
            {course.lessons}
          </span>

          <span className="flex items-center gap-2 text-yellow-400">
            <Star size={16} fill="currentColor" />
            {course.rating}
          </span>

        </div>

        <button className="mt-8 flex items-center gap-2 text-cyan-400">
          ابدأ الدورة
          <ArrowLeft size={18} />
        </button>

      </div>
    </motion.div>
  );
}