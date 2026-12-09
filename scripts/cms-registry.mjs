/**
 * Which content files appear in the two website editors (Pages CMS + Sveltia at /admin),
 * under which heading, with friendly labels. Field TYPES are worked out from the JSON itself
 * by scripts/cms-config.mjs. Adding content: new src/content/<...>.json (top level must be an
 * object) → entry below → "npm run cms:config" → commit all.
 */
export const SITE = {
  url: 'https://supersoulfoundation.org',
  repo: 'jacquesmofa/supersoul-foundation',
  logo: '',
};

export const GROUPS = [
  { name: 'often', label: '1. Things that change often (programs, gallery)' },
  { name: 'settings', label: '2. Organisation, contact details, menu, Google' },
  { name: 'pages', label: '3. Page text and photos' },
];

export const ENTRIES = [
  { group: 'often', name: 'programs', label: 'Programs (the six programs and their pages)', file: 'src/content/programs.json',
    description: 'Each program has its own page at /programs/<slug>. Do not change a slug once the site is live.' },
  { group: 'often', name: 'gallery', label: 'Photo gallery (albums and photos)', file: 'src/content/gallery.json',
    description: 'Add photos to an album or add a new album. Use real SuperSoul photos; remove the stock ones as you go.' },
  { group: 'often', name: 'help', label: 'Help lines (crisis and support numbers)', file: 'src/content/pages/help.json',
    description: 'Check these numbers once a year. 911, 9-8-8, Kids Help Phone, 211 and the Assaulted Women\'s Helpline are real public services.' },

  { group: 'settings', name: 'site', label: 'Organisation, contact details, social links, donations', file: 'src/content/site.json',
    description: 'Used on every page. Empty lines stay hidden. Add a Web3Forms key to send forms straight to the inbox, and a donation link when online giving is ready.' },
  { group: 'settings', name: 'nav', label: 'Menu', file: 'src/content/layout/nav.json' },
  { group: 'settings', name: 'footer', label: 'Footer', file: 'src/content/layout/footer.json' },
  { group: 'settings', name: 'seo', label: 'Google and sharing: page titles, descriptions, pictures', file: 'src/content/seo.json',
    description: 'What Google, Facebook, WhatsApp and LinkedIn show. Titles under 65 characters, descriptions 120–160.' },

  { group: 'pages', name: 'home', label: 'Home page', file: 'src/content/pages/home.json' },
  { group: 'pages', name: 'about', label: 'About', file: 'src/content/pages/about.json' },
  { group: 'pages', name: 'programs-page', label: 'Programs page (headings)', file: 'src/content/pages/programs.json' },
  { group: 'pages', name: 'involved', label: 'Get involved (volunteer, partner, questions)', file: 'src/content/pages/involved.json' },
  { group: 'pages', name: 'donate', label: 'Support our work (donations)', file: 'src/content/pages/donate.json' },
  { group: 'pages', name: 'contact', label: 'Contact page', file: 'src/content/pages/contact.json' },
  { group: 'pages', name: 'gallery-page', label: 'Gallery page (headings)', file: 'src/content/pages/gallery.json' },
  { group: 'pages', name: 'privacy', label: 'Privacy', file: 'src/content/pages/privacy.json' },
  { group: 'pages', name: 'accessibility', label: 'Accessibility', file: 'src/content/pages/accessibility.json' },
  { group: 'pages', name: 'notfound', label: 'Page not found (404)', file: 'src/content/pages/notfound.json' },
];

export const FIELD_HINTS = {
  hero: { label: 'Top of the page' },
  kicker: { label: 'Small label above the heading' },
  heading: { label: 'Heading' },
  title: { label: 'Title' },
  text: { label: 'Text', type: 'text' },
  image: { label: 'Photo', description: 'Wide landscape photo. Upload, or paste a Cloudinary address.' },
  imageAlt: { label: 'Photo description (read aloud to blind visitors)' },
  photos: { label: 'Photos' },
  src: { label: 'Photo', type: 'image' },
  alt: { label: 'Photo description' },
  albums: { label: 'Albums' },
  slug: { label: 'Web address name', description: 'Lower case, words joined by dashes, e.g. summer-camp-2026. Do not change once published.' },
  note: { label: 'Small note' },
  contact: { label: 'Contact details' },
  web3formsKey: { label: 'Web3Forms access key', description: 'From web3forms.com (free). Empty = forms open the visitor\'s email app.' },
  socials: { label: 'Social media links', description: 'Paste the full https:// address. Empty = hidden.' },
  url: { label: 'Address (https://…)' },
  icon: { label: 'Icon name', description: 'Remix icon name, e.g. ri-facebook-fill' },
  items: { label: 'Items' },
  pages: { label: 'Pages' },
  path: { label: 'Page address', description: 'e.g. /about. Do not change.' },
  description: { label: 'Description', type: 'text' },
  summary: { label: 'Short summary', type: 'text' },
  points: { label: 'Points' },
  paragraphs: { label: 'Paragraphs', itemName: 'paragraph' },
  bio: { label: 'Short biography', type: 'text' },
  photo: { label: 'Photo', type: 'image' },
};
