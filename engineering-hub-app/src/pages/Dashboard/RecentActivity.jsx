import {
  CheckCircle2,
  Award,
  PlayCircle,
} from "lucide-react";

const activity = [
  {
    icon: CheckCircle2,
    text: "أكملت درس أوامر الرسم",
  },
  {
    icon: PlayCircle,
    text: "بدأت كورس Revit",
  },
  {
    icon: Award,
    text: "حصلت على شهادة AutoCAD",
  },
];

export default function RecentActivity() {
  return (
    <section
      className="
        rounded-[30px]
        border
        border-white/10
        bg-[#0B1225]
        p-7
      "
    >

      <h2 className="text-2xl font-bold text-white">
        آخر النشاطات
      </h2>

      <div className="mt-8 space-y-6">

        {activity.map((item) => {

          const Icon = item.icon;

          return (

            <div
              key={item.text}
              className="flex items-center gap-4"
            >

              <div
                className="
                  flex
                  h-12
                  w-12
                  items-center
                  justify-center
                  rounded-xl
                  bg-cyan-500/10
                "
              >

                <Icon
                  className="text-cyan-400"
                />

              </div>

              <span className="text-slate-300">
                {item.text}
              </span>

            </div>

          );

        })}

      </div>

    </section>
  );
}