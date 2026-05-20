import Navbar from "@/components/navbar";
import Hero from "@/components/hero";
import Process from "@/components/process";
import TrustedTech from "@/components/trustedTech";
import Services from "@/components/services";
import Portfolio from "@/components/portfolio";

export default function Home() {
  return (
    <div className="">
      <main>
        <Navbar />
        <Hero />
        <TrustedTech />
        <Services />
        <Process />
        <Portfolio />
      </main>
    </div>
  );
}
