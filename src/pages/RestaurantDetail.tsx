import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Star, Clock, Plus, Minus, Flame, Send } from "lucide-react";
import { useCart } from "@/contexts/CartContext";
import { useRestaurants } from "@/contexts/RestaurantsContext";
import { MenuItem } from "@/data/restaurants";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import CartSidebar from "@/components/CartSidebar";
import ItemCustomizer from "@/components/ItemCustomizer";
import { useMemo, useState } from "react";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import MobileCartDrawer from "@/components/MobileCartDrawer";

const WHATSAPP_NUMBER = "2348130999548";

const EXTRA_CATEGORIES = new Set([
  "extras",
  "sides",
  "protein",
  "proteins",
  "protein & assorted",
  "salads / protein additions",
  "containers",
]);

const isDrinkCategory = (category: string) => category.toLowerCase().trim().startsWith("drink");
const isSoupCategory = (category: string) => category.toLowerCase().includes("soup");
const isExtraCategory = (category: string) =>
  EXTRA_CATEGORIES.has(category.toLowerCase().trim()) || isSoupCategory(category);
const isAddOnItem = (item: MenuItem) => isExtraCategory(item.category) || isDrinkCategory(item.category);

const RestaurantDetail = () => {
  const { id } = useParams();
  const { restaurants } = useRestaurants();
  const restaurant = restaurants.find((r) => r.id === id);
  const { items, addItem, updateQuantity } = useCart();
  const [orderDescription, setOrderDescription] = useState("");
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerLocation, setCustomerLocation] = useState("");
  const [customizingItem, setCustomizingItem] = useState<MenuItem | null>(null);
  const isVendorClosed = restaurant?.isOpen === false;

  const categories = useMemo(() => {
    if (!restaurant) return [];
    return [...new Set(restaurant.menu.map((m) => m.category))];
  }, [restaurant]);

  const addOnExtras = useMemo(
    () => (restaurant ? restaurant.menu.filter((m) => isExtraCategory(m.category)) : []),
    [restaurant]
  );

  const addOnDrinks = useMemo(
    () => (restaurant ? restaurant.menu.filter((m) => isDrinkCategory(m.category)) : []),
    [restaurant]
  );

  const hasAddOns = addOnExtras.length + addOnDrinks.length > 0;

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

  const getItemLines = (itemId: string) =>
    items.filter((i) => i.id === itemId && i.restaurantId === restaurant?.id);

  const getItemQuantity = (itemId: string) =>
    getItemLines(itemId).reduce((sum, i) => sum + i.quantity, 0);

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header image */}
      <div className="relative h-64 md:h-80">
        <img src={restaurant.img} alt={restaurant.name} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 to-transparent" />
        {isVendorClosed && (
          <div className="absolute inset-0 bg-foreground/50 flex items-center justify-center">
            <span className="rounded-full bg-destructive px-4 py-1.5 text-sm font-bold text-destructive-foreground">
              Not Available
            </span>
          </div>
        )}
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
      </div>

      <div className="container mx-auto px-4 py-2">
        <p className="text-sm text-muted-foreground max-w-2xl">{restaurant.description}</p>
        {isVendorClosed && (
          <p className="mt-2 text-sm font-semibold text-destructive">
            This vendor is currently closed. Prices are unavailable until the vendor reopens.
          </p>
        )}
      </div>

      {/* Menu + Cart */}
      <div className="container mx-auto px-4 py-6 flex gap-8">
        {/* Menu */}
        <div className="flex-1 min-w-0">
          {isVendorClosed ? (
            <div className="max-w-lg bg-card border border-border rounded-xl p-6">
              <h2 className="font-heading text-xl font-bold text-foreground">Vendor Not Available</h2>
              <p className="text-sm text-muted-foreground mt-2">
                This vendor is currently closed. Please check back later.
              </p>
            </div>
          ) : restaurant.isDescriptionOnly ? (
            <div className="max-w-lg">
              <h2 className="font-heading text-xl font-bold text-foreground mb-2">What do you need?</h2>
              <p className="text-sm text-muted-foreground mb-6">
                Describe whatever you want to buy and the rider will tell you the price. Be as specific as possible!
              </p>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="order-desc">Describe your items</Label>
                  <Textarea
                    id="order-desc"
                    placeholder="e.g. 2 packs of Indomie, 1 tin of Peak Milk, 1 loaf of bread..."
                    value={orderDescription}
                    onChange={(e) => setOrderDescription(e.target.value)}
                    className="min-h-[120px]"
                    maxLength={1000}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="desc-name">Your name</Label>
                  <Input id="desc-name" placeholder="e.g. Adewale" value={customerName} onChange={(e) => setCustomerName(e.target.value)} maxLength={100} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="desc-phone">Phone number</Label>
                  <Input id="desc-phone" placeholder="e.g. 08012345678" value={customerPhone} onChange={(e) => setCustomerPhone(e.target.value)} maxLength={20} type="tel" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="desc-location">Delivery location in Ogbomosho</Label>
                  <Textarea
                    id="desc-location"
                    placeholder="e.g. Takie, near LAUTECH gate, opposite Zenith Bank, blue gate by the junction..."
                    value={customerLocation}
                    onChange={(e) => setCustomerLocation(e.target.value)}
                    maxLength={500}
                    className="min-h-[96px]"
                  />
                </div>
                <Button
                  className="w-full rounded-full font-bold gap-2"
                  disabled={!orderDescription.trim() || !customerName.trim() || !customerPhone.trim() || !customerLocation.trim()}
                  onClick={() => {
                    const message = [
                      `🛒 *New Order — SD Logistics*`,
                      ``,
                      `🏪 *Vendor:* ${restaurant.name}`,
                      `👤 *Name:* ${customerName.trim()}`,
                      `📞 *Phone:* ${customerPhone.trim()}`,
                      `📍 *Location:* ${customerLocation.trim()}`,
                      ``,
                      `📝 *Items Requested:*`,
                      orderDescription.trim(),
                      ``,
                      `⚠️ *Rider will confirm price before purchase*`,
                    ].join("\n");
                    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, "_blank");
                  }}
                >
                  <Send className="w-4 h-4" /> Send order via WhatsApp
                </Button>
              </div>
            </div>
          ) : (
            categories.length === 0 ? (
              <div className="max-w-lg bg-card border border-border rounded-xl p-6">
                <h2 className="font-heading text-xl font-bold text-foreground">Price list coming soon</h2>
                <p className="text-sm text-muted-foreground mt-2">
                  This vendor menu is being updated. Check back shortly.
                </p>
              </div>
            ) : (
            categories.map((cat) => (
              <div key={cat} className="mb-10">
                <h2 className="font-heading text-xl font-bold text-foreground mb-4">{cat}</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {restaurant.menu
                    .filter((m) => m.category === cat)
                    .map((item, i) => {
                      const qty = getItemQuantity(item.id);
                      const customizable = hasAddOns && !isAddOnItem(item);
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
                              {customizable ? (
                                qty === 0 ? (
                                  <Button
                                    size="sm"
                                    className="rounded-full h-8 gap-1 text-xs"
                                    onClick={() => setCustomizingItem(item)}
                                  >
                                    <Plus className="w-3.5 h-3.5" /> Add
                                  </Button>
                                ) : (
                                  <div className="flex items-center gap-2">
                                    <button
                                      onClick={() => {
                                        const lines = getItemLines(item.id);
                                        const last = lines[lines.length - 1];
                                        if (last) updateQuantity(last.lineId, last.quantity - 1);
                                      }}
                                      className="w-7 h-7 rounded-full bg-muted flex items-center justify-center hover:bg-border transition-colors"
                                      aria-label={`Remove one ${item.name}`}
                                    >
                                      <Minus className="w-3.5 h-3.5 text-foreground" />
                                    </button>
                                    <span className="text-sm font-bold text-foreground min-w-[1rem] text-center">{qty}</span>
                                    <button
                                      onClick={() => setCustomizingItem(item)}
                                      className="w-7 h-7 rounded-full bg-primary flex items-center justify-center hover:opacity-90 transition-opacity"
                                      aria-label={`Add ${item.name}`}
                                    >
                                      <Plus className="w-3.5 h-3.5 text-primary-foreground" />
                                    </button>
                                  </div>
                                )
                              ) : qty === 0 ? (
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
                                    onClick={() => {
                                      const lines = getItemLines(item.id);
                                      const last = lines[lines.length - 1];
                                      if (last) updateQuantity(last.lineId, last.quantity - 1);
                                    }}
                                    className="w-7 h-7 rounded-full bg-muted flex items-center justify-center hover:bg-border transition-colors"
                                  >
                                    <Minus className="w-3.5 h-3.5 text-foreground" />
                                  </button>
                                  <span className="text-sm font-bold text-foreground w-4 text-center">{qty}</span>
                                  <button
                                    onClick={() => {
                                      const lines = getItemLines(item.id);
                                      const last = lines[lines.length - 1];
                                      if (last) updateQuantity(last.lineId, last.quantity + 1);
                                      else addItem(item, restaurant.id);
                                    }}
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
            ))
            )
          )}
        </div>

        {/* Cart sidebar - desktop */}
        <div className="hidden lg:block w-96 shrink-0">
          <div className="sticky top-20">
            <CartSidebar />
          </div>
        </div>
      </div>

      <div className="fixed bottom-20 right-4 z-50">
        <MobileCartDrawer buttonClassName="lg:inline-flex shadow-lg" />
      </div>

      <ItemCustomizer
        item={customizingItem}
        extras={addOnExtras}
        drinks={addOnDrinks}
        open={!!customizingItem}
        onOpenChange={(open) => { if (!open) setCustomizingItem(null); }}
        onAdd={(customItem, addOns, quantity) =>
          addItem(customItem, restaurant.id, { addOns, quantity })
        }
      />
    </div>
  );
};

export default RestaurantDetail;
