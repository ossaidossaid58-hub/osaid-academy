import { User, ChevronDown } from "lucide-react";

export default function UserMenu() {
  return (
    <div className="flex items-center gap-3">
      <button
        className="
          flex
          items-center
          gap-3
          rounded-2xl
          border
          border-white/10
          bg-white/5
          px-4
          py-2
          text-white
          transition
          hover:bg-white/10
        "
      >
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-cyan-500">
          <User size={18} />
        </div>

        <div className="hidden text-right md:block">
          <p className="font-semibold">أسيد الراوي</p>
          <p className="text-xs text-slate-400">طالب</p>
        </div>

        <ChevronDown size={18} />
      </button>
    </div>
  );
}