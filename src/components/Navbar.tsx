import { MapPin, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { useCart } from "@/contexts/CartContext";
import MobileCartDrawer from "@/components/MobileCartDrawer";
import CartSidebar from "@/components/CartSidebar";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { getStoreStatus } from "@/lib/storeHours";
import { useEffect, useState } from "react";
import NavSearch from "@/components/NavSearch";

const Navbar = () => {
  const { totalItems } = useCart();
  const [status, setStatus] = useState(getStoreStatus());

  useEffect(() => {
    const interval = setInterval(() => setStatus(getStoreStatus()), 60000);
    return () => clearInterval(interval);
  }, []);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border">
      <div className="container mx-auto flex items-center justify-between h-20 px-4 gap-3">
        <Link to="/" className="flex items-center shrink-0">
          <div className="flex flex-col leading-tight">
            <div className="font-heading text-lg md:text-2xl font-bold flex items-center gap-2">
              <span className="text-primary">SD</span>
              <span className="text-foreground">Logistics</span>
              <span className={`hidden sm:inline text-[10px] font-semibold px-2 py-0.5 rounded-full ${status.isOpen ? "bg-green-500/15 text-green-600" : "bg-destructive/15 text-destructive"}`}>
                {status.isOpen ? "Open" : "Closed"}
              </span>
            </div>
            <span className="hidden sm:block text-xs md:text-sm font-bold text-foreground">
              {status.greeting}
            </span>
          </div>
        </Link>

        {/* Search */}
        <NavSearch className="flex-1 min-w-0 max-w-xs" />

        {/* Location pill */}
        <div className="hidden xl:flex items-center gap-1 text-sm text-muted-foreground bg-muted rounded-full px-4 py-2 shrink-0">
          <MapPin className="w-4 h-4 text-primary" />
          <span>{status.label}</span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {/* Desktop cart button */}
          <Sheet>
            <SheetTrigger asChild>
              <Button className="gap-2 rounded-full relative hidden lg:inline-flex h-11 px-5 text-base font-semibold shadow-lg">
                <ShoppingBag className="w-4 h-4" />
                <span>Cart</span>
                {totalItems > 0 && (
                  <span className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-accent text-accent-foreground text-xs font-bold flex items-center justify-center">
                    {totalItems}
                  </span>
                )}
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-full sm:max-w-md overflow-y-auto">
              <SheetHeader>
                <SheetTitle className="font-heading">Your Cart</SheetTitle>
              </SheetHeader>
              <div className="py-4">
                <CartSidebar />
              </div>
            </SheetContent>
          </Sheet>
          {/* Mobile cart drawer */}
          <MobileCartDrawer />
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
