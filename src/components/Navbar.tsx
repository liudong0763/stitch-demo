import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Search, Menu } from 'lucide-react';
import { cn } from '@/src/lib/utils';

export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 glass-nav border-b border-outline-variant/10">
      <div className="max-w-7xl mx-auto px-6 md:px-8 flex justify-between items-center h-16">
        <div className="flex items-center gap-8 md:gap-12">
          <Link to="/" className="text-xl font-bold tracking-tight text-on-surface">
            The Curator
          </Link>
          <div className="hidden md:flex items-center gap-8">
            <NavLink 
              to="/" 
              className={({ isActive }) => cn(
                "text-sm font-medium transition-colors hover:text-primary",
                isActive ? "text-primary border-b-2 border-primary pb-1" : "text-on-surface/60"
              )}
            >
              Home
            </NavLink>
            <NavLink 
              to="/articles" 
              className={({ isActive }) => cn(
                "text-sm font-medium transition-colors hover:text-primary",
                isActive ? "text-primary border-b-2 border-primary pb-1" : "text-on-surface/60"
              )}
            >
              Articles
            </NavLink>
            <NavLink 
              to="/about" 
              className={({ isActive }) => cn(
                "text-sm font-medium transition-colors hover:text-primary",
                isActive ? "text-primary border-b-2 border-primary pb-1" : "text-on-surface/60"
              )}
            >
              About
            </NavLink>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <button className="p-2 text-on-surface/60 hover:text-primary transition-colors">
            <Search size={20} />
          </button>
          <button className="md:hidden p-2 text-on-surface/60">
            <Menu size={20} />
          </button>
        </div>
      </div>
    </nav>
  );
}
