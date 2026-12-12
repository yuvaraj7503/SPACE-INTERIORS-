export const SITE_CONFIG = {
  name: "SPACE INTERIORS PRIVATE LIMITED",
  shortName: "SPACE INTERIORS",
  tagline: "Designing Spaces. Creating Experiences.",
  description:
    "SPACE INTERIORS PRIVATE LIMITED is a premier interior design and architectural studio in Tamil Nadu, crafting luxury residential interiors, commercial spaces, modular kitchens, 3D visualizations, and exterior designs.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://spaceinteriors.in",
  email: "info@spaceinteriors.in",
  phone: "+91 98765 43210",
  phoneDisplay: "+91 98765 43210",
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "919876543210",
  address: {
    street: "No. 42, Anna Salai, Teynampet",
    city: "Chennai",
    state: "Tamil Nadu",
    postalCode: "600018",
    country: "India",
  },
  branchOffice: {
    street: "18/4, Salem Main Road, Near Collectorate",
    city: "Dharmapuri",
    state: "Tamil Nadu",
    postalCode: "636701",
    country: "India",
  },
  hours: "Monday – Saturday: 9:30 AM – 7:00 PM",
  social: {
    instagram: "https://instagram.com/spaceinteriors.tn",
    facebook: "https://facebook.com/spaceinteriorstn",
    linkedin: "https://linkedin.com/company/space-interiors-private-limited",
    youtube: "https://youtube.com/@spaceinteriorstn",
    pinterest: "https://pinterest.com/spaceinteriorstn",
  },
  colors: {
    primaryBlack: "#222222",
    luxuryGold: "#C99A3B",
    white: "#FFFFFF",
    darkGrey: "#333333",
    lightGrey: "#F5F5F5",
  },
  serviceLocations: [
    "Dharmapuri",
    "Chennai",
    "Coimbatore",
    "Salem",
    "Erode",
    "Tiruppur",
    "Madurai",
    "Trichy",
    "Vellore",
    "Krishnagiri",
    "Hosur",
  ],
} as const;

export interface NavItem {
  label: string;
  href: string;
  children?: { label: string; href: string; description: string }[];
}

export const MAIN_NAVIGATION: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  {
    label: "Services",
    href: "/services",
    children: [
      {
        label: "All Services",
        href: "/services",
        description: "End-to-end turnkey interior & architectural solutions",
      },
      {
        label: "Residential Interiors",
        href: "/residential-interiors",
        description: "Bespoke homes, villas, living rooms & master suites",
      },
      {
        label: "Commercial Interiors",
        href: "/commercial-interiors",
        description: "Corporate offices, retail boutiques & hospitality",
      },
      {
        label: "Modular Kitchens",
        href: "/modular-kitchens",
        description: "Ergonomic German-grade & custom luxury kitchens",
      },
      {
        label: "3D Visualization",
        href: "/3d-visualization",
        description: "Photorealistic renders & virtual walkthroughs",
      },
      {
        label: "Exterior Design",
        href: "/exterior-design",
        description: "Contemporary elevations, facades & landscaping",
      },
    ],
  },
  { label: "Projects", href: "/projects" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
];

export function getWhatsAppUrl(message?: string): string {
  const defaultMsg =
    "Hello SPACE INTERIORS PRIVATE LIMITED, I would like to enquire about an interior design project in Tamil Nadu.";
  const encoded = encodeURIComponent(message || defaultMsg);
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encoded}`;
}
