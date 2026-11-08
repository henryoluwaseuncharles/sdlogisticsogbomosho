import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const PrivacyPolicy = () => {
  return (
    <div className="min-h-screen bg-background pb-16">
      <Navbar />
      <main className="container mx-auto px-4 pt-24 pb-12 max-w-3xl">
        <h1 className="text-3xl font-heading font-bold text-foreground mb-2">Privacy Policy</h1>
        <p className="text-sm text-muted-foreground mb-8">Last updated: May 9, 2026</p>

        <div className="space-y-6 text-sm text-foreground/90 leading-relaxed">
          <section>
            <h2 className="text-lg font-semibold text-foreground mb-2">1. Introduction</h2>
            <p>
              SD Logistics (&quot;we&quot;, &quot;us&quot;, or &quot;our&quot;) provides food and package delivery services in
              Ogbomosho and surrounding areas. This Privacy Policy explains how we collect, use, and protect information
              when you use our website and services.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mb-2">2. Information we collect</h2>
            <p className="mb-2">Depending on how you use our service, we may collect:</p>
            <ul className="list-disc pl-5 space-y-1 text-muted-foreground">
              <li><span className="text-foreground/90">Order details:</span> items ordered, vendor, quantities, and notes you provide.</li>
              <li><span className="text-foreground/90">Contact &amp; delivery details:</span> name, phone number, and delivery location/address you share to fulfill an order.</li>
              <li><span className="text-foreground/90">Communications:</span> messages you send to us (for example, via WhatsApp or other contact channels).</li>
              <li><span className="text-foreground/90">Technical data:</span> basic device/browser information and usage needed to operate and improve the site (where applicable).</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mb-2">3. How we use your information</h2>
            <ul className="list-disc pl-5 space-y-1 text-muted-foreground">
              <li className="text-foreground/90">To process and deliver your orders and coordinate with vendors/riders.</li>
              <li className="text-foreground/90">To communicate with you about orders, support, or service updates.</li>
              <li className="text-foreground/90">To improve our services, safety, and user experience.</li>
              <li className="text-foreground/90">To comply with legal obligations where required.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mb-2">4. Sharing of information</h2>
            <p>
              We may share necessary order and delivery details with vendors, riders, and service providers involved in
              fulfilling your request. We do not sell your personal information. We may disclose information if required
              by law or to protect rights, safety, and property.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mb-2">5. Data retention &amp; security</h2>
            <p>
              We keep information only as long as needed for the purposes described above or as required by law. We take
              reasonable measures to protect your information, but no method of transmission or storage is completely
              secure.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mb-2">6. Your choices</h2>
            <p>
              You may request access, correction, or deletion of your personal information (where applicable) by
              contacting us. Some information may be retained where necessary for legitimate business or legal purposes.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mb-2">7. Contact</h2>
            <p>
              For privacy questions or requests, please contact SD Logistics through the contact options provided on our
              website.
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default PrivacyPolicy;
