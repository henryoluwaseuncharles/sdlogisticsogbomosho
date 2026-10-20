import { MapPin, Menu, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { useCart } from "@/contexts/CartContext";
import MobileCartDrawer from "@/components/MobileCartDrawer";
import CartSidebar from "@/components/CartSidebar";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { getStoreStatus } from "@/lib/storeHours";
import { useEffect, useState } from "react";
import NavSearch from "@/components/NavSearch";

const navLinks = [
  { label: "Home", href: "#top" },
  { label: "Delivery & Pickup", href: "#delivery-pickup" },
  { label: "Main Dishes", href: "#menu" },
  { label: "Vendors", href: "#vendors" },
  { label: "Contact", href: "#contact" },
];

const Navbar = () => {
  const { totalItems } = useCart();
  const [status, setStatus] = useState(getStoreStatus());
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => setStatus(getStoreStatus()), 60000);
    return () => clearInterval(interval);
  }, []);

  return (
    <nav id="top" className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border scroll-mt-0">
      <div className="container mx-auto flex items-center justify-between h-20 px-4 gap-3">
        <Link to="/" className="flex items-center shrink-0">
          <div className="flex flex-col leading-tight">
            <div className="font-heading text-xl md:text-2xl font-bold flex items-center gap-2">
              <span className="text-primary">SD</span>
              <span className="text-foreground">Logistics</span>
              <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${status.isOpen ? "bg-green-500/15 text-green-600" : "bg-destructive/15 text-destructive"}`}>
                {status.isOpen ? "Open" : "Closed"}
              </span>
            </div>
            <span className="text-xs md:text-sm font-bold text-foreground">
              {status.greeting}
            </span>
          </div>
        </Link>

        {/* Desktop navigation links */}
        <div className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="px-3 py-2 rounded-full text-sm font-semibold text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Search */}
        <NavSearch className="hidden md:block w-56 xl:w-72" />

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
          {/* Mobile menu */}
          <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon" className="lg:hidden rounded-full w-11 h-11" aria-label="Open menu">
                <Menu className="w-5 h-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-full sm:max-w-sm overflow-y-auto">
              <SheetHeader>
                <SheetTitle className="font-heading">Menu</SheetTitle>
              </SheetHeader>
              <div className="py-4 flex flex-col gap-4">
                <NavSearch onNavigate={() => setMenuOpen(false)} />
                <div className="flex flex-col gap-1">
                  {navLinks.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      onClick={() => setMenuOpen(false)}
                      className="px-4 py-3 rounded-xl text-sm font-semibold text-foreground hover:bg-muted transition-colors"
                    >
                      {link.label}
                    </a>
                  ))}
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground bg-muted rounded-full px-4 py-2">
                  <MapPin className="w-4 h-4 text-primary" />
                  <span>{status.label}</span>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
