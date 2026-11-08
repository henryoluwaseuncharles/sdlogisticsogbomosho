import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const RefundPolicy = () => {
  return (
    <div className="min-h-screen bg-background pb-16">
      <Navbar />
      <main className="container mx-auto px-4 pt-24 pb-12 max-w-3xl">
        <h1 className="text-3xl font-heading font-bold text-foreground mb-2">Refund Policy</h1>
        <p className="text-sm text-muted-foreground mb-8">Last updated: May 9, 2026</p>

        <div className="space-y-6 text-sm text-foreground/90 leading-relaxed">
          <section>
            <h2 className="text-lg font-semibold text-foreground mb-2">1. Overview</h2>
            <p>
              SD Logistics aims to provide reliable food and package delivery services. Because many orders involve
              perishable items and third-party vendors, refunds and resolutions are handled on a case-by-case basis as
              described below.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mb-2">2. When you may request a refund or resolution</h2>
            <p className="mb-2">You may contact us promptly if:</p>
            <ul className="list-disc pl-5 space-y-1 text-muted-foreground">
              <li className="text-foreground/90">You were charged incorrectly (where applicable).</li>
              <li className="text-foreground/90">Items are missing, significantly incorrect, or not as ordered (subject to verification).</li>
              <li className="text-foreground/90">Your order was not delivered after confirmation (subject to investigation).</li>
              <li className="text-foreground/90">There is a quality or safety concern that we can reasonably verify.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mb-2">3. Cancellations</h2>
            <p>
              If you need to cancel, contact us as soon as possible. Orders that have already been prepared, picked up, or
              dispatched may not be eligible for cancellation or a full refund. Cancellation eligibility depends on the
              order status and vendor/rider progress.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mb-2">4. How resolutions work</h2>
            <p>
              Depending on the situation, we may offer a replacement, partial refund, full refund, credit, or other fair
              resolution. We may request order details, photos, or other information to review your request. Resolution
              timelines may vary based on vendor coordination and payment method.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mb-2">5. Non-refundable situations</h2>
            <p className="mb-2">Refunds may not be available where, for example:</p>
            <ul className="list-disc pl-5 space-y-1 text-muted-foreground">
              <li className="text-foreground/90">Incorrect delivery details were provided by the customer.</li>
              <li className="text-foreground/90">The customer is unavailable to receive the order at the agreed location/time.</li>
              <li className="text-foreground/90">The issue is reported unreasonably late or cannot be verified.</li>
              <li className="text-foreground/90">Taste preferences or change of mind after preparation/delivery (except where required by law).</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mb-2">6. Contact for refund requests</h2>
            <p>
              To request a refund or report an issue, contact SD Logistics through the contact options provided on our
              website and include your name, phone number, order details, and a description of the issue.
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default RefundPolicy;
