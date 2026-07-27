import { Award, Download } from "lucide-react";

export default function Certificates() {
  return (
    <section
      className="
        mt-8
        rounded-[30px]
        border
        border-white/10
        bg-[#0B1225]
        p-7
      "
    >

      <h2 className="text-2xl font-bold text-white">
        الشهادات
      </h2>

      <div
        className="
          mt-8
          rounded-2xl
          bg-white/5
          p-6
        "
      >

        <Award
          size={40}
          className="text-yellow-400"
        />

        <h3 className="mt-5 text-xl font-bold text-white">
          AutoCAD Certificate
        </h3>

        <p className="mt-2 text-slate-400">
          تاريخ الإصدار: 12 / 07 / 2026
        </p>

        <button
          className="
            mt-6
            flex
            items-center
            gap-3
            rounded-xl
            bg-cyan-500
            px-5
            py-3
            text-white
          "
        >
          <Download size={18}/>
          تحميل PDF
        </button>

      </div>

    </section>
  );
}