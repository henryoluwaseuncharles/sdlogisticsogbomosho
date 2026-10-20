import { motion } from "framer-motion";
import { Star, Clock } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import { useRestaurants } from "@/contexts/RestaurantsContext";
import { CategoryLabel } from "@/components/Categories";

const categoryKeywords: Record<Exclude<CategoryLabel, "All">, string[]> = {
  "Local Food": [
    "local",
    "nigerian",
    "african",
    "rice",
    "swallow",
    "amala",
    "eba",
    "semo",
    "egusi",
    "ewedu",
    "gbegiri",
    "beans",
    "yam",
    "native",
  ],
  Grills: ["grill", "grilled", "bbq", "peppered", "asun", "shawarma", "wings", "catfish", "protein"],
  Healthy: ["healthy", "salad", "smoothie", "fruit", "veggie", "vegetable", "boiled", "yoghurt", "fish"],
  Drinks: ["drink", "water", "juice", "coke", "fanta", "sprite", "malt", "monster", "hollandia", "coffee", "tea"],
  Snacks: ["snack", "pastr", "pie", "roll", "doughnut", "donut", "chips", "fries", "burger", "cake", "pizza", "ice cream"],
  Packages: ["package", "pack", "combo", "platter", "takeaway", "container", "foam", "with sides", "family"],
  "Main Dish": [
    "main dish",
    "dish",
    "jollof",
    "fried rice",
    "native rice",
    "ofada",
    "pounded yam",
    "amala",
    "eba",
    "semo",
    "spaghetti",
    "macaroni",
    "noodles",
    "indomie",
    "porridge",
    "soup",
    "stew",
    "beans",
    "yam",
    "swallow",
  ],
  Extras: [
    "extra",
    "extras",
    "add-on",
    "addon",
    "sauce",
    "meat",
    "chicken",
    "beef",
    "turkey",
    "egg",
    "plantain",
    "protein",
    "sides",
    "gari",
  ],
};

interface RestaurantsProps {
  selectedCategory: CategoryLabel;
}

const restaurantMatchesCategory = (restaurantText: string, selectedCategory: CategoryLabel) => {
  if (selectedCategory === "All") return true;
  return categoryKeywords[selectedCategory].some((keyword) => restaurantText.includes(keyword));
};

const Restaurants = ({ selectedCategory }: RestaurantsProps) => {
  const { restaurants } = useRestaurants();

  const filteredRestaurants = restaurants.filter((restaurant) => {
    const restaurantText = [
      restaurant.cuisine,
      restaurant.description,
      ...restaurant.menu.map((item) => `${item.name} ${item.category}`),
    ]
      .join(" ")
      .toLowerCase();

    return restaurantMatchesCategory(restaurantText, selectedCategory);
  });

  return (
    <section id="vendors" className="py-16 bg-muted/50 scroll-mt-24">
      <div className="container mx-auto px-4">
        <div className="flex items-end justify-between">
          <h2 className="font-heading text-2xl md:text-3xl font-bold text-foreground">
            Our vendors in Ogbomosho
          </h2>
        </div>

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredRestaurants.map((r, i) => (
            <motion.div
              key={r.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
            >
              <Link
                to={`/restaurant/${r.id}`}
                className="group block bg-card rounded-2xl overflow-hidden border border-border hover:shadow-xl transition-all"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={r.img}
                    alt={r.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  {r.isOpen === false && (
                    <div className="absolute inset-0 bg-foreground/60 flex items-center justify-center">
                      <span className="rounded-full bg-destructive px-3 py-1 text-xs font-bold text-destructive-foreground">
                        Not Available
                      </span>
                    </div>
                  )}
                  {r.tag && (
                    <Badge className="absolute top-3 left-3 bg-primary text-primary-foreground border-0">
                      {r.tag}
                    </Badge>
                  )}
                </div>
                <div className="p-4">
                  <div className="flex items-center justify-between">
                    <h3 className="font-heading font-bold text-lg text-foreground">{r.name}</h3>
                    <div className="flex items-center gap-1 bg-secondary rounded-full px-2 py-0.5">
                      <Star className="w-3.5 h-3.5 fill-primary text-primary" />
                      <span className="text-xs font-bold text-foreground">{r.rating}</span>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground mt-1">{r.cuisine}</p>
                  <div className="flex items-center gap-4 mt-3 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" /> {r.time} min
                    </span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {filteredRestaurants.length === 0 && (
          <p className="mt-8 text-sm text-muted-foreground">
            No vendors found for {selectedCategory}. Try another category.
          </p>
        )}
      </div>
    </section>
  );
};

export default Restaurants;
