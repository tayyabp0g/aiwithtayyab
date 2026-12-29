import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import SkillsSection from "@/components/SkillsSection";
import ExperienceSection from "@/components/ExperienceSection";
import ProjectsSection from "@/components/ProjectsSection";
import ITSupportSection from "@/components/ITSupportSection";
import CertificatesSection from "@/components/CertificatesSection";
import EntertainmentSection from "@/components/EntertainmentSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import ChatAgent from "@/components/ChatAgent";
import ImmersiveEffects from "@/components/ImmersiveEffects";

export default function Home() {
  return (
    <main style={{ position: "relative" }}>
      <ImmersiveEffects />
      <Navbar />
      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <ITSupportSection />
      <ExperienceSection />
      <ProjectsSection />
      <CertificatesSection />
      <EntertainmentSection />
      <ContactSection />
      <Footer />
      <ChatAgent />
    </main>
  );
}
