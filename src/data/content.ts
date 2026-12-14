import { Project, ServiceCategory, Testimonial } from '../types';

export const CONTACT_INFO = {
  brandName: 'Aura Studio Interiors',
  tagline: 'Interior Design • Contracting • Structural Design • Fabrication • Renovation',
  phone: '+91 98200 00000',
  phoneRaw: '919820000000',
  phoneHref: 'tel:+919820000000',
  whatsappHref: 'https://wa.me/919820000000?text=Hello%20Aura%20Studio%20Interiors%2C%20I%20would%20like%20to%20discuss%20an%20interior%20design%20%2F%20contracting%20%2F%20renovation%20project.',
  whatsappMessage: 'Hello Aura Studio Interiors, I would like to discuss an interior design / contracting / renovation project.',
  address: 'Suite 402, Meridian Commercial Arcade, Station Road, Santacruz, Mumbai, Maharashtra 400054',
  area: 'Santacruz, Mumbai',
  hours: 'Monday – Saturday: 9:30 AM – 8:00 PM (Sunday by Appointment)'
};

export const TRUST_STATEMENT = "Residential • Commercial • Interior Contracting • Fabrication";

export const ABOUT_CONTENT = {
  heading: "Built on Engineering. Defined by Craftsmanship.",
  paragraph1: "At Aura Studio Interiors, we are experts in delivering comprehensive solutions in interior design, turnkey contracting, and custom architectural fabrication. Our team combines engineering excellence, innovative craftsmanship, and creative interior design to transform ideas into reality.",
  paragraph2: "Our architectural planning and structural execution services are dedicated to ensuring the strength, stability, and lasting beauty of every project we undertake. We provide detailed spatial analysis and design for residential and commercial spaces, employing modern technology and industry standards.",
  paragraph3: "Whether it's a new build, luxury renovation, or bespoke furniture suite, our team works closely with clients to develop tailored solutions that meet their specific project requirements.",
  highlights: [
    {
      title: "Engineering Excellence",
      desc: "Rigorous structural planning, load calculation, and safety compliance for residential and commercial spaces."
    },
    {
      title: "Skilled Craftsmanship",
      desc: "Precision joinery, bespoke metalwork, custom detailing, and meticulous architectural surface finishing."
    },
    {
      title: "Complete Project Solutions",
      desc: "Single-point turnkey accountability from spatial design and civil works to custom furniture and final handover."
    }
  ]
};

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: 'interior-design',
    title: 'Interior Design',
    tagline: 'Aesthetic elegance paired with functional precision for modern living.',
    description: 'Bespoke design concepts, 3D visualizations, and curated palettes that transform raw spaces into luxurious, harmonious environments tailored to your lifestyle.',
    iconName: 'Compass',
    image: '/luxury_indian_living_room.webp',
    services: [
      'Residential Interiors',
      'Commercial Interiors',
      'Kitchen & Bedroom Design',
      'Living & Dining Spaces',
      'Bathroom Design',
      'Wardrobes & Cabinetry',
      'Lighting & Décor',
      'Space Planning'
    ]
  },
  {
    id: 'contracting-renovation',
    title: 'Interior Contracting & Renovation',
    tagline: 'Turnkey site execution, civil alterations, and complete refurbishments.',
    description: 'Disciplined project management handling civil masonry, electrical setups, ceiling architectures, tiling, premium paint finishes, and structural renovations with zero hassle.',
    iconName: 'Building2',
    image: '/luxury_minimalist_kitchen.webp',
    services: [
      'Complete Interior Contracting',
      'Renovation & Refurbishment',
      'Interior Painting',
      'Flooring',
      'Doors & Windows',
      'Electrical/Lighting Coordination'
    ]
  },
  {
    id: 'structural-fabrication',
    title: 'Structural & Fabrication',
    tagline: 'Engineered metal strength, ornamental grills, and durable sliding systems.',
    description: 'Specialized structural engineering and precision iron, steel, and aluminium fabrication delivering safety doors, architectural partitions, sliding tracks, and heavy-duty frameworks.',
    iconName: 'Shield',
    image: '/grill_iron_fabrication.jpg',
    services: [
      'Structural Design',
      'Grill Fabrication',
      'Iron Fabrication & Welding',
      'Aluminium Sliding Work',
      'Custom Fabrication'
    ]
  },
  {
    id: 'custom-furniture',
    title: 'Custom Furniture',
    tagline: 'Handcrafted bespoke woodwork and metal furniture built to last.',
    description: 'Tailor-made ergonomic office workstations, modular wardrobes, TV consoles, designer coffee tables, and custom storage units crafted for flawless durability.',
    iconName: 'Layers',
    image: '/custom_furniture_fabrication.jpg',
    services: [
      'Custom Furniture',
      'Office Furniture',
      'Wardrobes',
      'Cabinets',
      'Bespoke Furniture Solutions'
    ]
  }
];

