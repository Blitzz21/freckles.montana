import React, { useState, useCallback, useEffect } from 'react';
import { MapPin, Clock, Phone, ArrowRight, ChevronLeft, ChevronRight, Share2, ArrowDown } from 'lucide-react';

const GALLERY_IMAGES = [
  {
    url: "https://images.unsplash.com/photo-1556740758-90de2929450a?q=80&w=1600&auto=format&fit=crop",
    title: "The Showroom",
    description: "Experience our apparel collection in person."
  },
  {
    url: "https://images.unsplash.com/photo-1529374255404-311a2a4f1fd9?q=80&w=1600&auto=format&fit=crop",
    title: "Custom Hat Bar",
    description: "Choose your patch, choose your hat, press it instantly."
  },
  {
    url: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=1600&auto=format&fit=crop",
    title: "Design Studio",
    description: "Where our team brings your vector art to life."
  },
  {
    url: "https://images.unsplash.com/photo-1503342394128-c104d54dba01?q=80&w=1600&auto=format&fit=crop",
    title: "Premium Blanks",
    description: "Touch and feel the quality of our garment selection."
  },
  {
    url: "https://images.unsplash.com/photo-1576871337622-98d48d1cf531?q=80&w=1600&auto=format&fit=crop",
    title: "Consultation Area",
    description: "Sit down with an expert to plan your bulk order."
  }
];

