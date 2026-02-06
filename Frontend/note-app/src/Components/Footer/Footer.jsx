import React from "react";
import { Container } from "../index";
import { FaFacebookF, FaTwitter, FaInstagram } from "react-icons/fa";

function Footer() {
  return (
    <footer className="bg-gray-900 border-t border-gray-700 mt-auto">
      <Container>
        <div className="py-10 flex flex-col md:flex-row items-center justify-between text-gray-400">
          
          {/* Logo & Brand */}
          <div className="flex items-center gap-3 mb-6 md:mb-0">
            <div className="w-10 h-10 rounded-3xl bg-gradient-to-r from-indigo-600 to-purple-600 flex items-center justify-center text-white font-bold text-xl shadow-lg">
              N
            </div>
            <span className="text-white font-semibold text-lg">10pShine Notes</span>
          </div>

          {/* Links */}
          <div className="flex flex-col sm:flex-row gap-4 text-sm">
            <button className="hover:text-white transition-colors" onClick={() => window.scrollTo(0,0)}>Home</button>
            <button className="hover:text-white transition-colors" onClick={() => window.scrollTo(0,0)}>All Notes</button>
            <button className="hover:text-white transition-colors" onClick={() => window.scrollTo(0,0)}>About</button>
            <button className="hover:text-white transition-colors" onClick={() => window.scrollTo(0,0)}>Contact</button>
          </div>

          {/* Social Icons */}
          <div className="flex gap-4 mt-6 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">
              <FaFacebookF />
            </a>
            <a href="#" className="hover:text-white transition-colors">
              <FaTwitter />
            </a>
            <a href="#" className="hover:text-white transition-colors">
              <FaInstagram />
            </a>
          </div>

        </div>

        {/* Copyright */}
        <div className="border-t border-gray-700 mt-6 pt-4 text-center text-gray-500 text-sm">
          © {new Date().getFullYear()} 10pShine Notes. All rights reserved.
        </div>
      </Container>
    </footer>
  );
}

export default Footer;