export const WHY_CHOOSE_US = [
  {
    title: 'End-to-End Solutions',
    desc: 'From design and planning to execution and finishing.'
  },
  {
    title: 'Attention to Detail',
    desc: 'Thoughtful design and careful workmanship throughout the project.'
  },
  {
    title: 'Engineering Expertise',
    desc: 'Structural solutions focused on strength, stability and safety.'
  },
  {
    title: 'Custom Craftsmanship',
    desc: 'Furniture, fabrication and interior elements tailored to the space.'
  },
  {
    title: 'Responsive Service',
    desc: 'Professional communication and prompt follow-up throughout the project.'
  }
];

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Consultation',
    desc: 'Tell us about your space, requirements and budget.'
  },
  {
    step: '02',
    title: 'Site Assessment',
    desc: 'Understand the space, measurements and project requirements.'
  },
  {
    step: '03',
    title: 'Design & Planning',
    desc: 'Develop the design and execution plan.'
  },
  {
    step: '04',
    title: 'Execution',
    desc: 'Our team handles the required interior, contracting and fabrication work.'
  },
  {
    step: '05',
    title: 'Final Handover',
    desc: 'Complete the finishing touches and deliver the finished space.'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't-rohan',
    clientName: 'Rohan Deshmukh',
    role: 'Homeowner',
    location: 'Santacruz West, Mumbai',
    quote: "We are thrilled with the complete turnkey interior design and bespoke woodwork crafted by Aura Studio Interiors for our apartment. The space planning, warm material palette, and attention to finishing details truly elevated our home!",
    projectType: 'Turnkey Residence',
    rating: 5
  },
  {
    id: 't-priya',
    clientName: 'Priya Nair',
    role: 'Flat Owner',
    location: 'Santacruz East, Mumbai',
    quote: "Aura Studio Interiors delivered beyond our expectations. From layout optimization and layered lighting design to custom modular wardrobes and kitchen cabinetry, the team guided us thoughtfully at every stage and completed everything right on schedule.",
    projectType: 'Full Apartment Design',
    rating: 5
  },
  {
    id: 't-siddharth',
    clientName: 'Siddharth Mehta',
    role: 'Managing Partner',
    location: 'Mumbai',
    quote: "We partnered with Aura Studio Interiors for our new commercial studio and workspace. Their architectural detailing, acoustic glass partitioning, and custom conference furniture created an inspiring environment for both our team and visiting clients.",
    projectType: 'Commercial Workspace',
    rating: 5
  },
  {
    id: 't-ananya',
    clientName: 'Ananya Kulkarni',
    role: 'Residential Client',
    location: 'Mumbai',
    quote: "We got a complete home renovation and custom furniture suite done. The design sensibility, site supervision, and communication were consistently prompt and professional. Would gladly recommend them to anyone in Mumbai.",
    projectType: 'Home Renovation',
    rating: 5
  }
];

