import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const base = 'https://www.bhaktiviharjainshwetambartirth.in/';
const maps = 'https://www.google.com/maps/search/?api=1&amp;query=108+Parshwanath+Bhaktivihar+Jain+Shwetambar+Tirth+Shankheshwar';
const credit = 'https://jainstavan.in/temple/shri-108-parshvnath-bhaktivihar-jain-tirth-shankheshwar-district-patan-gujarat';
const nav = [
  ['../', 'Home'], ['../about/', 'About'], ['../darshan/', 'Darshan'],
  ['../facilities/', 'Facilities'], ['../dharamshala/', 'Dharamshala'],
  ['../bhojanshala/', 'Bhojanshala'], ['../gallery/', 'Gallery'], ['../visit/', 'Visit']
];
const link = (href, label) => `<a href="${href}">${label}</a>`;
const cards = items => `<div class="page-card-grid">${items.map(([title, body, href, label]) => `<article class="page-card"><h2>${title}</h2><p>${body}</p>${href ? link(href, label) : ''}</article>`).join('')}</div>`;
const steps = items => `<ol class="page-steps">${items.map(([title, body]) => `<li><h2>${title}</h2><p>${body}</p></li>`).join('')}</ol>`;
const note = text => `<aside class="page-note"><p>${text}</p></aside>`;
const photo = (name, alt, caption) => `<figure class="page-photo"><img src="../assets/${name}" alt="${alt}" loading="lazy"><figcaption>${caption}</figcaption></figure>`;

