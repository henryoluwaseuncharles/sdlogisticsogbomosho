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
        <Button size="sm" className={cn("gap-2 rounded-full relative lg:hidden", buttonClassName)}>
          <ShoppingBag className="w-4 h-4" />
          <span className="hidden sm:inline">Cart</span>
          {totalItems > 0 && (
            <span className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-accent text-accent-foreground text-[10px] font-bold flex items-center justify-center">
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
