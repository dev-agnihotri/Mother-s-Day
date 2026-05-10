import HeroSection from "@/components/HeroSection";
import LetterSection from "@/components/LetterSection";
import PhotoGallery from "@/components/PhotoGallery";
import SacrificesSection from "@/components/SacrificesSection";
import FinalSection from "@/components/FinalSection";

const Index = () => {
  return (
    <main className="min-h-screen bg-background overflow-x-hidden">
      {/* Hero - Emotional Hook */}
      <HeroSection />
      
      {/* Section 1: Emotional Letter */}
      <LetterSection />
      
      {/* Section 2: Maa Photos */}
      <PhotoGallery />
      
      {/* Section 3: Unnoticed Sacrifices */}
      <SacrificesSection />
      
      {/* Section 4: Final Message */}
      <FinalSection />
    </main>
  );
};

export default Index;