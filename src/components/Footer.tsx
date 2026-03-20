import { Link } from "react-router-dom";
import logo from "@/assets/logo.jpeg";

const Footer = () => {
  return (
    <footer className="bg-brand-dark text-primary-foreground/70 pt-20 pb-8">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
        {/* Brand */}
        <div>
          <div className="flex items-center gap-3 mb-5">
            <img src={logo} alt="Cloak & Yarn" className="h-10 w-10 rounded-md object-cover" />
            <span className="font-display text-lg text-primary-foreground">Cloak & Yarn</span>
          </div>
          <p className="text-sm leading-relaxed">
            Your trusted digital marketing partner. We craft data-driven strategies that connect
            brands with their audiences and deliver measurable growth.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-display text-primary-foreground text-base mb-5">Quick Links</h4>
          <ul className="space-y-3 text-sm">
            {[
              { label: "Home", to: "/" },
              { label: "About Us", to: "/about" },
              { label: "Services", to: "/services" },
              { label: "Pricing", to: "/pricing" },
              { label: "Contact", to: "/contact" },
            ].map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="hover:text-brand-teal transition-colors duration-200">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Services */}
        <div>
          <h4 className="font-display text-primary-foreground text-base mb-5">Our Services</h4>
          <ul className="space-y-3 text-sm">
            {["Web Design", "SEO Services", "Social Media Marketing", "Email Marketing", "Graphic Design", "Reputation Management"].map((s) => (
              <li key={s}>
                <Link to="/services" className="hover:text-brand-teal transition-colors duration-200">
                  {s}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h4 className="font-display text-primary-foreground text-base mb-5">Get In Touch</h4>
          <ul className="space-y-3 text-sm">
            <li>info@cloakandyarn.com</li>
            <li>(864) 555-0127</li>
            <li>Mon – Fri: 9AM – 6PM</li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 border-t border-primary-foreground/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs">
        <p>© {new Date().getFullYear()} Cloak & Yarn. All rights reserved.</p>
        <div className="flex gap-6">
          <Link to="/contact" className="hover:text-brand-teal transition-colors">Privacy Policy</Link>
          <Link to="/contact" className="hover:text-brand-teal transition-colors">Terms of Service</Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
