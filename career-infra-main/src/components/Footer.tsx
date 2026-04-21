import {
  MapPin,
  Phone,
  Mail,
  
} from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaYoutube } from "react-icons/fa";
import logo from '@/assets/CAREER_INFRA_LOGO_PNG_(WHITE).png';


const Footer = () => {
  return (
    <footer className="bg-black text-white pt-12 pb-6">
      <div className="max-w-7xl mx-auto px-5">


      <div className="flex items-center">
          <img
            src={logo}
            alt="Career Infra Logo"
            className="pt-[5px] pb-[5px] h-[50px] w-auto object-contain"
          />
        </div>

        {/* GRID */}
        <div className="grid md:grid-cols-4 gap-12">

          {/* BRAND */}
          
          <div>
            <h3 className="text-xl font-bold mb-0 mt-2 text-red-500">
              Career Infra®
            </h3>

            <p className="text-sm text-gray-400 mb-2">
              Edu Overseas
            </p>

            <p className="text-xs text-gray-500 mb-4">
              Study Abroad Consultants • Since 2014
            </p>

            <p className="text-sm text-gray-400 leading-relaxed mb-6">
              Career Infra, established in 2014, is one of the most
              successful international student recruitment companies in
              the world today.
            </p>

            {/* SOCIAL ICONS */}
            <div className="flex gap-3">
              <a href="#" className="icon">
                <FaFacebookF size={16} />
              </a>
              <a href="#" className="icon">
                <FaInstagram size={16} />
              </a>
              <a href="#" className="icon">
                <FaLinkedinIn size={16} />
              </a>
              <a href="#" className="icon">
                <FaYoutube size={16} />
              </a>
              <a href="#" className="icon whatsapp">
                <FaWhatsapp size={16} />
              </a>
            </div>
          </div>

          {/* QUICK LINKS */}
          <div>
            <h4 className="footer-title">Quick Links</h4>

            <ul className="footer-list">
              {[
                "Home",
                "Company Overview",
                "Testimonials",
                "Disclaimer",
                "Privacy Policy",
                "Contact us",
              ].map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          {/* STUDY IN */}
          <div>
            <h4 className="footer-title">Study In</h4>

            <div className="grid grid-cols-2 gap-x-6">
              <ul className="footer-list">
                <li>Europe</li>
                <li>Denmark</li>
                <li>Germany</li>
                <li>Australia</li>
                <li>Ireland</li>
                <li>New Zealand</li>
              </ul>

              <ul className="footer-list">
                <li>Canada</li>
                <li>Australia</li>
                <li>USA</li>
                <li>Switzerland</li>
                <li>View All Countries</li>
              </ul>
            </div>
          </div>

          {/* CONTACT */}
          <div>
            <h4 className="footer-title">Contact us</h4>

            <div className="space-y-4 text-sm text-gray-400">

              {/* <div className="flex gap-3">
                <MapPin className="text-red-500 w-5 h-5 mt-1" />
                <p>
                  Next to Khalsa College Back Gate, Main Ram Tirath Road,
                  Amritsar
                </p>
              </div> */}

              <div className="flex gap-3">
                <MapPin className="text-red-500 w-5 h-5 mt-1" />
                <p>
                  610, 6th floor Shekhar Central Building, Palasia Square, Palasia, Indore
                </p>
              </div>

              <div className="flex gap-3 items-center">
                <Phone className="text-red-500 w-5 h-5" />
                <p>+91 89820 02077</p>
              </div>

              <div className="flex gap-3 items-center">
                <Phone className="text-red-500 w-5 h-5" />
                <p>+91 89820 02077</p>
              </div>

              <div className="flex gap-3 items-center">
                <Mail className="text-red-500 w-5 h-5" />
                <p>Infocareerinfra@gmail.com </p>
              </div>

            </div>
          </div>
        </div>

        {/* BOTTOM */}
        <div className="border-t border-gray-800 mt-12 pt-6 flex flex-col md:flex-row justify-between text-sm text-gray-500">
          <p>
            © Copyrights 2026 | All Rights Reserved By{" "}
            <span className="text-red-500">Career Infra Edu Overseas</span>.
          </p>

          <p>
            Website Designed & Developed By{" "}
            <span className="text-red-500">UDM Techno solutions.</span>
          </p>
        </div>
      </div>

      {/* STYLES */}
      <style >{`
        .footer-title {
          font-size: 18px;
          font-weight: 600;
          margin-bottom: 16px;
          position: relative;
        }

        .footer-title::after {
          content: "";
          display: block;
          width: 60px;
          height: 2px;
          background: #ef4444;
          margin-top: 6px;
        }

        .footer-list li {
          padding-bottom: 8px;
          border-bottom: 1px solid #1f2937;
          cursor: pointer;
          transition: 0.3s;
        }

        .footer-list li:hover {
          color: #ef4444;
        }

        .icon {
          width: 36px;
          height: 36px;
          border-radius: 9999px;
          background: #1f2937;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: 0.3s;
        }

        .icon:hover {
          background: #ef4444;
        }

        .whatsapp:hover {
          background: #22c55e;
        }
      `}</style>
    </footer>
  );
};

export default Footer;