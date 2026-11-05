import { motion } from "framer-motion";
import { Package, Truck, MapPin, Clock, Bike, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";

const WHATSAPP_LINK = "https://wa.link/uy3e6z";

const services = [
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
    cta: "Send a Package",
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
    cta: "Send a Package",
    iconColor: "bg-amber-100 text-amber-600",
    badges: [
      { icon: Globe, label: "Across Nigeria" },
      { icon: Clock, label: "7 days a week" },
      { icon: Bike, label: "Riders available" },
    ],
  },
];

const PackageDelivery = () => {
  return (
    <section id="delivery-pickup" className="py-16 scroll-mt-24">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl">
          <h2 className="font-heading text-2xl md:text-3xl font-bold text-foreground">Package Delivery</h2>
          <p className="mt-3 text-muted-foreground">Send packages within Ogbomosho or to other states.</p>
        </div>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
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

              <div className="mt-6 pt-4 border-t border-border flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
                {service.badges.map((badge) => (
                  <span key={badge.label} className="flex items-center gap-1">
                    <badge.icon className="w-3.5 h-3.5 text-primary" /> {badge.label}
                  </span>
                ))}
              </div>

              <Button asChild className="mt-6 rounded-full font-semibold gap-2 self-start">
                <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer">
                  <service.icon className="w-4 h-4" /> {service.cta}
                </a>
              </Button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PackageDelivery;
