import { motion } from "framer-motion";
import {
  Star,
  Clock3,
  Users,
  ArrowLeft,
} from "lucide-react";

const courses = [
  {
    title: "AutoCAD Complete Course",
    category: "AutoCAD",
    students: "2,450",
    duration: "18 ساعة",
    rating: "4.9",
    level: "مبتدئ",
    color: "from-cyan-500 to-blue-600",
  },
  {
    title: "Revit Architecture",
    category: "Revit",
    students: "1,820",
    duration: "22 ساعة",
    rating: "4.8",
    level: "متوسط",
    color: "from-blue-600 to-indigo-600",
  },
  {
    title: "ETABS Professional",
    category: "ETABS",
    students: "3,150",
    duration: "26 ساعة",
    rating: "5.0",
    level: "احترافي",
    color: "from-sky-500 to-cyan-500",
  },
];

export default function PopularCourses() {
  return (
    <section className="relative py-28">

      <div className="mx-auto max-w-7xl px-6">

        {/* Header */}

        <div className="flex flex-col items-center justify-between gap-6 lg:flex-row">

          <div>

            <span
              className="
                rounded-full
                border
                border-cyan-400/20
                bg-cyan-500/10
                px-5
                py-2
                text-cyan-300
              "
            >
              الكورسات الأكثر طلبًا
            </span>

            <h2
              className="
                mt-6
                text-5xl
                font-black
                text-white
              "
            >
              ابدأ بأقوى الكورسات
            </h2>

          </div>

          <button
            className="
              rounded-2xl
              border
              border-cyan-400/20
              px-6
              py-3
              text-cyan-300
              transition
              hover:bg-cyan-500/10
            "
          >
            جميع الكورسات
          </button>

        </div>

        {/* Cards */}

        <div
          className="
            mt-16
            grid
            gap-8
            lg:grid-cols-3
          "
        >

          {courses.map((course, index) => (

            <motion.div
              key={course.title}
              initial={{
                opacity: 0,
                y: 40,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              whileHover={{
                y: -10,
              }}
              viewport={{
                once: true,
              }}
              transition={{
                delay: index * .1,
              }}
              className="
                overflow-hidden
                rounded-[30px]
                border
                border-white/10
                bg-white/5
                backdrop-blur-xl
              "
            >

              {/* Cover */}

              <div
                className={`
                  h-52
                  bg-gradient-to-br
                  ${course.color}
                  flex
                  items-center
                  justify-center
                `}
              >

                <h2
                  className="
                    text-5xl
                    font-black
                    text-white/90
                  "
                >
                  {course.category}
                </h2>

              </div>

              {/* Body */}

              <div className="p-7">

                <span
                  className="
                    rounded-full
                    bg-cyan-500/10
                    px-4
                    py-1
                    text-sm
                    text-cyan-300
                  "
                >
                  {course.level}
                </span>

                <h3
                  className="
                    mt-5
                    text-2xl
                    font-bold
                    text-white
                  "
                >
                  {course.title}
                </h3>

                <div
                  className="
                    mt-6
                    flex
                    flex-wrap
                    gap-5
                    text-slate-400
                  "
                >

                  <div className="flex items-center gap-2">

                    <Clock3 size={18} />

                    {course.duration}

                  </div>

                  <div className="flex items-center gap-2">

                    <Users size={18} />

                    {course.students}

                  </div>

                </div>

                <div
                  className="
                    mt-5
                    flex
                    items-center
                    justify-between
                  "
                >

                  <div className="flex items-center gap-2">

                    <Star
                      className="fill-yellow-400 text-yellow-400"
                      size={18}
                    />

                    <span className="text-white">

                      {course.rating}

                    </span>

                  </div>

                  <button
                    className="
                      flex
                      items-center
                      gap-2
                      rounded-xl
                      bg-cyan-500
                      px-5
                      py-2.5
                      font-semibold
                      text-white
                      transition
                      hover:scale-105
                    "
                  >

                    التفاصيل

                    <ArrowLeft size={16} />

                  </button>

                </div>

              </div>

            </motion.div>

          ))}

        </div>

      </div>

    </section>
  );
}