import { motion } from "framer-motion";
import {
  Users,
  GraduationCap,
  Download,
  Trophy,
} from "lucide-react";

const stats = [
  {
    icon: Users,
    number: "8500+",
    title: "طالب نشط",
  },
  {
    icon: GraduationCap,
    number: "120+",
    title: "كورس احترافي",
  },
  {
    icon: Download,
    number: "5000+",
    title: "ملف قابل للتحميل",
  },
  {
    icon: Trophy,
    number: "98%",
    title: "نسبة رضا الطلاب",
  },
];

export default function Statistics() {
  return (
    <section className="relative py-28">

      <div className="mx-auto max-w-7xl px-6">

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-4">

          {stats.map((item, index) => {

            const Icon = item.icon;

            return (

              <motion.div
                key={item.title}
                initial={{
                  opacity: 0,
                  y: 40,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{
                  once: true,
                }}
                transition={{
                  delay: index * .1,
                }}
                whileHover={{
                  y: -8,
                }}
                className="
                  relative
                  overflow-hidden
                  rounded-[32px]
                  border
                  border-white/10
                  bg-white/5
                  p-8
                  text-center
                  backdrop-blur-xl
                "
              >

                <div
                  className="
                    absolute
                    -top-10
                    -right-10
                    h-36
                    w-36
                    rounded-full
                    bg-cyan-500/10
                    blur-3xl
                  "
                />

                <div
                  className="
                    mx-auto
                    flex
                    h-20
                    w-20
                    items-center
                    justify-center
                    rounded-3xl
                    bg-gradient-to-br
                    from-cyan-400
                    to-blue-600
                  "
                >

                  <Icon
                    size={34}
                    className="text-white"
                  />

                </div>

                <h2 className="mt-8 text-5xl font-black text-white">

                  {item.number}

                </h2>

                <p className="mt-4 text-lg text-slate-400">

                  {item.title}

                </p>

              </motion.div>

            );

          })}

        </div>

      </div>

    </section>
  );
}