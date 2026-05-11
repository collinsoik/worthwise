import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { Hero } from "@/components/landing/hero";
import { Features } from "@/components/landing/features";
import { How } from "@/components/landing/how";
import { CTA } from "@/components/landing/cta";

export default function Page() {
  return (
    <main className="relative">
      <Nav />
      <Hero />
      <Features />
      <How />
      <CTA />
      <Footer />
    </main>
  );
}
