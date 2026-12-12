export interface ServiceSummary {
  slug: string;
  href: string;
  title: string;
  shortTitle: string;
  tagline: string;
  description: string;
  image: string;
  imageAlt: string;
  features: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category:
    | "Residential"
    | "Commercial"
    | "Modular Kitchen"
    | "3D Visualization"
    | "Exterior";
  location: string;
  area: string;
  year: string;
  image: string;
  imageAlt: string;
  summary: string;
  highlights: string[];
}

export interface GalleryItem {
  id: string;
  title: string;
  category:
    | "Living Rooms"
    | "Bedrooms"
    | "Modular Kitchens"
    | "Commercial"
    | "Exterior"
    | "3D & Details";
  location: string;
  image: string;
  imageAlt: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  location: string;
  projectType: string;
  quote: string;
}

export const SERVICES_DATA: ServiceSummary[] = [
  {
    slug: "residential-interiors",
    href: "/residential-interiors",
    title: "Residential Interiors",
    shortTitle: "Residential",
    tagline: "Bespoke luxury homes tailored to your family's lifestyle",
    description:
      "From serene villas in Coimbatore and Chennai to modern residences in Dharmapuri and Salem, we craft timeless living rooms, master suites, dining spaces, and pooja rooms with enduring materials.",
    image: "/images/luxury-bedroom.jpg",
    imageAlt:
      "Luxury modern master bedroom designed by SPACE INTERIORS PRIVATE LIMITED in Tamil Nadu",
    features: [
      "Custom Living & Dining Concepts",
      "Master & Guest Bedroom Suites",
      "Bespoke Wardrobes & Storage",
      "False Ceiling & Architectural Lighting",
    ],
  },
  {
    slug: "commercial-interiors",
    href: "/commercial-interiors",
    title: "Commercial Interiors",
    shortTitle: "Commercial",
    tagline: "High-impact workspaces & retail environments that elevate brands",
    description:
      "We design corporate headquarters, executive offices, showrooms, clinics, and hospitality lounges across Tamil Nadu that balance brand authority, acoustics, and everyday productivity.",
    image: "/images/commercial-office.jpg",
    imageAlt:
      "Contemporary corporate office reception interior by SPACE INTERIORS PRIVATE LIMITED",
    features: [
      "Corporate Offices & Boardrooms",
      "Retail Showrooms & Flagship Stores",
      "Acoustic & Ergonomic Planning",
      "Turnkey MEP & Lighting Execution",
    ],
  },
  {
    slug: "modular-kitchens",
    href: "/modular-kitchens",
    title: "Modular Kitchens",
    shortTitle: "Modular Kitchens",
    tagline: "Precision-engineered kitchens built for Indian culinary mastery",
    description:
      "Combine moisture-resistant marine ply, German soft-close hardware, quartz or Italian marble counters, and smart corner storage in L-shaped, U-shaped, parallel, and island layouts.",
    image: "/images/modular-kitchen.jpg",
    imageAlt:
      "Modern matte charcoal and gold modular kitchen with marble island by SPACE INTERIORS",
    features: [
      "BWP Marine Ply & HDHMR Carcasses",
      "Soft-Close Hettich & Blum Hardware",
      "Island, Parallel, L & U-Shaped Layouts",
      "Integrated Appliances & Tall Units",
    ],
  },
  {
    slug: "3d-visualization",
    href: "/3d-visualization",
    title: "3D Visualization",
    shortTitle: "3D Visualization",
    tagline: "Experience every texture, light, and proportion before execution",
    description:
      "Our photorealistic 3D interior renders, daylight simulations, and virtual walkthroughs eliminate guesswork so you can approve finishes, furniture, and lighting with complete confidence.",
    image: "/images/3d-visualization.jpg",
    imageAlt:
      "Photorealistic 3D architectural interior visualization render by SPACE INTERIORS",
    features: [
      "4K Photorealistic Interior Renders",
      "360° Virtual Room Walkthroughs",
      "Material & Lighting Mood Boards",
      "Accurate Millwork Shop Drawings",
    ],
  },
  {
    slug: "exterior-design",
    href: "/exterior-design",
    title: "Exterior Design",
    shortTitle: "Exterior Design",
    tagline: "Architectural elevations & facades with unmistakable presence",
    description:
      "We conceptualize modern residential and commercial building elevations, climate-responsive louvers, compound walls, facade lighting, and landscaped courtyards suited to Tamil Nadu's climate.",
    image: "/images/exterior-design.jpg",
    imageAlt:
      "Contemporary luxury villa exterior facade and architectural lighting in Tamil Nadu",
    features: [
      "Contemporary Facade & Elevation Design",
      "Weather-Resistant Cladding & Louvers",
      "Architectural Exterior Lighting",
      "Courtyard & Landscape Integration",
    ],
  },
  {
    slug: "turnkey-execution",
    href: "/projects",
    title: "Turnkey Execution",
    shortTitle: "Turnkey Projects",
    tagline: "Single-point accountability from bare shell to final handover",
    description:
      "We manage civil modifications, electrical & plumbing, false ceilings, bespoke joinery, painting, and final styling under one dedicated project manager—delivered on schedule across Tamil Nadu.",
    image: "/images/interior-details.jpg",
    imageAlt:
      "Bespoke turnkey interior joinery and luxury brass detailing by SPACE INTERIORS",
    features: [
      "Civil, Electrical & False Ceiling Works",
      "Factory-Finished Bespoke Millwork",
      "Dedicated Site Engineer & Weekly Audits",
      "10-Year Structural Quality Warranty",
    ],
  },
];

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: "chennai-boeing-villa",
    title: "The Aurum Residence, Boat Club Road",
    category: "Residential",
    location: "Chennai, Tamil Nadu",
    area: "4,800 sq.ft.",
    year: "2025",
    image: "/images/after-room.jpg",
    imageAlt: "Luxury minimalist living room in Chennai villa by SPACE INTERIORS",
    summary:
      "A serene, light-filled 4BHK villa featuring Italian Statuario flooring, custom brass-inlaid panelling, and bespoke walnut joinery.",
    highlights: [
      "Double-height living room with custom gold chandelier",
      "Acoustic home theatre & private study",
      "Turnkey completion in 110 days",
    ],
  },
  {
    id: "coimbatore-executive-hq",
    title: "Vanguard Tech Corporate Hub",
    category: "Commercial",
    location: "Coimbatore, Tamil Nadu",
    area: "7,200 sq.ft.",
    year: "2025",
    image: "/images/boutique-showroom.jpg",
    imageAlt: "Commercial luxury showroom and executive lounge in Coimbatore by SPACE INTERIORS",
    summary:
      "An executive headquarters with acoustic slatted walls, frameless glass boardrooms, and warm hospitality-inspired reception zones.",
    highlights: [
      "60-seat agile workstation floor",
      "Sound-insulated executive conference suite",
      "Biophilic break-out lounge",
    ],
  },
  {
    id: "dharmapuri-island-kitchen",
    title: "Saffron & Charcoal Culinary Studio",
    category: "Modular Kitchen",
    location: "Dharmapuri, Tamil Nadu",
    area: "420 sq.ft.",
    year: "2025",
    image: "/images/modular-kitchen.jpg",
    imageAlt: "Modular island kitchen in Dharmapuri residence by SPACE INTERIORS",
    summary:
      "A matte-charcoal and brushed-gold modular island kitchen paired with a concealed wet-kitchen utility zone for effortless entertaining.",
    highlights: [
      "Waterproof BWP marine ply with anti-fingerprint acrylic",
      "Full-height pantry pull-out & built-in oven tower",
      "Quartz waterfall island with 4-seater breakfast bar",
    ],
  },
  {
    id: "salem-master-suite",
    title: "Yercaud Foothills Luxury Villa",
    category: "Residential",
    location: "Salem, Tamil Nadu",
    area: "3,600 sq.ft.",
    year: "2024",
    image: "/images/wardrobe-bedroom.jpg",
    imageAlt: "Luxury bedroom and fluted glass wardrobe suite in Salem villa by SPACE INTERIORS",
    summary:
      "Warm timber fluting, upholstered charcoal headboards, and layered cove lighting designed for restful luxury living.",
    highlights: [
      "Walk-in wardrobe with sensor-lit glass shutters",
      "Bespoke dining suite for eight",
      "Custom brass hardware throughout",
    ],
  },
  {
    id: "hosur-duplex-3d",
    title: "Aurelia Duplex — 3D Concept to Reality",
    category: "3D Visualization",
    location: "Hosur, Tamil Nadu",
    area: "3,100 sq.ft.",
    year: "2025",
    image: "/images/3d-visualization.jpg",
    imageAlt: "3D architectural interior visualization for Hosur duplex",
    summary:
      "Complete 4K photorealistic 3D interior visualization and lighting simulation delivered prior to civil and millwork execution.",
    highlights: [
      "18 high-resolution 3D camera angles",
      "Day & evening lighting simulation",
      "100% material match during site execution",
    ],
  },
  {
    id: "madurai-heritage-exterior",
    title: "The Courtyard Pavilion Elevation",
    category: "Exterior",
    location: "Madurai, Tamil Nadu",
    area: "5,400 sq.ft.",
    year: "2024",
    image: "/images/exterior-design.jpg",
    imageAlt: "Contemporary villa exterior elevation in Madurai by SPACE INTERIORS",
    summary:
      "A climate-smart modern exterior featuring cantilevered sun-breakers, natural stone cladding, and warm architectural facade lighting.",
    highlights: [
      "Heat-reducing exterior louvre screen",
      "Custom MS & glass balcony railings",
      "Integrated landscape & pathway illumination",
    ],
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "g1",
    title: "Minimalist Grand Living Hall",
    category: "Living Rooms",
    location: "Chennai",
    image: "/images/hero-living.jpg",
    imageAlt: "Luxury minimalist living room interior in Chennai",
  },
  {
    id: "g2",
    title: "Formal Eight-Seater Marble Dining",
    category: "Living Rooms",
    location: "Coimbatore",
    image: "/images/luxury-dining.jpg",
    imageAlt: "Modern luxury dining room with marble table and gold chandelier",
  },
  {
    id: "g3",
    title: "Fluted Timber Master Suite",
    category: "Bedrooms",
    location: "Salem",
    image: "/images/luxury-bedroom.jpg",
    imageAlt: "Modern luxury master bedroom with fluted wall and gold pendants",
  },
  {
    id: "g4",
    title: "Fluted Glass Sliding Wardrobe Suite",
    category: "Bedrooms",
    location: "Erode",
    image: "/images/wardrobe-bedroom.jpg",
    imageAlt: "Luxury bedroom with charcoal fluted glass wardrobe and gold handles",
  },
  {
    id: "g5",
    title: "Charcoal & Gold Island Kitchen",
    category: "Modular Kitchens",
    location: "Dharmapuri",
    image: "/images/modular-kitchen.jpg",
    imageAlt: "Contemporary charcoal modular kitchen with marble island",
  },
  {
    id: "g6",
    title: "Executive Reception & Lounge",
    category: "Commercial",
    location: "Coimbatore",
    image: "/images/commercial-office.jpg",
    imageAlt: "Luxury corporate office reception interior",
  },
  {
    id: "g7",
    title: "Luxury Retail & Design Showroom",
    category: "Commercial",
    location: "Chennai",
    image: "/images/boutique-showroom.jpg",
    imageAlt: "Modern luxury retail showroom with charcoal shelving and gold LED lighting",
  },
  {
    id: "g8",
    title: "Double-Height Staircase 3D Render",
    category: "3D & Details",
    location: "Hosur",
    image: "/images/3d-visualization.jpg",
    imageAlt: "3D visualization of double-height luxury living and staircase",
  },
  {
    id: "g9",
    title: "Contemporary Villa Facade at Dusk",
    category: "Exterior",
    location: "Madurai",
    image: "/images/exterior-design.jpg",
    imageAlt: "Modern luxury villa exterior facade at dusk",
  },
  {
    id: "g10",
    title: "Bespoke Brass & Fluted Joinery",
    category: "3D & Details",
    location: "Trichy",
    image: "/images/interior-details.jpg",
    imageAlt: "Close-up of bespoke luxury interior cabinetry and brass hardware",
  },
];

