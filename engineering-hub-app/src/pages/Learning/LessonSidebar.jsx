import {
  CheckCircle2,
  PlayCircle,
  Lock,
  Search,
} from "lucide-react";

const lessons = [
  {
    title: "مقدمة",
    completed: true,
  },
  {
    title: "تنصيب البرنامج",
    completed: true,
  },
  {
    title: "واجهة البرنامج",
    current: true,
  },
  {
    title: "Line Command",
    locked: true,
  },
  {
    title: "Circle Command",
    locked: true,
  },
];

export default function LessonSidebar() {
  return (
    <aside
      className="
        border-r
        border-white/10
        bg-[#08101f]
      "
    >

      <div className="p-6">

        <div className="relative">

          <Search
            size={18}
            className="absolute right-4 top-4 text-slate-500"
          />

          <input
            placeholder="بحث..."
            className="
              h-12
              w-full
              rounded-xl
              bg-white/5
              pr-12
              text-white
              outline-none
            "
          />

        </div>

      </div>

      <div className="space-y-2 px-4 pb-8">

        {lessons.map((lesson) => (

          <button
            key={lesson.title}
            className={`
              flex
              w-full
              items-center
              gap-4
              rounded-2xl
              p-4
              transition

              ${
                lesson.current
                  ? "bg-cyan-500/15"
                  : "hover:bg-white/5"
              }
            `}
          >

            {lesson.completed ? (
              <CheckCircle2 className="text-green-400"/>
            ) : lesson.locked ? (
              <Lock className="text-slate-500"/>
            ) : (
              <PlayCircle className="text-cyan-400"/>
            )}

            <span className="text-white">

              {lesson.title}

            </span>

          </button>

        ))}

      </div>

    </aside>
  );
}