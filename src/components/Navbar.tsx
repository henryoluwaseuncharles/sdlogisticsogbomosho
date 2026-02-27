import { MapPin, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border">
      <div className="container mx-auto flex items-center justify-between h-16 px-4">
        <a href="/" className="font-heading text-2xl font-bold text-primary">
          dash<span className="text-foreground">bite</span>
        </a>

        <div className="hidden md:flex items-center gap-1 text-sm text-muted-foreground bg-muted rounded-full px-4 py-2">
          <MapPin className="w-4 h-4 text-primary" />
          <span>Enter your address</span>
        </div>

        <div className="flex items-center gap-3">
          <Button variant="ghost" size="sm" className="font-medium">
            Sign in
          </Button>
          <Button size="sm" className="gap-2 rounded-full">
            <ShoppingBag className="w-4 h-4" />
            <span className="hidden sm:inline">Cart</span>
          </Button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
