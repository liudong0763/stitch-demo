import React from 'react';
import { Link } from 'react-router-dom';
import { Share2, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="w-full py-12 bg-surface-container-low border-t border-outline-variant/10">
      <div className="max-w-7xl mx-auto px-6 md:px-8 flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="flex flex-col items-center md:items-start gap-2">
          <span className="text-lg font-bold text-on-surface">The Curator</span>
          <p className="text-sm text-on-surface/40">
            © 2024 The Curator. Designed with Intentional Reduction.
          </p>
        </div>
        
        <div className="flex gap-8">
          <Link to="#" className="text-sm text-on-surface/40 hover:text-primary transition-colors">Newsletter</Link>
          <Link to="#" className="text-sm text-on-surface/40 hover:text-primary transition-colors">Contact</Link>
          <Link to="#" className="text-sm text-on-surface/40 hover:text-primary transition-colors">Archive</Link>
        </div>
        
        <div className="flex gap-4">
          <button className="p-2 text-on-surface/40 hover:text-primary transition-colors">
            <Share2 size={18} />
          </button>
          <button className="p-2 text-on-surface/40 hover:text-primary transition-colors">
            <Mail size={18} />
          </button>
        </div>
      </div>
    </footer>
  );
}
