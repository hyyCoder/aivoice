import { Footer } from "@/components/footer";
import { Navbar } from "@/components/navbar";
import { featureCards } from "@/lib/constants";

export const metadata = { title: "Features" };

export default function FeaturesPage() {
  return (
    <main className="min-h-screen bg-cloud text-ink dark:bg-ink dark:text-cloud">
      <Navbar />
      <section className="mx-auto max-w-7xl px-6 pb-16 pt-32">
        <p className="text-sm font-black uppercase tracking-[.22em] text-electric">Features</p>
        <h1 className="mt-3 max-w-4xl text-4xl font-black sm:text-6xl">Everything needed to outperform basic voice filters.</h1>
        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {featureCards.map(({ icon: Icon, title, text }) => (
            <article key={title} className="glass rounded-3xl p-6 shadow-soft">
              <Icon className="h-7 w-7 text-electric" />
              <h2 className="mt-5 text-xl font-semibold">{title}</h2>
              <p className="mt-3 text-sm leading-6 text-ink/65 dark:text-cloud/65">{text}</p>
            </article>
          ))}
        </div>
      </section>
      <Footer />
    </main>
  );
}
