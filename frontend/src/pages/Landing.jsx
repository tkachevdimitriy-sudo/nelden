import React from "react";
import { Header } from "../components/layout/Header";
import { Footer } from "../components/layout/Footer";
import { Hero } from "../components/interactive/Hero";
import { EquipmentShowcase } from "../components/interactive/EquipmentShowcase";
import { ServicesGrid } from "../components/interactive/ServicesGrid";
import { BusinessValue } from "../components/interactive/BusinessValue";
import { GlobalPresence } from "../components/interactive/GlobalPresence";
import { TestimonialsStrip } from "../components/interactive/TestimonialsStrip";
import { ScrollProgress } from "../components/interactive/ScrollProgress";
import { AIChatAssistant } from "../components/interactive/AIChatAssistant";

export default function Landing() {
  return (
    <div id="top" className="min-h-screen" style={{ background: "var(--light-bg)", color: "var(--text-dark)" }}>
      <ScrollProgress />
      <Header />
      <main>
        <Hero />
        <TestimonialsStrip />
        <EquipmentShowcase />
        <ServicesGrid />
        <BusinessValue />
        <GlobalPresence />
      </main>
      <Footer />
      <AIChatAssistant />
    </div>
  );
}