export const PROJECTS: Project[] = [
  {
    id: 'proj-res-1',
    title: 'The Contemporary Family Salon',
    category: 'residential',
    categoryLabel: 'Residential Interiors',
    location: 'Santacruz East, Mumbai',
    image: '/luxury_indian_living_room.webp',
    description: 'Complete turnkey residential living and dining transformation featuring bespoke wall paneling, Italian marble flooring, and layered warm indirect ambient lighting.',
    specs: ['Custom Wall Paneling & Inlays', 'Ambient Architectural Lighting', 'Concealed Acoustic False Ceiling', 'Integrated Dining & Lounge Layout'],
    dimensions: '1,250 sq.ft living lounge',
    clientType: 'Private Residence',
    featured: true
  },
  {
    id: 'proj-comm-1',
    title: 'Executive Corporate Office & Boardroom',
    category: 'commercial',
    categoryLabel: 'Commercial Interiors',
    location: 'BKC / Santacruz, Mumbai',
    image: '/modern_office_interior.jpg',
    description: 'Modern executive office space interior featuring acoustic glass partitions, custom minimalist conference tables, ergonomic workstations, and integrated smart electrical routing.',
    specs: ['Acoustic Metal & Glass Partitions', 'Custom Conference & Executive Desks', 'Concealed Cable Routing Systems', 'Low-Glare Architectural Lighting'],
    dimensions: '2,400 sq.ft commercial office',
    clientType: 'Corporate Office Fitout',
    featured: true
  },
  {
    id: 'proj-furn-1',
    title: 'Bespoke Office Furniture & Joinery',
    category: 'furniture',
    categoryLabel: 'Furniture',
    location: 'Bandra-Santacruz Corridor, Mumbai',
    image: '/custom_furniture_fabrication.jpg',
    description: 'Handcrafted custom office and residential furniture including bespoke accent tables, ergonomic executive desks, and floor-to-ceiling modular wardrobe joinery.',
    specs: ['Precision Metal & Wood Accents', 'Precision Soft-Close Cabinetry', 'Durable Scratch-Resistant Surfaces', 'Custom Hardware Accents'],
    dimensions: 'Custom furniture suite',
    clientType: 'Commercial & Home Furnishing',
    featured: true
  },
  {
    id: 'proj-fab-1',
    title: 'Architectural Safety Grills & Iron Fabrication',
    category: 'fabrication',
    categoryLabel: 'Fabrication',
    location: 'Santacruz & Khar, Mumbai',
    image: '/grill_iron_fabrication.jpg',
    description: 'Heavy-duty safety grills, custom laser-cut iron safety doors, precision welded window railings, and smooth aluminium sliding window channels for maximum security and aesthetic appeal.',
    specs: ['Anti-Corrosive Primer & Powder Coating', 'Precision Arc & TIG Welding', 'Heavy-Gauge Structural Ironwork', 'Aluminium Track Sliding Windows'],
    dimensions: 'Bespoke structural fabrication',
    clientType: 'Security & Structural Upgrade',
    featured: true
  },
  {
    id: 'proj-renov-1',
    title: 'Complete 3BHK Apartment Renovation',
    category: 'renovation',
    categoryLabel: 'Renovation',
    location: 'Santacruz East, Mumbai',
    image: '/japandi_bedroom_serene.webp',
    description: 'Comprehensive flat refurbishment including wall repainting, bedroom wardrobe addition, safety and main door revamp, and upgraded electrical distribution.',
    specs: ['Full Surface Prep & Premium Emulsion', 'Built-in Wall Wardrobe System', 'Main & Safety Door Enhancement', 'Civil Repairs & Floor Alignment'],
    dimensions: '980 sq.ft residential flat',
    clientType: 'Turnkey Flat Refurbishment',
    featured: false
  },
  {
    id: 'proj-kit-1',
    title: 'Modern Modular Chef Kitchen & Storage',
    category: 'residential',
    categoryLabel: 'Residential Interiors',
    location: 'Santacruz West, Mumbai',
    image: '/luxury_minimalist_kitchen.webp',
    description: 'High-functionality modular kitchen designed with waterproof marine ply, soft-close Blum hardware, quartz stone countertops, and organized spice and appliance pull-outs.',
    specs: ['BWP Grade Marine Plywood', 'Quartz Seamless Countertop', 'Soft-Close Tandem Box Drawers', 'Modular Tall Units & Overhead Vitrines'],
    dimensions: '320 sq.ft kitchen',
    clientType: 'Residential Duplex',
    featured: false
  },
  {
    id: 'proj-furn-2',
    title: 'Custom Iron Teapoy & Living Accents',
    category: 'furniture',
    categoryLabel: 'Furniture',
    location: 'Mumbai Suburbs',
    image: '/custom_iron_teapoy.jpg',
    description: 'Sleek custom iron-fabricated coffee table with durable matte protective coating and wood-and-marble top, built for contemporary living spaces.',
    specs: ['Heavy-Duty Solid Iron Framework', 'Seamless Mitered Corner Welds', 'Matte Architectural Coating', 'Custom Sizing & Proportioning'],
    dimensions: 'Custom Living Room Feature',
    clientType: 'Custom Furniture Commission',
    featured: false
  },
  {
    id: 'proj-fab-2',
    title: 'Structural Steel & Aluminium Sliding Systems',
    category: 'fabrication',
    categoryLabel: 'Fabrication',
    location: 'Santacruz East, Mumbai',
    image: '/structural_steel_aluminium_sliding.jpg',
    description: 'Robust aluminium sliding window frames and structural iron brackets engineered for monsoon weatherproofing and effortless glide performance.',
    specs: ['Anodized Aluminium Sliding Sections', 'Heavy-Duty Ball Bearing Rollers', 'EPDM Weather-Sealing Gaskets', 'Structural Steel Anchor Brackets'],
    dimensions: 'Full Window & Balcony Enclosure',
    clientType: 'Structural & Fabrication Work',
    featured: false
  }
];
