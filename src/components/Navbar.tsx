import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Programs", href: "#programs" },
    { name: "Why Us", href: "#why-us" },
    { name: "Success Stories", href: "#success" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "py-3 backdrop-blur-md bg-white/70 border-b border-slate-200"
          : "py-6 bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-3"
        >
          <img src="/logo_transparent.png" alt="Get Grades Logo" className="w-10 h-10 object-contain" />
          <span className="text-xl md:text-2xl font-extrabold tracking-tight text-deep-trust-blue uppercase">
            GetGrades
          </span>
          <span className="hidden sm:inline-block h-6 w-[1px] bg-slate-300 mx-1" />
          <span className="hidden sm:inline-block text-sm font-medium text-slate-500 tracking-wider">
            Career Institute
          </span>
        </motion.div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="relative group text-sm font-semibold text-slate-600 hover:text-deep-trust-blue transition-colors"
            >
              {link.name}
              <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-electric-amber transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
          <motion.button
            whileHover={{ scale: 1.03, boxShadow: "0 10px 15px -3px rgba(245, 158, 11, 0.2)" }}
            whileTap={{ scale: 0.97 }}
            className="px-6 py-2 bg-amber-500 text-slate-950 text-sm font-bold rounded-full shadow-lg hover:bg-amber-600 transition-all"
          >
            Enquire Now
          </motion.button>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden p-2 text-deep-trust-blue"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-b border-slate-100 overflow-hidden"
          >
            <div className="flex flex-col p-4 gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-lg font-semibold text-slate-700 hover:text-deep-trust-blue"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.name}
                </a>
              ))}
              <button className="w-full py-3 bg-deep-trust-blue text-white font-bold rounded-lg">
                Enquire Now
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
