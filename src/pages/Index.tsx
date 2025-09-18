import { Hero } from "@/components/Hero";
import { Problem } from "@/components/Problem";
import { Solution } from "@/components/Solution";
import { Features } from "@/components/Features";
import { Architecture } from "@/components/Architecture";
import { Roadmap } from "@/components/Roadmap";
import { CallToAction } from "@/components/CallToAction";
import { Navigation } from "@/components/Navigation";

const Index = () => {
  return (
    <main className="bg-background">
      <Navigation />
      <Hero />
      <Problem />
      <Solution />
      <Features />
      <Architecture />
      <Roadmap />
      <CallToAction />
    </main>
  );
};

export default Index;