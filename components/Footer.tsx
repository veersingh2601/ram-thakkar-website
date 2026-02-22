import React from 'react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="bg-secondary text-white pt-20 pb-10 border-t border-secondary-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">

          {/* Logo + Description */}
          <div>
            <div className="flex items-center gap-2 mb-6">
              <span className="material-symbols-outlined text-primary text-3xl">
                gavel
              </span>
              <span className="text-xl font-bold">
                Ram Thakkar & Associates
              </span>
            </div>

            <p className="text-gray-400 text-sm leading-relaxed">
              Our mission is to provide high-quality corporate secretarial services, empowering businesses with streamlined compliance and governance solutions.
            </p>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-bold text-lg mb-6">Services</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li><Link to="/services" className="hover:text-primary transition-colors">Incorporation</Link></li>
              <li><Link to="/services" className="hover:text-primary transition-colors">Annual Compliance</Link></li>
              <li><Link to="/services" className="hover:text-primary transition-colors">Intellectual Property</Link></li>
              <li><Link to="/services" className="hover:text-primary transition-colors">Legal Advisory</Link></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-bold text-lg mb-6">Company</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li><Link to="/about" className="hover:text-primary transition-colors">About Us</Link></li>
              <li><Link to="/" className="hover:text-primary transition-colors">Partners</Link></li>
              <li><Link to="/contact" className="hover:text-primary transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold text-lg mb-6">Contact</h4>

            <div className="space-y-4 text-sm text-gray-400">

              {/* Location */}
              <a
                href="https://maps.app.goo.gl/fQ98zapZKfo9kFnR9"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 group transition-all duration-300 hover:translate-x-1"
              >
                <span className="material-symbols-outlined text-primary mt-0.5 group-hover:text-white transition-colors">
                  location_on
                </span>
                <span className="group-hover:text-white transition-colors leading-relaxed">
                  Shiv Sadan, Plot N 3, S S Compund,<br />
                  behind Sarkari Bagicha, near Kholeshwar Road,<br />
                  Akola, Maharashtra 444001
                </span>
              </a>

              {/* Email */}
              <a
                href="mailto:ramthakkar.cs@gmail.com"
                className="flex items-center gap-3 group transition-all duration-300 hover:translate-x-1"
              >
                <span className="material-symbols-outlined text-primary group-hover:text-white transition-colors">
                  mail
                </span>
                <span className="group-hover:text-white transition-colors">
                  ramthakkar.cs@gmail.com
                </span>
              </a>

              {/* Phone 1 */}
              <a
                href="tel:+919422161224"
                className="flex items-center gap-3 group transition-all duration-300 hover:translate-x-1"
              >
                <span className="material-symbols-outlined text-primary group-hover:text-white transition-colors">
                  call
                </span>
                <span className="group-hover:text-white transition-colors">
                  +91 9422161224
                </span>
              </a>

            

            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-secondary-light pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-gray-500">
            © {new Date().getFullYear()} Ram Thakkar & Associates. All rights reserved.
          </p>

          <div className="flex gap-6 text-sm text-gray-500">
            <Link to="/privacy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-white transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;