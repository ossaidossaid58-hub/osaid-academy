import SearchBar from "./SearchBar";
import Categories from "./Categories";
import SortMenu from "./SortMenu";
import CourseFilters from "./CourseFilters";
import CourseCard from "./CourseCard";
import Pagination from "./Pagination";

const courses = new Array(12).fill(0);

export default function Courses() {
  return (
    <main className="min-h-screen bg-[#050816]">

      {/* Header */}

      <section className="border-b border-white/10">

        <div className="mx-auto max-w-7xl px-6 py-20">

          <h1 className="text-6xl font-black text-white">

            جميع الكورسات

          </h1>

          <p className="mt-5 max-w-2xl text-slate-400">

            أكثر من 120 كورس احترافي في الهندسة المدنية والمعمارية
            والميكانيكية والكهربائية.

          </p>

        </div>

      </section>

      {/* Filters */}

      <section className="mx-auto mt-10 max-w-7xl px-6">

        <SearchBar />

        <div className="mt-8 flex flex-wrap items-center justify-between gap-5">

          <Categories />

          <SortMenu />

        </div>

        <CourseFilters />

      </section>

      {/* Grid */}

      <section className="mx-auto mt-12 max-w-7xl px-6">

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">

          {courses.map((_, index) => (

            <CourseCard key={index} />

          ))}

        </div>

      </section>

      <Pagination />

    </main>
  );
}