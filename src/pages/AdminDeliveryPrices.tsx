import { useEffect, useState } from "react";
import { Plus, Save, Trash2, RotateCcw } from "lucide-react";
import { toast } from "sonner";
import AdminShell from "@/components/admin/AdminShell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useDeliveryRates } from "@/contexts/DeliveryRatesContext";
import type { DeliveryRate } from "@/data/deliveryRates";

const newId = () => `rate-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;

const AdminDeliveryPrices = () => {
  const { rates, saveRates, resetRates } = useDeliveryRates();
  const [draft, setDraft] = useState<DeliveryRate[]>(rates);

  useEffect(() => setDraft(rates), [rates]);

  const updateRow = (id: string, patch: Partial<DeliveryRate>) =>
    setDraft((rows) => rows.map((row) => (row.id === id ? { ...row, ...patch } : row)));

  const addRow = () =>
    setDraft((rows) => [...rows, { id: newId(), destination: "", price: "", note: "" }]);

  const removeRow = (id: string) => setDraft((rows) => rows.filter((row) => row.id !== id));

  const handleSave = () => {
    const valid = draft
      .map((row) => ({ ...row, destination: row.destination.trim(), price: row.price.trim(), note: row.note?.trim() || undefined }))
      .filter((row) => row.destination && row.price);
    if (!valid.length) {
      toast.error("Add at least one destination with a price.");
      return;
    }
    saveRates(valid);
    toast.success(`Saved ${valid.length} delivery rates.`);
  };

  const handleReset = () => {
    resetRates();
    toast.message("Restored the original price list.");
  };

  return (
    <AdminShell title="Edit Interstate Delivery Prices">
      <div className="space-y-4">
        <div className="bg-card border border-border rounded-xl p-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-semibold text-foreground">Interstate Delivery Price List</h2>
            <p className="text-sm text-muted-foreground">Edit destination, price, or note. Changes appear on Home and Package pages.</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button variant="outline" onClick={handleReset}><RotateCcw className="w-4 h-4" /> Reset</Button>
            <Button onClick={handleSave}><Save className="w-4 h-4" /> Save Changes</Button>
          </div>
        </div>

        <div className="space-y-2">
          {draft.map((row) => (
            <div key={row.id} className="grid grid-cols-1 sm:grid-cols-[1fr_180px_140px_auto] gap-2 rounded-xl border border-border bg-card p-3">
              <div className="space-y-1">
                <Label className="text-xs">Destination</Label>
                <Input value={row.destination} onChange={(e) => updateRow(row.id, { destination: e.target.value })} placeholder="Destination" />
              </div>
              <div className="space-y-1">
                <Label className="text-xs">Price</Label>
                <Input value={row.price} onChange={(e) => updateRow(row.id, { price: e.target.value })} placeholder="₦6,000" />
              </div>
              <div className="space-y-1">
                <Label className="text-xs">Note (optional)</Label>
                <Input value={row.note || ""} onChange={(e) => updateRow(row.id, { note: e.target.value })} placeholder="Above" />
              </div>
              <div className="flex items-end justify-end">
                <Button variant="ghost" size="icon" onClick={() => removeRow(row.id)} aria-label="Remove destination" className="text-destructive">
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </div>
          ))}
        </div>

        <Button variant="outline" onClick={addRow} className="w-full"><Plus className="w-4 h-4" /> Add Destination</Button>
      </div>
    </AdminShell>
  );
};

export default AdminDeliveryPrices;
