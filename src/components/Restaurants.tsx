import { motion } from "framer-motion";
import { Star, Clock } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import { useRestaurants } from "@/contexts/RestaurantsContext";

const Restaurants = () => {
  const { restaurants } = useRestaurants();

  return (
    <section id="vendors" className="py-10 sm:py-16 bg-muted/50 scroll-mt-24">
      <div className="container mx-auto px-4">
        <div className="flex items-end justify-between">
          <h2 className="font-heading text-2xl md:text-3xl font-bold text-foreground">
            Our vendors in Ogbomosho
          </h2>
        </div>

        <div className="mt-5 sm:mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-6">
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
                className="group flex sm:block h-full bg-card rounded-xl sm:rounded-2xl overflow-hidden border border-border hover:shadow-xl transition-all"
              >
                <div className="relative w-24 h-24 sm:w-full sm:h-40 md:h-48 shrink-0 overflow-hidden">
                  <img
                    src={r.img}
                    alt={r.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  {r.isOpen === false && (
                    <div className="absolute inset-0 bg-foreground/60 flex items-center justify-center px-1 text-center">
                      <span className="rounded-full bg-destructive px-1.5 sm:px-3 py-0.5 sm:py-1 text-[9px] sm:text-xs font-bold text-destructive-foreground leading-tight">
                        Closed
                      </span>
                    </div>
                  )}
                  {r.tag && (
                    <Badge className="absolute top-1 left-1 sm:top-3 sm:left-3 bg-primary text-primary-foreground border-0 text-[9px] sm:text-xs px-1 sm:px-2 py-0">
                      {r.tag}
                    </Badge>
                  )}
                </div>
                <div className="p-2.5 sm:p-4 min-w-0 flex-1 flex flex-col justify-center">
                  <div className="flex items-start justify-between gap-1.5">
                    <h3 className="font-heading font-bold text-sm sm:text-lg leading-tight text-foreground line-clamp-2">{r.name}</h3>
                    <div className="flex items-center gap-0.5 sm:gap-1 bg-secondary rounded-full px-1.5 sm:px-2 py-0.5 shrink-0">
                      <Star className="w-3 h-3 sm:w-3.5 sm:h-3.5 fill-primary text-primary" />
                      <span className="text-[10px] sm:text-xs font-bold text-foreground">{r.rating}</span>
                    </div>
                  </div>
                  <p className="text-[11px] sm:text-sm text-muted-foreground mt-0.5 sm:mt-1 line-clamp-1">{r.cuisine}</p>
                  <div className="flex items-center gap-2 mt-1.5 sm:mt-3 text-[10px] sm:text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3 sm:w-3.5 sm:h-3.5" /> {r.time} min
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
