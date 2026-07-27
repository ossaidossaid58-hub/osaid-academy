import { motion } from "framer-motion";
import {
  ArrowLeft,
  PlayCircle,
  Sparkles,
  ShieldCheck,
  BookOpen,
  Cpu,
} from "lucide-react";

import Button from "@/components/ui/Button/Button";

const features = [
  {
    icon: BookOpen,
    text: "120+ كورس احترافي",
  },
  {
    icon: Cpu,
    text: "35+ برنامج هندسي",
  },
  {
    icon: ShieldCheck,
    text: "شهادات معتمدة",
  },
];

export default function HeroContent() {
  return (
    <div className="relative">

      {/* Badge */}

      <motion.div
        initial={{ opacity: 0, y: -25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: .6 }}
        className="
          inline-flex
          items-center
          gap-3
          rounded-full
          border
          border-cyan-400/20
          bg-cyan-500/10
          px-5
          py-2
          backdrop-blur-xl
        "
      >
        <Sparkles
          size={18}
          className="text-cyan-400"
        />

        <span className="text-sm font-medium text-cyan-300">
          منصة تعليم هندسي احترافية
        </span>
      </motion.div>

      {/* Title */}

      <motion.h1
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          delay: .2,
          duration: .8,
        }}
        className="
          mt-8
          text-5xl
          font-black
          leading-tight
          text-white
          lg:text-7xl
        "
      >
        مستقبلك

        <span
          className="
            mt-2
            block
            bg-gradient-to-r
            from-cyan-400
            via-sky-400
            to-blue-500
            bg-clip-text
            text-transparent
          "
        >
          يبدأ من هنا
        </span>
      </motion.h1>

      {/* Description */}

      <motion.p
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          delay: .4,
          duration: .8,
        }}
        className="
          mt-8
          max-w-xl
          text-lg
          leading-9
          text-slate-300
          lg:text-xl
        "
      >
        تعلم البرامج الهندسية، احصل على الكورسات،
        الكتب، المشاريع، والملفات العملية داخل منصة
        واحدة صممت خصيصًا للطلاب والمهندسين.
      </motion.p>

      {/* Buttons */}

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          delay: .6,
        }}
        className="
          mt-12
          flex
          flex-wrap
          gap-5
        "
      >
        <Button
          size="lg"
          icon={<ArrowLeft size={18} />}
        >
          ابدأ الآن
        </Button>

        <Button
          variant="secondary"
          size="lg"
          icon={<PlayCircle size={20} />}
        >
          مشاهدة المنصة
        </Button>
      </motion.div>

      {/* Features */}

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{
          delay: .8,
        }}
        className="
          mt-14
          grid
          gap-4
          sm:grid-cols-3
        "
      >
        {features.map((item) => {
          const Icon = item.icon;

          return (
            <motion.div
              key={item.text}
              whileHover={{
                y: -6,
              }}
              className="
                rounded-2xl
                border
                border-white/10
                bg-white/5
                p-5
                backdrop-blur-xl
                transition-all
              "
            >
              <Icon
                className="text-cyan-400"
                size={24}
              />

              <p
                className="
                  mt-4
                  text-sm
                  font-medium
                  text-slate-300
                "
              >
                {item.text}
              </p>
            </motion.div>
          );
        })}
      </motion.div>

      {/* Bottom Numbers */}

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{
          delay: 1,
        }}
        className="
          mt-14
          flex
          flex-wrap
          gap-10
        "
      >
        {[
          ["8500+", "طالب"],
          ["120+", "كورس"],
          ["35+", "برنامج"],
        ].map(([number, title]) => (
          <div key={title}>
            <h2
              className="
                text-4xl
                font-black
                text-white
              "
            >
              {number}
            </h2>

            <p
              className="
                mt-2
                text-slate-400
              "
            >
              {title}
            </p>
          </div>
        ))}
      </motion.div>

    </div>
  );
}