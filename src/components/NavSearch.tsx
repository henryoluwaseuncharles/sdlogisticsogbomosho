import { Search } from "lucide-react";
import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useRestaurants } from "@/contexts/RestaurantsContext";
import { cn } from "@/lib/utils";

interface NavSearchProps {
  className?: string;
  onNavigate?: () => void;
}

const NavSearch = ({ className, onNavigate }: NavSearchProps) => {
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
  }, [query, restaurants]);

  const openVendor = (vendorId: string) => {
    setShowSuggestions(false);
    setQuery("");
    navigate(`/restaurant/${vendorId}`);
    onNavigate?.();
  };

  return (
    <div className={cn("relative", className)}>
      <div className="flex items-center gap-2 h-11 bg-muted rounded-full px-4 border border-border focus-within:border-primary transition-colors">
        <Search className="w-4 h-4 text-muted-foreground shrink-0" />
        <input
          type="text"
          placeholder="Search vendors or dishes..."
          className="w-full bg-transparent text-sm text-foreground placeholder:text-muted-foreground outline-none"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setShowSuggestions(true);
          }}
          onFocus={() => setShowSuggestions(true)}
          onBlur={() => {
            setTimeout(() => setShowSuggestions(false), 150);
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter" && suggestions.length > 0) {
              openVendor(suggestions[0].id);
            }
          }}
        />
      </div>

      {showSuggestions && query.trim() && (
        <div className="absolute left-0 right-0 top-full mt-2 bg-card border border-border rounded-2xl shadow-2xl overflow-hidden z-50">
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
  );
};

export default NavSearch;
