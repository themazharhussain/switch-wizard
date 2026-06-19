import MainLayout from "@/layouts/MainLayout";
import Hero from "@/components/home/Hero";
import Stats from "@/components/home/Stats";
import HowItWorks from "@/components/home/HowItWorks";
import FAQ from "@/components/home/FAQ";
import CTABand from "@/components/home/CTABand";

export default function Home() {
  return (
    <MainLayout>
      <Hero />
      <Stats />
      <HowItWorks />
      <FAQ />
      <CTABand />
    </MainLayout>
  );
}
