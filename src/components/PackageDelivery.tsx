import { motion } from "framer-motion";
import { Package, Store, CheckCircle2, MapPin, Clock, Bike } from "lucide-react";
import { Button } from "@/components/ui/button";

const WHATSAPP_LINK = "https://wa.link/uy3e6z";

const services = [
  {
    icon: Package,
    title: "Package Delivery",
    description:
      "Send parcels, documents, groceries and packages anywhere within Ogbomosho — picked up from your door and dropped off at the destination.",
    points: [
      "Fast pickup within minutes of your request",
      "Affordable, transparent delivery fees",
      "Riders cover all Ogbomosho zones",
      "Real-time confirmation on WhatsApp",
    ],
    cta: "Send a Package",
    iconColor: "bg-sky-100 text-sky-600",
  },
  {
    icon: Store,
    title: "Order & Pickup",
    description:
      "Prefer to collect yourself? Order from any vendor on SD Logistics and pick it up at your convenience — no delivery fee, no waiting around.",
    points: [
      "Skip the delivery fee entirely",
      "Order ahead and pick a time that works",
      "Same menu prices as delivery",
      "We notify you the moment it's ready",
    ],
    cta: "Arrange a Pickup",
    iconColor: "bg-teal-100 text-teal-600",
  },
];

const PackageDelivery = () => {
  return (
    <section id="delivery-pickup" className="py-16 scroll-mt-24">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl">
          <h2 className="font-heading text-2xl md:text-3xl font-bold text-foreground">
            Package delivery & pickup
          </h2>
          <p className="mt-3 text-muted-foreground">
            Beyond food — SD Logistics moves your packages across Ogbomosho, and lets you pick up
            orders yourself when that suits you better.
          </p>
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
                  <li key={point} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 pt-4 border-t border-border flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
                <span className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-primary" /> Anywhere in Ogbomosho
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-primary" /> 7 days a week
                </span>
                <span className="flex items-center gap-1">
                  <Bike className="w-3.5 h-3.5 text-primary" /> Ready riders
                </span>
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
