import {
  Hero,
  Problem,
  WhatIs,
  Flow,
  Environment,
  Dashboard,
  UseCases,
  Privacy,
  TechStack,
  Roadmap,
  FinalVision,
  Footer
} from "@/components/sections";

export default function Home() {
  return (
    <main>
      <Hero />
      <Problem />
      <WhatIs />
      <Flow />
      <Environment />
      <Dashboard />
      <UseCases />
      <Privacy />
      <TechStack />
      <Roadmap />
      <FinalVision />
      <Footer />
    </main>
  );
}
