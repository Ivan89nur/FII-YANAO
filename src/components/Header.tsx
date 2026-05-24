"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 834) {
        setIsMobileMenuOpen(false);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const navLinks = [
    { name: "Главная", href: "/" },
    { name: "О фонде", href: "/about" },
    { name: "Проекты", href: "/projects" },
    { name: "Новости", href: "/news" },
    { name: "Контакты", href: "/contacts" },
  ];

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-[#000000] h-[44px] flex items-center px-4 md:px-8">
      <div className="max-w-[1024px] mx-auto w-full flex items-center justify-between">
        <Link 
          href="/" 
          className="text-white text-[12px] font-medium tracking-tight hover:opacity-80 transition-opacity whitespace-nowrap"
        >
          ФИИ ЯНАО
        </Link>

        <nav className="hidden lg:flex items-center space-x-8 absolute left-1/2 -translate-x-1/2">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-white text-[12px] font-normal opacity-80 hover:opacity-100 transition-opacity"
            >
              {link.name}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:block">
          <Link
            href="/contacts"
            className="text-white text-[12px] font-normal opacity-80 hover:opacity-100 transition-opacity"
          >
            Связаться
          </Link>
        </div>

        <button
          className="lg:hidden text-white p-1 hover:opacity-80 transition-opacity"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? <X size={18} strokeWidth={1.5} /> : <Menu size={18} strokeWidth={1.5} />}
        </button>
      </div>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "100vh" }}
            exit={{ opacity: 0, height: 0 }}
            className="fixed top-[44px] left-0 w-full bg-[#000000] z-40 flex flex-col pt-8 px-10 space-y-6 lg:hidden"
          >
            {navLinks.map((link) => (
              <motion.div
                key={link.name}
                initial={{ x: -10, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.1 }}
              >
                <Link
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-white text-[24px] font-semibold tracking-tight hover:opacity-70 transition-opacity"
                >
                  {link.name}
                </Link>
              </motion.div>
            ))}
            <motion.div
              initial={{ x: -10, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="pt-4 border-t border-white/10"
            >
              <Link
                href="/contacts"
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-white text-[24px] font-semibold tracking-tight hover:opacity-70 transition-opacity"
              >
                Связаться
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
