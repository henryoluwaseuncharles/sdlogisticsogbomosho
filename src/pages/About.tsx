import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const About = () => {
  return (
    <div className="min-h-screen bg-background pb-16">
      <Navbar />
      <main className="container mx-auto px-4 pt-24 pb-12 max-w-3xl">
        <h1 className="text-3xl font-heading font-bold text-foreground mb-2">About Us</h1>
        <p className="text-sm text-muted-foreground mb-8">SD Logistics — fast, reliable delivery in Ogbomosho.</p>

        <div className="space-y-6 text-sm text-foreground/90 leading-relaxed">
          <section>
            <h2 className="text-lg font-semibold text-foreground mb-2">Who we are</h2>
            <p>
              SD Logistics is a local delivery service helping customers in Ogbomosho get food and packages delivered
              quickly and conveniently. We connect you with vendors and coordinate deliveries so you can order with ease.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mb-2">What we do</h2>
            <ul className="list-disc pl-5 space-y-1 text-muted-foreground">
              <li className="text-foreground/90"><span className="font-medium text-foreground">Food delivery:</span> order from local vendors and have meals delivered to your location.</li>
              <li className="text-foreground/90"><span className="font-medium text-foreground">Package delivery:</span> send and receive packages within Ogbomosho and for interstate delivery requests.</li>
              <li className="text-foreground/90"><span className="font-medium text-foreground">Customer support:</span> we help coordinate orders and resolve issues as quickly as possible.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mb-2">Our commitment</h2>
            <p>
              We’re focused on reliability, clear communication, and a smooth ordering experience. If you have questions
              or need help with an order, reach out through the contact options available on our website.
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default About;
