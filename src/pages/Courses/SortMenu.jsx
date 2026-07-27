export default function SortMenu() {
  return (
    <select
      className="
        rounded-xl
        border
        border-white/10
        bg-[#0B1225]
        px-5
        py-3
        text-white
        outline-none
      "
    >
      <option>الأكثر شعبية</option>
      <option>الأحدث</option>
      <option>الأعلى تقييماً</option>
      <option>السعر</option>
    </select>
  );
}