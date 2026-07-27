import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "هل أستطيع مشاهدة الكورسات مدى الحياة؟",
    answer:
      "نعم، بمجرد الاشتراك في الكورس سيبقى متاحًا في حسابك ويمكنك العودة إليه في أي وقت.",
  },
  {
    question: "هل أحصل على شهادة بعد إنهاء الكورس؟",
    answer:
      "نعم، بعد إكمال جميع الدروس واجتياز المتطلبات ستحصل على شهادة إتمام.",
  },
  {
    question: "هل البرامج المرفقة أصلية؟",
    answer:
      "نوفر روابط وإصدارات موثوقة مع شروحات التثبيت وطريقة الاستخدام.",
  },
  {
    question: "هل أستطيع تحميل الملفات؟",
    answer:
      "نعم، جميع الملفات المرفقة مع الكورسات متاحة للتحميل حسب صلاحيات اشتراكك.",
  },
  {
    question: "هل تعمل المنصة على الهاتف؟",
    answer:
      "نعم، المنصة متوافقة مع الهواتف والأجهزة اللوحية وأجهزة الكمبيوتر.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState(0);

  return (
    <section className="relative py-28">

      <div className="mx-auto max-w-5xl px-6">

        <div className="text-center">

          <span className="rounded-full border border-cyan-400/20 bg-cyan-500/10 px-5 py-2 text-cyan-300">
            الأسئلة الشائعة
          </span>

          <h2 className="mt-6 text-5xl font-black text-white">
            لديك سؤال؟
          </h2>

          <p className="mt-5 text-slate-400">
            أكثر الأسئلة التي تصلنا من المستخدمين.
          </p>

        </div>

        <div className="mt-16 space-y-5">

          {faqs.map((item, index) => (

            <motion.div
              key={item.question}
              whileHover={{ y: -2 }}
              className="
                overflow-hidden
                rounded-3xl
                border
                border-white/10
                bg-white/5
                backdrop-blur-xl
              "
            >

              <button
                onClick={() =>
                  setOpen(open === index ? -1 : index)
                }
                className="
                  flex
                  w-full
                  items-center
                  justify-between
                  p-7
                "
              >

                <h3 className="text-right text-lg font-bold text-white">

                  {item.question}

                </h3>

                <motion.div
                  animate={{
                    rotate: open === index ? 180 : 0,
                  }}
                >
                  <ChevronDown className="text-cyan-400" />
                </motion.div>

              </button>

              <AnimatePresence>

                {open === index && (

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

                    <p
                      className="
                        px-7
                        pb-7
                        leading-8
                        text-slate-400
                      "
                    >
                      {item.answer}
                    </p>

                  </motion.div>

                )}

              </AnimatePresence>

            </motion.div>

          ))}

        </div>

      </div>

    </section>
  );
}