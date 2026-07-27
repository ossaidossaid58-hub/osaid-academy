import { ChevronLeft, ChevronRight } from "lucide-react";

export default function Pagination() {
  return (
    <div className="flex justify-center py-16">

      <div className="flex items-center gap-3">

        <button className="rounded-xl border border-white/10 bg-white/5 p-3 text-white hover:border-cyan-400/30">
          <ChevronRight />
        </button>

        {[1, 2, 3, 4, 5].map((page) => (
          <button
            key={page}
            className={`
              h-11
              w-11
              rounded-xl
              ${
                page === 1
                  ? "bg-cyan-500 text-white"
                  : "border border-white/10 bg-white/5 text-slate-300"
              }
            `}
          >
            {page}
          </button>
        ))}

        <button className="rounded-xl border border-white/10 bg-white/5 p-3 text-white hover:border-cyan-400/30">
          <ChevronLeft />
        </button>

      </div>

    </div>
  );
}