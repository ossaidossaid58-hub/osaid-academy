import { Search } from "lucide-react";

export default function SearchBar() {
  return (
    <div className="relative">

      <Search
        className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-500"
      />

      <input
        type="text"
        placeholder="ابحث عن كورس..."
        className="
          h-16
          w-full
          rounded-2xl
          border
          border-white/10
          bg-white/5
          pr-14
          pl-5
          text-white
          outline-none
          backdrop-blur-xl
          focus:border-cyan-400/30
        "
      />

    </div>
  );
}