import {
  ChevronDown,
  GripVertical,
  Plus,
} from "lucide-react";

export default function SectionCard({ section }) {
  return (
    <div
      className="
        rounded-[28px]
        border
        border-white/10
        bg-[#0B1225]
      "
    >

      <div className="flex items-center justify-between p-6">

        <div className="flex items-center gap-4">

          <GripVertical className="text-slate-500"/>

          <div>

            <h3 className="text-xl font-bold text-white">

              {section.title}

            </h3>

            <p className="mt-1 text-slate-400">

              {section.lessons} دروس

            </p>

          </div>

        </div>

        <div className="flex gap-3">

          <button className="rounded-xl bg-cyan-500 p-3">

            <Plus size={18}/>

          </button>

          <button className="rounded-xl bg-white/5 p-3">

            <ChevronDown size={18}/>

          </button>

        </div>

      </div>

    </div>
  );
}