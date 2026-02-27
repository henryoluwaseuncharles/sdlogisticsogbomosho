import { motion } from "framer-motion";
import { Star, Clock, Bike } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const restaurants = [
  { name: "Bella Napoli", cuisine: "Italian", rating: 4.8, time: "25-35", fee: "Free", tag: "Popular", img: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&h=300&fit=crop" },
  { name: "Tokyo Bites", cuisine: "Japanese", rating: 4.9, time: "30-40", fee: "$2.99", tag: "Top Rated", img: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=400&h=300&fit=crop" },
  { name: "Green Bowl", cuisine: "Healthy", rating: 4.7, time: "15-25", fee: "Free", tag: "Fast", img: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop" },
  { name: "Burger Lab", cuisine: "American", rating: 4.6, time: "20-30", fee: "$1.99", tag: null, img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=300&fit=crop" },
  { name: "Spice Route", cuisine: "Indian", rating: 4.8, time: "30-45", fee: "Free", tag: "New", img: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400&h=300&fit=crop" },
  { name: "Le Petit Café", cuisine: "French", rating: 4.5, time: "20-30", fee: "$2.49", tag: null, img: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=400&h=300&fit=crop" },
];

const Restaurants = () => {
  return (
    <section className="py-16 bg-muted/50">
      <div className="container mx-auto px-4">
        <div className="flex items-end justify-between">
          <h2 className="font-heading text-2xl md:text-3xl font-bold text-foreground">
            Popular near you
          </h2>
          <button className="text-sm font-semibold text-primary hover:underline">See all</button>
        </div>

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {restaurants.map((r, i) => (
            <motion.div
              key={r.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="group bg-card rounded-2xl overflow-hidden border border-border hover:shadow-xl transition-all cursor-pointer"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={r.img}
                  alt={r.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                {r.tag && (
                  <Badge className="absolute top-3 left-3 bg-primary text-primary-foreground border-0">
                    {r.tag}
                  </Badge>
                )}
              </div>
              <div className="p-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-heading font-bold text-lg text-foreground">{r.name}</h3>
                  <div className="flex items-center gap-1 bg-secondary rounded-full px-2 py-0.5">
                    <Star className="w-3.5 h-3.5 fill-primary text-primary" />
                    <span className="text-xs font-bold text-foreground">{r.rating}</span>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground mt-1">{r.cuisine}</p>
                <div className="flex items-center gap-4 mt-3 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" /> {r.time} min
                  </span>
                  <span className="flex items-center gap-1">
                    <Bike className="w-3.5 h-3.5" /> {r.fee === "Free" ? <span className="text-accent font-semibold">Free delivery</span> : r.fee}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Restaurants;
