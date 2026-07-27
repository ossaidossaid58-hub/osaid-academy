const items = [
  "الكل",
  "AutoCAD",
  "Revit",
  "ETABS",
  "SAFE",
  "Civil 3D",
];

export default function Categories() {
  return (
    <div className="flex flex-wrap gap-3">

      {items.map((item) => (

        <button
          key={item}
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
            hover:text-cyan-300
          "
        >
          {item}
        </button>

      ))}

    </div>
  );
}