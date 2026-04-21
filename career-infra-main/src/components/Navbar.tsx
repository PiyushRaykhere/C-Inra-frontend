import { Phone, Menu, X } from "lucide-react";
import { useState } from "react";
import logo from '@/assets/careerinfra-logo.png';


const navLinks = ["HOME", "ABOUT US", "SERVICES", "IELTS", "COUNTRIES", "TESTIMONIALS", "CONTACT US", "BLOG"];

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="bg-background shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-between h-16">
        {/* Logo */}
        <div className="flex items-center">
          <img
            src={logo}
            alt="Career Infra Logo"
            className="pt-[10px] h-[150px] w-auto object-contain"
          />
        </div>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-5">
          {navLinks.map((link, i) => (
            <a
              key={link}
              href="#"
              className={`text-xs font-heading font-semibold tracking-wide hover:text-primary transition-colors ${i === 0 ? "text-primary" : "text-foreground"}`}
            >
              {link}
            </a>
          ))}
        </div>

        {/* CTA */}
        <div className="hidden lg:flex items-center gap-3">
          <button className="bg-primary text-primary-foreground text-xs font-heading font-semibold px-4 py-2 rounded-full hover:opacity-90 transition-opacity">
            BOOK ENQUIRY
          </button>
          <div className="flex items-center gap-1 text-xs">
            <Phone className="w-3 h-3" />
            <span className="font-semibold">CALL: +91-8982002077</span>
          </div>
        </div>

        {/* Mobile toggle */}
        <button className="lg:hidden" onClick={() => setOpen(!open)}>
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="lg:hidden bg-background border-t px-4 pb-4 space-y-2">
          {navLinks.map((link, i) => (
            <a key={link} href="#" className={`block py-2 text-sm font-heading font-semibold ${i === 0 ? "text-primary" : "text-foreground"}`}>
              {link}
            </a>
          ))}
          <button className="bg-primary text-primary-foreground text-sm font-heading font-semibold px-4 py-2 rounded-full w-full">
            BOOK ENQUIRY
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
