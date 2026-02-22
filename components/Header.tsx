import React, { useState, useEffect } from 'react';
import { NavLink, Link } from 'react-router-dom';

interface HeaderProps {
  isHomePage: boolean;
}

const Header: React.FC<HeaderProps> = ({ isHomePage }) => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // Always use fixed so overflow-x-hidden on the parent doesn't break sticky
  const headerClass = `fixed top-0 z-50 w-full transition-all duration-300 ${
    isScrolled || !isHomePage
      ? 'bg-secondary/90 backdrop-blur-xl shadow-lg shadow-black/20 border-b border-white/5'
      : 'bg-transparent'
  }`;

  const NavLinkItem: React.FC<{ to: string; children: React.ReactNode }> = ({ to, children }) => (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `px-5 py-2 rounded-full text-sm font-bold transition-all duration-200 ${
          isActive
            ? 'text-white bg-white/20 shadow-sm'
            : 'text-gray-300 hover:text-white hover:bg-white/10'
        }`
      }
    >
      {children}
    </NavLink>
  );

  return (
    <header className={headerClass}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          {/* Logo Section */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="size-10 bg-primary/10 text-primary rounded-xl flex items-center justify-center transition-transform group-hover:scale-105 border border-primary/20">
              <span className="material-symbols-outlined text-3xl">gavel</span>
            </div>
            <span className="text-white text-xl font-black tracking-tight">
              Ram Thakkar & Associates
            </span>
          </Link>

          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-1 bg-black/40 backdrop-blur-md border border-white/10 rounded-full p-1.5 shadow-inner">
            <NavLinkItem to="/">Home</NavLinkItem>
            <NavLinkItem to="/services">Services</NavLinkItem>
            <NavLinkItem to="/about">About Us</NavLinkItem>
            <NavLinkItem to="/contact">Contact</NavLinkItem>
            <NavLinkItem to="/privacy">Privacy Policy</NavLinkItem>
          </nav>

          {/* CTA Button */}
          <div className="flex items-center">
            <Link
              to="/schedule"
              className="bg-primary hover:bg-primary-dark text-secondary font-black py-2.5 px-6 rounded-full text-sm transition-all duration-150 border-b-[4px] border-black/20 hover:brightness-110 active:border-b-0 active:translate-y-[4px] shadow-lg shadow-primary/30 flex items-center gap-2"
            >
              <span className="material-symbols-outlined text-[18px]">calendar_month</span>
              Schedule Meeting
            </Link>
          </div>

        </div>
      </div>
    </header>
  );
};

export default Header;