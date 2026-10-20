import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Categories, { CategoryLabel } from "@/components/Categories";
import Restaurants from "@/components/Restaurants";
import PackageDelivery from "@/components/PackageDelivery";
import HowItWorks from "@/components/HowItWorks";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import { useState } from "react";

const Index = () => {
  const [selectedCategory, setSelectedCategory] = useState<CategoryLabel>("All");

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <Hero />
      <Categories selectedCategory={selectedCategory} onSelectCategory={setSelectedCategory} />
      <Restaurants selectedCategory={selectedCategory} />
      <PackageDelivery />
      <HowItWorks />
      <CTA />
      <Footer />
    </div>
  );
};

export default Index;
