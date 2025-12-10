import React, { useState, useEffect } from 'react';
import { NavLink, useNavigate, useLocation } from 'react-router-dom';
import { Menu, X, Mountain, ArrowRight } from 'lucide-react';
import { NAV_ITEMS } from '../constants';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  // Determine if we should enforce the dark navbar styles
  // This applies when scrolled, menu is open, or on pages with light backgrounds (like /quote)
  const isLightPage = location.pathname.includes('/quote') || location.pathname.includes('/contact');
  const useDarkNav = scrolled || isOpen || isLightPage;

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const toggleMenu = () => setIsOpen(!isOpen);
  const handleNav = (path: string) => {
    navigate(path);
    setIsOpen(false);
  };

  // Glassmorphism background with subtle topographic border effect
  const navBackground = useDarkNav 
    ? 'bg-charcoal-950 shadow-2xl border-b border-white/5' 
    : 'bg-transparent border-b border-transparent';

  return (
    <nav className={`fixed w-full z-50 transition-all duration-500 ${navBackground}`}>
      <div className="max-w-[1600px] mx-auto px-6 sm:px-8 lg:px-12">
        <div className="flex justify-between items-center h-24">
          
          {/* Logo Section */}
          <div className="flex items-center cursor-pointer group z-50" onClick={() => handleNav('/')}>
            <div className="flex items-center gap-3">
              <Mountain className={`h-8 w-8 transition-colors duration-300 ${useDarkNav ? 'text-forest-400' : 'text-white'}`} />
              <div className="flex flex-col">
                <span className="font-display font-bold text-2xl tracking-tighter uppercase leading-none transition-colors duration-300 text-white">
                  Freckles
                </span>
                <span className="text-[9px] tracking-[0.3em] text-gray-400 uppercase font-sans mt-1 group-hover:text-forest-400 transition-colors">
                  Montana
                </span>
              </div>
            </div>
          </div>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center space-x-12">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `text-xs font-bold uppercase tracking-[0.2em] transition-all duration-300 relative py-2 overflow-hidden group ${
                    isActive ? 'text-forest-400' : 'text-white hover:text-forest-400'
                  }`
                }
              >
                {({ isActive }) => (
                  <span className="relative">
                    {item.label}
                    <span className={`absolute -bottom-1 left-0 w-full h-[2px] bg-forest-500 transform transition-transform duration-300 origin-right ${isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100 group-hover:origin-left'}`}></span>
                  </span>
                )}
              </NavLink>
            ))}
            
            <button
              onClick={() => handleNav('/quote')}
              className={`px-8 py-3 rounded-sm font-display font-bold text-xs uppercase tracking-[0.2em] transition-all duration-300 border ${
                 useDarkNav 
                 ? 'bg-forest-600 border-transparent text-white hover:bg-forest-500' 
                 : 'border-white text-white hover:bg-white hover:text-charcoal-900'
              }`}
            >
              Start Order
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center md:hidden z-50">
            <button
              onClick={toggleMenu}
              className="p-2 text-white hover:text-forest-400 focus:outline-none transition-transform active:scale-95"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="h-8 w-8" /> : <Menu className="h-8 w-8" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <div 
        className={`fixed inset-0 bg-charcoal-950 z-40 md:hidden flex flex-col pt-36 transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${
          isOpen ? 'opacity-100 visible' : 'opacity-0 invisible pointer-events-none'
        }`}
      >
        <div className="absolute inset-0 bg-topo opacity-5 pointer-events-none"></div>
        
        <div className="relative z-10 flex flex-col justify-between h-full pb-12 px-8">
          
          {/* Links Container */}
          <div className="flex flex-col space-y-8 pl-4">
            {NAV_ITEMS.filter(item => item.path !== '/quote').map((item, index) => (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={() => setIsOpen(false)}
                style={{ transitionDelay: isOpen ? `${index * 100}ms` : '0ms' }}
                className={({ isActive }) =>
                  `group flex items-baseline space-x-6 transform transition-all duration-500 ${
                    isOpen ? 'translate-x-0 opacity-100' : '-translate-x-8 opacity-0'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span className={`text-xs font-bold font-display uppercase tracking-widest ${isActive ? 'text-forest-400' : 'text-gray-400 group-hover:text-forest-400'}`}>
                      0{index + 1} /
                    </span>
                    <span className={`text-5xl font-display font-bold uppercase tracking-tight ${isActive ? 'text-forest-400' : 'text-white group-hover:text-forest-400'}`}>
                      {item.label}
                    </span>
                  </>
                )}
              </NavLink>
            ))}
          </div>
          
          {/* CTA Footer */}
          <div 
             className={`w-full transform transition-all duration-500 delay-300 border-t border-white/10 pt-8 ${isOpen ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}
          >
             <p className="text-gray-400 text-xs uppercase tracking-widest mb-6">Ready to start?</p>
             <button
              onClick={() => handleNav('/quote')}
              className="bg-white text-charcoal-900 w-full py-6 rounded-sm font-display font-bold text-xl uppercase tracking-widest shadow-lg hover:bg-forest-500 hover:text-white transition-colors flex items-center justify-center gap-3"
            >
              Start Custom Order <ArrowRight className="h-5 w-5" />
            </button>
            
            <div className="mt-8 flex justify-between text-gray-500 text-[10px] uppercase tracking-widest">
              <span>Whitefish, MT</span>
              <span>Est. 2024</span>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;