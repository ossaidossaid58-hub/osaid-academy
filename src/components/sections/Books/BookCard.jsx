import { motion } from "framer-motion";
import { BookOpen } from "lucide-react";

export default function BookCard({ book }) {
  return (
    <motion.div
      whileHover={{
        y: -12,
        rotateY: -6,
        scale: 1.03,
      }}
      transition={{ duration: 0.25 }}
      style={{ transformStyle: "preserve-3d" }}
      className="group rounded-3xl border border-white/10 bg-slate-900/60 p-8 backdrop-blur-xl"
    >
      <div
        className={`mb-8 flex h-44 items-center justify-center rounded-2xl bg-gradient-to-br ${book.color}`}
      >
        <BookOpen size={70} />
      </div>

      <h3 className="text-2xl font-bold">
        {book.title}
      </h3>

      <p className="mt-3 text-slate-400">
        {book.author}
      </p>

      <div className="mt-8 flex items-center justify-between">

        <span className="text-cyan-400">
          {book.pages} صفحة
        </span>

        <button className="rounded-xl bg-cyan-500/20 px-5 py-2 text-cyan-300 transition hover:bg-cyan-500">
          تحميل
        </button>

      </div>
    </motion.div>
  );
}