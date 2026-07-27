const filters = [
  "مجاني",
  "مدفوع",
  "شهادة",
  "مبتدئ",
  "متوسط",
  "احترافي",
];

export default function CourseFilters() {
  return (
    <div className="mt-8 flex flex-wrap gap-3">

      {filters.map((filter) => (

        <button
          key={filter}
          className="
            rounded-xl
            border
            border-white/10
            bg-white/5
            px-5
            py-2.5
            text-slate-300
            transition
            hover:border-cyan-400/30
            hover:bg-cyan-500/10
            hover:text-cyan-300
          "
        >
          {filter}
        </button>

      ))}

    </div>
  );
}