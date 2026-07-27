import { motion } from "framer-motion";
import {
  GraduationCap,
  BookOpen,
  Download,
  ShieldCheck,
  Users,
  LaptopMinimal,
} from "lucide-react";

const features = [
  {
    icon: GraduationCap,
    title: "كورسات احترافية",
    description:
      "دورات هندسية عملية تغطي AutoCAD و Revit و ETABS و SAFE وغيرها.",
  },
  {
    icon: LaptopMinimal,
    title: "برامج هندسية",
    description:
      "تحميل أحدث البرامج الهندسية مع شروحات التثبيت والتفعيل.",
  },
  {
    icon: BookOpen,
    title: "مكتبة هندسية",
    description:
      "آلاف الكتب والمراجع والمواصفات العالمية بصيغة PDF.",
  },
  {
    icon: Download,
    title: "ملفات جاهزة",
    description:
      "مشاريع، تفاصيل تنفيذ، ملفات CAD و Excel جاهزة للاستخدام.",
  },
  {
    icon: ShieldCheck,
    title: "شهادات إتمام",
    description:
      "احصل على شهادة بعد إنهاء الكورسات وتتبع تقدمك بالكامل.",
  },
  {
    icon: Users,
    title: "مجتمع المهندسين",
    description:
      "تواصل مع آلاف الطلبة والمهندسين وشارك خبراتك ومشاريعك.",
  },
];

export default function Features() {
  return (
    <section className="relative py-28">

      <div className="mx-auto max-w-7xl px-6">

        {/* Header */}

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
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
            لماذا Engineering Hub ؟
          </span>

          <h2
            className="
              mt-6
              text-5xl
              font-black
              text-white
            "
          >
            كل ما يحتاجه المهندس
            <span className="block text-cyan-400">
              في منصة واحدة
            </span>
          </h2>

          <p
            className="
              mx-auto
              mt-6
              max-w-3xl
              text-lg
              leading-8
              text-slate-400
            "
          >
            صممنا المنصة لتكون مرجعًا متكاملاً للطالب والمهندس، من
            التعلم وحتى التطبيق العملي.
          </p>

        </motion.div>

        {/* Cards */}

        <div
          className="
            mt-20
            grid
            gap-8
            md:grid-cols-2
            xl:grid-cols-3
          "
        >

          {features.map((feature, index) => {

            const Icon = feature.icon;

            return (

              <motion.div
                key={feature.title}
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
                  delay: index * 0.08,
                }}
                whileHover={{
                  y: -10,
                }}
                className="
                  group
                  relative
                  overflow-hidden
                  rounded-[30px]
                  border
                  border-white/10
                  bg-white/5
                  p-8
                  backdrop-blur-xl
                  transition-all
                  duration-300
                  hover:border-cyan-400/30
                "
              >

                <div
                  className="
                    absolute
                    right-0
                    top-0
                    h-32
                    w-32
                    rounded-full
                    bg-cyan-500/10
                    blur-3xl
                  "
                />

                <div
                  className="
                    flex
                    h-16
                    w-16
                    items-center
                    justify-center
                    rounded-2xl
                    bg-gradient-to-br
                    from-cyan-400
                    to-blue-600
                  "
                >
                  <Icon
                    size={30}
                    className="text-white"
                  />
                </div>

                <h3
                  className="
                    mt-8
                    text-2xl
                    font-bold
                    text-white
                  "
                >
                  {feature.title}
                </h3>

                <p
                  className="
                    mt-5
                    leading-8
                    text-slate-400
                  "
                >
                  {feature.description}
                </p>

              </motion.div>

            );

          })}

        </div>

      </div>

    </section>
  );
}