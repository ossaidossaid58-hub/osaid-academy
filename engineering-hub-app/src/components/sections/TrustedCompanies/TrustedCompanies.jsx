import { motion } from "framer-motion";
import {
  Building2,
  Compass,
  HardHat,
  Landmark,
  PencilRuler,
  Wrench,
} from "lucide-react";

const companies = [
  {
    title: "AutoCAD",
    icon: PencilRuler,
  },
  {
    title: "Revit",
    icon: Building2,
  },
  {
    title: "ETABS",
    icon: Landmark,
  },
  {
    title: "SAFE",
    icon: HardHat,
  },
  {
    title: "Civil 3D",
    icon: Compass,
  },
  {
    title: "SAP2000",
    icon: Wrench,
  },
];

export default function TrustedCompanies() {
  return (
    <section className="relative overflow-hidden py-24">

      <div className="mx-auto max-w-7xl px-6">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: .7 }}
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
              text-sm
              font-semibold
              text-cyan-300
            "
          >
            البرامج التي ستتعلمها
          </span>

          <h2
            className="
              mt-6
              text-4xl
              font-black
              text-white
              lg:text-5xl
            "
          >
            تعلم أشهر البرامج الهندسية
          </h2>

          <p
            className="
              mx-auto
              mt-5
              max-w-2xl
              text-lg
              leading-8
              text-slate-400
            "
          >
            نوفر مسارات تعليمية احترافية تغطي أشهر البرامج المستخدمة
            في سوق العمل الهندسي.
          </p>

        </motion.div>

        <div
          className="
            mt-16
            grid
            gap-6
            sm:grid-cols-2
            lg:grid-cols-3
          "
        >

          {companies.map((company, index) => {

            const Icon = company.icon;

            return (

              <motion.div
                key={company.title}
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
                  delay: index * .08,
                }}
                whileHover={{
                  y: -8,
                  scale: 1.02,
                }}
                className="
                  group
                  rounded-3xl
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
                    mt-6
                    text-2xl
                    font-bold
                    text-white
                  "
                >
                  {company.title}
                </h3>

                <p
                  className="
                    mt-3
                    leading-7
                    text-slate-400
                  "
                >
                  كورسات عملية ومشاريع تطبيقية تساعدك على إتقان
                  البرنامج واستخدامه في المشاريع الواقعية.
                </p>

              </motion.div>

            );

          })}

        </div>

      </div>

    </section>
  );
}