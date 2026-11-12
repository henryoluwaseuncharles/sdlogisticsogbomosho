import { useState } from "react";
import { motion } from "framer-motion";
import { Package, Truck, MapPin, Clock, Bike, Globe, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const WHATSAPP_NUMBER = "2348130999548";

type Service = {
  icon: typeof Package;
  title: string;
  description: string;
  points: string[];
  cta: string;
  iconColor: string;
  badges: { icon: typeof MapPin; label: string }[];
};

const services: Service[] = [
  {
    icon: Package,
    title: "Ogbomosho Delivery",
    description: "Send parcels, documents or groceries anywhere in Ogbomosho.",
    points: [
      "Quick pickup",
      "Low delivery fee",
      "Covers all areas in Ogbomosho",
      "Get updates on WhatsApp",
    ],
    cta: "Send Request",
    iconColor: "bg-sky-100 text-sky-600",
    badges: [
      { icon: MapPin, label: "Ogbomosho" },
      { icon: Clock, label: "7 days a week" },
      { icon: Bike, label: "Riders available" },
    ],
  },
  {
    icon: Truck,
    title: "Interstate Delivery",
    description: "Send parcels from Ogbomosho to anywhere in Nigeria.",
    points: [
      "Safe delivery",
      "Affordable rates",
      "Price shared on WhatsApp",
      "Updates along the way",
    ],
    cta: "Send Request",
    iconColor: "bg-amber-100 text-amber-600",
    badges: [
      { icon: Globe, label: "Across Nigeria" },
      { icon: Clock, label: "7 days a week" },
      { icon: Bike, label: "Riders available" },
    ],
  },
];

type FormState = {
  senderName: string;
  senderPhone: string;
  senderAddress: string;
  receiverName: string;
  receiverPhone: string;
  receiverAddress: string;
  packageDetails: string;
};

const emptyForm: FormState = {
  senderName: "",
  senderPhone: "",
  senderAddress: "",
  receiverName: "",
  receiverPhone: "",
  receiverAddress: "",
  packageDetails: "",
};

const DeliveryCard = ({ service, index }: { service: Service; index: number }) => {
  const [form, setForm] = useState<FormState>(emptyForm);

  const set = (key: keyof FormState) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [key]: e.target.value }));

  const requiredOk =
    form.senderName.trim() &&
    form.senderPhone.trim() &&
    form.senderAddress.trim() &&
    form.receiverName.trim() &&
    form.receiverPhone.trim() &&
    form.receiverAddress.trim();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!requiredOk) return;

    const lines = [
      `📦 *Package Delivery Request — SD Logistics*`,
      ``,
      `*Service:* ${service.title}`,
      ``,
      `*Sender Details*`,
      `• Name: ${form.senderName.trim()}`,
      `• Phone: ${form.senderPhone.trim()}`,
      `• Address: ${form.senderAddress.trim()}`,
      ``,
      `*Receiver Details*`,
      `• Name: ${form.receiverName.trim()}`,
      `• Phone: ${form.receiverPhone.trim()}`,
      `• Address: ${form.receiverAddress.trim()}`,
    ];
    if (form.packageDetails.trim()) {
      lines.push(``, `*Package Details:* ${form.packageDetails.trim()}`);
    }

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const inputClass = "h-9 text-sm";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className="flex flex-col bg-card border border-border rounded-2xl p-6 hover:shadow-xl transition-shadow"
    >
      <div className={`w-14 h-14 rounded-xl flex items-center justify-center ${service.iconColor}`}>
        <service.icon className="w-7 h-7" />
      </div>
      <h3 className="font-heading text-xl font-bold text-foreground mt-4">{service.title}</h3>
      <p className="text-sm text-muted-foreground mt-2">{service.description}</p>

      <ul className="mt-4 space-y-2 text-sm text-foreground/80">
        {service.points.map((point) => (
          <li key={point} className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-primary" />
            <span>{point}</span>
          </li>
        ))}
      </ul>

      <div className="mt-5 pt-4 border-t border-border flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
        {service.badges.map((badge) => (
          <span key={badge.label} className="flex items-center gap-1">
            <badge.icon className="w-3.5 h-3.5 text-primary" /> {badge.label}
          </span>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="mt-5 pt-4 border-t border-border space-y-4">
        <div className="space-y-2">
          <p className="text-sm font-semibold text-foreground">Sender details</p>
          <div className="space-y-2">
            <div className="space-y-1">
              <Label htmlFor={`${service.title}-s-name`} className="text-xs">Name *</Label>
              <Input id={`${service.title}-s-name`} className={inputClass} value={form.senderName} onChange={set("senderName")} placeholder="Sender's name" required />
            </div>
            <div className="space-y-1">
              <Label htmlFor={`${service.title}-s-phone`} className="text-xs">Phone number *</Label>
              <Input id={`${service.title}-s-phone`} className={inputClass} value={form.senderPhone} onChange={set("senderPhone")} placeholder="Sender's phone number" type="tel" required />
            </div>
            <div className="space-y-1">
              <Label htmlFor={`${service.title}-s-addr`} className="text-xs">Address *</Label>
              <Textarea id={`${service.title}-s-addr`} className="min-h-[60px] text-sm" value={form.senderAddress} onChange={set("senderAddress")} placeholder="Sender's pickup address" required />
            </div>
          </div>
        </div>

        <div className="space-y-2">
          <p className="text-sm font-semibold text-foreground">Receiver details</p>
          <div className="space-y-2">
            <div className="space-y-1">
              <Label htmlFor={`${service.title}-r-name`} className="text-xs">Name *</Label>
              <Input id={`${service.title}-r-name`} className={inputClass} value={form.receiverName} onChange={set("receiverName")} placeholder="Receiver's name" required />
            </div>
            <div className="space-y-1">
              <Label htmlFor={`${service.title}-r-phone`} className="text-xs">Phone number *</Label>
              <Input id={`${service.title}-r-phone`} className={inputClass} value={form.receiverPhone} onChange={set("receiverPhone")} placeholder="Receiver's phone number" type="tel" required />
            </div>
            <div className="space-y-1">
              <Label htmlFor={`${service.title}-r-addr`} className="text-xs">Address *</Label>
              <Textarea id={`${service.title}-r-addr`} className="min-h-[60px] text-sm" value={form.receiverAddress} onChange={set("receiverAddress")} placeholder="Receiver's delivery address" required />
            </div>
          </div>
        </div>

        <div className="space-y-1">
          <Label htmlFor={`${service.title}-pkg`} className="text-xs">Package details (optional)</Label>
          <Textarea id={`${service.title}-pkg`} className="min-h-[56px] text-sm" value={form.packageDetails} onChange={set("packageDetails")} placeholder="What are you sending? Any notes" />
        </div>

        <Button type="submit" className="w-full sm:w-auto rounded-full font-semibold gap-2" disabled={!requiredOk}>
          <Send className="w-4 h-4" /> {service.cta} on WhatsApp
        </Button>
      </form>
    </motion.div>
  );
};

const PackageDelivery = () => {
  return (
    <section id="delivery-pickup" className="py-16 scroll-mt-24">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl">
          <h2 className="font-heading text-2xl md:text-3xl font-bold text-foreground">Package Delivery</h2>
          <p className="mt-3 text-muted-foreground">Send packages within Ogbomosho or to other states. Fill in the details below and we’ll handle it on WhatsApp.</p>
        </div>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          {services.map((service, i) => (
            <DeliveryCard key={service.title} service={service} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default PackageDelivery;
