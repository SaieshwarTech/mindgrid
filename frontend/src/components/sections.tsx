"use client";

import { motion } from "framer-motion";
import { SectionTitle } from "@/components/ui/section-title";
import { BrainScene } from "@/components/three/brain-scene";
import { stack } from "@/lib/data";

const fade = { initial: { opacity: 0, y: 18 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { duration: 0.7 } };

export function Hero() {
  return (
    <section className="section pt-28 md:pt-36">
      <div className="grid md:grid-cols-2 gap-8 items-center">
        <motion.div {...fade}>
          <p className="text-cyan-300 uppercase tracking-[0.2em] text-xs">MindGrid</p>
          <h1 className="text-5xl md:text-7xl font-semibold mt-4">The Future of Mental Health Intelligence Systems</h1>
          <p className="text-xl text-white/75 mt-6">Not an App. An Emotional Infrastructure.</p>
          <div className="flex gap-3 mt-8">
            <button className="px-6 py-3 rounded-xl bg-cyan-300 text-black font-medium">Request Demo</button>
            <button className="px-6 py-3 rounded-xl glass">Read Whitepaper</button>
          </div>
        </motion.div>
        <motion.div {...fade}><BrainScene /></motion.div>
      </div>
    </section>
  );
}

export function Problem() {
  const items = ["Burnout", "Emotional overload", "Silent mental struggles", "Reactive care systems"];
  return <section className="section"><SectionTitle eyebrow="Problem" title="A hidden emotional systems failure" subtitle="Institutions optimize infrastructure while emotional health remains invisible until crisis." /><div className="grid-auto">{items.map((x) => <article key={x} className="glass rounded-2xl p-6"><h3 className="text-xl">{x}</h3><p className="text-white/70 mt-2">Preventive insights are missing from modern environments.</p></article>)}</div></section>;
}

export function WhatIs() {
  return <section className="section"><SectionTitle eyebrow="What Is MindGrid" title="AI + Psychology Infrastructure" subtitle="A continuous intelligence layer combining behavioral analytics, stress prediction, emotional mapping, and adaptive responses." /></section>;
}

export function Flow() {
  const nodes = ["Sensors", "AI Engine", "Behavioral Analysis", "Adaptive Response", "Dashboard"];
  return <section className="section"><SectionTitle eyebrow="System Flow" title="From signal to supportive action" /><div className="grid md:grid-cols-5 gap-3">{nodes.map((n) => <div key={n} className="glass rounded-xl p-4 text-center text-sm">{n}</div>)}</div></section>;
}

export function Environment() {
  return <section className="section"><SectionTitle eyebrow="Adaptive Environment" title="Spaces that respond to people" subtitle="Smart classrooms, offices, calming audio, and adaptive lighting based on emotional load patterns." /></section>;
}

export function Dashboard() {
  return <section className="section"><SectionTitle eyebrow="AI Dashboard" title="Emotional heatmaps and burnout analytics" /><div className="grid-auto"><div className="glass rounded-2xl p-6 h-40">Emotional Heatmap</div><div className="glass rounded-2xl p-6 h-40">Wellness Trend</div><div className="glass rounded-2xl p-6 h-40">Cognitive Load</div></div></section>;
}

export function UseCases() {
  return <section className="section"><SectionTitle eyebrow="Use Cases" title="Campus, enterprise, and city-scale wellness intelligence" /><div className="grid md:grid-cols-3 gap-4"><div className="glass rounded-2xl p-6">College Use Case</div><div className="glass rounded-2xl p-6">Corporate Use Case</div><div className="glass rounded-2xl p-6">Smart City Use Case</div></div></section>;
}

export function Privacy() {
  return <section className="section"><SectionTitle eyebrow="Privacy and Ethics" title="Consent-based encrypted emotional analytics" subtitle="Anonymous trend intelligence, privacy-first architecture, and human governance loops." /></section>;
}

export function TechStack() {
  return <section className="section"><SectionTitle eyebrow="Technology" title="Built for resilient scale" /><div className="grid-auto">{stack.map((s) => <div key={s} className="glass rounded-xl p-4">{s}</div>)}</div></section>;
}

export function Roadmap() {
  const phases = ["AI Dashboard", "Environment Adaptation", "Wearable Integration", "Smart Campus", "Smart City"];
  return <section className="section"><SectionTitle eyebrow="Roadmap" title="Five-phase deployment strategy" /><ol className="space-y-3">{phases.map((p, i) => <li key={p} className="glass rounded-xl p-4">Phase {i + 1}: {p}</li>)}</ol></section>;
}

export function FinalVision() {
  return <section className="section text-center"><p className="text-3xl md:text-5xl font-semibold">Technology learned to understand machines. It is time for technology to understand humans.</p></section>;
}

export function Footer() {
  return <footer className="section pt-10"><div className="glass rounded-3xl p-8"><h3 className="text-2xl">MindGrid Newsletter</h3><p className="text-white/70 mt-2">AI research updates and psychology innovation briefs.</p><div className="flex gap-3 mt-4"><input aria-label="Email" placeholder="you@company.com" className="bg-black/30 border border-white/20 rounded-xl px-4 py-3 flex-1" /><button className="px-5 py-3 rounded-xl bg-cyan-300 text-black">Subscribe</button></div></div></footer>;
}
