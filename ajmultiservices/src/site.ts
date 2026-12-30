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
  { title: "Free written estimates", text: "A clear price before any work starts.", icon: "estimate" },
  { title: "Homes & businesses", text: "Interior, exterior and commercial work.", icon: "home" },
  { title: "Prep done properly", text: "Covered, patched and primed first.", icon: "roller" },
  { title: "Locally owned", text: "Based in Central Florida, run by Alejandro.", icon: "pin" },
] as const;

// Photos live in public/img (480 and 960 px) and public/work (1400 px, for the enlarged view).
// To add or swap one, see "Swapping in AJ's own photos" in README.md.
export type Photo = { src: string; alt: string };

export type ServiceKey = "interior" | "exterior" | "commercial";

export const services: { key: ServiceKey; short: string; title: string; blurb: string; group: string; photos: Photo[] }[] = [
  {
    key: "interior",
    short: "Interior",
    title: "Interior painting",
    blurb: "Rooms, ceilings, trim and cabinets with sharp lines and no mess left behind.",
    group: "Residential indoor",
    photos: [
      { src: "kitchen-range", alt: "Repainted gray kitchen cabinets around a gas range" },
      { src: "kitchen-fridge", alt: "Freshly painted kitchen cabinets beside the refrigerator" },
      { src: "kitchen-sink", alt: "Painted corner cabinets above a kitchen sink" },
      { src: "kitchen-finished", alt: "Finished kitchen with repainted gray cabinets" },
    ],
  },
  {
    key: "exterior",
    short: "Exterior",
    title: "Exterior painting",
    blurb: "Coatings made for Florida sun, rain and humidity.",
    group: "Residential outdoor",
    photos: [
      { src: "home-exterior", alt: "Freshly painted gray home exterior" },
      { src: "garage-doors", alt: "Double garage doors painted brown" },
      { src: "garage-progress", alt: "Garage door halfway through repainting" },
      { src: "wood-eave", alt: "Stained wood eave under a roofline" },
      { src: "lanai-wash", alt: "AJ crew pressure washing a lanai before painting" },
    ],
  },
  {
    key: "commercial",
    short: "Commercial",
    title: "Commercial painting",
    blurb: "Retail, offices and roofs, scheduled around your business.",
    group: "Commercial",
    photos: [
      { src: "metal-roof", alt: "Green metal roof on a retail building" },
      { src: "storefront-ceiling", alt: "AJ painter working on a storefront ceiling" },
      { src: "roof-finished", alt: "Commercial metal roof after coating" },
    ],
  },
];

export const smallJobs = {
  tags: ["Doors & frames", "Trim & baseboards", "Touch-ups", "Accent walls"],
  photos: [
    { src: "office-door-black", alt: "Office door painted black" },
    { src: "office-door-gray", alt: "Office door painted gray" },
  ] as Photo[],
  // Third photo, shown only on wide screens where the photo row runs to the screen edge.
  widePhoto: { src: "door-prep", alt: "Front door masked off and prepped before painting" } as Photo,
};

export const process = [
  { title: "Free estimate", text: "We visit, measure and walk through the job with you, then send a clear written quote.", photo: "home-exterior" },
  { title: "Prep & protect", text: "Furniture and floors get covered. Surfaces get cleaned, patched, sanded and primed.", photo: "kitchen-prep" },
  { title: "Paint & finish", text: "Quality paint, applied evenly, with clean lines at every edge.", photo: "storefront-ceiling" },
  { title: "Walk-through", text: "We check every room with you and fix anything you're not happy with before we leave.", photo: "kitchen-wide" },
];

export type Story = {
  id: string;
  tab: string;
  short: string;
  kind: string;
  thumb: string;
  title: string;
  text: string;
  compare?: { before: Photo; after: Photo };
  steps?: { photo: Photo; label: string }[];
};

export const stories: Story[] = [
  {
    id: "door",
    tab: "Front door",
    short: "Front door",
    kind: "Residential exterior",
    thumb: "door-finished",
    title: "Front door refinish",
    text: "Glass, hardware and stucco were fully masked so only the door got paint. The result is a deep green finish with crisp edges around the glass.",
    compare: {
      before: { src: "door-prep", alt: "Front door masked with paper and tape before painting" },
      after: { src: "door-finished", alt: "Front door finished in deep green" },
    },
  },
  {
    id: "kitchen",
    tab: "Kitchen cabinets",
    short: "Kitchen",
    kind: "Residential interior",
    thumb: "kitchen-wide",
    title: "Kitchen cabinet repaint",
    text: "Floors, counters and appliances were sealed off before spraying. The dated wood cabinets now have a smooth, factory-style gray finish.",
    steps: [
      { photo: { src: "kitchen-prep", alt: "Kitchen taped and covered before spraying the cabinets" }, label: "Prep & protect" },
      { photo: { src: "kitchen-wide", alt: "Finished kitchen with smooth gray cabinets" }, label: "Finished" },
    ],
  },
  {
    id: "roof",
    tab: "Commercial roof",
    short: "Roof",
    kind: "Commercial",
    thumb: "roof-finished",
    title: "Commercial metal roof coating",
    text: "A faded standing-seam roof was cleaned, masked at the parapet and coated, with the business open the whole time.",
    steps: [
      { photo: { src: "roof-before", alt: "Faded metal roof masked at the parapet" }, label: "Before" },
      { photo: { src: "roof-coating", alt: "Metal roof halfway through coating" }, label: "Coating" },
      { photo: { src: "roof-finished", alt: "Metal roof after coating" }, label: "Finished" },
    ],
  },
];