const Retail: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isHovering, setIsHovering] = useState(false);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev === GALLERY_IMAGES.length - 1 ? 0 : prev + 1));
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev === 0 ? GALLERY_IMAGES.length - 1 : prev - 1));
  }, []);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') nextSlide();
      if (e.key === 'ArrowLeft') prevSlide();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [nextSlide, prevSlide]);

  return (
    <div className="bg-bone-100 w-full">
      
      {/* --- HERO SECTION --- */}
      <div className="h-[90vh] relative bg-charcoal-950 overflow-hidden flex items-center justify-center">
        {/* Topo Texture */}
        <div className="absolute inset-0 bg-topo opacity-30 z-20 pointer-events-none"></div>

        {/* Parallax Background */}
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1556740758-90de2929450a?q=80&w=2600&auto=format&fit=crop" 
            alt="Retail Store Interior" 
            className="w-full h-full object-cover opacity-50 scale-105 animate-[pulse_10s_ease-in-out_infinite] motion-reduce:animate-none"
            style={{ animationDuration: '30s' }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950 via-charcoal-950/20 to-transparent"></div>
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
          <div className="inline-flex items-center gap-2 border border-forest-500/50 bg-charcoal-950/50 backdrop-blur-md px-4 py-1.5 rounded-sm mb-8 animate-fade-in-up">
            <MapPin className="h-3 w-3 text-forest-400" />
            <span className="text-forest-100 font-bold uppercase tracking-[0.2em] text-xs">Downtown Whitefish</span>
          </div>
          
          <h1 className="font-display text-7xl md:text-9xl lg:text-[10rem] font-bold text-white uppercase tracking-tighter leading-[0.85] mb-6 drop-shadow-2xl">
            The <span className="text-transparent text-outline">Store</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-300 font-light max-w-2xl mx-auto mt-8 leading-relaxed">
            A physical space for tangible quality. <br className="hidden md:block"/>
            Retail store + custom decoration under one roof.
          </p>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-12 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-2 text-white/50 animate-bounce">
          <span className="text-[10px] uppercase tracking-widest">Scroll</span>
          <ArrowDown className="h-4 w-4" />
        </div>
      </div>

      {/* --- INFO GRID (Architectural Bento Box) --- */}
      <div className="bg-bone-100 py-32 border-b border-charcoal-200">
        <div className="max-w-[1600px] mx-auto px-6 sm:px-8 lg:px-12">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
            
            {/* Left Column: Typography & Context */}
            <div className="lg:col-span-4 flex flex-col justify-between h-full">
              <div>
                <h2 className="font-display text-5xl md:text-6xl font-bold uppercase text-charcoal-900 leading-[0.9] mb-8">
                  Touch.<br/> Feel.<br/> <span className="text-forest-600">Create.</span>
                </h2>
                <div className="w-12 h-1 bg-forest-600 mb-8"></div>
                <p className="text-gray-600 text-lg leading-relaxed mb-8">
                  Our storefront isn't just a place to pick up orders. It's a showroom of possibility. Browse our gallery of designs, feel the weight of premium hoodies, and consult with our experts face-to-face.
                </p>
              </div>
              
              {/* Vertical Text Decoration */}
              <div className="hidden lg:block relative h-full min-h-[200px] border-l-2 border-charcoal-200 ml-2">
                <div className="absolute top-0 left-0 -ml-[23px] mt-12 transform -rotate-90 origin-top-left whitespace-nowrap">
                  <span className="text-gray-400 font-bold uppercase tracking-[0.3em] text-xs bg-bone-100 px-2">Est. Whitefish Montana</span>
                </div>
              </div>
            </div>

            {/* Right Column: Data Grid */}
            <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-4">
              
              {/* Map Card (Dark Theme) */}
              <div className="md:col-span-2 h-[400px] md:h-[500px] relative bg-charcoal-950 group overflow-hidden border border-charcoal-900 rounded-sm shadow-xl">
                 <div className="absolute top-0 left-0 p-6 z-20 pointer-events-none">
                    <span className="text-white font-bold uppercase tracking-widest text-sm bg-black/50 backdrop-blur px-3 py-1 border border-white/10">241 Central Ave</span>
                 </div>
                 <iframe 
                   width="100%" 
                   height="100%" 
                   frameBorder="0" 
                   scrolling="no" 
                   src="https://maps.google.com/maps?q=241%20Central%20Ave,%20Whitefish,%20MT%2059937&t=&z=15&ie=UTF8&iwloc=&output=embed"
                   className="filter grayscale invert contrast-125 opacity-60 hover:opacity-100 hover:invert-0 hover:grayscale-0 transition-all duration-700"
                   title="Map Location"
                 ></iframe>
                 <div className="absolute bottom-6 right-6 z-20">
                    <a href="https://maps.google.com/?q=241+Central+Ave,+Whitefish,+MT+59937" target="_blank" rel="noreferrer" className="flex items-center gap-2 bg-forest-600 text-white px-6 py-3 font-display font-bold uppercase tracking-widest text-xs hover:bg-white hover:text-charcoal-900 transition-colors shadow-xl">
                       Get Directions <Share2 className="h-3 w-3" />
                    </a>
                 </div>
              </div>

              {/* Hours Card */}
              <div className="bg-bone-50 p-8 border border-charcoal-200 hover:border-forest-500 transition-colors duration-300 flex flex-col justify-between min-h-[250px] group shadow-sm">
                 <div>
                   <Clock className="h-8 w-8 text-charcoal-400 group-hover:text-forest-600 transition-colors mb-6" />
                   <h3 className="font-display text-2xl font-bold uppercase text-charcoal-900 mb-6">Open Hours</h3>
                   <div className="space-y-3">
                      <div className="flex justify-between border-b border-charcoal-100 pb-2">
                         <span className="text-gray-500 text-sm uppercase tracking-wide">Mon - Fri</span>
                         <span className="text-charcoal-900 font-bold text-sm">10:00 AM — 6:00 PM</span>
                      </div>
                      <div className="flex justify-between border-b border-charcoal-100 pb-2">
                         <span className="text-gray-500 text-sm uppercase tracking-wide">Saturday</span>
                         <span className="text-charcoal-900 font-bold text-sm">11:00 AM — 5:00 PM</span>
                      </div>
                      <div className="flex justify-between">
                         <span className="text-gray-500 text-sm uppercase tracking-wide">Sunday</span>
                         <span className="text-gray-400 font-medium text-sm">Closed</span>
                      </div>
                   </div>
                 </div>
              </div>

              {/* Contact Card */}
              <div className="bg-bone-50 p-8 border border-charcoal-200 hover:border-forest-500 transition-colors duration-300 flex flex-col justify-between min-h-[250px] group shadow-sm">
                 <div>
                   <Phone className="h-8 w-8 text-charcoal-400 group-hover:text-forest-600 transition-colors mb-6" />
                   <h3 className="font-display text-2xl font-bold uppercase text-charcoal-900 mb-6">Contact</h3>
                   <div className="space-y-4">
                      <div className="flex flex-col">
                         <span className="text-xs text-gray-500 uppercase tracking-widest mb-1">Phone</span>
                         <span className="text-xl font-medium text-charcoal-900">(406) 555-0123</span>
                      </div>
                      <div className="flex flex-col">
                         <span className="text-xs text-gray-500 uppercase tracking-widest mb-1">Email</span>
                         <span className="text-base font-medium text-charcoal-900">shop@freckles.graphics</span>
                      </div>
                   </div>
                 </div>
                 <div className="mt-4 pt-4 border-t border-charcoal-100">
                    <span className="text-xs text-forest-600 font-bold uppercase tracking-widest">Call for availability</span>
                 </div>
              </div>

            </div>
          </div>
        </div>
      </div>

      {/* --- CINEMATIC GALLERY --- */}
      <div className="bg-charcoal-950 py-24 md:py-32 relative">
        <div className="absolute inset-0 bg-topo opacity-10 pointer-events-none"></div>
        <div className="max-w-[1600px] mx-auto px-6 sm:px-8 lg:px-12 mb-12 flex items-end justify-between relative z-10">
           <div>
             <span className="text-forest-500 font-bold uppercase tracking-[0.2em] text-xs mb-2 block">The Gallery</span>
             <h2 className="font-display text-4xl md:text-5xl font-bold uppercase text-white">Visual <span className="text-transparent text-outline">Tour</span></h2>
           </div>
           
           {/* Controls */}
           <div className="flex gap-2">
             <button onClick={prevSlide} className="h-12 w-12 border border-white/20 text-white flex items-center justify-center hover:bg-white hover:text-charcoal-900 transition-all">
                <ChevronLeft className="h-5 w-5" />
             </button>
             <button onClick={nextSlide} className="h-12 w-12 border border-white/20 text-white flex items-center justify-center hover:bg-white hover:text-charcoal-900 transition-all">
                <ChevronRight className="h-5 w-5" />
             </button>
           </div>
        </div>

        {/* Full Width Slider */}
        <div 
          className="relative h-[60vh] min-h-[500px] w-full bg-charcoal-900 overflow-hidden group border-t border-b border-charcoal-800"
          onMouseEnter={() => setIsHovering(true)}
          onMouseLeave={() => setIsHovering(false)}
        >
           {GALLERY_IMAGES.map((slide, index) => (
              <div 
                key={index}
                className={`absolute inset-0 transition-all duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] ${index === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'}`}
              >
                {/* Image */}
                <img 
                  src={slide.url} 
                  alt={slide.title} 
                  className={`w-full h-full object-cover transition-transform duration-[20000ms] ease-linear ${index === currentSlide ? 'scale-110' : 'scale-100'}`} 
                />
                
                {/* Dark Overlay Gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950 via-charcoal-950/20 to-transparent opacity-90"></div>
                
                {/* Content Overlay */}
                <div className="absolute bottom-0 left-0 w-full p-6 md:p-12 lg:p-16 z-20 flex flex-col items-start">
                   <div className="overflow-hidden">
                      <h3 className={`font-display text-5xl md:text-7xl lg:text-8xl font-bold uppercase text-white mb-4 transform transition-transform duration-700 delay-300 ${index === currentSlide ? 'translate-y-0' : 'translate-y-full'}`}>
                        {slide.title}
                      </h3>
                   </div>
                   <div className="overflow-hidden">
                      <p className={`text-xl md:text-2xl text-gray-300 font-light max-w-xl transform transition-transform duration-700 delay-500 ${index === currentSlide ? 'translate-y-0' : 'translate-y-full'}`}>
                        {slide.description}
                      </p>
                   </div>
                </div>
              </div>
           ))}

           {/* Progress Bar */}
           <div className="absolute bottom-0 left-0 w-full h-1 bg-white/10 z-30">
              <div 
                className="h-full bg-forest-500 transition-all duration-500 ease-out"
                style={{ width: `${((currentSlide + 1) / GALLERY_IMAGES.length) * 100}%` }}
              ></div>
           </div>
        </div>
      </div>

    </div>
  );
};

export default Retail;