export type Project = {
  id: string;
  title: string;
  slug: string;
  client: string;
  location: string;
  year: string;
  description: string;
  category: string;
  industry: string;
  coverImage: string;
  galleryImages: string[];
  services: string[];
  featured: boolean;
};

export const MOCK_PROJECTS: Project[] = [
  {
    id: "1",
    title: "Alalila Coastal Resort Architectural Signage",
    slug: "lux-grand-baie-signage",
    client: "Alalila Trou aux Biches",
    location: "Trou aux Biches, Mauritius",
    year: "2023",
    description: "Precision-cut architectural stone wall lettering, coastal resort entrance monument signage, and bespoke wayfinding totems engineered for Alalila Trou aux Biches.",
    category: "Signage",
    industry: "Hospitality",
    coverImage: "/images/AGIGRAPHIX_WEBSITE_ASSETS/01_SIGNAGE/Cut_Out_Letters/signage-cut-out-letters-005.webp",
    galleryImages: [
      "/images/AGIGRAPHIX_WEBSITE_ASSETS/01_SIGNAGE/Non_Luminous/signage-non-luminous-005.webp",
      "/images/AGIGRAPHIX_WEBSITE_ASSETS/01_SIGNAGE/Luminous/signage-luminous-015.webp",
      "/images/AGIGRAPHIX_WEBSITE_ASSETS/01_SIGNAGE/Non_Luminous/signage-non-luminous-008.webp"
    ],
    services: ["Architectural Cut-Out Letters", "Resort Stone Wall Signage", "Wayfinding & Entrance Totems"],
    featured: true
  },
  {
    id: "2",
    title: "AVIS Airport Counter & Illuminated Bulkhead",
    slug: "tribeca-mall-retail",
    client: "AVIS Car Rental",
    location: "SSR International Airport, Mauritius",
    year: "2024",
    description: "High-impact illuminated red bulkhead and customer reception counter branding for AVIS car rental at SSR International Airport.",
    category: "Printing",
    industry: "Retail",
    coverImage: "/images/AGIGRAPHIX_WEBSITE_ASSETS/01_SIGNAGE/Luminous/signage-luminous-011.webp",
    galleryImages: [
      "/images/AGIGRAPHIX_WEBSITE_ASSETS/04_EVENTS_EXHIBITIONS/Booths/events-booth-004.webp",
      "/images/AGIGRAPHIX_WEBSITE_ASSETS/03_DISPLAYS_FURNITURE/Reception_Desks/display-reception-desk-004.webp",
      "/images/AGIGRAPHIX_WEBSITE_ASSETS/01_SIGNAGE/Luminous/signage-luminous-014.webp"
    ],
    services: ["Illuminated Airport Counter Bulkhead", "Branded Customer Desk", "Retail Wayfinding"],
    featured: true
  },
  {
    id: "3",
    title: "Rogers Capital Corporate HQ Facade & Rooftop Signage",
    slug: "mcb-corporate-hq",
    client: "Rogers Capital",
    location: "Port Louis & Ebene, Mauritius",
    year: "2023",
    description: "Massive building facade architectural cladding and high-level corporate rooftop signage engineered for Rogers Capital headquarters in Port Louis.",
    category: "Displays",
    industry: "Corporate",
    coverImage: "/images/AGIGRAPHIX_WEBSITE_ASSETS/01_SIGNAGE/Non_Luminous/signage-non-luminous-029.webp",
    galleryImages: [
      "/images/AGIGRAPHIX_WEBSITE_ASSETS/01_SIGNAGE/Luminous/signage-luminous-008.webp",
      "/images/AGIGRAPHIX_WEBSITE_ASSETS/01_SIGNAGE/Cut_Out_Letters/signage-cut-out-letters-010.webp",
      "/images/AGIGRAPHIX_WEBSITE_ASSETS/02_LARGE_FORMAT_PRINTING/Wall_Cladding_Sticker_Application/large-format-wall-cladding-008.webp"
    ],
    services: ["Building Facade Cladding", "Corporate 3D Letters", "Executive Reception Displays"],
    featured: true
  },
  {
    id: "4",
    title: "Sanex Brand Activation & Stage Backdrop",
    slug: "tech-conference-exhibition",
    client: "Sanex",
    location: "SVICC, Mauritius",
    year: "2024",
    description: "Seamless large-scale curved blue branded backdrop wall, stage media graphics, and activation pop-up fabrication engineered for Sanex brand activations.",
    category: "Events",
    industry: "Events",
    coverImage: "/images/AGIGRAPHIX_WEBSITE_ASSETS/04_EVENTS_EXHIBITIONS/Backdrops/events-backdrop-006.webp",
    galleryImages: [
      "/images/AGIGRAPHIX_WEBSITE_ASSETS/04_EVENTS_EXHIBITIONS/Backdrops/events-backdrop-001.webp",
      "/images/AGIGRAPHIX_WEBSITE_ASSETS/02_LARGE_FORMAT_PRINTING/Roll_Up_Banners/large-format-roll-up-002.webp",
      "/images/AGIGRAPHIX_WEBSITE_ASSETS/04_EVENTS_EXHIBITIONS/Backdrops/events-backdrop-012.webp"
    ],
    services: ["Curved Media Backdrop Wall", "Stage Lighting & Graphics", "Event Brand Activation"],
    featured: true
  },
  {
    id: "5",
    title: "ABC Centre Illuminated Totem Pylon Signage",
    slug: "automotive-showroom-branding",
    client: "ABC Group",
    location: "Port Louis, Mauritius",
    year: "2024",
    description: "Freestanding double-sided illuminated roadside totem pylon and architectural entrance signage with internal LED illumination for ABC Centre.",
    category: "Signage",
    industry: "Retail",
    coverImage: "/images/AGIGRAPHIX_WEBSITE_ASSETS/01_SIGNAGE/Luminous/signage-luminous-017.webp",
    galleryImages: [
      "/images/AGIGRAPHIX_WEBSITE_ASSETS/01_SIGNAGE/Luminous/signage-luminous-023.webp",
      "/images/AGIGRAPHIX_WEBSITE_ASSETS/01_SIGNAGE/Luminous/signage-luminous-026.webp",
      "/images/AGIGRAPHIX_WEBSITE_ASSETS/01_SIGNAGE/Luminous/signage-luminous-027.webp"
    ],
    services: ["Illuminated Pylon Sign", "Roadside Totem", "Architectural Signage"],
    featured: false
  },
  {
    id: "6",
    title: "Curved Glowing Event Backdrop & Photo Lounge",
    slug: "utmb-sports-events",
    client: "Experiential Event Activations",
    location: "Bel Ombre, Mauritius",
    year: "2024",
    description: "Bespoke curved glowing oval event backdrop and photo booth with integrated warm ambient illumination for high-profile evening celebrations.",
    category: "Events",
    industry: "Events",
    coverImage: "/images/AGIGRAPHIX_WEBSITE_ASSETS/04_EVENTS_EXHIBITIONS/Backdrops/events-backdrop-014.webp",
    galleryImages: [
      "/images/AGIGRAPHIX_WEBSITE_ASSETS/04_EVENTS_EXHIBITIONS/Backdrops/events-backdrop-003.webp",
      "/images/AGIGRAPHIX_WEBSITE_ASSETS/04_EVENTS_EXHIBITIONS/3D_Letters_PVC_Acrylic/events-3d-letters-003.webp"
    ],
    services: ["Curved Glowing Event Backdrop", "Photo Lounge Installation", "Ambient Event Lighting"],
    featured: false
  },
  {
    id: "7",
    title: "Bentley Luxury Acrylic Furniture & Showroom Displays",
    slug: "bentley-luxury-fabrication",
    client: "Bentley Motors",
    location: "Pailles, Mauritius",
    year: "2023",
    description: "Bespoke clear acrylic furniture with laser-engraved luxury branding and precision CNC-machined displays for Bentley showroom interiors.",
    category: "Displays",
    industry: "Corporate",
    coverImage: "/images/AGIGRAPHIX_WEBSITE_ASSETS/03_DISPLAYS_FURNITURE/Acrylic_Coffee_Tables/display-acrylic-coffee-table-001.webp",
    galleryImages: [
      "/images/AGIGRAPHIX_WEBSITE_ASSETS/01_SIGNAGE/Cut_Out_Letters/signage-cut-out-letters-009.webp",
      "/images/AGIGRAPHIX_WEBSITE_ASSETS/03_DISPLAYS_FURNITURE/Price_Holders/display-price-holder-003.webp"
    ],
    services: ["Acrylic Coffee Tables", "Laser & CNC Acrylic Cutting", "Illuminated POS Displays"],
    featured: false
  },
  {
    id: "8",
    title: "Goldcar Commercial Interior Wall Cladding & Branding",
    slug: "healthcare-interior-cladding",
    client: "Goldcar Mauritius",
    location: "SSR International Airport, Mauritius",
    year: "2023",
    description: "High-resolution architectural vinyl wall cladding and specialized brand graphics on lime green accent walls for Goldcar customer desks.",
    category: "Printing",
    industry: "Retail",
    coverImage: "/images/AGIGRAPHIX_WEBSITE_ASSETS/02_LARGE_FORMAT_PRINTING/Wall_Cladding_Sticker_Application/large-format-wall-cladding-009.webp",
    galleryImages: [
      "/images/AGIGRAPHIX_WEBSITE_ASSETS/02_LARGE_FORMAT_PRINTING/Wall_Cladding_Sticker_Application/large-format-wall-cladding-001.webp",
      "/images/AGIGRAPHIX_WEBSITE_ASSETS/02_LARGE_FORMAT_PRINTING/Wall_Cladding_Sticker_Application/large-format-wall-cladding-003.webp"
    ],
    services: ["Architectural Wall Cladding", "Lime Green Vinyl Graphics", "Retail Interior Branding"],
    featured: false
  }
];

