import { useMemo, useState } from "react";
import { Search, MapPin, Phone, Info } from "lucide-react";
import { Input } from "@/components/ui/input";
import { useDeliveryRates } from "@/contexts/DeliveryRatesContext";

const DeliveryPriceList = () => {
  const { rates } = useDeliveryRates();
  const [q, setQ] = useState("");
  const filtered = useMemo(() => {
    const needle = q.trim().toLowerCase();
    if (!needle) return rates;
    return rates.filter(
      (r) =>
        r.destination.toLowerCase().includes(needle) ||
        r.price.toLowerCase().includes(needle) ||
        (r.note || "").toLowerCase().includes(needle)
    );
  }, [q, rates]);

  return (
    <section id="price-list" className="py-14 scroll-mt-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl">
          <h2 className="font-heading text-2xl md:text-3xl font-bold text-foreground">Interstate Delivery Price List</h2>
          <p className="mt-2 text-muted-foreground text-sm">Check interstate delivery rates to different destinations. Search by location.</p>
        </div>

        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <div className="rounded-2xl border border-border bg-card p-4 text-sm">
            <div className="flex items-center gap-2 font-semibold text-foreground"><Phone className="w-4 h-4 text-primary" /> Contact</div>
            <p className="mt-1 text-muted-foreground">SD LOGISTICS — 08130999548</p>
          </div>
          <div className="rounded-2xl border border-border bg-card p-4 text-sm">
            <div className="flex items-center gap-2 font-semibold text-foreground"><Info className="w-4 h-4 text-primary" /> Important</div>
            <p className="mt-1 text-muted-foreground">Prices are for small items. Extra fee for big and fragile items.</p>
          </div>
          <div className="rounded-2xl border border-border bg-card p-4 text-sm sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2 font-semibold text-foreground"><MapPin className="w-4 h-4 text-primary" /> Pickup / Timing</div>
            <p className="mt-1 text-muted-foreground">Park pickup, not home delivery. Orders Mon–Fri, sent out on weekend, takes 2–4 days.</p>
          </div>
        </div>

        <div className="mt-6 relative max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search destination..."
            className="pl-9"
            aria-label="Search delivery destination"
          />
        </div>

        <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
          {filtered.map((r) => (
            <div key={r.id} className="flex items-center justify-between gap-3 rounded-xl border border-border bg-card px-4 py-3">
              <span className="text-sm font-medium text-foreground">{r.destination}</span>
              <span className="text-sm font-bold text-primary whitespace-nowrap">{r.price}{r.note ? ` (${r.note})` : ""}</span>
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <p className="mt-4 text-sm text-muted-foreground">No destination found. Contact us on WhatsApp for a quote.</p>
        )}
      </div>
    </section>
  );
};

export default DeliveryPriceList;
