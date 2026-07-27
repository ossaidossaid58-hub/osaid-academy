import { Play, Clock3 } from "lucide-react";

export default function ContinueLearning() {
  return (
    <section className="mt-10">

      <div
        className="
          overflow-hidden
          rounded-[32px]
          border
          border-white/10
          bg-[#0B1225]
        "
      >

        <div className="grid lg:grid-cols-3">

          {/* Cover */}

          <div
            className="
              relative
              h-72
              bg-gradient-to-br
              from-cyan-500
              via-blue-600
              to-indigo-700
            "
          >

            <button
              className="
                absolute
                left-1/2
                top-1/2
                flex
                h-20
                w-20
                -translate-x-1/2
                -translate-y-1/2
                items-center
                justify-center
                rounded-full
                bg-white/20
                backdrop-blur-xl
              "
            >
              <Play className="text-white" size={34}/>
            </button>

          </div>

          {/* Content */}

          <div className="lg:col-span-2 p-10">

            <span className="rounded-full bg-cyan-500/10 px-4 py-2 text-cyan-300">
              آخر كورس
            </span>

            <h2 className="mt-6 text-4xl font-black text-white">
              AutoCAD Complete Course
            </h2>

            <p className="mt-5 max-w-3xl leading-8 text-slate-400">
              توقفت عند الدرس رقم 12 - أوامر الرسم الأساسية.
            </p>

            <div className="mt-10">

              <div className="mb-3 flex justify-between text-sm">

                <span className="text-slate-400">
                  نسبة الإنجاز
                </span>

                <span className="text-cyan-400">
                  68%
                </span>

              </div>

              <div className="h-3 rounded-full bg-white/10">

                <div className="h-full w-[68%] rounded-full bg-cyan-500"/>

              </div>

            </div>

            <div className="mt-8 flex flex-wrap items-center gap-6">

              <button
                className="
                  rounded-2xl
                  bg-cyan-500
                  px-8
                  py-4
                  font-bold
                  text-white
                "
              >
                متابعة التعلم
              </button>

              <div className="flex items-center gap-2 text-slate-400">

                <Clock3 size={18}/>

                6 ساعات متبقية

              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}