const pages = [
  {
    slug: 'about', title: 'About 108 Parshwanath Bhaktivihar Tirth | Shankheshwar',
    description: 'Learn about Shri 108 Parshwanath Bhaktivihar Jain Shwetambar Tirth in Shankheshwar, Patan, and see its temple setting and visitor information.',
    hindi: 'तीर्थ परिचय', heading: 'About Bhaktivihar Tirth',
    intro: 'Shri 108 Parshwanath Bhaktivihar Jain Shwetambar Tirth is in Shankheshwar, Gujarat. This page introduces the tirth and the information a visitor needs before travelling.',
    body: `<section class="page-section page-split"><div><h2>The tirth in Shankheshwar</h2><p>The tirth is dedicated to Parshwanath and the darshan of 108 pratimas. Its address is Bhaktinagar, Highway Road, Shankheshwar, in Patan district, Gujarat 384246.</p><p>The stone corridor and courtyard shown here give a view of the temple setting. Visitors should follow the guidance displayed on site and ask the office about current arrangements.</p>${link('../darshan/', 'Read the darshan guide')}</div>${photo('temple-corridor.jpg', 'Carved stone columns in the Bhaktivihar temple corridor', 'The carved temple corridor')}</section><section class="page-section"><h2>Plan with current information</h2>${cards([['Darshan', 'Check current opening hours and temple guidance before leaving home.', '../darshan/', 'Darshan information'], ['An overnight visit', 'Ask the office about rooms, charges and arrival requirements.', '../dharamshala/', 'Dharamshala enquiries'], ['Finding the tirth', 'Save the address and open directions for your journey.', '../visit/', 'Address and directions']])}</section>${note('Operating hours, accommodation and meal arrangements may change. Confirm them directly with the temple office before travel.')}`
  },
  {
    slug: 'darshan', title: 'Darshan Guidance | 108 Parshwanath Bhaktivihar Tirth',
    description: 'Prepare for darshan at 108 Parshwanath Bhaktivihar Jain Tirth in Shankheshwar. Check timings, temple etiquette and practical visitor guidance.',
    hindi: 'दर्शन जानकारी', heading: 'Darshan at Bhaktivihar',
    intro: 'A little preparation makes it easier to arrive with time for darshan and aradhana. Please confirm the current schedule with the temple office.',
    body: `<section class="page-section"><h2>Before you arrive</h2>${steps([['Confirm the darshan window', 'Public listings do not agree on opening hours. Ask the office for the current morning and evening schedule, especially around festival days.'], ['Prepare for the temple', 'Dress respectfully and allow time to leave footwear where indicated. Keep your phone silent in worship areas.'], ['Follow on-site guidance', 'Observe the temple’s maryada and directions from staff. Ask before taking photographs inside worship areas.']])}</section><section class="page-section page-split"><div><h2>Make room for a quiet visit</h2><p>If you are travelling with family, plan enough time for the journey, darshan and your return transport. Visitors who need assistance can ask the office about suitable arrangements in advance.</p><p>For a longer visit, coordinate accommodation and meal enquiries before setting out.</p>${link('../visit/', 'Plan your journey')}</div>${photo('temple-courtyard.jpg', 'Marble steps and carved entrance at Bhaktivihar Tirth', 'The main temple entrance')}</section>${note('This website does not publish fixed darshan timings because the available public listings differ. Please confirm the schedule with the office.')}`
  },
  {
    slug: 'facilities', title: 'Visitor Facilities | Bhaktivihar Jain Tirth Shankheshwar',
    description: 'Find practical information about darshan, dharamshala and Jain bhojanshala enquiries at Bhaktivihar Tirth in Shankheshwar, Gujarat.',
    hindi: 'यात्री सुविधाएँ', heading: 'Visitor facilities',
    intro: 'Use this guide to plan the practical parts of your visit. Availability and schedules should be confirmed directly with the temple office.',
    body: `<section class="page-section"><h2>What to arrange</h2>${cards([['Darshan & aradhana', 'Ask for the current temple schedule and follow the guidance in worship areas.', '../darshan/', 'Darshan guide'], ['Dharamshala', 'Share dates and guest count when enquiring about a stay. Confirm charges and requirements.', '../dharamshala/', 'Stay information'], ['Jain bhojanshala', 'Check serving times and discuss family or group meal needs before travelling.', '../bhojanshala/', 'Meal information']])}</section><section class="page-section page-split"><div><h2>For family and group yatras</h2><p>Keep one contact person for the group and prepare your proposed date, number of visitors and any assistance needs. Ask the office about arrangements before sharing a final itinerary with everyone.</p><p>For directions, use the Shankheshwar address and map link on the visit page.</p>${link('../visit/', 'Get directions')}</div>${photo('temple-detail.jpg', 'Carved architectural detail at Bhaktivihar Tirth', 'Temple architectural detail')}</section>${note('This guide is for planning an enquiry. It does not confirm a room, meal service or any other reservation.')}`
  },
  {
    slug: 'dharamshala', title: 'Dharamshala Enquiries | Bhaktivihar Tirth Shankheshwar',
    description: 'Plan an overnight stay near darshan at Bhaktivihar Jain Tirth. Learn what to ask about room availability, charges, check-in and temple arrangements.',
    hindi: 'धर्मशाला जानकारी', heading: 'Dharamshala enquiries',
    intro: 'Planning to stay overnight? Prepare the details the office needs so it can advise you on current room arrangements.',
    body: `<section class="page-section"><h2>What to ask the office</h2>${steps([['Share your travel plan', 'Give your arrival and departure dates, guest count and any room or accessibility requirements.'], ['Confirm the stay details', 'Ask about room availability, charges, check-in and check-out times, documents and house rules.'], ['Coordinate the rest of the visit', 'Check the darshan schedule and bhojanshala serving times alongside your stay.']])}</section><section class="page-section page-split"><div><h2>For group stays</h2><p>Nominate one coordinator to discuss the proposed dates, number of guests and any elderly visitors or mobility needs. Share arrangements with your group after the office confirms them.</p><p>An enquiry through phone or WhatsApp is only a request for information; the temple office must confirm the stay.</p>${link('../bhojanshala/', 'Plan meals during your stay')}</div>${photo('temple-exterior.jpg', 'Entrance signboard for Bhaktivihar Tirth in Shankheshwar', 'Entrance to the campus')}</section>${note('No online room booking or payment is available on this website. Confirm any accommodation directly with the temple office.')}`
  },
  {
    slug: 'bhojanshala', title: 'Jain Bhojanshala Information | Bhaktivihar Tirth',
    description: 'Prepare for Jain bhojanshala meals during your Bhaktivihar Tirth visit. Check meal timings and family or group arrangements with the temple office.',
    hindi: 'भोजनशाला जानकारी', heading: 'Jain bhojanshala',
    intro: 'If meals are part of your visit, check the current serving arrangements before travelling to Shankheshwar.',
    body: `<section class="page-section"><h2>Plan meals with your visit</h2>${steps([['Ask about serving times', 'Confirm the current meal schedule and any on-site guidance with the temple office.'], ['Mention your party size', 'For family or group visits, share the number of people and your expected arrival time in advance.'], ['Coordinate with darshan and travel', 'Leave enough time between your journey, temple visit and meals. For an overnight stay, check arrangements for both days.']])}</section><section class="page-section page-split"><div><h2>Group enquiries</h2><p>Ask the office what arrangements are available for your group and whether advance notice is needed. Follow the dining area’s current guidance when you arrive.</p><p>Meal details may vary by day. The temple office is the best source for the schedule that applies to your visit.</p>${link('../visit/', 'See the address and directions')}</div>${photo('temple-courtyard.jpg', 'Entrance steps and courtyard at Bhaktivihar Jain Tirth', 'Arrival at the tirth')}</section>${note('Meal times, menus and availability are not listed here because they have not been confirmed for publication.')}`
  },
  {
    slug: 'gallery', title: 'Temple Photo Gallery | 108 Parshwanath Bhaktivihar Tirth',
    description: 'See photographs of the entrance, courtyard, corridor and architectural details of 108 Parshwanath Bhaktivihar Jain Tirth in Shankheshwar.',
    hindi: 'तीर्थ की झलकियाँ', heading: 'Photo gallery',
    intro: 'A closer look at the temple entrance, carved corridor and details of Bhaktivihar Tirth. Select a photograph to view it larger.',
    body: `<section class="page-section"><div class="page-gallery">${[
      ['temple-courtyard.jpg', 'Carved main entrance and marble steps at Bhaktivihar Tirth', 'The main temple entrance'],
      ['temple-corridor.jpg', 'Stone columns and patterned floor in the temple corridor', 'The carved temple corridor'],
      ['temple-exterior.jpg', 'Entrance signboard of Bhaktivihar Tirth', 'Entrance to the campus'],
      ['temple-detail.jpg', 'Carved stone detail at Bhaktivihar Tirth', 'Architectural detail']
    ].map(([file, alt, caption]) => `<button class="gallery-item" data-image="../assets/${file}" data-caption="${caption}" aria-label="Enlarge: ${caption}"><img src="../assets/${file}" alt="${alt}" loading="lazy"><span>${caption}</span></button>`).join('')}</div><p class="photo-credit">Photographs from the <a href="${credit}" target="_blank" rel="noopener noreferrer">Stavan temple directory</a>.</p></section><section class="page-section"><h2>Visit in person</h2><p>Photographs help you recognise the setting. Use the address and map link to plan your journey and confirm current visitor arrangements before leaving.</p>${link('../visit/', 'Address and directions')}</section>`
  },
  {
    slug: 'visit', title: 'Visit Bhaktivihar Tirth | Address, Directions & FAQs',
    description: 'Find the Bhaktivihar Jain Tirth address in Shankheshwar, Patan, open Google Maps, save visit details and read practical visitor FAQs.',
    hindi: 'यात्रा की जानकारी', heading: 'Plan your visit',
    intro: 'Keep the address handy, check the current darshan and facility arrangements, and plan your journey to Shankheshwar.',
    body: `<section class="page-section page-address"><div><h2>Address</h2><address>Shri 108 Parshwanath Bhaktivihar Jain Shwetambar Tirth<br>Bhaktinagar, Highway Road<br>Shankheshwar, District Patan<br>Gujarat 384246, India</address><div class="page-actions"><a class="button" href="${maps}" target="_blank" rel="noopener noreferrer">Open Google Maps</a><button class="button button-outline" id="save-visit" type="button">Save visit details</button></div></div><div><h2>Before travelling</h2><p>Confirm the current darshan window. If you need a room or meals, ask the office about availability, timings and arrangements. Keep a little extra time for the final road journey.</p><p>The temple office number is shown in the footer. You can also use the WhatsApp button to open a message.</p></div></section><section class="page-section"><h2>Common questions</h2><div class="faq-list"><details><summary>Where is Bhaktivihar Tirth?</summary><p>It is in Bhaktinagar on Highway Road in Shankheshwar, Patan district, Gujarat 384246. Use the Google Maps link above for directions.</p></details><details><summary>What are the darshan timings?</summary><p>Public listings differ. Please check the current schedule with the temple office before travelling.</p></details><details><summary>How can I enquire about a room?</summary><p>Share your dates, guest count and requirements with the office, then confirm availability, charges and check-in rules directly.</p></details><details><summary>How should I plan meals?</summary><p>Ask the office for current bhojanshala serving times and any arrangements needed for your group.</p></details><details><summary>Does this site take bookings or payments?</summary><p>No. A room or meal arrangement is confirmed only by the temple office.</p></details></div></section>`
  }
];

