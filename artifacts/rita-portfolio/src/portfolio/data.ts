const BASE = import.meta.env.BASE_URL;

export const asset = (path: string) => `${BASE}${path}`;

export const PDF_URL = asset('Rita_Matar_Portfolio.pdf');
export const EMAIL = 'ritamatar800@gmail.com';
export const PHONE_DISPLAY = '(+961) 81 357 923';
export const PHONE_HREF = 'tel:+96181357923';
export const INSTAGRAM_HANDLE = 'rita.matarr';
export const INSTAGRAM_URL = 'https://www.instagram.com/rita.matarr';
export const LINKEDIN_URL = 'https://www.linkedin.com/in/rita-matar-5656323aa';

// Main colours, exactly as in the PDF
const RED = '#D41F26';
const YELLOW = '#FEC20F';
const BLUE = '#3F4DA1';

export type Pic = { src: string; sm: string; w: number; h: number; alt: string };

const pic = (name: string, w: number, h: number, alt: string): Pic => ({
  src: asset(`pics/${name}.webp`),
  sm: asset(`pics/${name}-sm.webp`),
  w,
  h,
  alt,
});

export type Page = {
  /** page number, as in the PDF */
  n: number;
  num: string;
  title: string;
  meta: string;
  /** the page's paint */
  color: string;
  /** readable text colour on top of the paint */
  on?: string;
  body?: string;
  /** rows of pictures, top to bottom */
  rows?: Pic[][];
  /** write-up goes under the pictures instead of above */
  textBelow?: boolean;
};

export const portrait = pic('rita', 1188, 1583, 'Rita Matar smiling, outdoors, wearing glasses and a green hoodie');

