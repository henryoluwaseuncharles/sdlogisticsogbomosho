import { motion } from "framer-motion";
import { Pizza, Salad, Beef, Coffee, IceCreamCone, Sandwich, UtensilsCrossed, Plus } from "lucide-react";

export const categoryLabels = [
  "All",
  "Local Food",
  "Grills",
  "Healthy",
  "Drinks",
  "Snacks",
  "Packages",
  "Main Dish",
  "Extras",
] as const;

export type CategoryLabel = (typeof categoryLabels)[number];

const categories = [
  { icon: Pizza, label: "Local Food", color: "bg-red-100 text-red-600" },
  { icon: Beef, label: "Grills", color: "bg-amber-100 text-amber-700" },
  { icon: Salad, label: "Healthy", color: "bg-green-100 text-green-600" },
  { icon: Coffee, label: "Drinks", color: "bg-orange-100 text-orange-700" },
  { icon: IceCreamCone, label: "Snacks", color: "bg-pink-100 text-pink-600" },
  { icon: Sandwich, label: "Packages", color: "bg-sky-100 text-sky-600" },
  { icon: UtensilsCrossed, label: "Main Dish", color: "bg-violet-100 text-violet-600" },
  { icon: Plus, label: "Extras", color: "bg-teal-100 text-teal-600" },
 ] as const;

interface CategoriesProps {
  selectedCategory: CategoryLabel;
  onSelectCategory: (category: CategoryLabel) => void;
}

const Categories = ({ selectedCategory, onSelectCategory }: CategoriesProps) => {
  return (
    <section id="menu" className="py-16 container mx-auto px-4 scroll-mt-24">
      <h2 className="font-heading text-2xl md:text-3xl font-bold text-foreground">
        What are you craving?
      </h2>
      <div className="mt-4">
        <button
          type="button"
          onClick={() => onSelectCategory("All")}
          className={`inline-flex items-center rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
            selectedCategory === "All"
              ? "bg-primary text-primary-foreground"
              : "bg-secondary text-foreground hover:bg-secondary/80"
          }`}
        >
          All Vendors
        </button>
      </div>
      <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 xl:grid-cols-8 gap-4">
        {categories.map((cat, i) => (
          <motion.button
            key={cat.label}
            type="button"
            onClick={() => onSelectCategory(cat.label)}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.07 }}
            whileHover={{ y: -4 }}
            className={`flex flex-col items-center gap-3 p-5 rounded-2xl border transition-all cursor-pointer ${
              selectedCategory === cat.label
                ? "bg-primary/10 border-primary shadow-lg"
                : "bg-card border-border hover:shadow-lg"
            }`}
          >
            <div className={`w-14 h-14 rounded-xl flex items-center justify-center ${cat.color}`}>
              <cat.icon className="w-7 h-7" />
            </div>
            <span className="text-sm font-semibold text-foreground">{cat.label}</span>
          </motion.button>
        ))}
      </div>
    </section>
  );
};

export default Categories;
