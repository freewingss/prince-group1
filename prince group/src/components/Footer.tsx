import { Link } from "react-router-dom";
import { MapPin, Phone, Mail } from "lucide-react";
import { COMPANY, WHATSAPP_URL } from "@/lib/constants";
import logo from "@/assets/logo.png";

export const Footer = () => {
  return (
    <footer className="mt-24 border-t border-foreground/10">
      <div className="container py-12 grid md:grid-cols-4 gap-10">
        <div>
          <Link to="/" className="flex items-center gap-2 mb-4">
            <div className="w-9 h-9 rounded-xl bg-gradient-primary flex items-center justify-center p-1.5">
              <img src={logo} alt="Prince Group logo" className="w-full h-full object-contain brightness-0 invert" />
            </div>
            <span className="font-bold text-lg">Prince <span className="text-primary-glow">Group</span></span>
          </Link>
          <p className="text-sm text-muted-foreground">
            End-to-end digital marketing solutions for ambitious businesses across Tamil Nadu and beyond.
          </p>
        </div>

        <div>
          <h4 className="font-semibold mb-3">Explore</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link to="/about" className="hover:text-primary-glow transition-colors">About</Link></li>
            <li><Link to="/services" className="hover:text-primary-glow transition-colors">Services</Link></li>
            <li><Link to="/pricing" className="hover:text-primary-glow transition-colors">Pricing</Link></li>
            <li><Link to="/contact" className="hover:text-primary-glow transition-colors">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-3">Contact</h4>
          <ul className="space-y-3 text-sm text-muted-foreground">
            <li className="flex items-start gap-2"><MapPin className="w-4 h-4 mt-0.5 text-primary-glow" />{COMPANY.address}</li>
            <li className="flex items-center gap-2"><Phone className="w-4 h-4 text-primary-glow" />{COMPANY.phone}</li>
            <li className="flex items-start gap-2 break-all"><Mail className="w-4 h-4 mt-0.5 text-primary-glow shrink-0" />{COMPANY.email}</li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-3">Get a quote</h4>
          <p className="text-sm text-muted-foreground mb-3">Chat with us on WhatsApp for instant replies.</p>
          <a
            href={WHATSAPP_URL()}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center px-4 py-2 rounded-xl bg-gradient-primary text-primary-foreground text-sm font-medium hover:opacity-90 transition"
          >
            Message us
          </a>
        </div>
      </div>
      <div className="border-t border-foreground/10">
        <div className="container py-5 text-xs text-muted-foreground flex flex-col md:flex-row justify-between gap-2">
          <span>© {new Date().getFullYear()} Prince Group. All rights reserved.</span>
          <span>Crafted with ❤ in Nagercoil, Tamil Nadu</span>
        </div>
      </div>
    </footer>
  );
};
