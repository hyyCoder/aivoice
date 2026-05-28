import { Footer } from "@/components/footer";
import { Landing } from "@/components/landing";
import { Navbar } from "@/components/navbar";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-cloud text-ink dark:bg-ink dark:text-cloud">
      <Navbar />
      <Landing />
      <Footer />
    </main>
  );
}
