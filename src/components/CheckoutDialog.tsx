import { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useCart } from "@/contexts/CartContext";
import { getCartLineTotal } from "@/lib/cart";
import { useRestaurants } from "@/contexts/RestaurantsContext";
import { MapPin, Send, PencilLine, Trash2 } from "lucide-react";
import { Link } from "react-router-dom";

const WHATSAPP_NUMBER = "2348130999548";
const LOCATION_KEY = "sd_logistics_location";

interface CheckoutDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  restaurantId: string | null;
}

const CheckoutDialog = ({ open, onOpenChange, restaurantId }: CheckoutDialogProps) => {
  const { items, removeItem, removeVendor } = useCart();
  const { restaurants } = useRestaurants();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [location, setLocation] = useState("");

  const vendorItems = items.filter((i) => i.restaurantId === restaurantId);
  const restaurant = restaurants.find((r) => r.id === restaurantId);
  const vendorTotal = vendorItems.reduce((s, i) => s + getCartLineTotal(i), 0);
  const vendorCount = new Set(items.map((i) => i.restaurantId)).size;
  const canManageVendors = vendorCount >= 2;

  const bundles = vendorItems.reduce((acc, item) => {
    const key = item.bundleId || item.lineId;
    if (!acc.some((b) => b.id === key)) acc.push({ id: key, items: [] as typeof vendorItems });
    acc.find((b) => b.id === key)!.items.push(item);
    return acc;
  }, [] as { id: string; items: typeof vendorItems }[]);

  useEffect(() => {
    const saved = localStorage.getItem(LOCATION_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setName(parsed.name || "");
        setPhone(parsed.phone || "");
        setLocation(parsed.location || "");
      } catch {}
    }
  }, [open]);

  const handleCheckout = () => {
    if (!name.trim() || !location.trim() || !phone.trim()) return;

    localStorage.setItem(
      LOCATION_KEY,
      JSON.stringify({ name: name.trim(), phone: phone.trim(), location: location.trim() })
    );

    const orderLines = bundles.flatMap((bundle, idx) => {
      const header = bundles.length > 1 ? [`*Order ${idx + 1}:*`] : [];
      const lines = bundle.items.flatMap((item) => {
        const itemLines = [
          `• ${item.name} x${item.quantity} — ₦${getCartLineTotal(item).toLocaleString()}`,
        ];
        item.addOns.forEach((addOn) => {
          itemLines.push(
            `   + ${addOn.name} x${addOn.quantity * item.quantity} — ₦${(
              addOn.price * addOn.quantity * item.quantity
            ).toLocaleString()}`
          );
        });
        return itemLines;
      });
      return bundles.length > 1 ? [...header, ...lines, ""] : lines;
    });

    const message = [
      `🛒 *New Order — SD Logistics*`,
      ``,
      `🏪 *Vendor:* ${restaurant?.name || restaurantId}`,
      `👤 *Name:* ${name.trim()}`,
      `📞 *Phone:* ${phone.trim()}`,
      `📍 *Location:* ${location.trim()}`,
      ``,
      bundles.length > 1 ? `*Orders (${bundles.length}):*` : `*Order:*`,
      ...orderLines,
      `💰 *Total: ₦${vendorTotal.toLocaleString()}*`,
    ].join("\n");

    const encoded = encodeURIComponent(message);
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encoded}`, "_blank");

    // Only remove items from this vendor
    vendorItems.forEach((item) => removeItem(item.lineId));
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="font-heading">
            Order from {restaurant?.name || "Vendor"}
          </DialogTitle>
          <DialogDescription>
            Enter your details and we'll send your order via WhatsApp.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-2">
          <div className="space-y-2">
            <Label htmlFor="checkout-name">Your name</Label>
            <Input
              id="checkout-name"
              placeholder="e.g. Adewale"
              value={name}
              onChange={(e) => setName(e.target.value)}
              maxLength={100}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="checkout-phone">Phone number</Label>
            <Input
              id="checkout-phone"
              placeholder="e.g. 08012345678"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              maxLength={20}
              type="tel"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="checkout-location">
              <MapPin className="w-3.5 h-3.5 inline mr-1" />
              Delivery location in Ogbomosho
            </Label>
            <Textarea
              id="checkout-location"
              placeholder="e.g. Takie, near LAUTECH gate, opposite Zenith Bank, blue gate by the junction..."
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              maxLength={500}
              className="min-h-[96px]"
            />
          </div>

          {vendorItems.length > 0 && (
            <div className="bg-muted rounded-lg p-3 text-sm space-y-2">
              <div className="space-y-3">
                {bundles.map((bundle, idx) => (
                  <div key={bundle.id} className="space-y-1">
                    {idx > 0 && bundles.length > 1 && (
                      <div className="py-2 space-y-1" aria-hidden="true">
                        <div className="border-t-2 border-foreground/70" />
                        <div className="border-t-2 border-foreground/70" />
                      </div>
                    )}
                    <div className={bundles.length > 1 ? "space-y-1 rounded-md bg-background/60 p-2.5" : "space-y-1"}>
                      {bundles.length > 1 && (
                        <p className="text-xs font-bold text-foreground uppercase tracking-wide">Order {idx + 1}</p>
                      )}
                      {bundle.items.map((item) => (
                        <div key={item.lineId} className="space-y-0.5">
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">{item.name} ×{item.quantity}</span>
                            <span className="font-medium text-foreground">₦{getCartLineTotal(item).toLocaleString()}</span>
                          </div>
                          {item.addOns.map((addOn) => (
                            <div key={addOn.id} className="flex justify-between pl-3 text-xs">
                              <span className="text-muted-foreground">
                                + {addOn.name} ×{addOn.quantity * item.quantity}
                              </span>
                              <span className="text-muted-foreground">
                                ₦{(addOn.price * addOn.quantity * item.quantity).toLocaleString()}
                              </span>
                            </div>
                          ))}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
              <div className="flex items-center justify-between text-xs">
                {restaurantId && (
                  <Link
                    to={`/restaurant/${restaurantId}`}
                    onClick={() => onOpenChange(false)}
                    className="text-primary hover:underline flex items-center gap-1"
                  >
                    <PencilLine className="w-3.5 h-3.5" /> Edit or add items
                  </Link>
                )}
                {canManageVendors && restaurantId && (
                  <button
                    onClick={() => {
                      if (window.confirm("Remove all items from this vendor?")) {
                        removeVendor(restaurantId);
                        onOpenChange(false);
                      }
                    }}
                    className="text-muted-foreground hover:text-destructive transition-colors flex items-center gap-1"
                  >
                    <Trash2 className="w-3.5 h-3.5" /> Remove vendor
                  </button>
                )}
              </div>
              <div className="flex justify-between font-bold text-foreground pt-2 border-t border-border">
                <span>Total</span>
                <span>₦{vendorTotal.toLocaleString()}</span>
              </div>
            </div>
          )}

          <Button
            className="w-full rounded-full font-bold gap-2"
            onClick={handleCheckout}
            disabled={!name.trim() || !location.trim() || !phone.trim()}
          >
            <Send className="w-4 h-4" /> Send order via WhatsApp
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default CheckoutDialog;
