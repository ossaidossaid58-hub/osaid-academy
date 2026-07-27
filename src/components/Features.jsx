import { motion } from "framer-motion";
import { FaLaptopCode, FaVideo, FaCertificate } from "react-icons/fa";

const features = [
  {
    icon: <FaLaptopCode size={40} />,
    title: "دورات احترافية",
    desc: "تعلم أشهر البرامج الهندسية بأحدث المناهج."
  },
  {
    icon: <FaVideo size={40} />,
    title: "دروس مسجلة",
    desc: "يمكنك مشاهدة الدروس في أي وقت."
  },
  {
    icon: <FaCertificate size={40} />,
    title: "شهادة إكمال",
    desc: "احصل على شهادة بعد إنهاء الدورة."
  }
];

function Features() {
  return (
    <section className="py-20 bg-slate-900 text-white">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-12">
          لماذا Engineering Hub؟
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((item, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -10 }}
              className="bg-slate-800 rounded-2xl p-8 text-center shadow-xl"
            >
              <div className="text-cyan-400 mb-5 flex justify-center">
                {item.icon}
              </div>

              <h3 className="text-2xl font-bold mb-3">
                {item.title}
              </h3>

              <p className="text-gray-300">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Features;