import { PlayCircle, Star, Users, Clock3 } from "lucide-react";

export default function CourseHero() {
  return (
    <section className="relative overflow-hidden">

      <div className="absolute inset-0 bg-gradient-to-r from-cyan-700 via-blue-700 to-indigo-800" />

      <div className="relative mx-auto max-w-7xl px-6 py-24">

        <span className="rounded-full bg-white/10 px-5 py-2 text-cyan-300">
          AutoCAD
        </span>

        <h1 className="mt-8 max-w-4xl text-6xl font-black text-white">
          AutoCAD Complete Professional Course
        </h1>

        <p className="mt-8 max-w-3xl text-xl leading-9 text-slate-200">
          تعلم AutoCAD من الصفر وحتى الاحتراف مع مشاريع عملية وتمارين حقيقية
          وشهادة إتمام.
        </p>

        <div className="mt-10 flex flex-wrap gap-8">

          <div className="flex items-center gap-2 text-white">
            <Star className="fill-yellow-400 text-yellow-400" />
            4.9
          </div>

          <div className="flex items-center gap-2 text-white">
            <Users />
            2450 طالب
          </div>

          <div className="flex items-center gap-2 text-white">
            <Clock3 />
            18 ساعة
          </div>

        </div>

        <button className="mt-12 flex items-center gap-3 rounded-2xl bg-white px-8 py-4 font-bold text-slate-900 hover:scale-105 transition">

          <PlayCircle />

          مشاهدة المقدمة

        </button>

      </div>

    </section>
  );
}