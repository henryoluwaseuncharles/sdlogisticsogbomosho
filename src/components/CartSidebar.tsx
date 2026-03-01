import { ShoppingBag, Trash2, ChevronDown, ChevronUp, Bike } from "lucide-react";
import { useCart } from "@/contexts/CartContext";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import CheckoutDialog from "@/components/CheckoutDialog";
import { restaurants } from "@/data/restaurants";
import { Link } from "react-router-dom";

const CartSidebar = () => {
  const { items, totalItems, totalPrice, clearCart } = useCart();
  const [checkoutRestaurantId, setCheckoutRestaurantId] = useState<string | null>(null);
  const [collapsedGroups, setCollapsedGroups] = useState<Record<string, boolean>>({});

  if (items.length === 0) {
    return (
      <div className="bg-card border border-border rounded-2xl p-6 text-center">
        <ShoppingBag className="w-10 h-10 text-muted-foreground mx-auto mb-3" />
        <p className="text-sm text-muted-foreground">Your cart is empty</p>
        <p className="text-xs text-muted-foreground mt-1">Add items to get started</p>
      </div>
    );
  }

  // Group items by restaurant
  const grouped = items.reduce((acc, item) => {
    if (!acc[item.restaurantId]) acc[item.restaurantId] = [];
    acc[item.restaurantId].push(item);
    return acc;
  }, {} as Record<string, typeof items>);

  const toggleGroup = (id: string) => {
    setCollapsedGroups((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const checkoutItems = checkoutRestaurantId ? grouped[checkoutRestaurantId] || [] : [];
  const checkoutRestaurant = checkoutRestaurantId
    ? restaurants.find((r) => r.id === checkoutRestaurantId)
    : null;

  return (
    <>
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-heading font-bold text-foreground">Your order ({totalItems})</h3>
          <button onClick={clearCart} className="text-xs text-muted-foreground hover:text-destructive transition-colors">
            Clear Cart
          </button>
        </div>

        {Object.entries(grouped).map(([restaurantId, groupItems]) => {
          const restaurant = restaurants.find((r) => r.id === restaurantId);
          const groupTotal = groupItems.reduce((s, i) => s + i.price * i.quantity, 0);
          const itemCount = groupItems.reduce((s, i) => s + i.quantity, 0);
          const isCollapsed = collapsedGroups[restaurantId];

          return (
            <div key={restaurantId} className="bg-card border border-border rounded-2xl overflow-hidden">
              {/* Vendor header */}
              <div className="p-4 flex items-center justify-between">
                <Link to={`/restaurant/${restaurantId}`} className="flex-1 min-w-0">
                  <h4 className="font-heading font-bold text-foreground text-sm truncate hover:text-primary transition-colors">
                    {restaurant?.name || restaurantId}
                  </h4>
                  <p className="text-xs text-muted-foreground">
                    {itemCount} {itemCount === 1 ? "Item" : "Items"} · ₦{groupTotal.toLocaleString()}
                  </p>
                </Link>
                <button
                  onClick={() => toggleGroup(restaurantId)}
                  className="text-xs text-primary flex items-center gap-1 shrink-0"
                >
                  {isCollapsed ? "View" : "Hide"}
                  {isCollapsed ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronUp className="w-3.5 h-3.5" />}
                </button>
              </div>

              {!isCollapsed && (
                <div className="px-4 pb-4 space-y-3">
                  <div className="border-t border-border pt-3 space-y-2">
                    {groupItems.map((item) => (
                      <div key={item.id} className="flex items-center justify-between text-sm">
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-foreground truncate">{item.name}</p>
                          <p className="text-xs text-muted-foreground">₦{item.price.toLocaleString()} × {item.quantity}</p>
                        </div>
                        <span className="font-bold text-foreground ml-3">₦{(item.price * item.quantity).toLocaleString()}</span>
                      </div>
                    ))}
                  </div>

                  {/* Delivery fee */}
                  <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                    <Bike className="w-3.5 h-3.5" />
                    <span>Delivery: </span>
                    {restaurant?.fee === "Free" ? (
                      <span className="text-accent font-semibold">Free</span>
                    ) : (
                      <span className="font-semibold text-foreground">{restaurant?.fee}</span>
                    )}
                  </div>

                  <Button
                    className="w-full rounded-full font-bold text-sm"
                    onClick={() => setCheckoutRestaurantId(restaurantId)}
                  >
                    Checkout · ₦{groupTotal.toLocaleString()}
                  </Button>
                </div>
              )}
            </div>
          );
        })}
      </div>

      <CheckoutDialog
        open={!!checkoutRestaurantId}
        onOpenChange={(open) => { if (!open) setCheckoutRestaurantId(null); }}
        restaurantId={checkoutRestaurantId}
      />
    </>
  );
};

export default CartSidebar;
