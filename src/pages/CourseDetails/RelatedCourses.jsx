import CourseCard from "../Courses/CourseCard";

export default function RelatedCourses() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-24">

      <h2 className="mb-12 text-5xl font-black text-white">
        كورسات مشابهة
      </h2>

      <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">

        <CourseCard />
        <CourseCard />
        <CourseCard />

      </div>

    </section>
  );
}