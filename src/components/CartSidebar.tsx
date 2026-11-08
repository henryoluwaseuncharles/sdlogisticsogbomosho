import { ShoppingBag, Trash2, ChevronDown, ChevronUp, PencilLine } from "lucide-react";
import { useCart } from "@/contexts/CartContext";
import { getCartLineTotal } from "@/lib/cart";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import CheckoutDialog from "@/components/CheckoutDialog";
import { useRestaurants } from "@/contexts/RestaurantsContext";
import { Link } from "react-router-dom";

const CartSidebar = () => {
  const { items, totalItems, clearCart, removeVendor } = useCart();
  const { restaurants } = useRestaurants();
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

  const groupEntries = Object.entries(grouped);
  const canManageVendors = groupEntries.length >= 2;

  const toggleGroup = (id: string) => {
    setCollapsedGroups((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <>
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-heading font-bold text-foreground">Your order ({totalItems})</h3>
          <button onClick={clearCart} className="text-xs text-muted-foreground hover:text-destructive transition-colors">
            Clear Cart
          </button>
        </div>

        {groupEntries.map(([restaurantId, groupItems]) => {
          const restaurant = restaurants.find((r) => r.id === restaurantId);
          const groupTotal = groupItems.reduce((s, i) => s + getCartLineTotal(i), 0);
          const itemCount = groupItems.reduce((s, i) => s + i.quantity, 0);
          const isCollapsed = collapsedGroups[restaurantId];

          return (
            <div key={restaurantId} className="bg-card border border-border rounded-2xl overflow-hidden">
              {/* Vendor header */}
              <div className="p-4 flex items-center justify-between gap-2">
                <Link to={`/restaurant/${restaurantId}`} className="flex-1 min-w-0">
                  <h4 className="font-heading font-bold text-foreground text-sm truncate hover:text-primary transition-colors">
                    {restaurant?.name || restaurantId}
                  </h4>
                  <p className="text-xs text-muted-foreground">
                    {itemCount} {itemCount === 1 ? "Item" : "Items"} · ₦{groupTotal.toLocaleString()}
                  </p>
                </Link>
                <div className="flex items-center gap-2 shrink-0">
                  {canManageVendors && (
                    <button
                      onClick={() => {
                        if (window.confirm("Remove all items from this vendor?")) {
                          removeVendor(restaurantId);
                        }
                      }}
                      className="text-xs text-muted-foreground hover:text-destructive transition-colors flex items-center gap-1"
                    >
                      <Trash2 className="w-3.5 h-3.5" /> Remove
                    </button>
                  )}
                  <button
                    onClick={() => toggleGroup(restaurantId)}
                    className="text-xs text-primary flex items-center gap-1"
                  >
                    {isCollapsed ? "View" : "Hide"}
                    {isCollapsed ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronUp className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>

              {!isCollapsed && (
                <div className="px-4 pb-4 space-y-3">
                  <div className="border-t border-border pt-3 space-y-3">
                    {(() => {
                      const bundles = groupItems.reduce((acc, item) => {
                        const key = item.bundleId || item.lineId;
                        if (!acc.some((b) => b.id === key)) acc.push({ id: key, items: [] as typeof groupItems });
                        acc.find((b) => b.id === key)!.items.push(item);
                        return acc;
                      }, [] as { id: string; items: typeof groupItems }[]);
                      return bundles.map((bundle, idx) => (
                        <div key={bundle.id} className="space-y-2">
                          {idx > 0 && bundles.length > 1 && (
                            <div className="py-1 space-y-1" aria-hidden="true">
                              <div className="border-t-2 border-foreground/70" />
                              <div className="border-t-2 border-foreground/70" />
                            </div>
                          )}
                          <div className={bundles.length > 1 ? "rounded-md bg-muted/50 p-2.5 space-y-2 mt-1" : "space-y-2"}>
                            {bundles.length > 1 && <p className="text-xs font-bold text-foreground uppercase tracking-wide">Order {idx + 1}</p>}
                            {bundle.items.map((item) => (
                              <div key={item.lineId} className="flex items-start justify-between text-sm gap-3">
                                <div className="flex-1 min-w-0">
                                  <p className="font-medium text-foreground truncate">{item.name}</p>
                                  <p className="text-xs text-muted-foreground">₦{item.price.toLocaleString()} × {item.quantity}</p>
                                  {item.addOns.map((addOn) => (
                                    <p key={addOn.id} className="text-xs text-muted-foreground pl-2">
                                      + {addOn.name} × {addOn.quantity * item.quantity} · ₦
                                      {(addOn.price * addOn.quantity * item.quantity).toLocaleString()}
                                    </p>
                                  ))}
                                </div>
                                <span className="font-bold text-foreground shrink-0">₦{getCartLineTotal(item).toLocaleString()}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      ));
                    })()}
                  </div>

                  <div className="flex items-center justify-between text-xs">
                    <Link
                      to={`/restaurant/${restaurantId}`}
                      className="text-primary hover:underline flex items-center gap-1"
                    >
                      <PencilLine className="w-3.5 h-3.5" /> Edit or add items
                    </Link>
                    {canManageVendors && (
                      <button
                        onClick={() => {
                          if (window.confirm("Remove all items from this vendor?")) {
                            removeVendor(restaurantId);
                          }
                        }}
                        className="text-muted-foreground hover:text-destructive transition-colors flex items-center gap-1"
                      >
                        <Trash2 className="w-3.5 h-3.5" /> Remove vendor
                      </button>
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
