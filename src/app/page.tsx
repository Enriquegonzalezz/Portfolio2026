import Preloader from "@/components/Preloader";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import ProjectsSection from "@/components/ProjectsSection";
import HamburgerMenu from "@/components/HamburgerMenu";
import FlowingMenu from "@/components/FlowingMenu";

const contactItems = [
  {
    link: "https://wa.me/584144003697",
    text: "WhatsApp",
    image: "https://picsum.photos/600/400?random=1"
  },
  {
    link: "https://linkedin.com/in/enriquegonzadev",
    text: "LinkedIn",
    image: "https://picsum.photos/600/400?random=2"
  },
  {
    link: "mailto:enriquealfonzo123@gmail.com",
    text: "Gmail",
    image: "https://picsum.photos/600/400?random=3"
  }
];

export default function Home() {
  return (
    <main>
      <Preloader />
      <HamburgerMenu />
      <HeroSection />
      <AboutSection />
      <ProjectsSection />
      <div style={{ height: "600px", position: "relative" }}>
        <FlowingMenu
          items={contactItems}
          speed={15}
          textColor="#ffffff"
          bgColor="#060010"
          marqueeBgColor="#ffffff"
          marqueeTextColor="#060010"
          borderColor="#ffffff"
        />
      </div>
    </main>
  );
}
