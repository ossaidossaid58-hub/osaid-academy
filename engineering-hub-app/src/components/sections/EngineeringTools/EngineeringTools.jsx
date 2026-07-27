import { motion } from "framer-motion";
import {
  Calculator,
  Ruler,
  Building2,
  SquareSigma,
  ArrowLeft,
  ChevronRight,
} from "lucide-react";

const tools = [
  {
    icon: Calculator,
    title: "حاسبة الخرسانة",
    description:
      "احسب كميات الأسمنت والرمل والحصى والماء لأي عنصر إنشائي.",
    color: "from-cyan-500 to-blue-600",
  },
  {
    icon: Building2,
    title: "حاسبة الحديد",
    description:
      "احسب وزن وعدد قضبان التسليح لجميع الأقطار بسهولة.",
    color: "from-blue-600 to-indigo-600",
  },
  {
    icon: Ruler,
    title: "محول الوحدات",
    description:
      "تحويل الأطوال والمساحات والأحجام والأوزان والوحدات الهندسية.",
    color: "from-sky-500 to-cyan-500",
  },
  {
    icon: SquareSigma,
    title: "حاسبة الكميات",
    description:
      "احسب كميات الطابوق والبلوك والدهان والسيراميك وغيرها.",
    color: "from-indigo-500 to-cyan-500",
  },
];

export default function EngineeringTools() {
  return (
    <section className="relative py-28">

      <div className="mx-auto max-w-7xl px-6">

        {/* Header */}

        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >

          <span className="rounded-full border border-cyan-400/20 bg-cyan-500/10 px-5 py-2 text-cyan-300">
            أدوات مجانية
          </span>

          <h2 className="mt-6 text-5xl font-black text-white">
            أدوات هندسية ذكية
          </h2>

          <p className="mx-auto mt-5 max-w-3xl text-lg leading-8 text-slate-400">
            مجموعة أدوات تساعدك في الحسابات اليومية أثناء الدراسة والعمل.
          </p>

        </motion.div>

        {/* Grid */}

        <div className="mt-20 grid gap-8 md:grid-cols-2">

          {tools.map((tool, index) => {

            const Icon = tool.icon;

            return (

              <motion.div
                key={tool.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * .1 }}
                whileHover={{
                  y: -8,
                  scale: 1.02,
                }}
                className="
                  group
                  overflow-hidden
                  rounded-[30px]
                  border
                  border-white/10
                  bg-white/5
                  backdrop-blur-xl
                "
              >

                <div className="p-8">

                  <div
                    className={`
                      flex
                      h-20
                      w-20
                      items-center
                      justify-center
                      rounded-3xl
                      bg-gradient-to-br
                      ${tool.color}
                    `}
                  >
                    <Icon
                      size={36}
                      className="text-white"
                    />
                  </div>

                  <h3 className="mt-7 text-3xl font-bold text-white">
                    {tool.title}
                  </h3>

                  <p className="mt-5 leading-8 text-slate-400">
                    {tool.description}
                  </p>

                  <button
                    className="
                      mt-8
                      flex
                      items-center
                      gap-3
                      rounded-2xl
                      border
                      border-cyan-400/20
                      px-5
                      py-3
                      text-cyan-300
                      transition
                      hover:bg-cyan-500/10
                    "
                  >
                    فتح الأداة

                    <ArrowLeft size={18} />
                  </button>

                </div>

                <div className="h-1 w-full bg-gradient-to-r from-transparent via-cyan-400 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />

              </motion.div>

            );

          })}

        </div>

        {/* CTA */}

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="
            mt-24
            rounded-[36px]
            border
            border-white/10
            bg-gradient-to-r
            from-cyan-500/10
            via-blue-500/10
            to-cyan-500/10
            p-12
            text-center
          "
        >

          <h3 className="text-4xl font-black text-white">
            أكثر من 25 أداة هندسية مجانية
          </h3>

          <p className="mx-auto mt-5 max-w-2xl text-slate-400">
            أدوات متقدمة للمهندسين والطلبة يتم تحديثها باستمرار.
          </p>

          <button
            className="
              mt-10
              inline-flex
              items-center
              gap-3
              rounded-2xl
              bg-gradient-to-r
              from-cyan-500
              to-blue-600
              px-8
              py-4
              font-semibold
              text-white
              transition
              hover:scale-105
            "
          >
            استكشف جميع الأدوات

            <ChevronRight size={18} />
          </button>

        </motion.div>

      </div>

    </section>
  );
}