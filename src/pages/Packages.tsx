import Navbar from "@/components/Navbar";
import PackageDelivery from "@/components/PackageDelivery";
import HowItWorks from "@/components/HowItWorks";
import DeliveryPriceList from "@/components/DeliveryPriceList";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

const Packages = () => {
  return (
    <div className="min-h-screen bg-background pb-16">
      <Navbar />
      <div className="pt-20">
        <PackageDelivery />
        <HowItWorks />
        <DeliveryPriceList />
        <CTA />
        <Footer />
      </div>
    </div>
  );
};

export default Packages;
