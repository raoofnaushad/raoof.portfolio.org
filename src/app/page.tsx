import { Nav } from "@/components/Nav";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Build } from "@/components/sections/Build";
import { Work } from "@/components/sections/Work";
import { Skills } from "@/components/sections/Skills";
import { Research } from "@/components/sections/Research";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <div className="grain relative flex min-h-screen flex-1 flex-col">
      <Nav />
      <main className="flex-1">
        <Hero />
        <About />
        <Build />
        <Work />
        <Skills />
        <Research />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
