import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronDown,
  PlayCircle,
  Lock,
  Clock3,
} from "lucide-react";

const sections = [
  {
    title: "المقدمة",
    duration: "18 دقيقة",
    lessons: [
      {
        title: "مقدمة عن الكورس",
        time: "04:10",
        free: true,
      },
      {
        title: "تنصيب AutoCAD",
        time: "08:20",
        free: true,
      },
      {
        title: "واجهة البرنامج",
        time: "06:15",
        free: false,
      },
    ],
  },
  {
    title: "أساسيات الرسم",
    duration: "2 ساعة",
    lessons: [
      {
        title: "Line",
        time: "15:22",
      },
      {
        title: "Circle",
        time: "11:50",
      },
      {
        title: "Trim & Extend",
        time: "21:14",
      },
      {
        title: "Offset",
        time: "18:40",
      },
    ],
  },
  {
    title: "المشاريع العملية",
    duration: "7 ساعات",
    lessons: [
      {
        title: "مشروع منزل سكني",
        time: "2:14:00",
      },
      {
        title: "مشروع فيلا",
        time: "3:01:30",
      },
    ],
  },
];

export default function Curriculum() {
  const [active, setActive] = useState(0);

  return (
    <section>

      <h2 className="mb-8 text-4xl font-black text-white">
        محتوى الكورس
      </h2>

      <div className="space-y-5">

        {sections.map((section, index) => (

          <div
            key={section.title}
            className="
              overflow-hidden
              rounded-3xl
              border
              border-white/10
              bg-[#0B1225]
            "
          >

            <button
              onClick={() =>
                setActive(active === index ? -1 : index)
              }
              className="
                flex
                w-full
                items-center
                justify-between
                p-7
              "
            >

              <div>

                <h3 className="text-right text-xl font-bold text-white">

                  {section.title}

                </h3>

                <p className="mt-2 text-slate-400">

                  {section.lessons.length} دروس • {section.duration}

                </p>

              </div>

              <motion.div
                animate={{
                  rotate: active === index ? 180 : 0,
                }}
              >
                <ChevronDown className="text-cyan-400" />
              </motion.div>

            </button>

            <AnimatePresence>

              {active === index && (

                <motion.div
                  initial={{
                    height: 0,
                    opacity: 0,
                  }}
                  animate={{
                    height: "auto",
                    opacity: 1,
                  }}
                  exit={{
                    height: 0,
                    opacity: 0,
                  }}
                >

                  {section.lessons.map((lesson) => (

                    <div
                      key={lesson.title}
                      className="
                        flex
                        items-center
                        justify-between
                        border-t
                        border-white/5
                        px-7
                        py-5
                      "
                    >

                      <div className="flex items-center gap-4">

                        {lesson.free ? (

                          <PlayCircle
                            className="text-cyan-400"
                            size={22}
                          />

                        ) : (

                          <Lock
                            className="text-slate-500"
                            size={20}
                          />

                        )}

                        <div>

                          <h4 className="text-white">

                            {lesson.title}

                          </h4>

                          {lesson.free && (

                            <span className="text-sm text-cyan-300">

                              مجاني

                            </span>

                          )}

                        </div>

                      </div>

                      <div className="flex items-center gap-2 text-slate-400">

                        <Clock3 size={16} />

                        {lesson.time}

                      </div>

                    </div>

                  ))}

                </motion.div>

              )}

            </AnimatePresence>

          </div>

        ))}

      </div>

    </section>
  );
}