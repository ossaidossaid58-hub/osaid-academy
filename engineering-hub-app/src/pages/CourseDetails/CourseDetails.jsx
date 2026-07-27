import CourseHero from "./CourseHero";
import CourseSidebar from "./CourseSidebar";
import CourseContent from "./CourseContent";
import Curriculum from "./Curriculum";
import Instructor from "./Instructor";
import Reviews from "./Reviews";
import RelatedCourses from "./RelatedCourses";

export default function CourseDetails() {
  return (
    <main className="min-h-screen bg-[#050816]">

      <CourseHero />

      <section className="mx-auto max-w-7xl px-6 py-16">

        <div className="grid gap-10 lg:grid-cols-3">

          <div className="lg:col-span-2 space-y-12">

            <CourseContent />

            <Curriculum />

            <Instructor />

            <Reviews />

          </div>

          <CourseSidebar />

        </div>

      </section>

      <RelatedCourses />

    </main>
  );
}