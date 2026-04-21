import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import PartnersSection from "@/components/PartnersSection";
import EnquiryForm from "@/components/EnquiryForm";
import ProcessSection from "@/components/ProcessSection";
import StudyAbroadSection from "@/components/StudyAbroadSection";
import VisaSection from "@/components/VisaSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import LocateSection from "@/components/LocateSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <HeroSection />
      <PartnersSection />
      <EnquiryForm />
      <ProcessSection />
      <StudyAbroadSection />
      <VisaSection />
      <TestimonialsSection />
      <LocateSection />
      <Footer />
    </div>
  );
};

export default Index;
