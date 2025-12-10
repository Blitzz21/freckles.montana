import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, MapPin, Check, Mountain, Quote, ArrowUpRight, Clock, Anchor } from 'lucide-react';
import { INDUSTRIES_SERVED, SERVICE_DATA } from '../constants';

const FLATHEAD_LOCATIONS = [
  { 
    name: 'Whitefish', 
    image: '../assets/home/whitefish.jpg',
    subtitle: 'The Home Base'
  },
  { 
    name: 'Kalispell', 
    image: '../assets/home/kalispell.jpeg',
    subtitle: 'The Hub'
  },
  { 
    name: 'Columbia Falls', 
    image: '../assets/home/columbiafalls.webp',
    subtitle: 'Gateway to Glacier'
  },
  { 
    name: 'Bigfork', 
    image: '../assets/home/bigfork.jpg',
    subtitle: 'By The Bay'
  },
  { 
    name: 'Lakeside', 
    image: '../assets/home/lakeside.jpg',
    subtitle: 'West Shore'
  },
  { 
    name: 'West Glacier', 
    image: '../assets/home/westglacier.webp',
    subtitle: 'The Park'
  },
];

const Home: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col w-full bg-charcoal-950">
      
      {/* --- HERO SECTION --- */}
      <div className="relative min-h-screen w-full flex flex-col justify-center overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 z-0">
          {/* Topo Texture Layer */}
          <div className="absolute inset-0 bg-topo opacity-30 z-20 pointer-events-none mix-blend-overlay"></div>
          
          <div className="absolute inset-0 bg-gradient-to-r from-charcoal-950 via-charcoal-950/80 to-transparent z-10"></div>
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-charcoal-950/20 to-charcoal-950 z-10"></div>
          <img 
            src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=2600&auto=format&fit=crop"
            alt="Montana Mountains"
            className="w-full h-full object-cover opacity-60 scale-105 animate-[pulse_10s_ease-in-out_infinite] motion-reduce:animate-none"
            style={{ animationDuration: '20s' }}
          />
        </div>

        {/* Hero Content */}
        <div className="relative z-20 max-w-[1600px] mx-auto px-6 sm:px-8 lg:px-12 w-full pt-24 md:pt-0">
          <div className="flex flex-col max-w-5xl">
            
            {/* Badge */}
            <div className="inline-flex items-center gap-3 mb-8 opacity-0 animate-fade-in-up" style={{ animationDelay: '0.1s', animationFillMode: 'forwards' }}>
               <div className="h-[2px] w-12 bg-forest-500"></div>
               <span className="text-forest-400 font-bold uppercase tracking-[0.3em] text-xs md:text-sm bg-forest-900/50 px-2 py-1 rounded-sm border border-forest-500/30 backdrop-blur-sm">Est. Montana</span>
            </div>
            
            {/* Mega Typography */}
            <h1 className="flex flex-col font-display font-bold text-white uppercase leading-[0.8] tracking-tighter mb-10 drop-shadow-2xl">
              <span className="text-6xl md:text-8xl lg:text-[10rem] xl:text-[11rem] text-transparent text-outline transition-all duration-700 hover:text-white/10 opacity-0 animate-fade-in-up" style={{ animationDelay: '0.2s', animationFillMode: 'forwards' }}>Full-Service</span>
              <span className="text-6xl md:text-8xl lg:text-[10rem] xl:text-[11rem] text-forest-500 opacity-0 animate-fade-in-up" style={{ animationDelay: '0.4s', animationFillMode: 'forwards' }}>Apparel Printing</span>
            </h1>

            {/* Content Stack - Vertical alignment for stronger hierarchy */}
            <div className="flex flex-col gap-10 ml-1 md:ml-4 opacity-0 animate-fade-in-up" style={{ animationDelay: '0.6s', animationFillMode: 'forwards' }}>
              
              {/* Secondary Headline & Subtext */}
              <div className="max-w-2xl border-l-4 border-forest-600 pl-6 md:pl-8 py-2">
                <h2 className="text-2xl md:text-4xl text-white font-display uppercase leading-tight mb-4">
                  Now Serving <span className="text-gray-400">The Flathead Valley.</span>
                </h2>
                <p className="text-lg md:text-xl text-gray-400 font-light leading-relaxed">
                  Retail store + custom decoration under one roof. 
                  Experience the rugged quality of local craftsmanship.
                </p>
              </div>

              {/* Action Buttons - Directly below content */}
              <div className="flex flex-col sm:flex-row gap-6 w-full md:w-auto">
                <button 
                  onClick={() => navigate('/quote')}
                  className="group relative overflow-hidden bg-forest-600 text-white px-10 py-5 rounded-sm font-display font-bold text-lg uppercase tracking-widest shadow-2xl hover:shadow-forest-500/50 transition-all duration-300 transform hover:-translate-y-1 border border-forest-500"
                >
                  <span className="relative z-10 flex items-center justify-center gap-3">
                    Start Order
                    <ArrowRight className="h-5 w-5 transform group-hover:translate-x-1 transition-transform" />
                  </span>
                  <div className="absolute inset-0 bg-white transform scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-300 ease-out z-0"></div>
                  <span className="absolute inset-0 z-10 flex items-center justify-center gap-3 text-charcoal-900 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                     Start Order <ArrowRight className="h-5 w-5" />
                  </span>
                </button>
                
                <button 
                  onClick={() => navigate('/retail')}
                  className="group px-10 py-5 rounded-sm font-display font-bold text-lg uppercase tracking-widest text-white border border-white/20 bg-white/5 backdrop-blur-sm hover:bg-white hover:text-charcoal-900 transition-all duration-300"
                >
                  Visit Store
                </button>
              </div>

            </div>

          </div>
        </div>

        {/* Scroll Indicator (Micro-interaction) */}
        <div className="absolute bottom-8 left-8 md:left-12 flex items-center gap-4 text-white/30 animate-pulse hidden md:flex">
           <div className="h-[1px] w-12 bg-white/30"></div>
           <span className="text-[10px] uppercase tracking-widest">Scroll to explore</span>
        </div>
      </div>

      {/* --- MARQUEE SECTION --- */}
      <div className="bg-forest-700 text-white py-4 overflow-hidden relative z-20 border-t-2 border-forest-500 border-b-2 shadow-xl">
        {/* Topo overlay on marquee */}
        <div className="absolute inset-0 bg-topo opacity-10"></div>
        <div className="flex whitespace-nowrap animate-marquee relative z-10">
          {[...Array(10)].map((_, i) => (
            <div key={i} className="flex items-center mx-8 opacity-90">
              <span className="text-sm font-bold uppercase tracking-[0.2em] font-display">Professional Production</span>
              <span className="mx-4 text-forest-300">•</span>
              <span className="text-sm font-bold uppercase tracking-[0.2em] font-display">Quick Turnarounds</span>
              <span className="mx-4 text-forest-300">•</span>
              <span className="text-sm font-bold uppercase tracking-[0.2em] font-display">Local Craftsmanship</span>
              <span className="mx-4 text-forest-300">•</span>
            </div>
          ))}
        </div>
      </div>

      {/* --- SERVICES GRID (Field Guide Layout) --- */}
      <section className="bg-bone-100 relative z-20 bg-topo-dark">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-b border-charcoal-200">
           {/* Section Header Cell */}
           <div className="p-8 md:p-12 lg:p-16 border-r border-b border-charcoal-200 flex flex-col justify-between min-h-[400px] bg-bone-100">
              <div>
                <span className="inline-block bg-forest-100 text-forest-700 border border-forest-200 font-bold uppercase tracking-[0.2em] text-xs mb-4 px-2 py-1 rounded-sm">Expertise</span>
                <h2 className="font-display text-5xl font-bold uppercase text-charcoal-900 leading-none mb-6">
                  Our <br/> Services
                </h2>
                <p className="text-gray-600 font-light leading-relaxed">
                  From bulk screen printing to single custom hats, we execute every detail with precision.
                </p>
              </div>
              <button 
                onClick={() => navigate('/services')}
                className="inline-flex items-center text-charcoal-900 font-bold uppercase tracking-widest text-sm hover:text-forest-600 transition-colors mt-8 group"
              >
                View Full List <ArrowRight className="ml-2 h-4 w-4 transform group-hover:translate-x-1 transition-transform" />
              </button>
           </div>

           {/* Service Cards */}
           {SERVICE_DATA.slice(0, 7).map((service, idx) => (
             <div 
                key={service.id} 
                onClick={() => navigate('/services')}
                className="group border-r border-b border-charcoal-200 relative min-h-[400px] overflow-hidden cursor-pointer bg-bone-50 hover:bg-charcoal-900 transition-colors duration-500"
              >
                <div className="absolute inset-0 z-0">
                  <img src={service.images[0]} alt={service.title} className="w-full h-full object-cover opacity-0 group-hover:opacity-40 transition-opacity duration-500 grayscale" />
                </div>
                
                <div className="relative z-10 p-8 md:p-12 h-full flex flex-col justify-between">
                  <div className="flex justify-between items-start">
                    <span className="text-charcoal-400 group-hover:text-forest-500 font-display font-bold text-xl border border-charcoal-200 group-hover:border-forest-500 px-2 py-1 rounded-sm transition-colors">0{idx + 1}</span>
                    <ArrowUpRight className="h-6 w-6 text-charcoal-400 group-hover:text-white transition-colors" />
                  </div>
                  
                  <div>
                    <h3 className="font-display text-2xl lg:text-3xl font-bold uppercase text-charcoal-900 group-hover:text-white mb-2 transition-colors">{service.title}</h3>
                    <div className="h-1 w-8 bg-forest-500 group-hover:w-16 transition-all duration-500 mb-4"></div>
                    <p className="text-gray-500 group-hover:text-gray-300 text-sm leading-relaxed transition-colors line-clamp-3 font-medium">
                      {service.description}
                    </p>
                  </div>
                </div>
             </div>
           ))}
        </div>
      </section>

      {/* --- RETAIL TEASER (Dark Mode) --- */}
      <section className="bg-charcoal-950 text-white py-32 relative overflow-hidden border-t-4 border-forest-600">
        <div className="absolute inset-0 bg-topo opacity-10 pointer-events-none"></div>
        {/* Abstract shapes/lines */}
        <div className="absolute top-0 right-0 w-1/3 h-full border-l border-white/5 skew-x-12 transform translate-x-20"></div>
        
        <div className="max-w-[1600px] mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
          <div className="flex flex-col lg:flex-row gap-20 items-center">
             <div className="lg:w-1/2">
                <div className="inline-block border border-forest-500 bg-forest-900/50 px-4 py-1 rounded-sm mb-8 backdrop-blur-sm">
                  <span className="text-forest-400 font-bold uppercase tracking-widest text-xs">Downtown Whitefish</span>
                </div>
                <h2 className="font-display text-6xl md:text-7xl lg:text-8xl font-bold uppercase mb-8 leading-[0.9]">
                  The <span className="text-transparent text-outline">Retail</span> <br/> Experience
                </h2>
                <p className="text-xl text-gray-400 font-light mb-12 max-w-xl border-l-4 border-forest-600 pl-6">
                  Visit us at 241 Central Ave. A physical space for tangible quality. 
                  Touch the fabrics, try on the fits, and consult with our experts in person.
                </p>
                <button 
                  onClick={() => navigate('/retail')}
                  className="bg-white text-charcoal-900 px-12 py-5 rounded-sm font-display font-bold text-lg uppercase tracking-widest hover:bg-forest-500 hover:text-white transition-colors duration-300 shadow-xl"
                >
                  Explore The Shop
                </button>
             </div>
             
             <div className="lg:w-1/2 w-full relative group">
                <div className="aspect-[4/5] overflow-hidden rounded-sm relative border-4 border-white/5">
                  <div className="absolute inset-0 border-[20px] border-white/5 z-20 pointer-events-none"></div>
                  <img 
                    src="https://images.unsplash.com/photo-1556740758-90de2929450a?q=80&w=1200&auto=format&fit=crop" 
                    alt="Store Interior" 
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-1000 ease-out"
                  />
                  {/* Floating badge */}
                  <div className="absolute bottom-8 right-8 bg-forest-800 p-6 z-30 shadow-2xl max-w-xs backdrop-blur-md bg-opacity-95 border border-forest-600">
                    <div className="flex items-center gap-3 mb-2">
                       <MapPin className="text-white h-5 w-5" />
                       <span className="text-white font-bold uppercase tracking-wider text-xs">Find Us</span>
                    </div>
                    <p className="font-display text-2xl font-bold uppercase text-white leading-none">241 Central Ave</p>
                  </div>
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* --- WHY CHOOSE US (Bento Grid) --- */}
      <section className="bg-bone-100 py-32 bg-topo-dark">
        <div className="max-w-[1600px] mx-auto px-6 sm:px-8 lg:px-12">
           <div className="mb-20">
             <h2 className="font-display text-5xl md:text-7xl font-bold uppercase text-charcoal-900 leading-none">
               Why <span className="text-forest-600">Freckles?</span>
             </h2>
           </div>

           <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[minmax(300px,auto)]">
             
             {/* Feature 1 - Large */}
             <div className="md:col-span-2 bg-bone-50 p-12 border border-charcoal-200 shadow-sm flex flex-col justify-center relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-12 opacity-5 group-hover:opacity-10 transition-opacity">
                  <Mountain className="h-64 w-64 text-charcoal-900" />
                </div>
                <div className="relative z-10">
                  <h3 className="font-display text-3xl font-bold uppercase text-charcoal-900 mb-4">Same Expertise, Now Local.</h3>
                  <p className="text-gray-600 text-lg leading-relaxed max-w-2xl">
                    We bring the <span className="text-forest-700 font-bold">same capabilities as our Freckles Graphics Lafayette branch</span> to Montana. 
                    You get the backing of a large-scale operation with the personal touch of a local shop.
                  </p>
                </div>
             </div>

             {/* Feature 2 - Dark */}
             <div className="bg-charcoal-900 p-12 flex flex-col justify-between text-white group hover:bg-forest-900 transition-colors duration-500 shadow-xl relative overflow-hidden">
                <div className="absolute inset-0 bg-topo opacity-10"></div>
                <Clock className="h-12 w-12 text-forest-500 mb-6 group-hover:animate-spin-slow relative z-10" />
                <div className="relative z-10">
                  <h3 className="font-display text-2xl font-bold uppercase mb-2">Pro Production</h3>
                  <p className="text-gray-400 text-sm group-hover:text-white transition-colors">Quick turnarounds and reliable due dates you can count on.</p>
                </div>
             </div>

             {/* Feature 3 */}
             <div className="bg-bone-50 p-12 border border-charcoal-200 shadow-sm hover:border-forest-500 transition-colors">
                 <div className="text-6xl font-display font-bold text-charcoal-200 mb-6">01</div>
                 <h3 className="font-display text-2xl font-bold uppercase text-charcoal-900 mb-2">All Methods</h3>
                 <p className="text-gray-600 text-sm">Screen printing, embroidery, appliqué, laser etching, and digital printing.</p>
             </div>

             {/* Feature 4 */}
             <div className="bg-bone-50 p-12 border border-charcoal-200 shadow-sm hover:border-forest-500 transition-colors">
                 <div className="text-6xl font-display font-bold text-charcoal-200 mb-6">02</div>
                 <h3 className="font-display text-2xl font-bold uppercase text-charcoal-900 mb-2">Real Retail Store</h3>
                 <p className="text-gray-600 text-sm">Not just a warehouse. Come see us.</p>
             </div>

              {/* Image Filler */}
             <div className="md:col-span-1 bg-gray-200 relative overflow-hidden">
               <img src="https://images.unsplash.com/photo-1576871337622-98d48d1cf531?q=80&w=800&auto=format&fit=crop" className="absolute inset-0 w-full h-full object-cover filter grayscale hover:grayscale-0 transition-all duration-700 contrast-125" alt="Production" />
             </div>

           </div>
        </div>
      </section>

      {/* --- OUR TERRITORY JOURNEY (Parallax Stack) --- */}
      <section className="bg-charcoal-950 relative">
        
        {/* Intro */}
        <div className="bg-charcoal-950 py-32 px-6 sm:px-8 relative z-20">
           <div className="absolute inset-0 bg-topo opacity-20 pointer-events-none"></div>
           <div className="max-w-[1600px] mx-auto text-center relative z-10">
              <span className="text-forest-400 font-bold uppercase tracking-[0.3em] text-sm mb-6 block">Our Territory</span>
              <h2 className="font-display text-5xl md:text-7xl lg:text-9xl font-bold uppercase text-white leading-none mb-12">
                Serving The <br/><span className="text-transparent text-outline">Flathead Valley</span>
              </h2>
              <p className="text-2xl text-gray-400 font-light max-w-3xl mx-auto leading-relaxed">
                We bring full-scale printing, embroidery, and custom apparel production to the entire valley.
              </p>
           </div>
        </div>

        {/* Scroll Journey */}
        <div className="w-full">
          {FLATHEAD_LOCATIONS.map((loc, index) => (
            <div key={index} className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden group">
               {/* Background Image */}
               <img src={loc.image} alt={loc.name} className="absolute inset-0 w-full h-full object-cover transition-transform duration-[2000ms] ease-out group-hover:scale-110" />
               
               {/* Overlay */}
               <div className="absolute inset-0 bg-charcoal-950/40 transition-colors duration-500 group-hover:bg-charcoal-950/30"></div>
               
               {/* Content */}
               <div className="relative z-10 text-center">
                  <div className="text-forest-300 font-bold uppercase tracking-[0.3em] text-sm md:text-lg mb-4 opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-700 delay-100">{index + 1 < 10 ? `0${index + 1}` : index + 1} — {loc.subtitle}</div>
                  <h3 className="font-display text-[15vw] leading-none font-bold uppercase text-transparent text-outline drop-shadow-2xl transition-colors duration-700 ease-out group-hover:text-white cursor-default">
                    {loc.name}
                  </h3>
               </div>
            </div>
          ))}
        </div>

        {/* Final CTA / Industry List (Basecamp) */}
        <div className="relative z-20 bg-navy-950 py-40 px-6 sm:px-8">
           <div className="absolute inset-0 bg-topo opacity-10 pointer-events-none"></div>
           <div className="max-w-[1600px] mx-auto text-center relative z-10">
              <Anchor className="h-12 w-12 text-forest-400 mx-auto mb-8" />
              <h2 className="font-display text-5xl md:text-6xl font-bold uppercase text-white mb-12">Who We Serve</h2>
              
              <div className="flex flex-wrap justify-center gap-4 mb-20 max-w-4xl mx-auto">
                {INDUSTRIES_SERVED.map((industry, i) => (
                  <span key={i} className="px-6 py-4 border border-navy-800 bg-navy-900/50 text-white uppercase text-sm font-bold tracking-widest hover:bg-forest-600 hover:border-forest-500 transition-all cursor-default rounded-sm backdrop-blur-sm">
                    {industry}
                  </span>
                ))}
              </div>

              <div className="flex flex-col items-center">
                 <p className="text-navy-100 text-xl text-white mb-10 font-light">Ready to start your project in the Flathead?</p>
                 <button 
                  onClick={() => navigate('/quote')}
                  className="bg-white text-navy-950 px-16 py-6 font-display font-bold text-xl uppercase tracking-widest hover:bg-forest-500 hover:text-white transition-all shadow-2xl rounded-sm"
                 >
                   Start Custom Order
                 </button>
              </div>
           </div>
        </div>

      </section>
    </div>
  );
};

export default Home;