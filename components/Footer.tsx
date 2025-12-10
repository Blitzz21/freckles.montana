import React from 'react';
import { MapPin, Phone, Mail, Instagram, Facebook, ArrowUpRight } from 'lucide-react';
import { CONTACT_EMAILS } from '../constants';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="bg-charcoal-950 text-white pt-32 pb-12 border-t border-charcoal-900 relative overflow-hidden">
      
      {/* Giant Background Branding */}
      <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 select-none opacity-[0.03] pointer-events-none">
        <span className="text-[20vw] font-display font-bold uppercase leading-none whitespace-nowrap">Freckles</span>
      </div>

      <div className="max-w-[1600px] mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-8 mb-24">
          
          {/* Brand Col */}
          <div className="md:col-span-4">
             <div className="flex flex-col mb-8">
                <span className="font-display font-bold text-4xl tracking-tighter uppercase leading-none">Freckles</span>
                <span className="text-xs tracking-[0.4em] text-gray-500 uppercase font-sans mt-1">Clothing Co. Montana</span>
              </div>
            <p className="text-gray-400 leading-relaxed max-w-sm font-light">
              Professional custom apparel decoration and retail store based in Whitefish, Montana. 
              Rugged quality for the outdoors, precision for the brand.
            </p>
          </div>

          {/* Links Col 1 */}
          <div className="md:col-span-2 md:col-start-6">
            <h3 className="font-display text-lg font-bold uppercase tracking-widest text-forest-500 mb-6">Menu</h3>
            <ul className="space-y-4">
               <li><Link to="/" className="text-gray-400 hover:text-white uppercase tracking-wider text-sm transition-colors">Home</Link></li>
               <li><Link to="/services" className="text-gray-400 hover:text-white uppercase tracking-wider text-sm transition-colors">Services</Link></li>
               <li><Link to="/retail" className="text-gray-400 hover:text-white uppercase tracking-wider text-sm transition-colors">Retail Store</Link></li>
               <li><Link to="/quote" className="text-gray-400 hover:text-white uppercase tracking-wider text-sm transition-colors">Get A Quote</Link></li>
            </ul>
          </div>

          {/* Contact Col */}
          <div className="md:col-span-3">
             <h3 className="font-display text-lg font-bold uppercase tracking-widest text-forest-500 mb-6">Connect</h3>
             <div className="space-y-4">
                <div className="flex flex-col">
                   <span className="text-xs text-gray-500 uppercase tracking-wide mb-1">Email</span>
                   <a href={`mailto:${CONTACT_EMAILS.mike}`} className="text-white hover:text-forest-400 transition-colors font-medium">{CONTACT_EMAILS.mike}</a>
                </div>
                <div className="flex flex-col">
                   <span className="text-xs text-gray-500 uppercase tracking-wide mb-1">Phone</span>
                   <span className="text-white font-medium">(406) 555-0123</span>
                </div>
                <div className="flex space-x-4 pt-4">
                  <a href="#" className="text-gray-400 hover:text-white transition-colors"><Instagram className="h-6 w-6" /></a>
                  <a href="#" className="text-gray-400 hover:text-white transition-colors"><Facebook className="h-6 w-6" /></a>
               </div>
             </div>
          </div>

          {/* Address Col */}
          <div className="md:col-span-3">
            <h3 className="font-display text-lg font-bold uppercase tracking-widest text-forest-500 mb-6">Visit</h3>
            <div className="space-y-4">
               <p className="text-gray-300 font-light leading-relaxed">
                 241 Central Ave<br />
                 Whitefish, MT 59937
               </p>
               <a href="https://maps.google.com" target="_blank" className="inline-flex items-center text-xs font-bold uppercase tracking-widest text-white border-b border-forest-500 pb-1 hover:text-forest-400 transition-colors">
                 Get Directions <ArrowUpRight className="h-3 w-3 ml-1" />
               </a>
            </div>
          </div>

        </div>

        <div className="border-t border-charcoal-900 pt-8 flex flex-col md:flex-row justify-between items-center text-gray-600 text-[10px] uppercase tracking-widest">
          <p>&copy; {new Date().getFullYear()} Freckles Clothing Company Montana.</p>
          <div className="flex space-x-8 mt-4 md:mt-0">
             <span className="cursor-pointer hover:text-white transition-colors">Privacy Policy</span>
             <span className="cursor-pointer hover:text-white transition-colors">Terms of Service</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;