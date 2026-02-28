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
import { MapPin, Send } from "lucide-react";

const WHATSAPP_LINK = "https://wa.link/uy3e6z";
const LOCATION_KEY = "sd_logistics_location";

interface CheckoutDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const CheckoutDialog = ({ open, onOpenChange }: CheckoutDialogProps) => {
  const { items, totalPrice, clearCart } = useCart();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [location, setLocation] = useState("");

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

    // Save location for future use
    localStorage.setItem(
      LOCATION_KEY,
      JSON.stringify({ name: name.trim(), phone: phone.trim(), location: location.trim() })
    );

    // Build order message
    const orderLines = items.map(
      (item) => `• ${item.name} x${item.quantity} — ₦${(item.price * item.quantity).toLocaleString()}`
    );

    const message = [
      `🛒 *New Order — SD Logistics*`,
      ``,
      `👤 *Name:* ${name.trim()}`,
      `📞 *Phone:* ${phone.trim()}`,
      `📍 *Location:* ${location.trim()}`,
      ``,
      `*Order:*`,
      ...orderLines,
      ``,
      `💰 *Total: ₦${totalPrice.toLocaleString()}*`,
    ].join("\n");

    const encoded = encodeURIComponent(message);
    window.open(`${WHATSAPP_LINK}?text=${encoded}`, "_blank");

    clearCart();
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="font-heading">Complete your order</DialogTitle>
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

          {items.length > 0 && (
            <div className="bg-muted rounded-lg p-3 text-sm space-y-1">
              {items.map((item) => (
                <div key={item.id} className="flex justify-between">
                  <span className="text-muted-foreground">{item.name} ×{item.quantity}</span>
                  <span className="font-medium text-foreground">₦{(item.price * item.quantity).toLocaleString()}</span>
                </div>
              ))}
              <div className="flex justify-between font-bold text-foreground pt-2 border-t border-border">
                <span>Total</span>
                <span>₦{totalPrice.toLocaleString()}</span>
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
