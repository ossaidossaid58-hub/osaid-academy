import Container from "@/components/ui/Container/Container";
import SectionTitle from "@/components/ui/SectionTitle/SectionTitle";

import CourseCard from "./CourseCard";
import { courses } from "./coursesData";

export default function FeaturedCourses() {
  return (
    <section className="py-36">

      <Container>

        <SectionTitle
          title="الكورسات المميزة"
          subtitle="ابدأ التعلم مع أفضل الدورات الهندسية."
        />

        <div className="mt-20 grid gap-10 lg:grid-cols-3">

          {courses.map((course) => (
            <CourseCard
              key={course.id}
              course={course}
            />
          ))}

        </div>

      </Container>

    </section>
  );
}