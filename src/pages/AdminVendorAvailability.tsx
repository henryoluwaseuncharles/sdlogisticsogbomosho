import { toast } from "sonner";
import AdminShell from "@/components/admin/AdminShell";
import { useRestaurants } from "@/contexts/RestaurantsContext";
import { Button } from "@/components/ui/button";

const AdminVendorAvailability = () => {
  const { restaurants, updateRestaurant } = useRestaurants();

  return (
    <AdminShell title="Vendor Availability">
      <div className="bg-card border border-border rounded-xl p-4">
        <div className="space-y-3">
          {restaurants.map((vendor) => {
            const isOpen = vendor.isOpen !== false;
            return (
              <div
                key={vendor.id}
                className="border border-border rounded-lg p-3 flex flex-col md:flex-row md:items-center md:justify-between gap-3"
              >
                <div className="min-w-0">
                  <p className="font-semibold text-foreground">{vendor.name}</p>
                  <p className="text-xs text-muted-foreground">{vendor.cuisine}</p>
                </div>
                <div className="flex items-center gap-2">
                  <span
                    className={`text-xs font-semibold px-2 py-1 rounded-full ${
                      isOpen
                        ? "bg-emerald-100 text-emerald-800"
                        : "bg-destructive/10 text-destructive"
                    }`}
                  >
                    {isOpen ? "Open" : "Closed"}
                  </span>
                  <Button
                    variant={isOpen ? "destructive" : "default"}
                    onClick={() => {
                      updateRestaurant(vendor.id, { isOpen: !isOpen });
                      toast.success(
                        `${vendor.name} is now ${!isOpen ? "open" : "closed"}.`
                      );
                    }}
                  >
                    {isOpen ? "Close Vendor" : "Open Vendor"}
                  </Button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </AdminShell>
  );
};

export default AdminVendorAvailability;
