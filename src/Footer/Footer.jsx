import React from "react";
import { FaFacebookF, FaInstagram, FaTwitter, FaYoutube } from "react-icons/fa";
import { Link } from "react-router";

const Footer = () => {
  return (
    <footer className="bg-white text-gray-700 pt-16 pb-10">
      <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-10">
        <div>
          <h2 className="text-3xl font-bold text-pink-500">Kids Toy Store</h2>
          <p className="text-sm mt-3 text-gray-500">
            Play. Learn. Dream. A world full of toys for every imagination!
          </p>
        </div>
        <div>
          <h3 className="font-semibold text-gray-900 mb-3 text-lg">Products</h3>
          <ul className="space-y-2 text-sm">
            <li className="hover:text-pink-500 cursor-pointer">
              <Link to="">All Toys</Link>
            </li>
            <li className="hover:text-pink-500 cursor-pointer">Pricing</li>
            <li className="hover:text-pink-500 cursor-pointer">Categories</li>
            <li className="hover:text-pink-500 cursor-pointer">New Arrivals</li>
          </ul>
        </div>
        <div>
          <h3 className="font-semibold text-gray-900 mb-3 text-lg">About Us</h3>
          <ul className="space-y-2 text-sm">
            <li className="hover:text-pink-500 cursor-pointer">Who We Are</li>
            <li className="hover:text-pink-500 cursor-pointer">Contact</li>
            <li className="hover:text-pink-500 cursor-pointer">Stores</li>
            <li className="hover:text-pink-500 cursor-pointer">Careers</li>
          </ul>
        </div>
        <div>
          <h3 className="font-semibold text-gray-900 mb-3 text-lg">
            Get in Touch
          </h3>
          <p className="text-sm text-gray-500">
            Have Questions? We love to hear from you!
          </p>

          <div className="flex gap-4 mt-4 text-xl">
            <a
              href="https://www.facebook.com/"
              className="hover:bg-black hover:text-white p-1.5 rounded-full bg-blue-500 text-white"
            >
              <FaFacebookF></FaFacebookF>
            </a>

            <a
              href="https://www.instagram.com/"
              className="hover:bg-black hover:text-white p-1.5 rounded-full border border-gray-300 text-pink-600"
            >
              <FaInstagram></FaInstagram>
            </a>
            <a
              href="https://www.twitter.com/"
              className="hover:bg-black hover:text-white p-1.5 rounded-full bg-blue-500 text-white"
            >
              <FaTwitter></FaTwitter>
            </a>
            <a
              href="https://www.youtube.com/"
              className="hover:bg-black hover:text-white p-1.5 rounded-full bg-red-500 text-white"
            >
              <FaYoutube></FaYoutube>
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-gray-200 mt-14 pt-6 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} Kids Toy Store. All Rights Reserved.
        <div className="mt-2">
          <a href="https://en.wikipedia.org/wiki/Toy" className="">
            Terms of Service
          </a>{" "}
          |
          <a href="#" className=" ml-2">
            Privacy Policy
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
