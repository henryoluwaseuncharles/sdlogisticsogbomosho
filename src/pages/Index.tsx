import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Restaurants from "@/components/Restaurants";
import HowItWorks from "@/components/HowItWorks";
import DeliveryPriceList from "@/components/DeliveryPriceList";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background pb-16">
      <Navbar />
      <Hero />
      <Restaurants />
      <HowItWorks />
      <DeliveryPriceList />
      <CTA />
      <Footer />
    </div>
  );
};

export default Index;
