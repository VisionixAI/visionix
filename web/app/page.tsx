import SiteShell from "@/components/SiteShell";
import HeroSection from "@/components/HeroSection";
import DemoSection from "@/components/DemoSection";
import RuntimePanel from "@/components/RuntimePanel";
import InstallSection from "@/components/InstallSection";

export default function HomePage() {
  return (
    <SiteShell>
      <HeroSection />
      <DemoSection />
      <RuntimePanel />
      <InstallSection />
    </SiteShell>
  );
}
