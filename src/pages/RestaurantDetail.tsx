import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Star, Clock, Bike, Plus, Minus, Flame } from "lucide-react";
import { restaurants } from "@/data/restaurants";
import { useCart } from "@/contexts/CartContext";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import CartSidebar from "@/components/CartSidebar";
import { useMemo } from "react";

const RestaurantDetail = () => {
  const { id } = useParams();
  const restaurant = restaurants.find((r) => r.id === id);
  const { items, addItem, updateQuantity } = useCart();

  const categories = useMemo(() => {
    if (!restaurant) return [];
    return [...new Set(restaurant.menu.map((m) => m.category))];
  }, [restaurant]);

  if (!restaurant) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <h1 className="font-heading text-2xl font-bold text-foreground">Restaurant not found</h1>
          <Link to="/" className="text-primary mt-4 inline-block hover:underline">Go back home</Link>
        </div>
      </div>
    );
  }

  const getItemQuantity = (itemId: string) => items.find((i) => i.id === itemId)?.quantity || 0;

  return (
    <div className="min-h-screen bg-background">
      {/* Header image */}
      <div className="relative h-64 md:h-80">
        <img src={restaurant.img} alt={restaurant.name} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 to-transparent" />
        <Link
          to="/"
          className="absolute top-4 left-4 w-10 h-10 rounded-full bg-card/90 backdrop-blur flex items-center justify-center hover:bg-card transition-colors"
        >
          <ArrowLeft className="w-5 h-5 text-foreground" />
        </Link>
        <div className="absolute bottom-6 left-0 right-0 container mx-auto px-4">
          <div className="flex items-center gap-2 mb-2">
            {restaurant.tag && (
              <Badge className="bg-primary text-primary-foreground border-0">{restaurant.tag}</Badge>
            )}
          </div>
          <h1 className="font-heading text-3xl md:text-4xl font-bold text-primary-foreground">{restaurant.name}</h1>
          <p className="text-primary-foreground/70 text-sm mt-1">{restaurant.cuisine}</p>
        </div>
      </div>

      {/* Info bar */}
      <div className="container mx-auto px-4 py-4 flex items-center gap-6 border-b border-border text-sm text-muted-foreground">
        <span className="flex items-center gap-1">
          <Star className="w-4 h-4 fill-primary text-primary" />
          <span className="font-bold text-foreground">{restaurant.rating}</span>
        </span>
        <span className="flex items-center gap-1"><Clock className="w-4 h-4" /> {restaurant.time} min</span>
        <span className="flex items-center gap-1">
          <Bike className="w-4 h-4" />
          {restaurant.fee === "Free" ? <span className="text-accent font-semibold">Free delivery</span> : restaurant.fee}
        </span>
      </div>

      <div className="container mx-auto px-4 py-2">
        <p className="text-sm text-muted-foreground max-w-2xl">{restaurant.description}</p>
      </div>

      {/* Menu + Cart */}
      <div className="container mx-auto px-4 py-6 flex gap-8">
        {/* Menu */}
        <div className="flex-1 min-w-0">
          {categories.map((cat) => (
            <div key={cat} className="mb-10">
              <h2 className="font-heading text-xl font-bold text-foreground mb-4">{cat}</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {restaurant.menu
                  .filter((m) => m.category === cat)
                  .map((item, i) => {
                    const qty = getItemQuantity(item.id);
                    return (
                      <motion.div
                        key={item.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.05 }}
                        className="flex gap-4 p-4 bg-card border border-border rounded-xl hover:shadow-md transition-shadow"
                      >
                        {item.image && (
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-24 h-24 rounded-lg object-cover shrink-0"
                            loading="lazy"
                          />
                        )}
                        <div className="flex-1 min-w-0 flex flex-col justify-between">
                          <div>
                            <div className="flex items-center gap-2">
                              <h3 className="font-semibold text-foreground text-sm">{item.name}</h3>
                              {item.popular && <Flame className="w-3.5 h-3.5 text-primary" />}
                            </div>
                            <p className="text-xs text-muted-foreground mt-1 line-clamp-2">{item.description}</p>
                          </div>
                          <div className="flex items-center justify-between mt-3">
                            <span className="font-bold text-foreground">₦{item.price.toLocaleString()}</span>
                            {qty === 0 ? (
                              <Button
                                size="sm"
                                className="rounded-full h-8 gap-1 text-xs"
                                onClick={() => addItem(item, restaurant.id)}
                              >
                                <Plus className="w-3.5 h-3.5" /> Add
                              </Button>
                            ) : (
                              <div className="flex items-center gap-2">
                                <button
                                  onClick={() => updateQuantity(item.id, qty - 1)}
                                  className="w-7 h-7 rounded-full bg-muted flex items-center justify-center hover:bg-border transition-colors"
                                >
                                  <Minus className="w-3.5 h-3.5 text-foreground" />
                                </button>
                                <span className="text-sm font-bold text-foreground w-4 text-center">{qty}</span>
                                <button
                                  onClick={() => updateQuantity(item.id, qty + 1)}
                                  className="w-7 h-7 rounded-full bg-primary flex items-center justify-center hover:opacity-90 transition-opacity"
                                >
                                  <Plus className="w-3.5 h-3.5 text-primary-foreground" />
                                </button>
                              </div>
                            )}
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
              </div>
            </div>
          ))}
        </div>

        {/* Cart sidebar - desktop */}
        <div className="hidden lg:block w-80 shrink-0">
          <div className="sticky top-20">
            <CartSidebar />
          </div>
        </div>
      </div>
    </div>
  );
};

export default RestaurantDetail;
