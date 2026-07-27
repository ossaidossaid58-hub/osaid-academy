import { courses } from "../data/courses";
import { motion } from "framer-motion";
import { FaArrowRight } from "react-icons/fa";

function Courses() {
  return (
    <section className="bg-[#081B33] py-28">

      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center">

          <h2 className="text-5xl font-bold text-white">

            أشهر البرامج الهندسية

          </h2>

          <p className="text-gray-400 mt-5">

            ابدأ رحلتك مع أقوى البرامج المستخدمة في سوق العمل.

          </p>

        </div>

        <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-8 mt-20">

          {courses.map((course, index) => (

            <motion.div

              key={index}

              whileHover={{ y: -15 }}

              className="rounded-3xl overflow-hidden bg-white/5 backdrop-blur-xl border border-cyan-500/20"

            >

              <div
                className={`h-2 bg-gradient-to-r ${course.color}`}
              ></div>

              <div className="p-8">

                <h3 className="text-white text-3xl font-bold">

                  {course.title}

                </h3>

                <p className="text-cyan-400 mt-4">

                  {course.students} طالب

                </p>

                <p className="text-gray-400 mt-2">

                  {course.level}

                </p>

                <button className="mt-8 bg-cyan-500 hover:bg-cyan-600 transition w-full py-3 rounded-xl flex justify-center items-center gap-3 text-white">

                  ابدأ التعلم

                  <FaArrowRight />

                </button>

              </div>

            </motion.div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default Courses;