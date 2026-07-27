import SectionCard from "./SectionCard";

const sections = [
  {
    id: 1,
    title: "الفصل الأول",
    lessons: 5,
  },
  {
    id: 2,
    title: "الفصل الثاني",
    lessons: 7,
  },
];

export default function SectionsList() {
  return (
    <section>

      <div className="mb-8 flex items-center justify-between">

        <h2 className="text-3xl font-black text-white">
          الفصول
        </h2>

        <button
          className="
            rounded-xl
            bg-cyan-500
            px-5
            py-3
            text-white
          "
        >
          إضافة فصل
        </button>

      </div>

      <div className="space-y-6">

        {sections.map((section) => (
          <SectionCard
            key={section.id}
            section={section}
          />
        ))}

      </div>

    </section>
  );
}