import { motion } from "framer-motion";
import {
  Clock3,
  Users,
  Star,
  Heart,
  PlayCircle,
  ArrowLeft,
  BarChart3,
} from "lucide-react";

export default function CourseCard() {
  return (
    <motion.article
      whileHover={{
        y: -8,
      }}
      transition={{
        duration: 0.25,
      }}
      className="
        group
        overflow-hidden
        rounded-[32px]
        border
        border-white/10
        bg-[#0B1225]/80
        backdrop-blur-xl
      "
    >
      {/* Cover */}

      <div className="relative h-60 overflow-hidden">

        <div
          className="
            absolute
            inset-0
            bg-gradient-to-br
            from-cyan-500
            via-blue-600
            to-indigo-700
          "
        />

        <div
          className="
            absolute
            inset-0
            bg-black/20
          "
        />

        <button
          className="
            absolute
            right-5
            top-5
            flex
            h-11
            w-11
            items-center
            justify-center
            rounded-full
            bg-white/10
            backdrop-blur-xl
            transition
            hover:bg-red-500
          "
        >
          <Heart size={18} />
        </button>

        <div
          className="
            absolute
            left-1/2
            top-1/2
            -translate-x-1/2
            -translate-y-1/2
          "
        >
          <div
            className="
              flex
              h-20
              w-20
              items-center
              justify-center
              rounded-full
              bg-white/15
              backdrop-blur-xl
              transition
              group-hover:scale-110
            "
          >
            <PlayCircle
              size={42}
              className="text-white"
            />
          </div>
        </div>

        <div
          className="
            absolute
            bottom-5
            left-5
            rounded-full
            bg-black/40
            px-4
            py-2
            text-sm
            text-white
            backdrop-blur
          "
        >
          AutoCAD
        </div>
      </div>

      {/* Content */}

      <div className="p-7">

        <div className="flex items-center justify-between">

          <span
            className="
              rounded-full
              bg-cyan-500/10
              px-4
              py-1.5
              text-sm
              text-cyan-300
            "
          >
            مبتدئ
          </span>

          <div className="flex items-center gap-2">

            <Star
              size={18}
              className="fill-yellow-400 text-yellow-400"
            />

            <span className="text-white">
              4.9
            </span>

          </div>

        </div>

        <h2
          className="
            mt-6
            text-2xl
            font-bold
            text-white
          "
        >
          AutoCAD Complete Course
        </h2>

        <p
          className="
            mt-4
            leading-8
            text-slate-400
          "
        >
          تعلم AutoCAD من الصفر حتى الاحتراف مع مشاريع عملية
          وتمارين تطبيقية.
        </p>

        {/* Info */}

        <div
          className="
            mt-8
            grid
            grid-cols-3
            gap-4
          "
        >
          <div className="rounded-2xl bg-white/5 p-4 text-center">

            <Clock3
              size={18}
              className="mx-auto text-cyan-400"
            />

            <p className="mt-3 text-xs text-slate-400">

              المدة

            </p>

            <h4 className="mt-1 text-white">

              18 ساعة

            </h4>

          </div>

          <div className="rounded-2xl bg-white/5 p-4 text-center">

            <Users
              size={18}
              className="mx-auto text-cyan-400"
            />

            <p className="mt-3 text-xs text-slate-400">

              الطلاب

            </p>

            <h4 className="mt-1 text-white">

              2450

            </h4>

          </div>

          <div className="rounded-2xl bg-white/5 p-4 text-center">

            <BarChart3
              size={18}
              className="mx-auto text-cyan-400"
            />

            <p className="mt-3 text-xs text-slate-400">

              المستوى

            </p>

            <h4 className="mt-1 text-white">

              Beginner

            </h4>

          </div>

        </div>

        {/* Footer */}

        <div
          className="
            mt-8
            flex
            items-center
            justify-between
          "
        >

          <div>

            <p className="text-sm text-slate-400">

              السعر

            </p>

            <h3
              className="
                mt-1
                text-3xl
                font-black
                text-cyan-400
              "
            >
              39$
            </h3>

          </div>

          <button
            className="
              flex
              items-center
              gap-3
              rounded-2xl
              bg-gradient-to-r
              from-cyan-500
              to-blue-600
              px-6
              py-3.5
              font-semibold
              text-white
              transition
              hover:scale-105
            "
          >
            عرض الكورس

            <ArrowLeft size={18} />
          </button>

        </div>

      </div>

    </motion.article>
  );
}