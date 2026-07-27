import {
  CheckCircle2,
  FileText,
  Video,
  Download,
} from "lucide-react";

const features = [
  "18 ساعة فيديو HD",
  "42 درساً عملياً",
  "15 مشروعاً كاملاً",
  "ملفات CAD جاهزة",
  "شهادة إتمام",
  "وصول مدى الحياة",
  "تحديثات مجانية",
  "دعم فني",
];

export default function CourseContent() {
  return (
    <section>

      <h2 className="text-4xl font-black text-white">
        ماذا ستتعلم؟
      </h2>

      <p className="mt-6 leading-9 text-slate-400">
        بعد إنهاء هذا الكورس ستكون قادراً على تنفيذ المخططات
        الهندسية باحتراف باستخدام AutoCAD، مع تطبيقات عملية
        تحاكي المشاريع الواقعية.
      </p>

      <div className="mt-10 grid gap-5 md:grid-cols-2">

        {features.map((item) => (

          <div
            key={item}
            className="
              flex
              items-center
              gap-4
              rounded-2xl
              border
              border-white/10
              bg-white/5
              p-5
            "
          >

            <CheckCircle2
              className="text-cyan-400"
            />

            <span className="text-white">

              {item}

            </span>

          </div>

        ))}

      </div>

      <div className="mt-12 grid gap-6 md:grid-cols-3">

        <div className="rounded-3xl bg-[#0B1225] p-7">

          <Video
            className="text-cyan-400"
            size={30}
          />

          <h3 className="mt-5 text-xl font-bold text-white">

            فيديوهات

          </h3>

          <p className="mt-3 text-slate-400">

            جميع الدروس بجودة عالية.

          </p>

        </div>

        <div className="rounded-3xl bg-[#0B1225] p-7">

          <Download
            className="text-cyan-400"
            size={30}
          />

          <h3 className="mt-5 text-xl font-bold text-white">

            ملفات

          </h3>

          <p className="mt-3 text-slate-400">

            جميع الملفات قابلة للتحميل.

          </p>

        </div>

        <div className="rounded-3xl bg-[#0B1225] p-7">

          <FileText
            className="text-cyan-400"
            size={30}
          />

          <h3 className="mt-5 text-xl font-bold text-white">

            تمارين

          </h3>

          <p className="mt-3 text-slate-400">

            تطبيقات ومشاريع عملية.

          </p>

        </div>

      </div>

    </section>
  );
}