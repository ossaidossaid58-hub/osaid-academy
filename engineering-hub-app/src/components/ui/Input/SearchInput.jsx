import { Search, X } from "lucide-react";

export default function SearchInput({
  value,
  onChange,
  placeholder = "ابحث..."
}) {
  return (
    <div className="relative">

      <Search
        size={20}
        className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-500"
      />

      <input
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="
          h-14
          w-full
          rounded-2xl
          border
          border-white/10
          bg-[#0B1225]
          pr-14
          pl-12
          text-white
          outline-none
          transition
          focus:border-cyan-400
        "
      />

      {value && (
        <button
          className="absolute left-4 top-1/2 -translate-y-1/2"
        >
          <X
            size={18}
            className="text-slate-500"
          />
        </button>
      )}

    </div>
  );
}