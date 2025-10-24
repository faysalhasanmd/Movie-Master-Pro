import React from "react";
import { FaFacebookF, FaInstagram, FaTwitter, FaYoutube } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className=" bg-gradient-to-b from-indigo-100 via-purple-100 to-pink-100">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-12 grid grid-cols-1 md:grid-cols-3 gap-10">
        <div>
          <h2 className="text-3xl font-extrabold mb-3">ToyGalaxy</h2>
          <p className="text-sm leading-relaxed opacity-90">
            A world full of joy, color, and imagination. Discover safe,
            creative, and exciting toys that make every child's smile brighter!
          </p>
        </div>

        <div>
          <h3 className="text-xl font-semibold mb-4">Useful Links</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <a
                href="/"
                className="hover:underline hover:text-yellow-200 transition duration-300"
              >
                Terms & Conditions
              </a>
            </li>
            <li>
              <a
                href="/privacy"
                className="hover:underline hover:text-yellow-200 transition duration-300"
              >
                Privacy Policy
              </a>
            </li>
            <li>
              <a
                href="/about"
                className="hover:underline hover:text-yellow-200 transition duration-300"
              >
                About Us
              </a>
            </li>
            <li>
              <a
                href="/contact"
                className="hover:underline hover:text-yellow-200 transition duration-300"
              >
                Contact
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-xl font-semibold mb-4">Follow Us</h3>
          <p className="text-sm mb-4 opacity-90">
            Stay connected for new arrivals and exclusive offers!
          </p>
          <div className="flex space-x-4">
            {[
              { Icon: FaFacebookF, href: "https://facebook.com" },
              { Icon: FaInstagram, href: "https://instagram.com" },
              { Icon: FaTwitter, href: "https://twitter.com" },
              { Icon: FaYoutube, href: "https://youtube.com" },
            ].map(({ Icon, href }, index) => (
              <a
                key={index}
                href={href}
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 flex items-center justify-center rounded-full bg-white text-pink-500 hover:bg-pink-600 hover:text-white transition duration-300 shadow-lg"
              >
                <Icon size={18} />
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-b from-indigo-100 via-purple-100 to-pink-200 backdrop-blur-sm py-4 text-center text-sm font-medium tracking-wide">
        © {new Date().getFullYear()} ToyGalaxy. All Rights Reserved
      </div>
    </footer>
  );
};

export default Footer;
