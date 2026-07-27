import {
  Video,
  FileText,
  Save,
} from "lucide-react";

export default function LessonEditor() {
  return (
    <aside
      className="
        rounded-[30px]
        border
        border-white/10
        bg-[#0B1225]
        p-6
      "
    >

      <h2 className="text-2xl font-bold text-white">
        محرر الدرس
      </h2>

      <div className="mt-8 space-y-5">

        <input
          placeholder="عنوان الدرس"
          className="
            h-12
            w-full
            rounded-xl
            bg-white/5
            px-4
            text-white
            outline-none
          "
        />

        <textarea
          rows={5}
          placeholder="الوصف..."
          className="
            w-full
            rounded-xl
            bg-white/5
            p-4
            text-white
            outline-none
          "
        />

        <button className="flex w-full items-center justify-center gap-3 rounded-xl border border-white/10 py-4 text-white">

          <Video />

          رفع الفيديو

        </button>

        <button className="flex w-full items-center justify-center gap-3 rounded-xl border border-white/10 py-4 text-white">

          <FileText />

          إضافة ملفات

        </button>

        <button className="flex w-full items-center justify-center gap-3 rounded-xl bg-cyan-500 py-4 text-white">

          <Save />

          حفظ الدرس

        </button>

      </div>

    </aside>
  );
}