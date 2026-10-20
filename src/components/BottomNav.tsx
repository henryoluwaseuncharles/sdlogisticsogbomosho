import { Home, Package, UtensilsCrossed, Store, Phone } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";

const navItems = [
  { label: "Home", to: "/", icon: Home },
  { label: "Delivery", to: "/packages", icon: Package },
  { label: "Dishes", to: "/#menu", icon: UtensilsCrossed },
  { label: "Vendors", to: "/#vendors", icon: Store },
  { label: "Contact", to: "/#contact", icon: Phone },
];

const BottomNav = () => {
  const { pathname, hash } = useLocation();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-lg border-t border-border">
      <div className="container mx-auto grid grid-cols-5 max-w-2xl">
        {navItems.map((item) => {
          const [path, itemHash] = item.to.split("#");
          const targetPath = path || "/";
          const isActive = itemHash
            ? pathname === targetPath && hash === `#${itemHash}`
            : pathname === targetPath && !hash;

          return (
            <Link
              key={item.label}
              to={item.to}
              className={cn(
                "flex flex-col items-center justify-center gap-1 py-3 text-[11px] font-semibold transition-colors",
                isActive ? "text-primary" : "text-muted-foreground hover:text-foreground"
              )}
            >
              <item.icon className="w-5 h-5" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
};

export default BottomNav;
