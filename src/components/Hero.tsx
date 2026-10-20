import { motion } from "framer-motion";
import heroFood from "@/assets/hero-food.jpg";

const Hero = () => {
  return (
    <section className="relative pt-16 overflow-visible z-20">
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
            <span className="text-primary">- we deliver in Ogbomosho</span>
          </h1>
          <p className="mt-4 text-lg text-primary-foreground/70 max-w-md">
            SD Logistics delivers from your favorite local vendors - fast, reliable, anywhere within Ogbomosho.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
