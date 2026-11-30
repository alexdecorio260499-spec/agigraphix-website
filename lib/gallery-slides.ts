import { MOCK_PROJECTS } from "@/lib/data";
import { SERVICE_PRODUCTS } from "@/lib/service-products";

export type ServiceCategoryKey =
  | "signage"
  | "large-format-printing"
  | "displays-fabrication"
  | "events-exhibitions";

export interface CategorySlide {
  id: string;
  title: string;
  category: "Signage" | "Large Format Printing" | "Displays & Fabrication" | "Events & Exhibitions";
  categorySlug: ServiceCategoryKey;
  image: string;
  client?: string;
  location?: string;
  projectId?: string;
}

export const CATEGORY_META: Record<
  ServiceCategoryKey,
  { label: CategorySlide["category"]; slug: ServiceCategoryKey; shortDesc: string }
> = {
  signage: {
    label: "Signage",
    slug: "signage",
    shortDesc: "Architectural, illuminated, 3D channel letters, and high-visibility corporate signage.",
  },
  "large-format-printing": {
    label: "Large Format Printing",
    slug: "large-format-printing",
    shortDesc: "Commercial fleet vehicle wrapping, architectural wall cladding, and high-impact vinyls.",
  },
  "displays-fabrication": {
    label: "Displays & Fabrication",
    slug: "displays-fabrication",
    shortDesc: "Custom reception desks, CNC acrylic furniture, luxury retail POS glorifiers, and kiosks.",
  },
  "events-exhibitions": {
    label: "Events & Exhibitions",
    slug: "events-exhibitions",
    shortDesc: "Exhibition booths, conference stage media backdrops, and sports finish line gantries.",
  },
};

// Map project.category to our canonical ServiceCategoryKey
export function mapProjectCategoryToKey(category: string): ServiceCategoryKey {
  const c = category.toLowerCase();
  if (c.includes("sign")) return "signage";
  if (c.includes("print")) return "large-format-printing";
  if (c.includes("display") || c.includes("fabricat")) return "displays-fabrication";
  if (c.includes("event") || c.includes("exhibit")) return "events-exhibitions";
  return "signage";
}

const VEHICLE_WRAPPING_SLIDES: CategorySlide[] = [
  {
    id: "wrap-fleet-1",
    title: "Commercial Fleet Van Full Graphic Wrap & Corporate Livery",
    category: "Large Format Printing",
    categorySlug: "large-format-printing",
    image: "/images/AGIGRAPHIX IMAGES/WRAPPING/IMG-20201030-WA0000.jpg",
    location: "Rose-Hill, Mauritius",
  },
  {
    id: "wrap-fleet-2",
    title: "High-Impact Commercial Vehicle Fleet Wrap Installation",
    category: "Large Format Printing",
    categorySlug: "large-format-printing",
    image: "/images/AGIGRAPHIX IMAGES/WRAPPING/IMG-20201030-WA0001.jpg",
    location: "Pailles, Mauritius",
  },
  {
    id: "wrap-fleet-3",
    title: "Precision Bodywork Vinyl Application on Commercial Fleet",
    category: "Large Format Printing",
    categorySlug: "large-format-printing",
    image: "/images/AGIGRAPHIX IMAGES/WRAPPING/IMG-20201030-WA0002.jpg",
    location: "Mauritius",
  },
  {
    id: "wrap-fleet-4",
    title: "Full Contour Commercial Truck & Delivery Van Branding",
    category: "Large Format Printing",
    categorySlug: "large-format-printing",
    image: "/images/AGIGRAPHIX IMAGES/WRAPPING/IMG-20201030-WA0003.jpg",
    location: "Mauritius",
  },
  {
    id: "wrap-fleet-5",
    title: "Commercial Van Branding in Agigraphix Workshop Bay",
    category: "Large Format Printing",
    categorySlug: "large-format-printing",
    image: "/images/AGIGRAPHIX IMAGES/WRAPPING/IMG-20201214-WA0005.jpg",
    location: "Rose-Hill Workshop",
  },
];

// Helper to compile a comprehensive, deduplicated, ordered slide list for each category
export function getCategorySlides(categoryKey: ServiceCategoryKey): CategorySlide[] {
  const meta = CATEGORY_META[categoryKey];
  const slides: CategorySlide[] = [];
  const seenImages = new Set<string>();

  // 1. Add all projects of this category from MOCK_PROJECTS (cover + gallery)
  const categoryProjects = MOCK_PROJECTS.filter(
    (p) => mapProjectCategoryToKey(p.category) === categoryKey
  );

  for (const p of categoryProjects) {
    // Add cover image
    if (!seenImages.has(p.coverImage)) {
      seenImages.add(p.coverImage);
      slides.push({
        id: `proj-${p.id}-cover`,
        title: p.title,
        category: meta.label,
        categorySlug: categoryKey,
        image: p.coverImage,
        client: p.client,
        location: p.location,
        projectId: p.id,
      });
    }

    // Add gallery images for this project
    p.galleryImages.forEach((img, idx) => {
      if (!seenImages.has(img)) {
        seenImages.add(img);
        const subService = p.services[idx] || "Installation Detail";
        slides.push({
          id: `proj-${p.id}-gal-${idx}`,
          title: `${p.title} · ${subService}`,
          category: meta.label,
          categorySlug: categoryKey,
          image: img,
          client: p.client,
          location: p.location,
          projectId: p.id,
        });
      }
    });
  }

  // 2. If Large Format Printing, inject vehicle wrapping slides
  if (categoryKey === "large-format-printing") {
    for (const wrap of VEHICLE_WRAPPING_SLIDES) {
      if (!seenImages.has(wrap.image)) {
        seenImages.add(wrap.image);
        slides.push(wrap);
      }
    }
  }

  // 3. Add authentic fabrication and portfolio items from SERVICE_PRODUCTS
  const fabricationItems = SERVICE_PRODUCTS.filter(
    (item) => item.serviceSlug === categoryKey
  );

  for (const item of fabricationItems) {
    if (!seenImages.has(item.image)) {
      seenImages.add(item.image);
      slides.push({
        id: `prod-${item.id}`,
        title: item.title,
        category: meta.label,
        categorySlug: categoryKey,
        image: item.image,
      });
    }
  }

  return slides;
}
