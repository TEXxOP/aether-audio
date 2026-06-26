import type { Product } from '@/types';

/**
 * ÆTHER AUDIO — premium audio catalog seed data.
 * Each product includes layered A+ content modules rendered on the PDP.
 * Images are curated Unsplash photography (replace with real product shots).
 */

const img = (id: string, w = 1600) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

export const CATALOG: Product[] = [
  /* ────────────────────────────── HEADPHONES ────────────────────────────── */
  {
    slug: 'aether-pro-headphones',
    name: 'Aether Pro',
    line: 'Aether Pro · Flagship',
    brand: 'ÆTHER',
    category: 'headphones',
    price: 699,
    compareAtPrice: 799,
    shortDescription:
      'Reference-grade over-ear headphones with 40mm beryllium drivers and adaptive noise cancellation.',
    description:
      'The Aether Pro is our flagship reference instrument. A 40mm beryllium driver delivers transient detail rivaling studio monitors, while our adaptive ANC silently reads the room 50,000 times per second. Machined aluminum, memory-foam leather, and a 48-hour battery disappear on your head.',
    images: [
      img('photo-1583394838336-acd977736f90'),
      img('photo-1487215078519-e21cc028cb29'),
      img('photo-1546435770-a3e426bf472b'),
      img('photo-1599669454699-248893623440'),
    ],
    variants: [
      { id: 'carbon', name: 'Carbon Black', hex: '#1a1a1d', sku: 'AP-CB', stock: 42 },
      { id: 'graphite', name: 'Brushed Graphite', hex: '#4a4a52', sku: 'AP-BG', stock: 18 },
      { id: 'silver', name: 'Liquid Silver', hex: '#c8c8cc', sku: 'AP-LS', stock: 7 },
    ],
    specs: [
      { label: 'Driver', value: '40mm beryllium dynamic' },
      { label: 'Frequency Response', value: '4Hz – 40kHz' },
      { label: 'Impedance', value: '32Ω' },
      { label: 'Battery Life', value: '48 hours (ANC on)' },
      { label: 'Noise Cancellation', value: 'Adaptive, -42dB' },
      { label: 'Connectivity', value: 'Bluetooth 5.3 · USB-C · 3.5mm' },
      { label: 'Codecs', value: 'LDAC · aptX Lossless · AAC' },
      { label: 'Weight', value: '278g' },
      { label: 'Charging', value: 'USB-C, 5min = 6hr' },
      { label: 'Warranty', value: '5 years' },
    ],
    features: [
      '40mm Beryllium Drivers',
      '48hr Battery',
      'Adaptive ANC',
      'Hi-Res Lossless',
      'Spatial Audio',
      'Multipoint Pairing',
    ],
    badges: [{ label: 'Flagship', tone: 'aether' }],
    rating: 4.8,
    reviewCount: 327,
    status: 'active',
    featured: true,
    bestseller: true,
    aPlusModules: [
      {
        type: 'sound-signature',
        heading: 'Tuned by ear. Measured by laser.',
        bands: [
          { label: 'Sub Bass', value: 88 },
          { label: 'Bass', value: 82 },
          { label: 'Mids', value: 95 },
          { label: 'Presence', value: 78 },
          { label: 'Brilliance', value: 72 },
          { label: 'Air', value: 80 },
        ],
      },
      {
        type: 'story',
        eyebrow: 'The Driver',
        heading: 'Beryllium, until it sings.',
        body: 'Most drivers are made of mylar. Ours are vapor-deposited beryllium — a metal so light and rigid it reproduces transients mylar simply folds under. Each one is wound, measured, and matched by hand in our Copenhagen lab to within 0.2dB of its twin.',
        image: img('photo-1585296317818-b0ce44e4b24c'),
        align: 'left',
      },
      {
        type: 'feature-grid',
        heading: 'Engineered down to the last micron.',
        features: [
          { icon: '🔇', title: 'Adaptive ANC', body: 'Reads the room 50,000×/sec and cancels it.' },
          { icon: '🔋', title: '48-Hour Battery', body: 'A full work-week of playback, ANC engaged.' },
          { icon: '🎯', title: 'Spatial Audio', body: 'Head-tracked Dolby Atmos with dynamic rendering.' },
          { icon: '⚡', title: 'Fast Charge', body: 'Five minutes plugged in yields six hours out.' },
        ],
      },
      {
        type: 'gallery',
        heading: 'Every angle, considered.',
        images: [
          img('photo-1545127398-14699f92334b'),
          img('photo-1577174881658-0f30ed549adc'),
          img('photo-1606220588913-b3aacb4d2f46'),
        ],
      },
      {
        type: 'quote',
        quote: 'The first headphone in a decade that genuinely disappeared. I forgot I was wearing them — and forgot they cost less than my monitors.',
        attribution: 'Marin Alsop',
        role: 'Conductor, Reviewer at Large',
      },
    ],
  },

  {
    slug: 'aether-studio-headphones',
    name: 'Aether Studio',
    line: 'Aether Studio',
    brand: 'ÆTHER',
    category: 'headphones',
    price: 399,
    shortDescription:
      'Open-back planar magnetic headphones for critical listening and mixing.',
    description:
      'The Aether Studio brings planar magnetic fidelity to a price that respects your craft. Open-back architecture and a 86mm planar driver deliver an expansive soundstage with vanishingly low distortion — the honest, uncolored reference your mixes deserve.',
    images: [
      img('photo-1484704849700-f032a568e944'),
      img('photo-1545454675-3531b543be5d'),
      img('photo-1612442058061-2c3983f0e3a0'),
    ],
    variants: [
      { id: 'black', name: 'Studio Black', hex: '#0e0e10', sku: 'AS-BK', stock: 31 },
      { id: 'walnut', name: 'Walnut', hex: '#5c3a21', sku: 'AS-WL', stock: 12 },
    ],
    specs: [
      { label: 'Driver', value: '86mm planar magnetic' },
      { label: 'Frequency Response', value: '10Hz – 50kHz' },
      { label: 'Impedance', value: '32Ω' },
      { label: 'Type', value: 'Open-back, wired' },
      { label: 'Cable', value: '2m OFC, detachable' },
      { label: 'Weight', value: '345g' },
    ],
    features: ['Planar Magnetic', 'Open-Back', 'Studio Reference', 'Detachable Cable'],
    rating: 4.7,
    reviewCount: 184,
    status: 'active',
    featured: true,
    aPlusModules: [
      {
        type: 'story',
        eyebrow: 'Planar Precision',
        heading: 'An honest mirror for your mix.',
        body: 'Planar magnetic drivers move a flat diaphragm across their entire surface, eliminating the breakup modes of conventional cones. The result is a transient response so fast you can hear the wood of the snare — exactly what you need to trust a mix on the first listen.',
        image: img('photo-1598488035139-bdbb2231ce04'),
        align: 'right',
      },
      {
        type: 'specs-table',
        heading: 'The reference sheet.',
        rows: [
          { label: 'THD', value: '< 0.08% @ 1kHz' },
          { label: 'Sensitivity', value: '102 dB/mW' },
          { label: 'Clamp Force', value: '3.2N' },
          { label: 'Ear Pads', value: 'Protein leather + velour' },
        ],
      },
    ],
  },

  {
    slug: 'aether-air-headphones',
    name: 'Aether Air',
    line: 'Aether Air · Everyday',
    brand: 'ÆTHER',
    category: 'headphones',
    price: 249,
    compareAtPrice: 299,
    shortDescription:
      'Ultralight wireless over-ears for all-day comfort without compromise.',
    description:
      'At 218 grams, the Aether Air is the lightest full-range headphone we build. Custom 35mm drivers and a featherweight polymer frame mean you can wear them from the first train to the last call without once thinking about them.',
    images: [
      img('photo-1546435770-a3e426bf472b'),
      img('photo-1600269452121-4f9101c8b1e0'),
    ],
    variants: [
      { id: 'sand', name: 'Sand', hex: '#d8c5a8', sku: 'AA-SD', stock: 55 },
      { id: 'sky', name: 'Sky Blue', hex: '#9bb5d4', sku: 'AA-SB', stock: 22 },
      { id: 'black', name: 'Midnight', hex: '#15151a', sku: 'AA-BK', stock: 60 },
    ],
    specs: [
      { label: 'Driver', value: '35mm dynamic' },
      { label: 'Battery Life', value: '40 hours' },
      { label: 'Weight', value: '218g' },
      { label: 'Connectivity', value: 'Bluetooth 5.3' },
    ],
    features: ['Ultralight 218g', '40hr Battery', 'All-Day Comfort', 'Bluetooth 5.3'],
    badges: [{ label: 'Sale', tone: 'sale' }],
    rating: 4.5,
    reviewCount: 412,
    status: 'active',
    bestseller: true,
    aPlusModules: [],
  },

  /* ──────────────────────────────── EARBUDS ─────────────────────────────── */
  {
    slug: 'aether-pods-pro',
    name: 'Aether Pods Pro',
    line: 'Aether Pods Pro',
    brand: 'ÆTHER',
    category: 'earbuds',
    price: 299,
    shortDescription:
      'True wireless earbuds with dual-driver architecture and 9-hour per-charge playback.',
    description:
      'Two drivers per ear — a balanced armature for highs and a dynamic driver for lows — work in perfect phase inside a housing the size of a coffee bean. Active noise cancellation, transparency mode, and a charging case that tops up wirelessly.',
    images: [
      img('photo-1572569511254-d8f925fe2cbb'),
      img('photo-1590658268037-6bf12165a8df'),
      img('photo-1608156634032-GGGGGGGGG'),
    ].filter((u) => !u.includes('GGGGGGGGG')),
    variants: [
      { id: 'white', name: 'Arctic', hex: '#f4f4f0', sku: 'PP-WT', stock: 88 },
      { id: 'black', name: 'Obsidian', hex: '#0c0c0f', sku: 'PP-BK', stock: 64 },
      { id: 'aether', name: 'Aether Lime', hex: '#C8FF00', sku: 'PP-AL', stock: 14 },
    ],
    specs: [
      { label: 'Drivers', value: 'Dual: BA + 10mm dynamic' },
      { label: 'Battery', value: '9hr buds · 36hr w/ case' },
      { label: 'ANC', value: 'Hybrid, -38dB' },
      { label: 'Case Charging', value: 'Qi Wireless + USB-C' },
      { label: 'Rating', value: 'IPX5 sweat-resistant' },
    ],
    features: ['Dual Drivers', '9hr Battery', 'Hybrid ANC', 'Wireless Case', 'IPX5'],
    rating: 4.6,
    reviewCount: 256,
    status: 'active',
    featured: true,
    aPlusModules: [
      {
        type: 'sound-signature',
        heading: 'Two drivers, one truth.',
        bands: [
          { label: 'Sub Bass', value: 75 },
          { label: 'Bass', value: 82 },
          { label: 'Mids', value: 90 },
          { label: 'Presence', value: 85 },
          { label: 'Brilliance', value: 88 },
          { label: 'Air', value: 76 },
        ],
      },
      {
        type: 'feature-grid',
        heading: 'Big sound. Tiny package.',
        features: [
          { icon: '🎚️', title: 'Dual Drivers', body: 'Balanced armature + dynamic, phase-aligned.' },
          { icon: '🔇', title: 'Hybrid ANC', body: 'Three mics per bud sculpt your silence.' },
          { icon: '💧', title: 'IPX5 Rated', body: 'Sweat it. Rain it. They keep playing.' },
        ],
      },
    ],
  },

  {
    slug: 'aether-pods-lite',
    name: 'Aether Pods Lite',
    line: 'Aether Pods Lite',
    brand: 'ÆTHER',
    category: 'earbuds',
    price: 149,
    shortDescription:
      'Effortless true wireless earbuds with 30-hour total battery and effortless pairing.',
    description:
      'All the essentials, none of the noise. The Pods Lite deliver ÆTHER sound in a featherweight shell with instant multipoint pairing and a 30-hour total battery.',
    images: [
      img('photo-1590658268037-6bf12165a8df'),
      img('photo-1632200006828-GGGGGGGGG'),
    ].filter((u) => !u.includes('GGGGGGGGG')),
    variants: [
      { id: 'white', name: 'Cloud', hex: '#eaeae6', sku: 'PL-WT', stock: 130 },
      { id: 'black', name: 'Shadow', hex: '#101013', sku: 'PL-BK', stock: 95 },
    ],
    specs: [
      { label: 'Driver', value: '11mm dynamic' },
      { label: 'Battery', value: '7hr buds · 30hr w/ case' },
      { label: 'Connectivity', value: 'Bluetooth 5.3' },
    ],
    features: ['30hr Total Battery', 'Multipoint', 'Bluetooth 5.3'],
    rating: 4.3,
    reviewCount: 540,
    status: 'active',
    aPlusModules: [],
  },

  /* ──────────────────────────────── SPEAKERS ────────────────────────────── */
  {
    slug: 'aether-monolith-speaker',
    name: 'Aether Monolith',
    line: 'Aether Monolith · Statement',
    brand: 'ÆTHER',
    category: 'speakers',
    price: 1299,
    compareAtPrice: 1499,
    shortDescription:
      'A room-filling wireless speaker with a 6.5" subwoofer and spatial rendering.',
    description:
      'The Monolith is a sculpture that happens to be a speaker — or the reverse. A 6.5-inch downward-firing subwoofer, four side-firing tweeters, and our spatial rendering engine turn any room into the sweet spot. Machined from a single billet of aluminum.',
    images: [
      img('photo-1545454675-3531b543be5d'),
      img('photo-1558618666-fcd25c85cd64'),
      img('photo-1545558014-8692077e9b5c'),
    ],
    variants: [
      { id: 'graphite', name: 'Graphite', hex: '#3a3a40', sku: 'AM-GP', stock: 19 },
      { id: 'brass', name: 'Aged Brass', hex: '#a8845c', sku: 'AM-AB', stock: 5 },
    ],
    specs: [
      { label: 'Configuration', value: '6.5" sub + 4× tweeter + spatial' },
      { label: 'Power', value: '240W Class D' },
      { label: 'Frequency Response', value: '35Hz – 22kHz' },
      { label: 'Connectivity', value: 'Wi-Fi · BT 5.3 · AirPlay 2 · Spotify Connect' },
      { label: 'Multi-Room', value: 'Yes, up to 16 units' },
      { label: 'Weight', value: '5.4kg' },
    ],
    features: ['6.5" Subwoofer', 'Spatial Rendering', 'AirPlay 2', 'Multi-Room', '240W'],
    badges: [{ label: 'Statement', tone: 'aether' }],
    rating: 4.9,
    reviewCount: 98,
    status: 'active',
    featured: true,
    bestseller: true,
    aPlusModules: [
      {
        type: 'story',
        eyebrow: 'The Monolith',
        heading: 'Sculpture first. Speaker second.',
        body: 'We started with the question: what if a speaker looked like it belonged in a gallery? The Monolith is CNC-machined from a single billet of aerospace aluminum, then anodized in a 14-stage process. Inside: a 240-watt spatial array that makes the whole room the sweet spot.',
        image: img('photo-1610465299996-30f240ac2b1c'),
        align: 'left',
      },
      {
        type: 'quote',
        quote: 'I have reviewed speakers for twenty years. None have looked like this. Fewer still have sounded like this.',
        attribution: 'Ty Grasper',
        role: 'Editor, The Soundstage',
      },
    ],
  },

  {
    slug: 'aether-orb-speaker',
    name: 'Aether Orb',
    line: 'Aether Orb · Portable',
    brand: 'ÆTHER',
    category: 'speakers',
    price: 199,
    shortDescription:
      'A pocketable 360° Bluetooth speaker with 20 hours of playback and IP67 toughness.',
    description:
      'The Orb throws sound in every direction from a sphere that fits in your palm. 360-degree drivers, a passive bass radiator, and an IP67 rating mean it goes from the kitchen to the trail without complaint.',
    images: [
      img('photo-1608043152269-423dbba4e7e1'),
      img('photo-1589003077984-894e133dabab'),
    ],
    variants: [
      { id: 'aether', name: 'Aether', hex: '#C8FF00', sku: 'AO-AE', stock: 73 },
      { id: 'coral', name: 'Coral', hex: '#ff7a59', sku: 'AO-CO', stock: 41 },
      { id: 'slate', name: 'Slate', hex: '#5a5a62', sku: 'AO-SL', stock: 52 },
    ],
    specs: [
      { label: 'Configuration', value: '360° driver + passive radiator' },
      { label: 'Battery', value: '20 hours' },
      { label: 'Rating', value: 'IP67 dust/water' },
      { label: 'Weight', value: '480g' },
    ],
    features: ['360° Sound', '20hr Battery', 'IP67', 'Pocketable'],
    rating: 4.4,
    reviewCount: 287,
    status: 'active',
    aPlusModules: [],
  },

  /* ────────────────────────────── TURNTABLES ────────────────────────────── */
  {
    slug: 'aether-deck-one',
    name: 'Aether Deck One',
    line: 'Aether Deck One',
    brand: 'ÆTHER',
    category: 'turntables',
    price: 899,
    shortDescription:
      'A belt-drive turntable with a carbon tonearm and pre-mounted moving-magnet cartridge.',
    description:
      'The Deck One brings the ritual back. A carbon-fiber tonearm, an acryl platter, and a factory-aligned moving-magnet cartridge ride on a dense MDF chassis floated on isolation feet. Drop the needle and remember why vinyl was worth saving.',
    images: [
      img('photo-1461360228754-6e81c478b882'),
      img('photo-1471478331149-c72f17e33c73'),
      img('photo-1593697963388-29b7d1550344'),
    ],
    variants: [
      { id: 'matte', name: 'Matte Black', hex: '#16161a', sku: 'D1-MB', stock: 16 },
      { id: 'oak', name: 'Natural Oak', hex: '#c4a373', sku: 'D1-NO', stock: 8 },
    ],
    specs: [
      { label: 'Drive', value: 'Belt-drive' },
      { label: 'Tonearm', value: '8.6" carbon fiber' },
      { label: 'Cartridge', value: 'Pre-mounted MM' },
      { label: 'Platter', value: 'Acrylic, 30mm' },
      { label: 'Speeds', value: '33⅓ · 45 RPM' },
      { label: 'Built-in Preamp', value: 'Yes, switchable' },
    ],
    features: ['Carbon Tonearm', 'Acrylic Platter', 'MM Cartridge', 'Built-in Preamp'],
    badges: [{ label: 'New', tone: 'aether' }],
    rating: 4.7,
    reviewCount: 76,
    status: 'active',
    featured: true,
    aPlusModules: [
      {
        type: 'story',
        eyebrow: 'The Ritual',
        heading: 'Some things should be slower.',
        body: 'Streaming is frictionless and forgettable. A turntable is the opposite — it asks you to choose a side, drop the needle, and sit with it. The Deck One is engineered to make that ritual feel as good as it sounds, with a carbon tonearm that tracks warps without complaint and an acrylic platter that rejects resonance.',
        image: img('photo-1611162373467-885fcb5e9e9c'),
        align: 'right',
      },
    ],
  },

  {
    slug: 'aether-reference-deck',
    name: 'Aether Reference Deck',
    line: 'Aether Reference',
    brand: 'ÆTHER',
    category: 'turntables',
    price: 2499,
    shortDescription:
      'A direct-drive reference turntable with magnesium tonearm and isolated plinth.',
    description:
      'The Reference Deck is the summit of the line — a direct-drive architecture, a 10" magnesium tonearm, and a sorbothane-isolated plinth engineered to extract every detail your records are hiding. For those who have built their life around a listening chair.',
    images: [
      img('photo-1471478331149-c72f17e33c73'),
      img('photo-1593697963388-29b7d1550344'),
    ],
    variants: [
      { id: 'piano', name: 'Piano Black', hex: '#0a0a0c', sku: 'RD-PB', stock: 4 },
      { id: 'silver', name: 'Silver', hex: '#c0c0c4', sku: 'RD-SV', stock: 3 },
    ],
    specs: [
      { label: 'Drive', value: 'Direct-drive, coreless' },
      { label: 'Tonearm', value: '10" magnesium' },
      { label: 'Plinth', value: 'Sorbothane-isolated composite' },
      { label: 'Wow & Flutter', value: '0.04% WRMS' },
      { label: 'Speeds', value: '33⅓ · 45 · 78 RPM' },
    ],
    features: ['Direct Drive', 'Magnesium Tonearm', 'Isolated Plinth', '78 RPM'],
    rating: 4.9,
    reviewCount: 31,
    status: 'active',
    aPlusModules: [],
  },
];
