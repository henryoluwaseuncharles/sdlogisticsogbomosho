import { Link } from "react-router-dom";
import AdminShell from "@/components/admin/AdminShell";
import { Button } from "@/components/ui/button";
import { useRestaurants } from "@/contexts/RestaurantsContext";
import { isFirebaseConfigured } from "@/lib/firebase";
import { toast } from "sonner";

const Admin = () => {
  const { syncWithSeedVendors } = useRestaurants();

  return (
    <AdminShell title="Admin Dashboard">
      <div className="space-y-4">
        {!isFirebaseConfigured && (
          <div className="rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-900">
            <p className="font-semibold">Live sync is off</p>
            <p className="mt-1">
              Admin edits are saved only in this browser. Add the VITE_FIREBASE_* environment
              variables in Vercel to sync every edit to all customer devices automatically.
            </p>
          </div>
        )}

        <div className="bg-card border border-border rounded-xl p-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-heading text-lg font-bold text-foreground">Vendor Sync</h2>
            <p className="text-sm text-muted-foreground">
              Pull in any new vendors added to app seed data.
            </p>
          </div>
          <Button
            onClick={() => {
              const addedCount = syncWithSeedVendors();
              if (addedCount > 0) {
                toast.success(`${addedCount} new vendor${addedCount > 1 ? "s" : ""} synced.`);
              } else {
                toast.message("No new seed vendors to sync.");
              }
            }}
          >
            Sync Latest Vendors
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        <div className="bg-card border border-border rounded-xl p-6 space-y-3">
          <h2 className="font-heading text-xl font-bold text-foreground">Interstate Delivery Prices</h2>
          <p className="text-sm text-muted-foreground">
            Edit interstate delivery destinations, prices, and notes shown on the website.
          </p>
          <Link to="/admin/delivery-prices">
            <Button>Edit Delivery Prices</Button>
          </Link>
        </div>

        <div className="bg-card border border-border rounded-xl p-6 space-y-3">
          <h2 className="font-heading text-xl font-bold text-foreground">Edit Existing Vendor</h2>
          <p className="text-sm text-muted-foreground">
            Update vendor details, edit menu items, and change price lists.
          </p>
          <Link to="/admin/vendors/edit">
            <Button>Edit Vendors & Price List</Button>
          </Link>
        </div>

        <div className="bg-card border border-border rounded-xl p-6 space-y-3">
          <h2 className="font-heading text-xl font-bold text-foreground">Add New Vendor</h2>
          <p className="text-sm text-muted-foreground">
            Create a new vendor and define their initial price list.
          </p>
          <Link to="/admin/vendors/new">
            <Button>Add Vendor & Price List</Button>
          </Link>
        </div>

        <div className="bg-card border border-border rounded-xl p-6 space-y-3">
          <h2 className="font-heading text-xl font-bold text-foreground">Open / Close Vendors</h2>
          <p className="text-sm text-muted-foreground">
            Toggle vendor availability. Closed vendors show Not Available to customers.
          </p>
          <Link to="/admin/vendors/availability">
            <Button>Manage Availability</Button>
          </Link>
        </div>
        </div>
      </div>
    </AdminShell>
  );
};

export default Admin;
