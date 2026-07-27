import Container from "@/components/ui/Container/Container";
import SectionTitle from "@/components/ui/SectionTitle/SectionTitle";

import ProgramCard from "./ProgramCard";
import { programs } from "./programsData";

export default function Programs() {
  return (
    <section className="py-36">

      <Container>

        <SectionTitle
          title="أشهر البرامج الهندسية"
          subtitle="ابدأ رحلتك مع أشهر البرامج المستخدمة في سوق العمل."
        />

        <div className="mt-20 grid gap-10 md:grid-cols-2 xl:grid-cols-3">

          {programs.map((program) => (
            <ProgramCard
              key={program.id}
              program={program}
            />
          ))}

        </div>

      </Container>

    </section>
  );
}