import { motion } from "framer-motion";
import { Star, Clock } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import { useRestaurants } from "@/contexts/RestaurantsContext";
import { getVendorOpenStatus } from "@/lib/storeHours";

const Restaurants = () => {
  const { restaurants } = useRestaurants();

  return (
    <section id="vendors" className="py-16 bg-muted/50 scroll-mt-24">
      <div className="container mx-auto px-4">
        <div className="flex items-end justify-between">
          <h2 className="font-heading text-2xl md:text-3xl font-bold text-foreground">
            Our vendors in Ogbomosho
          </h2>
        </div>

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {restaurants.map((r, i) => (
            <motion.div
              key={r.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
            >
              <Link
                to={`/restaurant/${r.id}`}
                className="group block bg-card rounded-2xl overflow-hidden border border-border hover:shadow-xl transition-all"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={r.img}
                    alt={r.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  {!getVendorOpenStatus(r.id, r.isOpen).isOpen && (
                    <div className="absolute inset-0 bg-foreground/60 flex items-center justify-center">
                      <span className="rounded-full bg-destructive px-3 py-1 text-xs font-bold text-destructive-foreground">
                        Closed
                      </span>
                    </div>
                  )}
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
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {restaurants.length === 0 && (
          <p className="mt-8 text-sm text-muted-foreground">No vendors available right now.</p>
        )}
      </div>
    </section>
  );
};

export default Restaurants;
