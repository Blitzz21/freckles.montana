import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { SERVICE_DATA, FAQS } from '../constants';
import { ArrowRight, Plus, Minus, ChevronLeft, ChevronRight, CornerRightDown } from 'lucide-react';

const ServiceCarousel = ({ images, title }: { images: string[], title: string }) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentSlide((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentSlide((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  return (
    <div className="relative h-[500px] lg:h-[700px] w-full overflow-hidden group">
      {images.map((img, i) => (
        <div 
          key={i}
          className={`absolute inset-0 transition-all duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] ${i === currentSlide ? 'opacity-100 scale-100 z-10' : 'opacity-0 scale-110 z-0'}`}
        >
          <div className="absolute inset-0 bg-charcoal-900/10 group-hover:bg-transparent transition-colors duration-700"></div>
          <img src={img} alt={`${title} ${i+1}`} className="w-full h-full object-cover" />
        </div>
      ))}
      
      {images.length > 1 && (
        <div className="absolute bottom-0 right-0 z-20 flex">
          <button onClick={prevSlide} className="p-6 bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border-t border-l border-white/20 transition-colors">
            <ChevronLeft className="h-6 w-6" />
          </button>
          <button onClick={nextSlide} className="p-6 bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border-t border-l border-white/20 transition-colors">
            <ChevronRight className="h-6 w-6" />
          </button>
        </div>
      )}
    </div>
  );
};

const Services: React.FC = () => {
  const navigate = useNavigate();
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  return (
    <div className="bg-bone-100 min-h-screen">
      
      {/* Header */}
      <div className="bg-charcoal-950 text-white pt-40 pb-20 px-6 sm:px-8 lg:px-12 relative overflow-hidden">
         {/* Topo Texture */}
         <div className="absolute inset-0 bg-topo opacity-20 pointer-events-none"></div>
         <div className="max-w-[1600px] mx-auto relative z-10">
            <span className="text-forest-500 font-bold uppercase tracking-[0.2em] mb-4 block">What We Do</span>
            <h1 className="font-display font-bold text-6xl md:text-8xl lg:text-9xl uppercase md:leading-[0.8] tracking-tighter mb-12">
              Our <span className="text-transparent text-outline">Services</span>
            </h1>
            <div className="flex flex-col md:flex-row gap-8 items-start border-t border-white/10 pt-8 max-w-4xl">
              <CornerRightDown className="h-8 w-8 text-forest-500 flex-shrink-0" />
              <p className="text-xl md:text-2xl text-gray-400 font-light leading-relaxed">
                We are a full-service custom apparel decoration shop. From classic ink to modern digital tech, we have the machinery and expertise to execute your vision.
              </p>
            </div>
         </div>
      </div>

      {/* Services List */}
      <div className="flex flex-col">
        {SERVICE_DATA.map((service, index) => (
          <div key={service.id} className="min-h-screen flex flex-col relative border-b border-charcoal-200">
             
             {/* Large Background Number */}
             <div className="absolute top-0 right-0 pointer-events-none z-0 overflow-hidden opacity-[0.05] select-none">
                <span className="font-display font-bold text-[30vw] leading-none text-charcoal-900">0{index + 1}</span>
             </div>

             <div className="grid grid-cols-1 lg:grid-cols-2 h-full">
                {/* Image Col (Order varies) */}
                <div className={`${index % 2 === 1 ? 'lg:order-2' : 'lg:order-1'} relative border-r border-charcoal-200`}>
                   <div className="sticky top-24 h-full">
                      <ServiceCarousel images={service.images} title={service.title} />
                   </div>
                </div>

                {/* Text Col */}
                <div className={`p-12 lg:p-24 flex flex-col justify-center bg-bone-50 relative z-10 ${index % 2 === 1 ? 'lg:order-1' : 'lg:order-2'}`}>
                   <div className="mb-8">
                      <span className="text-forest-700 bg-forest-100 font-bold text-xs tracking-[0.2em] uppercase border border-forest-200 px-3 py-1 rounded-sm shadow-sm">
                        Method 0{index + 1}
                      </span>
                   </div>
                   
                   <h2 className="font-display text-5xl lg:text-7xl font-bold uppercase text-charcoal-900 mb-8 leading-[0.9] tracking-tight">
                     {service.title}
                   </h2>
                   
                   <p className="text-xl text-gray-600 mb-12 leading-relaxed font-light max-w-lg">
                     {service.description}
                   </p>
                   
                   <div className="space-y-6 mb-16 border-l-4 border-forest-200 pl-6">
                      <div className="text-charcoal-900 font-bold uppercase tracking-wider text-sm">Best For:</div>
                      <p className="text-gray-600">Bulk orders, Team Uniforms, Merchandise, High-Impact Branding.</p>
                   </div>

                   <button 
                    onClick={() => navigate('/quote')}
                    className="self-start group inline-flex items-center bg-charcoal-950 text-white px-10 py-5 rounded-sm font-display font-bold uppercase tracking-widest text-sm hover:bg-forest-600 transition-colors duration-300 shadow-lg"
                  >
                    Start Project <ArrowRight className="ml-3 h-4 w-4 transform group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
             </div>
          </div>
        ))}
      </div>

      {/* FAQ Section */}
      <div className="bg-charcoal-950 text-white py-32 border-t-4 border-forest-600 relative overflow-hidden">
        <div className="absolute inset-0 bg-topo opacity-10 pointer-events-none"></div>
        <div className="max-w-4xl mx-auto px-6 sm:px-8 relative z-10">
          <div className="mb-20">
             <h2 className="font-display text-5xl md:text-7xl font-bold uppercase tracking-tighter mb-6 text-center">FAQ</h2>
             <p className="text-center text-gray-400">Common questions about our process.</p>
          </div>

          <div className="space-y-4">
             {FAQS.map((faq, index) => (
               <div key={index} className="border-b border-charcoal-800 transition-colors hover:border-forest-500">
                 <button 
                   onClick={() => setOpenFaqIndex(openFaqIndex === index ? null : index)}
                   className="w-full flex items-center justify-between py-8 text-left focus:outline-none group"
                 >
                   <span className={`font-display font-bold uppercase text-xl md:text-2xl tracking-wide transition-colors ${openFaqIndex === index ? 'text-forest-400' : 'text-gray-200 group-hover:text-white'}`}>
                     {faq.question}
                   </span>
                   <div className={`transition-transform duration-300 ${openFaqIndex === index ? 'rotate-180' : 'rotate-0'}`}>
                     {openFaqIndex === index ? <Minus className="text-forest-400" /> : <Plus className="text-gray-500" />}
                   </div>
                 </button>
                 <div className={`overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] ${openFaqIndex === index ? 'max-h-96 opacity-100 pb-8' : 'max-h-0 opacity-0'}`}>
                   <p className="text-gray-400 text-lg font-light leading-relaxed max-w-2xl border-l-2 border-forest-500 pl-4">
                     {faq.answer}
                   </p>
                 </div>
               </div>
             ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Services;