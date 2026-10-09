// All business details and page copy live here, so updates don't need to touch the layout code.

export const contact = {
  business: "AJ Painting Services",
  legalName: "AJ Multiservices LLC",
  owner: "Alejandro Martinez",
  phone: "(407) 881-5267",
  phoneHref: "tel:+14078815267",
  email: "ajmultiservicesllc@gmail.com",
  site: "https://ajmultiservicesllc.com",
  area: "Orlando, FL & Central Florida",
};

export const serviceTowns = [
  "Orlando",
  "Winter Park",
  "Kissimmee",
  "Lake Nona",
  "Altamonte Springs",
  "Winter Garden",
  "Oviedo",
  "Sanford",
];

export const trustPoints = [
  "Free written estimates",
  "Interior, exterior & commercial",
  "Clean, respectful crew",
  "Locally owned in Central Florida",
];

export type ServiceKey = "interior" | "exterior" | "commercial";

export const services: { key: ServiceKey; title: string; blurb: string; items: string[] }[] = [
  {
    key: "interior",
    title: "Interior painting",
    blurb: "Rooms, ceilings and trim with sharp lines and no mess left behind.",
    items: ["Walls & ceilings", "Trim, doors & baseboards", "Drywall patching & repairs", "Cabinets", "Color matching"],
  },
  {
    key: "exterior",
    title: "Exterior painting",
    blurb: "Coatings made for Florida sun, rain and humidity.",
    items: ["Stucco & siding", "Fascia, soffits & shutters", "Pressure washing & prep", "Decks & fences", "Weather-resistant finishes"],
  },
  {
    key: "commercial",
    title: "Commercial painting",
    blurb: "Offices, retail and warehouses, scheduled around your business.",
    items: ["Offices & retail spaces", "After-hours & weekend work", "Durable, washable finishes", "Fast turnarounds"],
  },
];

export const process = [
  { title: "Free estimate", text: "We visit, measure and walk through the job with you, then send a clear written quote." },
  { title: "Prep & protect", text: "Furniture and floors get covered. Surfaces get cleaned, patched, sanded and primed." },
  { title: "Paint & finish", text: "Quality paint, applied evenly, with clean lines at every edge." },
  { title: "Walk-through", text: "We check every room with you and fix anything you're not happy with before we leave." },
];

// Placeholder photos until AJ's own job photos are added. Swap the files in public/work and
// public/img (480 and 960 px versions) and update the titles here.
export type Project = { id: string; title: string; image: string };
export const projects: Project[] = [
  { id: "work-3", title: "Living room", image: "work-3" },
  { id: "work-4", title: "Family room", image: "work-4" },
  { id: "work-2", title: "Dining & hallway", image: "work-2" },
  { id: "work-5", title: "Built-ins & trim", image: "work-5" },
  { id: "work-1", title: "Accent wall", image: "work-1" },
];
