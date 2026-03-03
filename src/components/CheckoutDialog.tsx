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
import { useCart } from "@/contexts/CartContext";
import { restaurants } from "@/data/restaurants";
import { MapPin, Send } from "lucide-react";

const WHATSAPP_NUMBER = "2348130999548";
const LOCATION_KEY = "sd_logistics_location";

interface CheckoutDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  restaurantId: string | null;
}

const CheckoutDialog = ({ open, onOpenChange, restaurantId }: CheckoutDialogProps) => {
  const { items, removeItem } = useCart();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [location, setLocation] = useState("");

  const vendorItems = items.filter((i) => i.restaurantId === restaurantId);
  const restaurant = restaurants.find((r) => r.id === restaurantId);
  const vendorTotal = vendorItems.reduce((s, i) => s + i.price * i.quantity, 0);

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

    const orderLines = vendorItems.map(
      (item) => `• ${item.name} x${item.quantity} — ₦${(item.price * item.quantity).toLocaleString()}`
    );

    const message = [
      `🛒 *New Order — SD Logistics*`,
      ``,
      `🏪 *Vendor:* ${restaurant?.name || restaurantId}`,
      `👤 *Name:* ${name.trim()}`,
      `📞 *Phone:* ${phone.trim()}`,
      `📍 *Location:* ${location.trim()}`,
      ``,
      `*Order:*`,
      ...orderLines,
      ``,
      `🚚 *Delivery:* ${restaurant?.fee === "Free" ? "Free" : restaurant?.fee}`,
      `💰 *Total: ₦${vendorTotal.toLocaleString()}*`,
    ].join("\n");

    const encoded = encodeURIComponent(message);
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encoded}`, "_blank");

    // Only remove items from this vendor
    vendorItems.forEach((item) => removeItem(item.id));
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
            <Input
              id="checkout-location"
              placeholder="e.g. Takie, near LAUTECH gate"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              maxLength={200}
            />
          </div>

          {vendorItems.length > 0 && (
            <div className="bg-muted rounded-lg p-3 text-sm space-y-1">
              {vendorItems.map((item) => (
                <div key={item.id} className="flex justify-between">
                  <span className="text-muted-foreground">{item.name} ×{item.quantity}</span>
                  <span className="font-medium text-foreground">₦{(item.price * item.quantity).toLocaleString()}</span>
                </div>
              ))}
              <div className="flex justify-between text-xs text-muted-foreground pt-1">
                <span>Delivery</span>
                <span className="font-medium">{restaurant?.fee === "Free" ? "Free" : restaurant?.fee}</span>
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
