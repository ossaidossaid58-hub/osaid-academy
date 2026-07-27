import BuilderSidebar from "./BuilderSidebar";
import SectionsList from "./SectionsList";
import LessonEditor from "./LessonEditor";

export default function CourseBuilder() {
  return (
    <main className="flex min-h-screen bg-[#050816]">

      <BuilderSidebar />

      <div className="flex-1">

        <div className="border-b border-white/10 p-6">

          <h1 className="text-4xl font-black text-white">
            منشئ الكورس
          </h1>

          <p className="mt-2 text-slate-400">
            قم بإدارة الفصول والدروس والمحتوى.
          </p>

        </div>

        <div className="grid gap-8 p-8 xl:grid-cols-3">

          <div className="xl:col-span-2">

            <SectionsList />

          </div>

          <LessonEditor />

        </div>

      </div>

    </main>
  );
}