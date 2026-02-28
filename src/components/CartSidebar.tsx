import { ShoppingBag, Trash2 } from "lucide-react";
import { useCart } from "@/contexts/CartContext";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import CheckoutDialog from "@/components/CheckoutDialog";

const CartSidebar = () => {
  const { items, totalItems, totalPrice, clearCart } = useCart();
  const [checkoutOpen, setCheckoutOpen] = useState(false);

  if (items.length === 0) {
    return (
      <div className="bg-card border border-border rounded-2xl p-6 text-center">
        <ShoppingBag className="w-10 h-10 text-muted-foreground mx-auto mb-3" />
        <p className="text-sm text-muted-foreground">Your cart is empty</p>
        <p className="text-xs text-muted-foreground mt-1">Add items to get started</p>
      </div>
    );
  }

  return (
    <>
      <div className="bg-card border border-border rounded-2xl p-5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-heading font-bold text-foreground">Your order ({totalItems})</h3>
          <button onClick={clearCart} className="text-muted-foreground hover:text-destructive transition-colors">
            <Trash2 className="w-4 h-4" />
          </button>
        </div>

        <div className="space-y-3 max-h-72 overflow-y-auto">
          {items.map((item) => (
            <div key={item.id} className="flex items-center justify-between text-sm">
              <div className="flex-1 min-w-0">
                <p className="font-medium text-foreground truncate">{item.name}</p>
                <p className="text-xs text-muted-foreground">₦{item.price.toLocaleString()} × {item.quantity}</p>
              </div>
              <span className="font-bold text-foreground ml-3">₦{(item.price * item.quantity).toLocaleString()}</span>
            </div>
          ))}
        </div>

        <div className="border-t border-border mt-4 pt-4 space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Subtotal</span>
            <span className="font-medium text-foreground">₦{totalPrice.toLocaleString()}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Delivery</span>
            <span className="font-medium text-accent">Free</span>
          </div>
          <div className="flex justify-between font-bold text-foreground pt-2 border-t border-border">
            <span>Total</span>
            <span>₦{totalPrice.toLocaleString()}</span>
          </div>
        </div>

        <Button className="w-full mt-4 rounded-full font-bold" onClick={() => setCheckoutOpen(true)}>
          Checkout · ₦{totalPrice.toLocaleString()}
        </Button>
      </div>

      <CheckoutDialog open={checkoutOpen} onOpenChange={setCheckoutOpen} />
    </>
  );
};

export default CartSidebar;
