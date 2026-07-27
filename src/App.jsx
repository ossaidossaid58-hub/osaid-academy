import AppRoutes from "./routes";

import {
  Navbar,
  Footer,
  ScrollProgress,
} from "@/components/layout";

function App() {
  return (
    <>
      <ScrollProgress />
      <Navbar />
      <main className="min-h-screen bg-background text-foreground">
        <AppRoutes />
      </main>
      <Footer />
    </>
  );
}

export default App;