
import React from "react";
import { Link } from "react-router-dom";

import {
  Plane,
  Camera,
  Globe,
  MessageCircle,
  Mail,
  Phone,
  MapPin,
  ArrowRight
} from "lucide-react";

const FooterSection = () => {
  return (
    <footer className="bg-slate-900 text-white pt-16 pb-6 px-6">

      <div className="max-w-7xl mx-auto">

        {/* Main Footer Content */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-12">

          {/* Website Branding */}
          <div>

            <Link to="/" className="flex items-center gap-2">
              <div className="bg-blue-600 p-2 rounded-lg">
                <Plane size={24} />
              </div>

              <span className="text-2xl font-bold">
                Trip<span className="text-blue-400">Planner</span>
              </span>
            </Link>

            <p className="text-slate-400 text-sm leading-7 mt-5">
              Explore new destinations, organize your journeys
              and create unforgettable travel experiences
              with our smart trip planning platform.
            </p>

            {/* Social Media */}
            <div className="flex gap-3 mt-6">

              <a
                href="https://facebook.com"
                aria-label="Facebook"
                target="_blank"
                rel="noreferrer"
                className="bg-slate-800 p-3 rounded-lg hover:bg-blue-600 transition"
              >
                <Globe size={19} />
              </a>

              <a
                href="https://instagram.com"
                aria-label="Instagram"
                target="_blank"
                rel="noreferrer"
                className="bg-slate-800 p-3 rounded-lg hover:bg-blue-600 transition"
              >
                <Camera size={19} />
              </a>

              <a
                href="https://twitter.com"
                aria-label="Twitter"
                target="_blank"
                rel="noreferrer"
                className="bg-slate-800 p-3 rounded-lg hover:bg-blue-600 transition"
              >
                <MessageCircle size={19} />
              </a>

            </div>

          </div>

          {/* Quick Links */}
          <div>

            <h3 className="text-lg font-bold mb-6">
              Quick Links
            </h3>

            <ul className="space-y-4 text-slate-400 text-sm">

              <li>
                <Link to="/" className="hover:text-blue-400 transition">
                  Home
                </Link>
              </li>

              <li>
                <Link to="/trips" className="hover:text-blue-400 transition">
                  Explore Trips
                </Link>
              </li>

              <li>
                <Link to="/about" className="hover:text-blue-400 transition">
                  About Us
                </Link>
              </li>

              <li>
                <Link to="/contact" className="hover:text-blue-400 transition">
                  Contact Us
                </Link>
              </li>

            </ul>

          </div>

          {/* Useful Links */}
          <div>

            <h3 className="text-lg font-bold mb-6">
              Useful Links
            </h3>

            <ul className="space-y-4 text-slate-400 text-sm">

              <li>
                <Link to="/login" className="hover:text-blue-400 transition">
                  Login
                </Link>
              </li>

              <li>
                <Link to="/register" className="hover:text-blue-400 transition">
                  Create Account
                </Link>
              </li>

              <li>
                <Link to="/trips" className="hover:text-blue-400 transition">
                  Plan Your Trip
                </Link>
              </li>

              <li>
                <Link to="/contact" className="hover:text-blue-400 transition">
                  Help & Support
                </Link>
              </li>

            </ul>

          </div>

          {/* Contact Information */}
          <div>

            <h3 className="text-lg font-bold mb-6">
              Get In Touch
            </h3>

            <div className="space-y-5 text-sm text-slate-400">

              <div className="flex items-start gap-3">
                <Mail size={19} className="text-blue-400 shrink-0" />
                <span>support@tripplanner.com</span>
              </div>

              <div className="flex items-start gap-3">
                <Phone size={19} className="text-blue-400 shrink-0" />
                <span>+977 9800000000</span>
              </div>

              <div className="flex items-start gap-3">
                <MapPin size={19} className="text-blue-400 shrink-0" />
                <span>Kathmandu, Nepal</span>
              </div>

            </div>

            <Link
              to="/contact"
              className="inline-flex items-center gap-2 mt-6 text-blue-400 hover:text-blue-300 text-sm font-semibold transition"
            >
              Contact Us
              <ArrowRight size={17} />
            </Link>

          </div>

        </div>

        {/* Bottom Footer */}
        <div className="border-t border-slate-700 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">

          <p className="text-slate-400 text-sm text-center">
            © {new Date().getFullYear()} TripPlanner. All rights reserved.
          </p>

          <p className="text-slate-400 text-sm">
            Made with ❤️ for travelers.
          </p>

        </div>

      </div>

    </footer>
  );
};

export default FooterSection;
