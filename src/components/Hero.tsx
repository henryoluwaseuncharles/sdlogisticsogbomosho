import { motion } from "framer-motion";
import { Search } from "lucide-react";
import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import heroFood from "@/assets/hero-food.jpg";
import { useRestaurants } from "@/contexts/RestaurantsContext";

const Hero = () => {
  const navigate = useNavigate();
  const { restaurants } = useRestaurants();
  const [query, setQuery] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);

  const suggestions = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];

    return restaurants
      .map((restaurant) => {
        const name = restaurant.name.toLowerCase();
        const cuisine = restaurant.cuisine.toLowerCase();
        const menuMatch = restaurant.menu.some((item) => item.name.toLowerCase().includes(q));
        const categoryMatch = restaurant.menu.some((item) => item.category.toLowerCase().includes(q));

        let score = 0;
        if (name.startsWith(q)) score = 4;
        else if (name.includes(q)) score = 3;
        else if (cuisine.includes(q)) score = 2;
        else if (menuMatch || categoryMatch) score = 1;

        return { restaurant, score };
      })
      .filter((x) => x.score > 0)
      .sort((a, b) => b.score - a.score || b.restaurant.rating - a.restaurant.rating)
      .slice(0, 6)
      .map((x) => x.restaurant);
  }, [query]);

  const openVendor = (vendorId: string) => {
    setShowSuggestions(false);
    navigate(`/restaurant/${vendorId}`);
  };

  return (
    <section className="relative pt-16 overflow-visible z-20">
      <div className="absolute inset-0">
        <img
          src={heroFood}
          alt="Food and package delivery in Ogbomosho"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-foreground/90 via-foreground/70 to-foreground/40" />
      </div>

      <div className="relative container mx-auto px-4 py-24 md:py-36">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="max-w-xl"
        >
          <h1 className="font-heading text-4xl md:text-6xl font-bold text-primary-foreground leading-tight">
            Pick a vendor, select your location{" "}
            <span className="text-primary">- we deliver in Ogbomosho</span>
          </h1>
          <p className="mt-4 text-lg text-primary-foreground/70 max-w-md">
            SD Logistics delivers from your favorite local vendors - fast, reliable, anywhere within Ogbomosho.
          </p>

          <div className="mt-8 max-w-lg relative z-30">
            <div className="flex items-center bg-card rounded-full shadow-xl overflow-hidden">
              <div className="flex items-center gap-2 pl-5 flex-1">
                <Search className="w-5 h-5 text-muted-foreground shrink-0" />
                <input
                  type="text"
                  placeholder="What do you want delivered today?"
                  className="w-full py-4 bg-transparent text-foreground placeholder:text-muted-foreground outline-none text-sm"
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setShowSuggestions(true);
                  }}
                  onFocus={() => setShowSuggestions(true)}
                  onBlur={() => {
                    setTimeout(() => setShowSuggestions(false), 120);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && suggestions.length > 0) {
                      openVendor(suggestions[0].id);
                    }
                  }}
                />
              </div>
              <button
                className="bg-primary text-primary-foreground font-semibold px-6 py-4 text-sm hover:opacity-90 transition-opacity shrink-0"
                onClick={() => {
                  if (suggestions.length > 0) {
                    openVendor(suggestions[0].id);
                  } else {
                    setShowSuggestions(true);
                  }
                }}
              >
                Search for vendor
              </button>
            </div>

            {showSuggestions && query.trim() && (
              <div className="absolute left-0 right-0 mt-2 bg-card border border-border rounded-2xl shadow-2xl overflow-hidden z-50">
                {suggestions.length > 0 ? (
                  <ul className="py-1">
                    {suggestions.map((vendor) => (
                      <li key={vendor.id}>
                        <button
                          className="w-full text-left px-4 py-3 hover:bg-muted transition-colors"
                          onMouseDown={() => openVendor(vendor.id)}
                        >
                          <p className="text-sm font-semibold text-foreground">{vendor.name}</p>
                          <p className="text-xs text-muted-foreground">{vendor.cuisine}</p>
                        </button>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="px-4 py-3 text-sm text-muted-foreground">No vendor matches found.</p>
                )}
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
