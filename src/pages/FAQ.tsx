import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const faqs = [
  {
    q: "How do I place an order?",
    a: "Choose a vendor, select your items, tap “Add to cart”, then open your cart and proceed to checkout. You’ll confirm your details and send the order through the available checkout channel.",
  },
  {
    q: "Can I order multiple items as separate orders from the same vendor?",
    a: "Yes. Each time you tap “Add to cart”, your selection is saved as a separate order bundle under that vendor. This helps the rider know which sides/items go together.",
  },
  {
    q: "Do you deliver packages as well as food?",
    a: "Yes. SD Logistics supports package delivery in Ogbomosho and interstate delivery requests. Visit the Package page for details.",
  },
  {
    q: "How long does delivery take?",
    a: "Delivery time depends on vendor preparation, distance, traffic, and demand. We’ll communicate updates as your order is processed.",
  },
  {
    q: "Can I cancel or change my order?",
    a: "Contact us as soon as possible. If the order has already been prepared or dispatched, changes or cancellation may not be possible. See our Refund Policy for details.",
  },
  {
    q: "What if something is missing or wrong with my order?",
    a: "Please contact us promptly with your order details. We’ll review the issue and work with you on a fair resolution according to our Refund Policy.",
  },
  {
    q: "Where do you operate?",
    a: "We primarily serve Ogbomosho and surrounding areas, with options for interstate package delivery requests.",
  },
];

const FAQ = () => {
  return (
    <div className="min-h-screen bg-background pb-16">
      <Navbar />
      <main className="container mx-auto px-4 pt-24 pb-12 max-w-3xl">
        <h1 className="text-3xl font-heading font-bold text-foreground mb-2">FAQ</h1>
        <p className="text-sm text-muted-foreground mb-8">Frequently asked questions about SD Logistics.</p>

        <div className="space-y-4">
          {faqs.map((item) => (
            <section key={item.q} className="rounded-2xl border border-border bg-card p-4">
              <h2 className="text-base font-semibold text-foreground mb-2">{item.q}</h2>
              <p className="text-sm text-muted-foreground leading-relaxed">{item.a}</p>
            </section>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default FAQ;
