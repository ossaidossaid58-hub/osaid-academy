import Container from "@/components/ui/Container/Container";
import SectionTitle from "@/components/ui/SectionTitle/SectionTitle";

import BookCard from "./BookCard";
import { books } from "./booksData";

export default function Books() {
  return (
    <section className="py-36">

      <Container>

        <SectionTitle
          title="المكتبة الهندسية"
          subtitle="مجموعة من أهم الكتب والمراجع الهندسية."
        />

        <div className="mt-20 grid gap-10 md:grid-cols-2 xl:grid-cols-4">

          {books.map((book) => (
            <BookCard
              key={book.id}
              book={book}
            />
          ))}

        </div>

      </Container>

    </section>
  );
}