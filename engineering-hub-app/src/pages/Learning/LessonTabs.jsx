import { useState } from "react";
import { motion } from "framer-motion";
import {
  FileText,
  Download,
  MessageCircle,
  NotebookPen,
  FileDown,
} from "lucide-react";

const tabs = [
  "الوصف",
  "الملفات",
  "المناقشات",
  "ملاحظاتي",
];

export default function LessonTabs() {
  const [active, setActive] = useState("الوصف");

  return (
    <section className="px-8 py-10">

      {/* Tabs */}

      <div className="flex flex-wrap gap-3 border-b border-white/10 pb-4">

        {tabs.map((tab) => (

          <button
            key={tab}
            onClick={() => setActive(tab)}
            className={`
              relative
              rounded-xl
              px-6
              py-3
              font-medium
              transition

              ${
                active === tab
                  ? "text-white"
                  : "text-slate-400 hover:text-white"
              }
            `}
          >
            {active === tab && (

              <motion.div
                layoutId="lesson-tab"
                className="
                  absolute
                  inset-0
                  rounded-xl
                  bg-cyan-500/20
                "
              />

            )}

            <span className="relative z-10">
              {tab}
            </span>

          </button>

        ))}

      </div>

      {/* Description */}

      {active === "الوصف" && (

        <div className="mt-10">

          <div className="flex items-center gap-3">

            <FileText className="text-cyan-400"/>

            <h2 className="text-3xl font-bold text-white">

              وصف الدرس

            </h2>

          </div>

          <p className="mt-8 max-w-4xl leading-9 text-slate-400">

            في هذا الدرس سنتعرف على واجهة برنامج AutoCAD،
            وكيفية ترتيب النوافذ، وأشرطة الأدوات، وإعدادات
            المشروع قبل البدء بالرسم الهندسي.

          </p>

        </div>

      )}

      {/* Files */}

      {active === "الملفات" && (

        <div className="mt-10 grid gap-5">

          {[
            "Project Files.zip",
            "Drawing.dwg",
            "Lesson.pdf",
          ].map((file)=>(

            <div
              key={file}
              className="
                flex
                items-center
                justify-between
                rounded-2xl
                border
                border-white/10
                bg-white/5
                p-6
              "
            >

              <div className="flex items-center gap-4">

                <FileDown className="text-cyan-400"/>

                <span className="text-white">

                  {file}

                </span>

              </div>

              <button
                className="
                  rounded-xl
                  bg-cyan-500
                  px-5
                  py-2
                  text-white
                "
              >
                <Download size={18}/>
              </button>

            </div>

          ))}

        </div>

      )}

      {/* Discussion */}

      {active === "المناقشات" && (

        <div className="mt-10">

          <div className="rounded-3xl bg-[#0B1225] p-8">

            <div className="flex items-center gap-3">

              <MessageCircle className="text-cyan-400"/>

              <h2 className="text-2xl font-bold text-white">

                المناقشات

              </h2>

            </div>

            <textarea
              rows={5}
              placeholder="اكتب سؤالك..."
              className="
                mt-8
                w-full
                rounded-2xl
                border
                border-white/10
                bg-white/5
                p-5
                text-white
                outline-none
              "
            />

            <button
              className="
                mt-5
                rounded-xl
                bg-cyan-500
                px-6
                py-3
                text-white
              "
            >
              إرسال
            </button>

          </div>

        </div>

      )}

      {/* Notes */}

      {active === "ملاحظاتي" && (

        <div className="mt-10">

          <div className="flex items-center gap-3">

            <NotebookPen className="text-cyan-400"/>

            <h2 className="text-2xl font-bold text-white">

              ملاحظاتي

            </h2>

          </div>

          <textarea
            rows={10}
            placeholder="اكتب ملاحظاتك..."
            className="
              mt-8
              w-full
              rounded-3xl
              border
              border-white/10
              bg-[#0B1225]
              p-6
              text-white
              outline-none
            "
          />

          <button
            className="
              mt-5
              rounded-xl
              bg-cyan-500
              px-6
              py-3
              text-white
            "
          >
            حفظ الملاحظات
          </button>

        </div>

      )}

    </section>
  );
}