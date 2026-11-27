import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { CartProvider } from "@/contexts/CartContext";
import { RestaurantsProvider } from "@/contexts/RestaurantsContext";
import { DeliveryRatesProvider } from "@/contexts/DeliveryRatesContext";
import Index from "./pages/Index";
import Packages from "./pages/Packages";
import RestaurantDetail from "./pages/RestaurantDetail";
import NotFound from "./pages/NotFound";
import Admin from "./pages/Admin";
import AdminEditVendors from "./pages/AdminEditVendors";
import AdminAddVendor from "./pages/AdminAddVendor";
import AdminVendorAvailability from "./pages/AdminVendorAvailability";
import AdminDeliveryPrices from "./pages/AdminDeliveryPrices";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import TermsAndConditions from "./pages/TermsAndConditions";
import RefundPolicy from "./pages/RefundPolicy";
import About from "./pages/About";
import FAQ from "./pages/FAQ";
import InstallAppButton from "@/components/InstallAppButton";
import FoodReminderNotifications from "@/components/FoodReminderNotifications";
import BottomNav from "@/components/BottomNav";
import ScrollToHash from "@/components/ScrollToHash";

const queryClient = new QueryClient();

const AppChrome = () => {
  const { pathname } = useLocation();
  const isAdmin = pathname.startsWith("/admin");

  return (
    <>
      <ScrollToHash />
      {!isAdmin && <BottomNav />}
      <InstallAppButton />
      <FoodReminderNotifications />
    </>
  );
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <RestaurantsProvider>
        <DeliveryRatesProvider>
          <CartProvider>
            <Toaster />
            <Sonner />
            <BrowserRouter>
              <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/packages" element={<Packages />} />
              <Route path="/restaurant/:id" element={<RestaurantDetail />} />
              <Route path="/admin" element={<Admin />} />
              <Route path="/admin/vendors/edit" element={<AdminEditVendors />} />
              <Route path="/admin/vendors/new" element={<AdminAddVendor />} />
              <Route path="/admin/vendors/availability" element={<AdminVendorAvailability />} />
              <Route path="/admin/delivery-prices" element={<AdminDeliveryPrices />} />
              <Route path="/privacy-policy" element={<PrivacyPolicy />} />
              <Route path="/terms-and-conditions" element={<TermsAndConditions />} />
              <Route path="/refund-policy" element={<RefundPolicy />} />
              <Route path="/about" element={<About />} />
              <Route path="/faq" element={<FAQ />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
            <AppChrome />
          </BrowserRouter>
        </CartProvider>
        </DeliveryRatesProvider>
      </RestaurantsProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
