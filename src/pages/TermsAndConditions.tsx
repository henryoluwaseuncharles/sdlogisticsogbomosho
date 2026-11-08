import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const TermsAndConditions = () => {
  return (
    <div className="min-h-screen bg-background pb-16">
      <Navbar />
      <main className="container mx-auto px-4 pt-24 pb-12 max-w-3xl">
        <h1 className="text-3xl font-heading font-bold text-foreground mb-2">Terms and Conditions</h1>
        <p className="text-sm text-muted-foreground mb-8">Last updated: May 9, 2026</p>

        <div className="space-y-6 text-sm text-foreground/90 leading-relaxed">
          <section>
            <h2 className="text-lg font-semibold text-foreground mb-2">1. Acceptance of terms</h2>
            <p>
              By accessing or using the SD Logistics website and services, you agree to these Terms and Conditions. If you
              do not agree, please do not use our services.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mb-2">2. Our services</h2>
            <p>
              SD Logistics facilitates food and package delivery in Ogbomosho and surrounding areas. We may coordinate
              orders with independent vendors and riders. Menu items, prices, availability, and delivery times may change
              without notice.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mb-2">3. Orders &amp; accuracy</h2>
            <p>
              You are responsible for providing accurate order details, contact information, and delivery location. Please
              review your order (including separate order bundles, where applicable) before confirming. Orders are subject
              to vendor availability and acceptance.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mb-2">4. Pricing &amp; payment</h2>
            <p>
              Prices shown are provided for convenience and may vary. Delivery fees, service charges, or other costs may
              apply and will be communicated as applicable. Payment terms (including cash on delivery or other methods)
              depend on the order/channel and will be confirmed during checkout/communication.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mb-2">5. Delivery</h2>
            <p>
              Estimated delivery times are not guarantees. Delays may occur due to traffic, weather, vendor preparation,
              high demand, or other factors. Please ensure someone is available to receive the delivery at the provided
              location.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mb-2">6. Cancellations &amp; refunds</h2>
            <p>
              Cancellations and refunds are handled according to our Refund Policy. Once an order is being prepared or is
              out for delivery, cancellation may not be possible.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mb-2">7. User conduct</h2>
            <p>
              You agree not to misuse the service, provide false information, or engage in abusive, fraudulent, or
              unlawful behavior toward vendors, riders, or SD Logistics staff.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mb-2">8. Limitation of liability</h2>
            <p>
              To the extent permitted by law, SD Logistics is not liable for indirect, incidental, or consequential
              damages arising from your use of the service. Our responsibility is limited to reasonable efforts to
              facilitate your order and delivery.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mb-2">9. Changes to terms</h2>
            <p>
              We may update these Terms from time to time. Continued use of the service after changes means you accept the
              updated Terms.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mb-2">10. Contact</h2>
            <p>
              For questions about these Terms, please contact SD Logistics through the contact options provided on our
              website.
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default TermsAndConditions;
