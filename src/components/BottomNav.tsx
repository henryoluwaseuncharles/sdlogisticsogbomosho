import { Home, Package, Search, Phone } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { useState } from "react";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import NavSearch from "@/components/NavSearch";
import { cn } from "@/lib/utils";

const BottomNav = () => {
  const { pathname, hash } = useLocation();
  const [searchOpen, setSearchOpen] = useState(false);

  const isActive = (to: string) => {
    const [path, itemHash] = to.split("#");
    const targetPath = path || "/";
    return itemHash
      ? pathname === targetPath && hash === `#${itemHash}`
      : pathname === targetPath && !hash;
  };

  const itemClass = (active: boolean) =>
    cn(
      "flex flex-col items-center justify-center gap-1 py-3 text-[11px] font-semibold transition-colors",
      active ? "text-primary" : "text-muted-foreground hover:text-foreground"
    );

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-lg border-t border-border">
      <div className="container mx-auto grid grid-cols-4 max-w-2xl">
        <Link to="/" className={itemClass(isActive("/"))}>
          <Home className="w-5 h-5" />
          <span>Home</span>
        </Link>

        <Link to="/packages" className={itemClass(isActive("/packages"))}>
          <Package className="w-5 h-5" />
          <span>Package</span>
        </Link>

        <Sheet open={searchOpen} onOpenChange={setSearchOpen}>
          <SheetTrigger asChild>
            <button type="button" className={itemClass(false)}>
              <Search className="w-5 h-5" />
              <span>Search</span>
            </button>
          </SheetTrigger>
          <SheetContent side="bottom" className="rounded-t-2xl">
            <SheetHeader>
              <SheetTitle className="font-heading">Search vendors or dishes</SheetTitle>
            </SheetHeader>
            <div className="py-4">
              <NavSearch onNavigate={() => setSearchOpen(false)} />
            </div>
          </SheetContent>
        </Sheet>

        <Link to="/#contact" className={itemClass(isActive("/#contact"))}>
          <Phone className="w-5 h-5" />
          <span>Contact</span>
        </Link>
      </div>
    </nav>
  );
};

export default BottomNav;
