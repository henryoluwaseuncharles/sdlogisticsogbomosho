import { motion } from "framer-motion";
import { Search } from "lucide-react";
import heroFood from "@/assets/hero-food.jpg";

const Hero = () => {
  return (
    <section className="relative pt-16 overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={heroFood}
          alt="Food and package delivery in Ogbomosho"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-foreground/90 via-foreground/70 to-foreground/40" />
      </div>

      <div className="relative container mx-auto px-4 py-24 md:py-36">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="max-w-xl"
        >
          <h1 className="font-heading text-4xl md:text-6xl font-bold text-primary-foreground leading-tight">
            Pick a vendor, select your location{" "}
            <span className="text-primary">— we deliver in Ogbomosho</span>
          </h1>
          <p className="mt-4 text-lg text-primary-foreground/70 max-w-md">
            SD Logistics delivers from your favorite local vendors — fast, reliable, anywhere within Ogbomosho.
          </p>

          <div className="mt-8 flex items-center bg-card rounded-full shadow-xl overflow-hidden max-w-lg">
            <div className="flex items-center gap-2 pl-5 flex-1">
              <Search className="w-5 h-5 text-muted-foreground shrink-0" />
              <input
                type="text"
                placeholder="What do you want delivered today?"
                className="w-full py-4 bg-transparent text-foreground placeholder:text-muted-foreground outline-none text-sm"
                id="hero-search"
              />
            </div>
            <button
              className="bg-primary text-primary-foreground font-semibold px-6 py-4 text-sm hover:opacity-90 transition-opacity shrink-0"
              onClick={() => {
                const query = (document.getElementById("hero-search") as HTMLInputElement)?.value || "";
                const message = query.trim()
                  ? `Hi SD Logistics! I'd like to order: ${query.trim()}. Please help me find a vendor in Ogbomosho.`
                  : "Hi SD Logistics! I'd like to place a custom order. Please help me find a vendor in Ogbomosho.";
                window.open(`https://wa.me/2348130999548?text=${encodeURIComponent(message)}`, "_blank");
              }}
            >
              Chat on WhatsApp
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
