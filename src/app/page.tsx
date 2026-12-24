import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import SocialProof from "@/components/SocialProof";
import LiveDiagnosticDemo from "@/components/LiveDiagnosticDemo";
import Features from "@/components/Features";
import HowItWorks from "@/components/HowItWorks";
import Testimonials from "@/components/Testimonials";
import Comparison from "@/components/Comparison";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen apple-canvas-ambient text-foreground antialiased selection:bg-primary/20 selection:text-primary">
      <Navbar />
      <Hero />
      <SocialProof />
      <LiveDiagnosticDemo />
      <Features />
      <HowItWorks />
      <Testimonials />
      <Comparison />
      <FAQ />
      <Footer />
    </main>
  );
}
