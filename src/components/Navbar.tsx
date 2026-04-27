import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Problem', href: '#problem' },
    { name: 'Services', href: '#services' },
    { name: 'Pricing', href: '#pricing' },
    { name: 'Results', href: '#transformations' },
    { name: 'About', href: '#about' },
  ];

  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsOpen(false);
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    if (element) {
      const offset = 80; // Offset for sticky navbar
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0B0B0B]/90 backdrop-blur-md border-b border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex-shrink-0">
            <a href="#home" onClick={(e) => handleScroll(e, '#home')} className="text-xl font-bold tracking-tight text-white">
              MuscleByGod<span className="text-accent">.</span>
            </a>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleScroll(e, link.href)}
                  className="text-white/70 hover:text-white transition-colors duration-200 text-sm font-medium uppercase tracking-wide"
                >
                  {link.name}
                </a>
              ))}
              <a
                href="#start"
                onClick={(e) => handleScroll(e, '#start')}
                className="bg-accent text-white px-5 py-2 rounded-sm text-sm font-bold uppercase tracking-wide hover:bg-accent/90 transition-colors"
              >
                Apply Now
              </a>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-white/70 hover:text-white hover:bg-white/10 focus:outline-none transition-colors"
            >
              <span className="sr-only">Open main menu</span>
              {isOpen ? <X className="block h-6 w-6" /> : <Menu className="block h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      {isOpen && (
        <div className="md:hidden bg-[#111111] border-b border-white/5 absolute w-full">
          <div className="px-4 pt-2 pb-6 space-y-1 sm:px-3 shadow-2xl">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleScroll(e, link.href)}
                className="text-white/80 hover:text-white hover:bg-white/5 block px-3 py-4 rounded-md text-base font-medium uppercase tracking-wide"
              >
                {link.name}
              </a>
            ))}
            <a
              href="#start"
              onClick={(e) => handleScroll(e, '#start')}
              className="mt-4 block w-full text-center bg-accent text-white px-5 py-4 rounded-sm text-base font-bold uppercase tracking-wide hover:bg-accent/90 transition-colors"
            >
              Apply Now
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
