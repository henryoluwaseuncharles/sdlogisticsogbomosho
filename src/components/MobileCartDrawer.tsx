import { ShoppingBag } from "lucide-react";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { useCart } from "@/contexts/CartContext";
import CartSidebar from "@/components/CartSidebar";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface MobileCartDrawerProps {
  buttonClassName?: string;
}

const MobileCartDrawer = ({ buttonClassName }: MobileCartDrawerProps) => {
  const { totalItems, totalPrice } = useCart();

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button
          className={cn(
            "relative gap-2 rounded-full lg:hidden h-12 px-5 text-base font-semibold shadow-xl",
            buttonClassName
          )}
        >
          <ShoppingBag className="w-4 h-4" />
          <span>Cart</span>
          {totalPrice > 0 && <span className="hidden sm:inline text-sm opacity-90">- N{totalPrice.toLocaleString()}</span>}
          {totalItems > 0 && (
            <span className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-accent text-accent-foreground text-xs font-bold flex items-center justify-center">
              {totalItems}
            </span>
          )}
        </Button>
      </SheetTrigger>
      <SheetContent side="bottom" className="rounded-t-2xl max-h-[85vh] overflow-y-auto">
        <SheetHeader>
          <SheetTitle className="font-heading">Your Cart</SheetTitle>
        </SheetHeader>
        <div className="py-4">
          <CartSidebar />
        </div>
      </SheetContent>
    </Sheet>
  );
};

export default MobileCartDrawer;
