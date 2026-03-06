import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const CTA = () => {
  return (
    <section className="py-20 bg-primary">
      <div className="container mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
        >
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary-foreground">
            Need it delivered? We've got you.
          </h2>
          <p className="mt-3 text-primary-foreground/70 max-w-md mx-auto">
            Join customers across Ogbomosho getting food & packages delivered daily with SD Logistics.
          </p>
          <Button
            size="lg"
            variant="secondary"
            className="mt-8 rounded-full gap-2 font-bold text-base px-8"
            onClick={() => window.open("https://wa.link/uy3e6z", "_blank")}
          >
            Chat on WhatsApp <ArrowRight className="w-4 h-4" />
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default CTA;