function render(page) {
  const pageUrl = base + page.slug + '/';
  const navigation = nav.map(([href, label]) => `<a href="${href}"${href === `../${page.slug}/` ? ' aria-current="page"' : ''}>${label}</a>`).join('');
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="format-detection" content="telephone=no">
  <meta name="theme-color" content="#702b2d">
  <title>${page.title}</title>
  <meta name="description" content="${page.description}">
  <meta name="robots" content="index, follow, max-image-preview:large">
  <meta property="og:type" content="website">
  <meta property="og:locale" content="en_IN">
  <meta property="og:site_name" content="108 Parshwanath Bhaktivihar Tirth">
  <meta property="og:title" content="${page.title}">
  <meta property="og:description" content="${page.description}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${page.title}">
  <meta name="twitter:description" content="${page.description}">
  <!-- SEO_URLS_START -->
  <link rel="canonical" href="${pageUrl}">
  <meta property="og:url" content="${pageUrl}">
  <!-- SEO_URLS_END -->
  <script type="application/ld+json" id="temple-schema">{}</script>
  <link rel="icon" href="../assets/favicon.svg" type="image/svg+xml">
  <link rel="preload" href="../assets/fonts/noto-serif-devanagari.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="../design.css?v=12">
  <script src="../app.js?v=10" defer></script>
</head>
<body>
  <a class="skip-link" href="#main">Skip to content</a>
  <div class="prayer-bar"><span lang="hi">॥ श्री शंखेश्वर पार्श्वनाथाय नमः ॥</span><span class="prayer-location" lang="hi">जय जिनेन्द्र</span></div>
  <header class="site-header"><a class="brand" href="../" aria-label="Bhaktivihar home"><span class="brand-mark" aria-hidden="true">108</span><span><strong lang="hi">श्री १०८ पार्श्वनाथ भक्तिविहार तीर्थ</strong><small>Shri 108 Parshwanath Bhaktivihar Jain Shwetambar Tirth</small></span></a><button class="menu-toggle" aria-label="Open navigation" aria-controls="navigation" aria-expanded="false"><span></span><span></span><span></span></button><nav id="navigation" aria-label="Main navigation">${navigation}</nav></header>
  <main id="main" class="inner-page"><div class="page-hero wrap"><nav class="breadcrumbs" aria-label="Breadcrumb"><a href="../">Home</a><span aria-hidden="true">/</span><span>${page.heading}</span></nav><p class="section-hindi" lang="hi">${page.hindi}</p><h1>${page.heading}</h1><p class="page-intro">${page.intro}</p></div><div class="page-body wrap">${page.body}</div></main>
  <footer class="wrap"><div class="footer-top"><a class="brand" href="../"><span class="brand-mark" aria-hidden="true">108</span><span><strong>Parshwanath Bhaktivihar</strong><small>Jain Shwetambar Tirth · Shankheshwar</small></span></a><a href="#main" class="back-top">Back to top ↑</a></div><div class="footer-bottom"><span>Shri 108 Parshwanath Bhaktivihar Jain Shwetambar Tirth</span><span class="footer-contact">Temple office · <span class="footer-number">7849865324</span></span></div></footer>
  <button class="whatsapp-button" type="button"><svg class="icon" aria-hidden="true"><use href="../assets/icons.svg#whatsapp"/></svg>WhatsApp</button>${page.slug === 'gallery' ? '\n  <dialog id="lightbox" aria-label="Temple photograph viewer"><button class="lightbox-close" aria-label="Close photograph">×</button><img id="lightbox-image" src="../assets/temple-courtyard.jpg" alt=""><div class="lightbox-bar"><button id="photo-prev" aria-label="Previous photograph">←</button><p id="lightbox-caption"></p><button id="photo-next" aria-label="Next photograph">→</button></div></dialog>' : ''}
  <div id="status" role="status" aria-live="polite"></div>
</body>
</html>
`;
}

for (const page of pages) {
  const directory = path.join(root, page.slug);
  await mkdir(directory, { recursive: true });
  await writeFile(path.join(directory, 'index.html'), render(page));
}
console.log(`Created ${pages.length} inner pages.`);
