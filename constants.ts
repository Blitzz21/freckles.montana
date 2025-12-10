import { NavItem, ServiceItem } from './types';

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', path: '/' },
  { label: 'Services', path: '/services' },
  { label: 'Retail Store', path: '/retail' },
];

export const SERVICE_DATA: ServiceItem[] = [
  {
    id: 'screen-printing',
    title: 'Screen Printing',
    description: 'The industry standard for bulk apparel. We use premium plastisol and water-based inks to create vibrant, long-lasting prints perfect for merchandise, uniforms, and events.',
    images: [
      'https://images.unsplash.com/photo-1620392949747-d5111979b007?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1604176354204-9268737828e4?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1503342394128-c104d54dba01?q=80&w=1200&auto=format&fit=crop'
    ],
  },
  {
    id: 'embroidery',
    title: 'Embroidery',
    description: 'Classic, durable, and professional. Our multi-head embroidery machines deliver tight stitching and dimensional depth, ideal for hats, polos, jackets, and heavy-duty workwear.',
    images: [
      'https://images.unsplash.com/photo-1618336753974-aae8e04506aa?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1594639962294-b2518fa1c471?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1516762689617-e1cffcef479d?q=80&w=1200&auto=format&fit=crop'
    ],
  },
  {
    id: 'applique',
    title: 'Appliqué',
    description: 'A vintage technique where fabric is stitched onto the garment. This creates a high-end, textured look that stands out from standard printing methods.',
    images: [
      'https://images.unsplash.com/photo-1548883354-94bcfe321cbb?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1544441893-675973e31985?q=80&w=1200&auto=format&fit=crop'
    ],
  },
  {
    id: 'polaris-dtg',
    title: 'Polaris DTG',
    description: 'Next-generation Direct-to-Garment technology. Perfect for full-color photorealistic designs, complex gradients, and smaller batch orders with soft-hand feel.',
    images: [
      'https://images.unsplash.com/photo-1565538810643-b5bdb714032a?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=1200&auto=format&fit=crop'
    ],
  },
  {
    id: 'leather-patches',
    title: 'Leather Patches',
    description: 'Rugged and refined. Genuine or vegan leather patches laser-etched and heat-pressed or stitched. The ultimate branding choice for beanies and trucker hats.',
    images: [
      'https://images.unsplash.com/photo-1605647540924-852290f6b0d5?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1501127122786-0e03801f6aa3?q=80&w=1200&auto=format&fit=crop'
    ],
  },
  {
    id: 'uv-patches',
    title: 'UV Silicone Patches',
    description: 'Modern, raised 3D patches that are weather-resistant and incredibly sharp. These offer a technical look perfect for outdoor gear and performance wear.',
    images: [
      'https://images.unsplash.com/photo-1551488852-d81d45143d22?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1200&auto=format&fit=crop'
    ],
  },
  {
    id: 'heat-transfers',
    title: 'Heat Transfers',
    description: 'Versatile application for difficult-to-print placements or performance fabrics. We use high-quality transfers that stretch and move with the garment.',
    images: [
      'https://images.unsplash.com/photo-1582042835948-43d57d779f32?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1562157873-818bc0726f68?q=80&w=1200&auto=format&fit=crop'
    ],
  },
  {
    id: 'custom-hats',
    title: 'Custom Hats',
    description: 'From the iconic Richardson 112 to custom knits. We are the Flathead Valley\'s headwear experts, offering embroidery, patches, and custom sourcing.',
    images: [
      'https://images.unsplash.com/photo-1575428652377-a2d80e2277fc?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1521369909029-2afed882baee?q=80&w=1200&auto=format&fit=crop'
    ],
  },
];

export const LOCATIONS_SERVED = [
  'Whitefish',
  'Kalispell',
  'Columbia Falls',
  'Bigfork',
  'Lakeside',
  'West Glacier'
];

export const INDUSTRIES_SERVED = [
  'Construction & Trades',
  'Hospitality & Restaurants',
  'Schools & Sports Teams',
  'Outdoor Guides & Outfitters',
  'Corporate Events',
  'Retail Brands'
];

export const CONTACT_EMAILS = {
  mike: 'mike@freckles.graphics',
  gerry: 'gerry@freckles.graphics'
};

export const FAQS = [
  { 
    question: "What is your minimum order quantity?", 
    answer: "For screen printing, our minimum is 24 pieces. Embroidery minimums start at 12 pieces. Direct-to-Garment (DTG) has no minimum, making it perfect for samples or one-offs." 
  },
  { 
    question: "What is your standard turnaround time?", 
    answer: "Our standard turnaround is 10-14 business days from artwork approval and payment. Rush services are available for an additional fee depending on our current production schedule." 
  },
  { 
    question: "Can I bring my own garments?", 
    answer: "Yes, but we must verify the fabric content first to ensure printability. Please note that we cannot replace customer-supplied garments if a production error occurs, though we take every precaution." 
  },
  { 
    question: "Do you offer design services?", 
    answer: "Absolutely. We have an in-house design team that can help bring your concept to life, vectorize sketches, or refine your existing logo for the best print results." 
  },
  {
    question: "Do you ship outside of the Flathead Valley?",
    answer: "Yes, while we focus on our local community in Whitefish and Kalispell, we ship nationwide using UPS and FedEx."
  }
];