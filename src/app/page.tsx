import CenterServices from "@/components/landing/CenterServices";
import DigikalaSection from "@/components/landing/DigikalaSection";
import Footer from "@/components/landing/Footer";
import FooterAddress from "@/components/landing/FooterAddress";
import { LandingHeader } from "@/components/landing/Header";
import Hero from "@/components/landing/Hero";
import LeadForm from "@/components/landing/LeadForm";
import ProcessSteps from "@/components/landing/ProcessSteps";

export function Container({ children }: { children: React.ReactNode }) {
  return <div className="w-full px-20">{children}</div>;
}

export default function Page() {
  return (
    <main>
      <LandingHeader />
      <Hero />
      <CenterServices />
      <ProcessSteps />
      <DigikalaSection />
      <LeadForm />
      <FooterAddress />
      <Footer />
    </main>
  );
}
