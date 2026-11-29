import { Hero } from "@/components/hero/Hero";
import { site } from "@/lib/site";

export default function Home() {
  return (
    <>
      <main>
        <Hero />
      </main>
      <footer className="pointer-events-none fixed inset-x-0 bottom-3 text-center text-[11px] text-white/70">
        © {new Date().getFullYear()} {site.name}
      </footer>
    </>
  );
}
