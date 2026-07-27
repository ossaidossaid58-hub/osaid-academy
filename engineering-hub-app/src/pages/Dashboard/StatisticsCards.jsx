import {
  BookOpen,
  Clock3,
  Award,
  TrendingUp,
} from "lucide-react";

const stats = [
  {
    title: "الكورسات",
    value: "12",
    icon: BookOpen,
  },
  {
    title: "ساعات التعلم",
    value: "186",
    icon: Clock3,
  },
  {
    title: "الشهادات",
    value: "5",
    icon: Award,
  },
  {
    title: "نسبة الإنجاز",
    value: "82%",
    icon: TrendingUp,
  },
];

export default function StatisticsCards() {
  return (
    <section className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">

      {stats.map((item) => {

        const Icon = item.icon;

        return (

          <div
            key={item.title}
            className="
              rounded-3xl
              border
              border-white/10
              bg-[#0B1225]
              p-7
            "
          >

            <div className="flex items-center justify-between">

              <div>

                <p className="text-slate-400">

                  {item.title}

                </p>

                <h2 className="mt-3 text-4xl font-black text-white">

                  {item.value}

                </h2>

              </div>

              <div
                className="
                  flex
                  h-16
                  w-16
                  items-center
                  justify-center
                  rounded-2xl
                  bg-cyan-500/10
                "
              >

                <Icon
                  className="text-cyan-400"
                  size={30}
                />

              </div>

            </div>

          </div>

        );

      })}

    </section>
  );
}