export const DESIGN_PROCESS = [
  {
    step: "01",
    title: "Discovery & Site Consultation",
    description:
      "We visit your property anywhere in Tamil Nadu, understand your lifestyle or business goals, take laser-accurate measurements, and align on budget and timeline.",
  },
  {
    step: "02",
    title: "Concept & 3D Visualization",
    description:
      "Our designers craft space-planned 2D layouts, curated material palettes, and photorealistic 3D renders so you can preview every room before work begins.",
  },
  {
    step: "03",
    title: "Precision Factory Production",
    description:
      "Modular cabinetry, wardrobes, and custom joinery are engineered in our precision facility using certified boards, edge-banding, and German hardware.",
  },
  {
    step: "04",
    title: "Turnkey Execution & Handover",
    description:
      "Dedicated project managers oversee civil, electrical, false ceiling, painting, and installation with multi-stage quality audits and on-time handover.",
  },
];

export const WHY_CHOOSE_US = [
  {
    title: "Transparent Turnkey Pricing",
    description:
      "Detailed, itemized BOQs with zero hidden escalations—what we quote is what you invest.",
  },
  {
    title: "Pan-Tamil Nadu Execution",
    description:
      "Dedicated design and site teams serving Dharmapuri, Chennai, Coimbatore, Salem, Hosur, and beyond.",
  },
  {
    title: "10-Year Structural Warranty",
    description:
      "We build with BWP marine-grade plywood, HDHMR, and certified European hardware backed by warranty.",
  },
  {
    title: "On-Time Delivery Guarantee",
    description:
      "Milestone-tracked project schedules ensuring your home or office is handed over on the promised date.",
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "t1",
    name: "Aravindhan Sundaram",
    role: "Homeowner, 4BHK Villa",
    location: "Dharmapuri",
    projectType: "Full Home & Modular Kitchen",
    quote:
      "SPACE INTERIORS transformed our bare concrete house in Dharmapuri into a warm, timeless luxury home. The 3D renders matched the final execution down to the brass profiles.",
  },
  {
    id: "t2",
    name: "Priya Narayanan",
    role: "Managing Director, Tech Firm",
    location: "Chennai",
    projectType: "Commercial Office Interior",
    quote:
      "Our Chennai office needed a balance of executive gravitas and everyday comfort. Their team delivered acoustic boardrooms and a stunning reception well ahead of our launch.",
  },
  {
    id: "t3",
    name: "Karthikeyan Balasubramanian",
    role: "Industrialist & Villa Owner",
    location: "Coimbatore",
    projectType: "Residential & Exterior Design",
    quote:
      "From the contemporary exterior elevation to the Italian marble dining room and modular kitchen, every detail reflects refined taste and impeccable craftsmanship.",
  },
];

export const LOCATION_COVERAGE = [
  {
    city: "Chennai",
    note: "Luxury apartments, ECR & Boat Club villas, and corporate headquarters.",
  },
  {
    city: "Dharmapuri",
    note: "Turnkey independent homes, modular kitchens, and commercial showrooms.",
  },
  {
    city: "Coimbatore",
    note: "Contemporary residences, executive offices, and industrial-grade workspaces.",
  },
  {
    city: "Salem",
    note: "Custom villas, retail interiors, and architectural facade renovations.",
  },
  {
    city: "Hosur & Krishnagiri",
    note: "Modern gated-community villas, duplexes, and corporate offices.",
  },
  {
    city: "Erode & Tiruppur",
    note: "Textile corporate offices, showrooms, and bespoke family residences.",
  },
  {
    city: "Madurai & Trichy",
    note: "Climate-responsive luxury homes, clinics, and hospitality spaces.",
  },
  {
    city: "Vellore",
    note: "Turnkey residential interiors, modular kitchens, and institutional spaces.",
  },
];
