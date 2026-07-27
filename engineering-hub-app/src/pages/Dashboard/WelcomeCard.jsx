import { motion } from "framer-motion";
import { BookOpen, Trophy } from "lucide-react";

export default function WelcomeCard() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      className="
        relative
        overflow-hidden
        rounded-[40px]
        border
        border-white/10
        bg-gradient-to-r
        from-cyan-600
        via-blue-700
        to-indigo-800
        p-10
      "
    >
      <div className="absolute right-0 top-0 h-72 w-72 rounded-full bg-white/10 blur-3xl" />

      <div className="relative flex flex-col justify-between gap-8 lg:flex-row">

        <div>

          <span className="rounded-full bg-white/15 px-4 py-2 text-white">
            أهلاً بعودتك 👋
          </span>

          <h1 className="mt-6 text-5xl font-black text-white">
            مرحباً، أسيد
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-9 text-slate-200">
            أكمل رحلتك التعليمية واستمر في تطوير مهاراتك الهندسية.
          </p>

          <button className="mt-8 rounded-2xl bg-white px-7 py-4 font-bold text-slate-900">
            متابعة التعلم
          </button>

        </div>

        <div className="grid gap-5">

          <div className="rounded-3xl bg-white/10 p-6 backdrop-blur-xl">

            <BookOpen className="text-cyan-300" size={32}/>

            <h3 className="mt-5 text-3xl font-black text-white">
              7
            </h3>

            <p className="text-slate-200">
              كورسات نشطة
            </p>

          </div>

          <div className="rounded-3xl bg-white/10 p-6 backdrop-blur-xl">

            <Trophy className="text-yellow-300" size={32}/>

            <h3 className="mt-5 text-3xl font-black text-white">
              3
            </h3>

            <p className="text-slate-200">
              شهادات
            </p>

          </div>

        </div>

      </div>

    </motion.section>
  );
}