export const pages: Page[] = [
  { n: 1, num: '01', title: 'Cover', meta: 'Graphic Design & Advertising Student', color: BLUE },
  { n: 2, num: '02', title: 'Contents', meta: 'Every line jumps to its page', color: RED },
  { n: 3, num: '03', title: 'About me', meta: 'Lebanese, Graphic Design Student', color: '#FFFFFF' },
  {
    n: 4, num: '04', title: 'Crudo House', color: '#754923', on: '#fff',
    meta: 'Branding & Campaign Design, Adobe Illustrator and Photoshop',
    body: 'Crudo House is a branding project developed to create a warm, natural, and inviting café identity. Through a cohesive visual system applied across print, merchandise, and digital platforms, the brand delivers a consistent experience centered on freshness, authenticity, and simplicity.',
    rows: [
      [pic('crudo-app', 2317, 1108, 'Crudo House brand board with logo, leaf pattern and colour palette, next to two phones showing the ordering app')],
      [pic('crudo-print', 2400, 747, 'Crudo House letterhead, business cards, pen, apron and cap')],
    ],
  },
  {
    n: 5, num: '05', title: 'Miny Gems', color: '#F2692E', on: '#111',
    meta: 'Branding & Packaging, Adobe Illustrator',
    body: 'Miny Gems is a complete packaging system for an educational gem excavation kit, featuring the product box, inner packaging, activity journal, collectible cards, explorer ID, and supporting materials. The design combines a playful visual identity, colorful illustrations, and consistent branding to create an engaging and memorable unboxing experience for children.',
    rows: [[pic('miny-gems', 2400, 1098, 'Miny Gems kit: box, open tray with tools, journal, explorer ID, booklets and eight gem cards')]],
  },
  {
    n: 6, num: '06', title: 'Unraveled', color: '#8BCED6', on: '#111', textBelow: true,
    meta: 'Editorial Design, Adobe Illustrator and InDesign',
    body: 'Unraveled is an editorial design project that combines typography, illustration, and book layout to visually reflect the story’s psychological themes. Through a cohesive cover, spine, and back design, a strong visual identity was created, which communicates the idea of identity, memory, and the complexity of the human mind.',
    rows: [[pic('unraveled', 2400, 1104, 'Unraveled book in black and white: front cover, back cover and spine')]],
  },
  {
    n: 7, num: '07', title: 'McDonald’s', color: YELLOW, on: '#111',
    meta: 'Presentations Design, Adobe Illustrator',
    body: 'A presentation that showcases McDonald’s marketing strategy through a brand-driven and clean visual system. The design emphasizes hierarchy, consistency, and engaging layouts, using the company’s signature color palette and imagery to simplify marketing concepts.',
    rows: [
      [pic('mcdonalds-laptop', 2400, 1421, 'Marketing at McDonald’s title slide on a laptop')],
      [
        pic('mcdonalds-tablet', 1885, 1089, 'McDonald’s: a global icon slide on a tablet'),
        pic('mcdonalds-book', 2400, 1186, 'The 4 P’s slide printed in a booklet'),
      ],
    ],
  },
  {
    n: 8, num: '08', title: 'Porsche Arabic', color: BLUE, on: '#fff',
    meta: 'Typography & Layout, Adobe Illustrator and InDesign',
    body: 'A custom Arabic adaptation of Porsche’s iconic wordmark, designed to maintain the brand’s signature geometry, proportions, and premium aesthetic. The project focused on creating a bilingual identity through typographic analysis, iterative refinement, and real-world brand applications.',
    rows: [[pic('porsche', 2400, 1314, 'Porsche wordmark in Latin and Arabic with construction guides, then on a key fob, paper and a building')]],
  },
  {
    n: 9, num: '09', title: 'Ferrari', color: '#C82027', on: '#fff', textBelow: true,
    meta: 'Web Design, Adobe Xd',
    body: 'A responsive website concept designed for Scuderia Ferrari, combining bold visuals with an immersive user experience. The interface uses Ferrari’s iconic red, black, and white color palette, dynamic layouts, and high-quality imagery. The project focuses on strong visual hierarchy, editorial-inspired typography, and engaging interactions, creating a modern motorsport experience that balances performance, storytelling, and brand identity.',
    rows: [[pic('ferrari', 2400, 1040, 'Scuderia Ferrari website on a tablet, laptop and phones')]],
  },
  {
    n: 10, num: '10', title: 'Mind Spill', color: '#FFD189', on: '#111',
    meta: 'Illustration & Visual Storytelling, Adobe Illustrator',
    body: 'Mind Spill is a branding and illustrative design concept for a coffee shop that encourages meaningful conversations over coffee. The visual identity uses warm tones, playful illustrations in the logo, and cohesive stationery to create a welcoming brand that invites customers to “spill what’s on their mind”.',
    rows: [
      [
        pic('mind-spill-logo', 1278, 1274, 'Mind Spill logo: a walking figure whose head is a spilling coffee cup'),
        pic('mind-spill-letterhead', 2319, 2163, 'Mind Spill letterhead with a brown pen'),
      ],
    ],
  },
  {
    n: 11, num: '11', title: 'Social Work Designs', color: '#BA60A0', on: '#111',
    meta: 'Booklet covers and an Instagram carousel',
    rows: [
      [pic('booklets', 1986, 2735, 'Six scouting booklet covers: Take It Away, Power It Up, Rising Within Led Above, Ride The Light Of Your Shooting Star, Illumine Ta Synergie and Reckewing To Weigh The Anchor')],
      [pic('mindful-box', 2400, 957, 'The Mindful Box Instagram carousel: lunch box photo, message and weekly menu')],
    ],
  },
  { n: 12, num: '12', title: 'Contact info', meta: 'Tap to call, email or follow', color: YELLOW },
];

export const projects = pages.filter((p) => p.n >= 4 && p.n <= 10);

/** Every picture in page order, for the full-size viewer. */
export const pics = pages.flatMap((p) => (p.rows ?? []).flat().map((x) => ({ ...x, title: p.title, color: p.color })));

export const skills = [
  'Branding & Visual Identity',
  'Illustration',
  'Adobe Creative Suite',
  'Layout & Composition',
  'Print & Digital Design',
  'Typography',
];

export const apps = ['Ai', 'Ps', 'Id', 'Xd', 'Ae'];

/** Where each page's paint sits on the 268 x 224 board, clockwise from the bottom left. */
export const paints = [
  { page: 3, x: 88, y: 180 },
  { page: 4, x: 48, y: 150 },
  { page: 5, x: 36, y: 107 },
  { page: 6, x: 55, y: 66 },
  { page: 7, x: 95, y: 40 },
  { page: 8, x: 140, y: 33 },
  { page: 9, x: 184, y: 45 },
  { page: 10, x: 218, y: 74 },
  { page: 11, x: 229, y: 115 },
];

/** A page's paint, or red where the paint is white and would vanish on the paper. */
export const inkOf = (p: Page) => (p.color === '#FFFFFF' ? RED : p.color);

export const pageById = (n: number) => pages[n - 1];
export const sectionId = (n: number) => `page-${n}`;
