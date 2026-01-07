import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import BrandLogo from './BrandLogo';
import { Button } from './Button';

const NavLink: React.FC<{ to: string, children: React.ReactNode }> = ({ to, children }) => {
  const location = useLocation();
  const isActive = location.pathname === to;

  return (
    <Link 
      to={to} 
      className={`font-mono text-sm transition-colors hover:text-signal ${isActive ? 'text-signal' : 'text-oxford'}`}>
      {children}
    </Link>
  );
};

interface HeaderProps {
  onLoginClick: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onLoginClick }) => {
  return (
    <header className="bg-bone/80 backdrop-blur-md sticky top-0 z-40 border-b border-oxford/10">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-20">
          <Link to="/">
            <BrandLogo />
          </Link>
          
          <nav className="hidden md:flex items-center gap-8">
            <NavLink to="/about">About</NavLink>
            <NavLink to="/services">Services</NavLink>
            <NavLink to="/process">Process</NavLink>
            <NavLink to="/community">Community</NavLink>
            <NavLink to="/contact">Contact</NavLink>
          </nav>

          <div className="hidden md:flex items-center gap-4">
            <Button variant="outline" onClick={onLoginClick}>
              Client Log In
            </Button>
          </div>

          {/* Mobile Menu Button - can be implemented later */}
          <div className="md:hidden">
            {/* Placeholder for a menu icon */}
          </div>
        </div>
      </div>
    </header>
  );
};