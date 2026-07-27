import {
  Pencil,
  Trash2,
  Eye,
} from "lucide-react";

export default function CourseRow({ course }) {
  return (
    <tr className="border-b border-white/5 hover:bg-white/5 transition">

      <td className="p-5">

        <h3 className="font-semibold text-white">
          {course.title}
        </h3>

      </td>

      <td className="text-slate-300">
        {course.students}
      </td>

      <td className="text-cyan-400">
        {course.price}
      </td>

      <td>

        <span
          className={
            course.status === "published"
              ? "rounded-full bg-green-500/10 px-4 py-2 text-green-400"
              : "rounded-full bg-yellow-500/10 px-4 py-2 text-yellow-400"
          }
        >
          {course.status === "published"
            ? "منشور"
            : "مسودة"}
        </span>

      </td>

      <td>

        <div className="flex gap-3">

          <button className="rounded-xl bg-white/5 p-3 hover:bg-cyan-500 transition">
            <Eye size={18} />
          </button>

          <button className="rounded-xl bg-white/5 p-3 hover:bg-yellow-500 transition">
            <Pencil size={18} />
          </button>

          <button className="rounded-xl bg-white/5 p-3 hover:bg-red-500 transition">
            <Trash2 size={18} />
          </button>

        </div>

      </td>

    </tr>
  );
}