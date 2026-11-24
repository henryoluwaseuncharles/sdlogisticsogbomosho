import { useMemo, useState } from "react";
import { Search, MapPin, Phone, Info } from "lucide-react";
import { Input } from "@/components/ui/input";

type Rate = { destination: string; price: string; note?: string };

const rates: Rate[] = [
  { destination: "Abakaliki", price: "₦8,000" },
  { destination: "Abuja (Jabi, Nyanyan)", price: "₦6,000" },
  { destination: "Area 10", price: "₦6,000" },
  { destination: "Abeokuta", price: "₦6,000" },
  { destination: "Agege", price: "₦6,000" },
  { destination: "Akure", price: "₦6,000" },
  { destination: "Ado Ekiti", price: "₦6,000" },
  { destination: "Ajah", price: "₦6,000" },
  { destination: "Auchi (Angle 90)", price: "₦6,000" },
  { destination: "Akungba", price: "₦7,000+", note: "Above" },
  { destination: "Ayingba", price: "₦7,000+", note: "Above" },
  { destination: "Akwanga", price: "₦8,000" },
  { destination: "Abia State (Aba)", price: "₦7,000" },
  { destination: "Asaba (Submit and Cocker)", price: "₦6,000" },
  { destination: "Awka (Star Sunny)", price: "₦8,000" },
  { destination: "Agbor", price: "₦6,000" },
  { destination: "Abraka (Agofure Park)", price: "₦7,000+", note: "Above" },
  { destination: "Bida (NSTA Park)", price: "₦6,000" },
  { destination: "Berger", price: "₦4,000" },
  { destination: "Benin (Uselu Park)", price: "₦6,000" },
  { destination: "Benue (Duku and Benue Link Park)", price: "₦6,000+", note: "Above" },
  { destination: "Bauchi", price: "₦8,000" },
  { destination: "Calabar (Etagbor)", price: "₦10,000" },
  { destination: "Epe", price: "₦5,000+", note: "Above" },
  { destination: "Ekpoma (Auchi Park)", price: "₦7,000" },
  { destination: "Enugu", price: "₦6,000+", note: "Above" },
  { destination: "Ekwulobia", price: "₦7,000" },
  { destination: "Gwagwalada", price: "₦6,000" },
  { destination: "Gboko", price: "₦8,000" },
  { destination: "Gombe (Gombe Line Park)", price: "₦7,000" },
  { destination: "Ibadan", price: "₦2,500 - ₦3,000" },
  { destination: "Iseyin", price: "₦3,000" },
  { destination: "Ijora", price: "₦5,000" },
  { destination: "Ikorodu", price: "₦5,000" },
  { destination: "Ikare", price: "₦6,000" },
  { destination: "Ilesa", price: "₦6,000" },
  { destination: "Ile-Ife", price: "₦6,000" },
  { destination: "Ijebu Ode", price: "₦6,000" },
  { destination: "Iyana Ipaja", price: "₦3,000 - ₦4,000" },
  { destination: "Iyana Iba", price: "₦6,000" },
  { destination: "Idah", price: "₦7,000" },
  { destination: "Ihiala", price: "₦8,000" },
  { destination: "Jabi", price: "₦6,000" },
  { destination: "Jos", price: "₦6,000 - ₦7,000" },
  { destination: "Jigawa", price: "₦10,000" },
  { destination: "Kaduna (Agwanseriki, KSTA Park)", price: "₦6,000" },
  { destination: "Kubwa (El-Rufai Park at Kukuaba)", price: "₦6,000" },
  { destination: "Kano", price: "₦6,000+", note: "Above" },
  { destination: "Keffi", price: "₦8,000+", note: "Above" },
  { destination: "Kebbi", price: "₦8,000" },
  { destination: "Katsina", price: "₦7,000" },
  { destination: "Kabba", price: "₦6,000" },
  { destination: "Kwale", price: "₦8,000" },
  { destination: "LASU Gate", price: "₦6,000" },
  { destination: "Lokoja (Local Government at Winners Express)", price: "₦6,000" },
  { destination: "Lafia", price: "₦7,000" },
  { destination: "Minna (NSTA Park Tunga)", price: "₦6,000" },
  { destination: "Mowe", price: "₦5,000" },
  { destination: "Mile 2", price: "₦6,000" },
  { destination: "Mbiama", price: "₦6,000" },
  { destination: "Maiduguri", price: "₦7,000" },
  { destination: "Nyanyan", price: "₦5,000 - ₦6,000" },
  { destination: "Nnewi (First Bank Roundabout)", price: "₦7,000" },
  { destination: "Nasarawa", price: "₦7,500 - ₦8,000" },
  { destination: "Nsukka", price: "₦7,000 - ₦8,000" },
  { destination: "Ondo", price: "₦6,000" },
  { destination: "Ode Omu (Osun State)", price: "₦6,000" },
  { destination: "Owo", price: "₦6,000" },
  { destination: "Orile", price: "₦6,000" },
  { destination: "Ojota", price: "₦5,000" },
  { destination: "Ogoja", price: "₦6,000+", note: "Above" },
  { destination: "Oshodi", price: "₦6,000" },
  { destination: "Oghara", price: "₦6,000+", note: "Above" },
  { destination: "Owerri", price: "₦6,000" },
  { destination: "Onitsha", price: "₦6,000+", note: "Above" },
  { destination: "Oye Ekiti", price: "₦6,000" },
  { destination: "Ozoro", price: "₦8,000" },
  { destination: "Oleh", price: "₦8,000" },
  { destination: "Offa", price: "₦4,000" },
  { destination: "Osogbo", price: "₦4,000" },
  { destination: "Okitipupa", price: "₦8,000" },
  { destination: "Okene", price: "₦5,000" },
  { destination: "Port Harcourt (Eliozu)", price: "₦6,000+", note: "Above" },
  { destination: "Suleja", price: "₦6,000" },
  { destination: "Saki", price: "₦6,000" },
  { destination: "Sagamu", price: "₦6,000" },
  { destination: "Sango", price: "₦6,000" },
  { destination: "Sapele (Amupe Roundabout)", price: "₦6,000" },
  { destination: "Sokoto", price: "₦6,000" },
  { destination: "Taraba", price: "₦8,000" },
  { destination: "Ughelli (EJ Restaurant)", price: "₦6,000+", note: "Above" },
  { destination: "Uyo (AKTC Park)", price: "₦8,000" },
  { destination: "Uli", price: "₦8,000" },
  { destination: "Uromi", price: "₦8,000" },
  { destination: "Uromi Junction", price: "₦6,000" },
  { destination: "Umuahia", price: "₦8,000" },
  { destination: "Warri", price: "₦6,000+", note: "Above" },
  { destination: "Yenagoa (Tombia)", price: "₦8,000" },
  { destination: "Yobe", price: "₦10,000" },
  { destination: "Yola", price: "₦8,000" },
  { destination: "Zuba", price: "₦6,000" },
  { destination: "Zaria", price: "₦7,000" },
  { destination: "Zamfara", price: "₦8,000" },
];

const DeliveryPriceList = () => {
  const [q, setQ] = useState("");
  const filtered = useMemo(() => {
    const needle = q.trim().toLowerCase();
    if (!needle) return rates;
    return rates.filter((r) => r.destination.toLowerCase().includes(needle) || r.price.toLowerCase().includes(needle));
  }, [q]);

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
            <div key={r.destination} className="flex items-center justify-between gap-3 rounded-xl border border-border bg-card px-4 py-3">
              <span className="text-sm font-medium text-foreground">{r.destination}</span>
              <span className="text-sm font-bold text-primary whitespace-nowrap">{r.price}</span>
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