export const MOCK_SERVICES = [
  {
    id: "1",
    name: "Signage",
    slug: "signage",
    description: "Make your brand impossible to miss with bespoke outdoor and indoor signage solutions.",
    image: "/images/AGIGRAPHIX_WEBSITE_ASSETS/01_SIGNAGE/Luminous/signage-luminous-015.webp",
    capabilities: [
      "Luminous signage",
      "Non-luminous signage",
      "3D letters",
      "Cut-out letters",
      "PVC & Acrylic letters",
      "Corporate signage",
      "Wayfinding"
    ]
  },
  {
    id: "2",
    name: "Large Format Printing",
    slug: "large-format-printing",
    description: "High-resolution, large-scale prints that capture attention from a distance.",
    image: "/images/AGIGRAPHIX_WEBSITE_ASSETS/02_LARGE_FORMAT_PRINTING/Wall_Cladding_Sticker_Application/large-format-wall-cladding-005.webp",
    capabilities: [
      "Billboards",
      "Vehicle wrapping",
      "Window graphics",
      "Wall murals",
      "Banners",
      "Posters",
      "Canvas prints"
    ]
  },
  {
    id: "3",
    name: "Displays & Fabrication",
    slug: "displays-fabrication",
    description: "Custom-built point-of-sale displays and architectural elements crafted with precision.",
    image: "/images/AGIGRAPHIX_WEBSITE_ASSETS/03_DISPLAYS_FURNITURE/Reception_Desks/display-reception-desk-002.webp",
    capabilities: [
      "POS displays",
      "Acrylic fabrication",
      "CNC routing",
      "Laser cutting",
      "Custom metalwork",
      "Retail stands",
      "Trophy & awards"
    ]
  },
  {
    id: "4",
    name: "Events & Exhibitions",
    slug: "events-exhibitions",
    description: "Turn any empty space into a branded experience for trade shows, launches, and events.",
    image: "/images/AGIGRAPHIX_WEBSITE_ASSETS/04_EVENTS_EXHIBITIONS/Booths/events-booth-004.webp",
    capabilities: [
      "Modular exhibition stands",
      "Custom booths",
      "Backdrops",
      "Event signage",
      "Branded counters",
      "Roll-up banners",
      "Stage graphics"
    ]
  }
];
