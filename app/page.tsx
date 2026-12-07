import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { Stats } from "@/components/Stats";
import { BuildChapter } from "@/components/BuildChapter";
import { Projects } from "@/components/Projects";
import { HowItWorks } from "@/components/HowItWorks";
import { ClosingCta } from "@/components/ClosingCta";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main id="main">
        <Hero />
        <Stats />
        <BuildChapter />
        <Projects />
        <HowItWorks />
        <ClosingCta />
      </main>
      <Footer />
    </>
  );
}
