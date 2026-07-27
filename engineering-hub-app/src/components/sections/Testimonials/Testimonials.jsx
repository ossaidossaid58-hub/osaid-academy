import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "محمد أحمد",
    job: "مهندس مدني",
    text: "أفضل منصة عربية تعلمت منها ETABS و SAFE، الشرح عملي ومنظم جداً.",
  },
  {
    name: "علي حسن",
    job: "طالب هندسة",
    text: "الكورسات مرتبة، والملفات الجاهزة وفرت عليّ ساعات طويلة من العمل.",
  },
  {
    name: "سيف خالد",
    job: "مهندس إنشائي",
    text: "واجهة المنصة جميلة وسريعة، والمحتوى بجودة ممتازة.",
  },
];

export default function Testimonials() {
  return (
    <section className="relative py-28">

      <div className="mx-auto max-w-7xl px-6">

        <div className="text-center">

          <span className="rounded-full border border-cyan-400/20 bg-cyan-500/10 px-5 py-2 text-cyan-300">
            آراء المستخدمين
          </span>

          <h2 className="mt-6 text-5xl font-black text-white">
            ماذا يقول طلابنا؟
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-slate-400">
            أكثر من 8500 طالب ومهندس يستخدمون المنصة يومياً.
          </p>

        </div>

        <div className="mt-20 grid gap-8 lg:grid-cols-3">

          {testimonials.map((item, index) => (

            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * .15 }}
              whileHover={{ y: -8 }}
              className="
                relative
                overflow-hidden
                rounded-[32px]
                border
                border-white/10
                bg-white/5
                p-8
                backdrop-blur-xl
              "
            >

              <Quote
                size={42}
                className="text-cyan-400/30"
              />

              <p className="mt-6 leading-8 text-slate-300">
                {item.text}
              </p>

              <div className="mt-8 flex gap-1">

                {[1,2,3,4,5].map((star)=>(
                  <Star
                    key={star}
                    size={18}
                    className="fill-yellow-400 text-yellow-400"
                  />
                ))}

              </div>

              <div className="mt-8">

                <h4 className="font-bold text-white">
                  {item.name}
                </h4>

                <p className="mt-2 text-sm text-slate-400">
                  {item.job}
                </p>

              </div>

            </motion.div>

          ))}

        </div>

      </div>

    </section>
  );
}