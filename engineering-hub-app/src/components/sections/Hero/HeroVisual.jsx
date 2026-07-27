import { motion } from "framer-motion";
import {
  GraduationCap,
  MonitorSmartphone,
  BarChart3,
  Cpu,
  Layers3,
  CheckCircle2,
  TrendingUp,
} from "lucide-react";

const courses = [
  {
    name: "AutoCAD",
    progress: 96,
    color: "from-cyan-400 to-blue-500",
  },
  {
    name: "Revit",
    progress: 90,
    color: "from-blue-500 to-indigo-600",
  },
  {
    name: "ETABS",
    progress: 100,
    color: "from-cyan-500 to-sky-500",
  },
  {
    name: "SAFE",
    progress: 82,
    color: "from-sky-400 to-cyan-400",
  },
];

export default function HeroVisual() {
  return (
    <div className="relative flex justify-center">

      {/* Background Glow */}

      <div className="absolute h-[650px] w-[650px] rounded-full bg-cyan-500/10 blur-[180px]" />

      {/* Dashboard */}

      <motion.div
        initial={{
          opacity: 0,
          scale: .9,
          y: 40,
        }}
        animate={{
          opacity: 1,
          scale: 1,
          y: 0,
        }}
        transition={{
          duration: .8,
        }}
        whileHover={{
          y: -6,
        }}
        className="
          relative
          w-full
          max-w-[560px]
          overflow-hidden
          rounded-[34px]
          border
          border-white/10
          bg-white/5
          backdrop-blur-2xl
          shadow-[0_25px_80px_rgba(0,0,0,.45)]
        "
      >

        {/* Header */}

        <div className="flex items-center justify-between border-b border-white/10 p-6">

          <div className="flex items-center gap-4">

            <div
              className="
                flex
                h-14
                w-14
                items-center
                justify-center
                rounded-2xl
                bg-gradient-to-br
                from-cyan-400
                to-blue-600
              "
            >
              <GraduationCap
                className="text-white"
                size={28}
              />
            </div>

            <div>

              <h3 className="text-lg font-bold text-white">
                Engineering Hub
              </h3>

              <p className="text-sm text-slate-400">
                Student Dashboard
              </p>

            </div>

          </div>

          <MonitorSmartphone
            className="text-cyan-400"
            size={22}
          />

        </div>

        {/* Top Cards */}

        <div className="grid grid-cols-3 gap-4 p-6">

          <div className="rounded-2xl bg-white/5 p-5">

            <BarChart3 className="text-cyan-400" />

            <h2 className="mt-4 text-3xl font-black text-white">
              120+
            </h2>

            <p className="mt-1 text-sm text-slate-400">
              Courses
            </p>

          </div>

          <div className="rounded-2xl bg-white/5 p-5">

            <Cpu className="text-cyan-400" />

            <h2 className="mt-4 text-3xl font-black text-white">
              35+
            </h2>

            <p className="mt-1 text-sm text-slate-400">
              Software
            </p>

          </div>

          <div className="rounded-2xl bg-white/5 p-5">

            <Layers3 className="text-cyan-400" />

            <h2 className="mt-4 text-3xl font-black text-white">
              8500+
            </h2>

            <p className="mt-1 text-sm text-slate-400">
              Students
            </p>

          </div>

        </div>

        {/* Courses */}

        <div className="space-y-5 px-6 pb-8">

          {courses.map((course) => (

            <motion.div
              key={course.name}
              whileHover={{
                scale: 1.02,
              }}
              className="
                rounded-2xl
                border
                border-white/10
                bg-white/5
                p-5
              "
            >

              <div className="mb-3 flex items-center justify-between">

                <div className="flex items-center gap-3">

                  <CheckCircle2
                    size={18}
                    className="text-cyan-400"
                  />

                  <span className="font-semibold text-white">

                    {course.name}

                  </span>

                </div>

                <span className="font-semibold text-cyan-300">

                  {course.progress}%

                </span>

              </div>

              <div className="h-2 overflow-hidden rounded-full bg-slate-800">

                <motion.div
                  initial={{
                    width: 0,
                  }}
                  animate={{
                    width: `${course.progress}%`,
                  }}
                  transition={{
                    duration: 1.2,
                  }}
                  className={`h-full rounded-full bg-gradient-to-r ${course.color}`}
                />

              </div>

            </motion.div>

          ))}

        </div>

      </motion.div>

      {/* Floating Card 1 */}

      <motion.div
        animate={{
          y: [0, -15, 0],
        }}
        transition={{
          repeat: Infinity,
          duration: 4,
        }}
        className="
          absolute
          -right-12
          top-14
          rounded-3xl
          border
          border-cyan-400/20
          bg-cyan-500/10
          px-6
          py-5
          backdrop-blur-xl
        "
      >

        <TrendingUp
          className="mb-3 text-cyan-400"
        />

        <p className="text-sm text-cyan-300">

          معدل الإنجاز

        </p>

        <h3 className="mt-2 text-4xl font-black text-white">

          96%

        </h3>

      </motion.div>

      {/* Floating Card 2 */}

      <motion.div
        animate={{
          y: [0, 15, 0],
        }}
        transition={{
          repeat: Infinity,
          duration: 5,
        }}
        className="
          absolute
          -left-10
          bottom-16
          rounded-3xl
          border
          border-white/10
          bg-white/5
          px-6
          py-5
          backdrop-blur-xl
        "
      >

        <h4 className="text-sm text-slate-400">

          Active Students

        </h4>

        <h2 className="mt-2 text-4xl font-black text-cyan-400">

          +8500

        </h2>

      </motion.div>

    </div>
  );
}