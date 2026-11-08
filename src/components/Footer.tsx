import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer id="contact" className="bg-foreground text-background/70 py-12 scroll-mt-24">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div>
            <h4 className="font-heading text-lg font-bold text-background mb-4">
              SD<span className="text-primary"> Logistics</span>
            </h4>
            <p className="text-sm">Delivering food & packages anywhere in Ogbomosho — fast and reliable.</p>
          </div>
          <div>
            <h5 className="font-semibold text-background text-sm mb-3">Company</h5>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-primary transition-colors">About us</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Blog</a></li>
            </ul>
          </div>
          <div>
            <h5 className="font-semibold text-background text-sm mb-3">Support</h5>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-primary transition-colors">Help center</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Contact us</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">FAQ</a></li>
            </ul>
          </div>
          <div>
            <h5 className="font-semibold text-background text-sm mb-3">Legal</h5>
            <ul className="space-y-2 text-sm">
              <li><Link to="/privacy-policy" className="hover:text-primary transition-colors">Privacy Policy</Link></li>
              <li><Link to="/terms-and-conditions" className="hover:text-primary transition-colors">Terms &amp; Conditions</Link></li>
              <li><Link to="/refund-policy" className="hover:text-primary transition-colors">Refund Policy</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-10 pt-6 border-t border-background/10 text-center text-xs text-background/40">
          © 2026 SD Logistics. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
