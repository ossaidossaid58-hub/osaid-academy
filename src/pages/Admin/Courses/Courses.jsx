import CourseToolbar from "./CourseToolbar";
import CoursesTable from "./CoursesTable";

export default function Courses() {
  return (
    <main className="min-h-screen bg-[#050816]">

      <div className="mx-auto max-w-7xl p-8">

        <CourseToolbar />

        <CoursesTable />

      </div>

    </main>
  );
}