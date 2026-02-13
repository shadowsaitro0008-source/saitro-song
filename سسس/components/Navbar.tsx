
import React from 'react';
import { Search, TrendingUp, Menu, X } from 'lucide-react';
import { CATEGORIES, CATEGORY_ICONS, CATEGORY_LABELS } from '../constants';
import { Category } from '../types';

interface NavbarProps {
  onSearch: (query: string) => void;
  onFilter: (category: Category | null) => void;
  selectedCategory: Category | null;
}

const Navbar: React.FC<NavbarProps> = ({ onSearch, onFilter, selectedCategory }) => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  return (
    <nav className="sticky top-0 z-50 glass border-b border-white/10 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => onFilter(null)}>
            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center neon-accent">
              <TrendingUp className="text-white w-6 h-6" />
            </div>
            <span className="text-2xl font-extrabold tracking-tighter text-white">
              سـايـتـرو<span className="text-blue-500">نـيـوز</span>
            </span>
          </div>

          {/* Desktop Search */}
          <div className="hidden md:flex flex-1 max-w-md mx-8">
            <div className="relative w-full">
              <Search className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
              <input
                type="text"
                placeholder="ابحث عن الأخبار، المواضيع..."
                onChange={(e) => onSearch(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-full py-2.5 pr-10 pl-4 text-sm text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all text-right"
              />
            </div>
          </div>

          {/* Category Filters Desktop */}
          <div className="hidden lg:flex items-center gap-3">
            {CATEGORIES.slice(0, 5).map((cat) => (
              <button
                key={cat}
                onClick={() => onFilter(cat)}
                className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  selectedCategory === cat 
                    ? 'bg-blue-600 text-white neon-accent' 
                    : 'text-slate-400 hover:text-white hover:bg-white/5'
                }`}
              >
                {CATEGORY_ICONS[cat]}
                {CATEGORY_LABELS[cat]}
              </button>
            ))}
          </div>

          {/* Mobile Menu Toggle */}
          <div className="lg:hidden flex items-center gap-4">
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 text-slate-400 hover:text-white transition-colors"
            >
              {isMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="lg:hidden glass border-t border-white/10 p-4 animate-fade-in">
          <div className="flex flex-col gap-2">
            <div className="relative w-full mb-4">
              <Search className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
              <input
                type="text"
                placeholder="بحث..."
                onChange={(e) => onSearch(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pr-10 pl-4 text-white text-right"
              />
            </div>
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  onFilter(cat);
                  setIsMenuOpen(false);
                }}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-right transition-all ${
                  selectedCategory === cat ? 'bg-blue-600/20 text-blue-400 border border-blue-500/30' : 'text-slate-400'
                }`}
              >
                {CATEGORY_ICONS[cat]}
                {CATEGORY_LABELS[cat]}
              </button>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
