export type Product = {
  slug: string;
  name: string;
  category: string;
  image: string;
  blurb: string;
  externalUrl: string;
};

const cdn = "https://integriticonsulting.in/wp-content/uploads";

export const PRODUCTS: Product[] = [
  {
    slug: "window-patching-machine",
    name: "Window Patching Machine",
    category: "Converting",
    image: `${cdn}/2025/08/Window-Paching-1.webp`,
    blurb: "High-speed IC-WPA 800A with V-cut & creasing precision.",
    externalUrl: "https://integriticonsulting.in/high-speed-window-patching-ic-wpa-800a/",
  },
  {
    slug: "folder-gluer",
    name: "Folder Gluer",
    category: "Finishing",
    image: `${cdn}/2024/05/16-Folder-Gluer-scaled.jpg`,
    blurb: "Automatic folder gluer engineered for production-scale carton lines.",
    externalUrl: "https://integriticonsulting.in/folder-gluer/",
  },
  {
    slug: "die-cutting-automatic",
    name: "Automatic Die Cutter",
    category: "Die Cutting",
    image: `${cdn}/2024/05/15-Die-Cutters-scaled.jpg`,
    blurb: "Precision automatic die cutting for folding cartons & laminates.",
    externalUrl: "https://integriticonsulting.in/die-cutters/",
  },
  {
    slug: "hot-foil-stamping",
    name: "Hot Foil Stamping",
    category: "Embellishment",
    image: `${cdn}/2024/05/14-Hot-Foil-Stamping-scaled.jpg`,
    blurb: "High-pressure hot foil stamping for premium packaging brands.",
    externalUrl: "https://integriticonsulting.in/hot-foil-stamping/",
  },
  {
    slug: "lamination-machine",
    name: "Lamination Machine",
    category: "Lamination",
    image: `${cdn}/2024/05/11-Lamination-Machine-scaled.jpg`,
    blurb: "Film & paper lamination engineered for consistent finish quality.",
    externalUrl: "https://integriticonsulting.in/lamination-machine/",
  },
  {
    slug: "3-ply-flute-laminator",
    name: "3 Ply Flute Laminator",
    category: "Lamination",
    image: `${cdn}/2025/08/Flute-Laminator-1.webp`,
    blurb: "Heavy-duty 3-ply corrugated flute lamination line.",
    externalUrl: "https://integriticonsulting.in/3-ply-flute-laminator/",
  },
  {
    slug: "intelligent-blanking-machine",
    name: "Intelligent Blanking Machine",
    category: "Die Cutting",
    image: `${cdn}/2024/05/06-Intelligent-Blanking-Machine-scaled.jpg`,
    blurb: "Automated blank separation downstream of die cutting.",
    externalUrl: "https://integriticonsulting.in/intelligent-blanking-machine/",
  },
  {
    slug: "carton-erecting-machine",
    name: "Carton Erecting Machine",
    category: "Packaging",
    image: `${cdn}/2024/05/07-Carton-Erecting-Machine-scaled.jpg`,
    blurb: "Automatic erecting of pre-glued carton blanks at line speed.",
    externalUrl: "https://integriticonsulting.in/carton-erecting-machine/",
  },
  {
    slug: "cold-glue-and-hotmelt-machinery",
    name: "Cold Glue & Hotmelt Machinery",
    category: "Finishing",
    image: `${cdn}/2024/05/08-Cold-Glue-and-Hotmelt-Machinery-scaled.jpg`,
    blurb: "Adhesive application systems for cold glue and hotmelt processes.",
    externalUrl: "https://integriticonsulting.in/cold-glue-and-hotmelt-machinery/",
  },
  {
    slug: "carton-banding-machine",
    name: "Carton Banding Machine",
    category: "Packaging",
    image: `${cdn}/2024/05/01-Carton-Banding-Machine-scaled.jpg`,
    blurb: "Reliable carton banding with low operational footprint.",
    externalUrl: "https://integriticonsulting.in/carton-banding-machine/",
  },
  {
    slug: "reel-to-sheet-cutter",
    name: "Reel to Sheet Cutter",
    category: "Cutting",
    image: `${cdn}/2024/05/18-Reel-to-Sheet-Cutter-scaled.jpg`,
    blurb: "Reel-to-sheet cutting with high register accuracy.",
    externalUrl: "https://integriticonsulting.in/reel-to-sheet-cutter/",
  },
  {
    slug: "blanket-cutter",
    name: "Blanket Cutter",
    category: "Cutting",
    image: `${cdn}/2024/05/02-Blanket-Cutter-scaled.jpg`,
    blurb: "Precision blanket cutting for offset press operations.",
    externalUrl: "https://integriticonsulting.in/blanket-cutter/",
  },
  {
    slug: "sample-maker",
    name: "Sample Maker",
    category: "Prototyping",
    image: `${cdn}/2024/05/03-Sample-Maker-scaled.jpg`,
    blurb: "Flatbed sample maker for carton prototypes and short runs.",
    externalUrl: "https://integriticonsulting.in/sample-maker/",
  },
  {
    slug: "gullitone-cutter",
    name: "Gullitone Cutter",
    category: "Cutting",
    image: `${cdn}/2024/05/04-Gullitone-Cutter-scaled.jpg`,
    blurb: "Programmable guillotine cutter for high-volume sheet handling.",
    externalUrl: "https://integriticonsulting.in/gullitone-cutter/",
  },
  {
    slug: "manual-die-punching-machine",
    name: "Manual Die Punching Machine",
    category: "Die Cutting",
    image: `${cdn}/2024/05/05-Manual-Die-Punching-Machine-scaled.jpg`,
    blurb: "Robust manual die punching for short-run and proofing work.",
    externalUrl: "https://integriticonsulting.in/manual-die-punching-machine/",
  },
  {
    slug: "tape-applicator",
    name: "Tape Applicator",
    category: "Finishing",
    image: `${cdn}/2024/05/09-Tape-Applicator-01-scaled.jpg`,
    blurb: "Inline tape application for reseal and tamper-evident formats.",
    externalUrl: "https://integriticonsulting.in/tape-applicator1/",
  },
  {
    slug: "carton-inspection-machinery",
    name: "Carton Inspection Machinery",
    category: "Quality",
    image: `${cdn}/2024/05/17-Carton-Inspection-Machinery-scaled.jpg`,
    blurb: "Vision-based 100% inspection for printed cartons.",
    externalUrl: "https://integriticonsulting.in/carton-inspection-machinery/",
  },
  {
    slug: "screen-printing-machine",
    name: "Screen Printing Machine",
    category: "Printing",
    image: `${cdn}/2025/09/Screen-Printing-Machine.webp`,
    blurb: "Cylinder screen printing for high-build, tactile finishes.",
    externalUrl: "https://integriticonsulting.in/screen-printing-machine/",
  },
  {
    slug: "manual-foiling-machine",
    name: "Manual Foiling Machine",
    category: "Embellishment",
    image: `${cdn}/2025/08/Manual-Foiling-Machine.webp`,
    blurb: "Manual foil stamping for sampling and small runs.",
    externalUrl: "https://integriticonsulting.in/manual-folding-machine/",
  },
  {
    slug: "plasma-for-folder-gluer",
    name: "Plasma for Folder Gluer",
    category: "Finishing",
    image: `${cdn}/2025/08/Plasma-for-Folder-Gluer-1.webp`,
    blurb: "Plasma surface treatment unit for folder gluer integration.",
    externalUrl: "https://integriticonsulting.in/plasma-for-folder-gluer/",
  },
];

export const CATEGORIES = Array.from(new Set(PRODUCTS.map((p) => p.category))).sort();
