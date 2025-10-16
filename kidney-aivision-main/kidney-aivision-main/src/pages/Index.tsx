import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import HowItWorks from "@/components/HowItWorks";
import Technology from "@/components/Technology";
import Demo from "@/components/Demo";
import Impact from "@/components/Impact";
import Team from "@/components/Team";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <HowItWorks />
      <Technology />
      <Demo />
      <Impact />
      <Team />
      <Contact />
      <Footer />
    </div>
  );
};

export default Index;
