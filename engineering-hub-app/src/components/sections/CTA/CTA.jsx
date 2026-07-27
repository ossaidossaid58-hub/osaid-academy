import { motion } from "framer-motion";
import { ArrowLeft, Play, Sparkles } from "lucide-react";

export default function CTA() {
  return (
    <section className="relative overflow-hidden py-32">

      {/* Background Glow */}

      <div className="absolute inset-0">

        <div className="absolute left-1/2 top-0 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-cyan-500/10 blur-[150px]" />

        <div className="absolute right-0 bottom-0 h-[350px] w-[350px] rounded-full bg-blue-500/10 blur-[120px]" />

      </div>

      <div className="relative mx-auto max-w-7xl px-6">

        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: .8 }}
          className="
            relative
            overflow-hidden
            rounded-[40px]
            border
            border-cyan-400/15
            bg-gradient-to-br
            from-cyan-500/10
            via-slate-900/70
            to-blue-600/10
            p-14
            backdrop-blur-3xl
          "
        >

          {/* Decoration */}

          <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full bg-cyan-500/10 blur-3xl" />

          <div className="absolute -right-20 -bottom-20 h-64 w-64 rounded-full bg-blue-500/10 blur-3xl" />

          <div className="relative z-10 text-center">

            <motion.div
              animate={{
                y: [0, -6, 0],
              }}
              transition={{
                repeat: Infinity,
                duration: 3,
              }}
              className="
                mx-auto
                flex
                h-20
                w-20
                items-center
                justify-center
                rounded-full
                bg-cyan-500/15
              "
            >
              <Sparkles
                size={38}
                className="text-cyan-400"
              />
            </motion.div>

            <h2 className="mt-8 text-5xl font-black text-white lg:text-6xl">
              ابدأ رحلتك الهندسية اليوم
            </h2>

            <p className="mx-auto mt-8 max-w-3xl text-xl leading-9 text-slate-300">
              انضم إلى آلاف الطلاب والمهندسين، واحصل على أفضل الكورسات،
              البرامج، الأدوات، والملفات العملية في مكان واحد.
            </p>

            {/* Buttons */}

            <div className="mt-12 flex flex-wrap justify-center gap-6">

              <button
                className="
                  flex
                  items-center
                  gap-3
                  rounded-2xl
                  bg-gradient-to-r
                  from-cyan-500
                  to-blue-600
                  px-9
                  py-4
                  font-bold
                  text-white
                  transition
                  hover:scale-105
                "
              >
                ابدأ الآن

                <ArrowLeft size={18} />
              </button>

              <button
                className="
                  flex
                  items-center
                  gap-3
                  rounded-2xl
                  border
                  border-white/10
                  bg-white/5
                  px-9
                  py-4
                  font-semibold
                  text-white
                  backdrop-blur-xl
                  transition
                  hover:bg-white/10
                "
              >
                <Play size={18} />

                مشاهدة المنصة
              </button>

            </div>

            {/* Stats */}

            <div className="mt-14 grid gap-8 md:grid-cols-3">

              <div>
                <h3 className="text-5xl font-black text-cyan-400">
                  8500+
                </h3>

                <p className="mt-3 text-slate-400">
                  طالب نشط
                </p>
              </div>

              <div>
                <h3 className="text-5xl font-black text-cyan-400">
                  120+
                </h3>

                <p className="mt-3 text-slate-400">
                  كورس احترافي
                </p>
              </div>

              <div>
                <h3 className="text-5xl font-black text-cyan-400">
                  35+
                </h3>

                <p className="mt-3 text-slate-400">
                  برنامج هندسي
                </p>
              </div>

            </div>

          </div>

        </motion.div>

      </div>

    </section>
  );
}