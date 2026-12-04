import { Hero } from "@/components/home/Hero";
import { RatesTicker } from "@/components/home/RatesTicker";
import { HowItWorks } from "@/components/home/HowItWorks";
import { Features } from "@/components/home/Features";
import { WhoItsFor } from "@/components/home/WhoItsFor";
import { Security } from "@/components/home/Security";
import { Faq } from "@/components/home/Faq";
import { CtaBanner } from "@/components/layout/CtaBanner";

export default function HomePage() {
  return (
    <>
      <Hero />
      <RatesTicker />
      <HowItWorks />
      <Features />
      <WhoItsFor />
      <Security />
      <Faq />
      <CtaBanner />
    </>
  );
}
