import { motion } from "framer-motion";
import { MapPin, Store, Bike as BikeIcon } from "lucide-react";

const steps = [
  { icon: MapPin, title: "Set your location", desc: "Enter your address anywhere in Ogbomosho." },
  { icon: Store, title: "Pick a vendor", desc: "Browse menus from vendors like Item7go, Chicken Republic & more." },
  { icon: BikeIcon, title: "We deliver", desc: "SD Logistics riders bring it straight to your door — fast." },
];

const HowItWorks = () => {
  return (
    <section className="py-20 container mx-auto px-4">
      <h2 className="font-heading text-2xl md:text-3xl font-bold text-center text-foreground">
        How it works
      </h2>
      <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
        {steps.map((s, i) => (
          <motion.div
            key={s.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.15 }}
            className="text-center"
          >
            <div className="w-16 h-16 mx-auto rounded-2xl bg-primary/10 flex items-center justify-center mb-4">
              <s.icon className="w-8 h-8 text-primary" />
            </div>
            <div className="text-xs font-bold text-primary mb-2">Step {i + 1}</div>
            <h3 className="font-heading text-lg font-bold text-foreground">{s.title}</h3>
            <p className="text-sm text-muted-foreground mt-2 max-w-xs mx-auto">{s.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default HowItWorks;
