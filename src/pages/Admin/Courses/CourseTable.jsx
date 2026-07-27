import CourseRow from "./CourseRow";

const data = [
  {
    id: 1,
    title: "AutoCAD Complete",
    students: 425,
    price: "$39",
    status: "published",
  },
  {
    id: 2,
    title: "Revit Professional",
    students: 310,
    price: "$49",
    status: "draft",
  },
  {
    id: 3,
    title: "ETABS Master",
    students: 198,
    price: "$59",
    status: "published",
  },
];

export default function CoursesTable() {
  return (
    <div className="overflow-hidden rounded-[28px] border border-white/10 bg-[#0B1225]">

      <table className="w-full">

        <thead className="border-b border-white/10">

          <tr className="text-right text-slate-400">

            <th className="p-5">الكورس</th>
            <th>الطلاب</th>
            <th>السعر</th>
            <th>الحالة</th>
            <th>الإجراءات</th>

          </tr>

        </thead>

        <tbody>

          {data.map(course => (
            <CourseRow
              key={course.id}
              course={course}
            />
          ))}

        </tbody>

      </table>

    </div>
  );
}