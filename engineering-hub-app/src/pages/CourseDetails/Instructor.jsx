import { Award, BookOpen, Users, Star } from "lucide-react";

export default function Instructor() {
  return (
    <section className="rounded-[32px] border border-white/10 bg-[#0B1225] p-8">

      <h2 className="text-4xl font-black text-white">
        المدرب
      </h2>

      <div className="mt-10 flex flex-col gap-8 lg:flex-row">

        {/* Avatar */}

        <div
          className="
            flex
            h-36
            w-36
            items-center
            justify-center
            rounded-full
            bg-gradient-to-br
            from-cyan-500
            to-blue-700
            text-5xl
            font-black
            text-white
          "
        >
          AH
        </div>

        <div className="flex-1">

          <h3 className="text-3xl font-bold text-white">
            أحمد محمد
          </h3>

          <p className="mt-2 text-cyan-400">
            Senior Civil Engineer
          </p>

          <p className="mt-6 leading-8 text-slate-400">
            مهندس مدني بخبرة تتجاوز 12 سنة في التصميم والإشراف والتنفيذ،
            قام بتدريب آلاف الطلاب والمهندسين على البرامج الهندسية
            مثل AutoCAD وRevit وETABS وSAFE.
          </p>

          <div className="mt-8 grid gap-4 md:grid-cols-4">

            <div className="rounded-2xl bg-white/5 p-5 text-center">

              <Users className="mx-auto text-cyan-400"/>

              <h4 className="mt-3 text-2xl font-bold text-white">
                25K+
              </h4>

              <p className="mt-1 text-slate-400">
                طالب
              </p>

            </div>

            <div className="rounded-2xl bg-white/5 p-5 text-center">

              <BookOpen className="mx-auto text-cyan-400"/>

              <h4 className="mt-3 text-2xl font-bold text-white">
                35
              </h4>

              <p className="mt-1 text-slate-400">
                كورس
              </p>

            </div>

            <div className="rounded-2xl bg-white/5 p-5 text-center">

              <Award className="mx-auto text-cyan-400"/>

              <h4 className="mt-3 text-2xl font-bold text-white">
                12
              </h4>

              <p className="mt-1 text-slate-400">
                سنة خبرة
              </p>

            </div>

            <div className="rounded-2xl bg-white/5 p-5 text-center">

              <Star className="mx-auto fill-yellow-400 text-yellow-400"/>

              <h4 className="mt-3 text-2xl font-bold text-white">
                4.9
              </h4>

              <p className="mt-1 text-slate-400">
                التقييم
              </p>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}