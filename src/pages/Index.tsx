import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Categories, { CategoryLabel } from "@/components/Categories";
import Restaurants from "@/components/Restaurants";
import HowItWorks from "@/components/HowItWorks";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import { useState } from "react";

const Index = () => {
  const [selectedCategory, setSelectedCategory] = useState<CategoryLabel>("All");

  return (
    <div className="min-h-screen bg-background pb-16">
      <Navbar />
      <Hero />
      <Categories selectedCategory={selectedCategory} onSelectCategory={setSelectedCategory} />
      <Restaurants selectedCategory={selectedCategory} />
      <HowItWorks />
      <CTA />
      <Footer />
    </div>
  );
};

export default Index;
