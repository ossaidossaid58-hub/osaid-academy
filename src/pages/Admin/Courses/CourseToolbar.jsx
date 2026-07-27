import { Search, Plus, Filter } from "lucide-react";

export default function CourseToolbar() {
  return (
    <section className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">

      <div>

        <h1 className="text-4xl font-black text-white">
          إدارة الكورسات
        </h1>

        <p className="mt-2 text-slate-400">
          إنشاء وتعديل وإدارة جميع الكورسات.
        </p>

      </div>

      <div className="flex flex-wrap gap-4">

        <div className="relative">

          <Search
            className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500"
            size={18}
          />

          <input
            placeholder="بحث..."
            className="
              h-12
              rounded-xl
              border
              border-white/10
              bg-[#0B1225]
              pr-12
              pl-5
              text-white
              outline-none
            "
          />

        </div>

        <button
          className="
            flex
            items-center
            gap-2
            rounded-xl
            border
            border-white/10
            bg-[#0B1225]
            px-5
            text-white
          "
        >
          <Filter size={18} />
          تصفية
        </button>

        <button
          className="
            flex
            items-center
            gap-2
            rounded-xl
            bg-cyan-500
            px-6
            text-white
          "
        >
          <Plus size={18} />
          إنشاء كورس
        </button>

      </div>

    </section>
  );
}