import { MapPin, Store, Bike as BikeIcon } from "lucide-react";

const steps = [
  { icon: MapPin, title: "Set your location", desc: "Enter your address anywhere in Ogbomosho." },
  { icon: Store, title: "Pick a vendor", desc: "Browse menus from vendors like Item7go, Chicken Republic & more." },
  { icon: BikeIcon, title: "We deliver", desc: "SD Logistics riders bring it straight to your door — fast." },
];

const HowItWorks = () => {
  return (
    <section className="py-10 container mx-auto px-4">
      <div className="bg-card border border-border rounded-2xl p-5 md:p-6">
        <h2 className="font-heading text-lg md:text-xl font-bold text-foreground mb-4">
          How it works
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-6">
          {steps.map((s, i) => (
            <div key={s.title} className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                <s.icon className="w-5 h-5 text-primary" />
              </div>
              <div className="min-w-0">
                <p className="text-[11px] font-bold uppercase tracking-wide text-primary">
                  Step {i + 1}
                </p>
                <h3 className="font-heading text-sm font-bold text-foreground">{s.title}</h3>
                <p className="text-xs text-muted-foreground mt-1">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
