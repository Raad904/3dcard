// Fetched from http://localhost:5000/card (50 cards), mapped to the shape the UI expects.
const raw = [
  { name: "Fog Layer", description: "Grey on grey on grey. A timeless combination of layered silhouettes and modern elegance.", imageUrl: "https://6b12e1d7e41d69146f141ec4.imgix.net/raad/20261020_123713.jpg" },
  { name: "Stone Mirage", description: "A refined stone-grey outfit inspired by minimal architecture and timeless fashion.", imageUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb" },
  { name: "Wide Line", description: "Relaxed oversized silhouettes designed for effortless contemporary styling.", imageUrl: "https://images.unsplash.com/photo-1483985988355-763728e1935b" },
  { name: "Wool Study", description: "Soft wool textures and sophisticated layers create a warm winter statement.", imageUrl: "https://6b12e1d7e41d69146f141ec4.imgix.net/ff/906172343_2100174777342969_2576974818988681905_n.jpg" },
  { name: "Soft Tailoring", description: "Modern tailoring with clean lines and understated sophistication.", imageUrl: "https://6b12e1d7e41d69146f141ec4.imgix.net/rr/726296098_1968015207225594_211821994621597550_n.jpg" },
  { name: "Long Shadow", description: "A dramatic long coat with a minimal silhouette and deep neutral tones.", imageUrl: "https://6b12e1d7e41d69146f141ec4.imgix.net/me/1000094729.jpg" },
  { name: "Quiet Form", description: "A simple and elegant fashion statement inspired by everyday minimalism.", imageUrl: "https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc" },
  { name: "Linen Hour", description: "Natural fabrics and soft cream shades create a relaxed luxury aesthetic.", imageUrl: "https://images.unsplash.com/photo-1496747611176-843222e1e57c" },
  { name: "Last Light", description: "An expressive seasonal look combining rich colors and contemporary design.", imageUrl: "https://images.unsplash.com/photo-1509631179647-0177331693ae" },
  { name: "Urban Silence", description: "Minimal urban fashion with refined shapes and subtle details.", imageUrl: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f" },
  { name: "Midnight Structure", description: "A bold black outfit designed around strong proportions and clean tailoring.", imageUrl: "https://6b12e1d7e41d69146f141ec4.imgix.net/ri/481259329_1436284854015893_873108982738443566_n.jpg" },
  { name: "Golden Hour", description: "Warm neutral tones inspired by the soft atmosphere of golden hour.", imageUrl: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1" },
  { name: "Desert Form", description: "Sand-inspired colors and fluid silhouettes bring effortless elegance.", imageUrl: "https://images.unsplash.com/photo-1539008835657-9e8e9680c956" },
  { name: "Velvet Mood", description: "A sophisticated look featuring rich textures and a luxurious evening aesthetic.", imageUrl: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91" },
  { name: "Modern Muse", description: "Contemporary styling that celebrates individuality and timeless beauty.", imageUrl: "https://6b12e1d7e41d69146f141ec4.imgix.net/yy/472168224_1400966330881079_3418701945141413395_n.jpg" },
  { name: "Monochrome", description: "Black and white styling creates a timeless and powerful visual identity.", imageUrl: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f" },
  { name: "Urban Layers", description: "Layered streetwear designed for modern city life and everyday comfort.", imageUrl: "https://images.unsplash.com/photo-1525507119028-ed4c629a60a3" },
  { name: "Ivory Dream", description: "Soft ivory shades and delicate styling create a graceful fashion statement.", imageUrl: "https://images.unsplash.com/photo-1496747611176-843222e1e57c" },
  { name: "Dark Elegance", description: "A dark and refined outfit inspired by classic luxury fashion.", imageUrl: "https://images.unsplash.com/photo-1509631179647-0177331693ae" },
  { name: "Autumn Poetry", description: "Warm autumn-inspired colors combined with comfortable seasonal layers.", imageUrl: "https://images.unsplash.com/photo-1483985988355-763728e1935b" },
  { name: "Classic Motion", description: "A timeless wardrobe concept with elegant shapes and balanced proportions.", imageUrl: "https://images.unsplash.com/photo-1485968579580-b6d095142e6e" },
  { name: "Silver Horizon", description: "Cool grey tones and modern styling inspired by architectural simplicity.", imageUrl: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b" },
  { name: "Pure Silhouette", description: "Clean silhouettes and carefully selected neutral colors define this look.", imageUrl: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d" },
  { name: "Urban Nomad", description: "Versatile contemporary clothing for people who appreciate functional style.", imageUrl: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b" },
  { name: "Midnight Bloom", description: "An elegant dark ensemble with a sophisticated and artistic character.", imageUrl: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1" },
  { name: "Cloud Nine", description: "Light fabrics and soft colors create a fresh and effortless appearance.", imageUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb" },
  { name: "Earth Tone", description: "A natural palette of brown, beige and muted colors inspired by the earth.", imageUrl: "https://images.unsplash.com/photo-1539008835657-9e8e9680c956" },
  { name: "The Minimalist", description: "Less decoration, better proportions and timeless everyday fashion.", imageUrl: "https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc" },
  { name: "Golden Silence", description: "A refined combination of warm tones and understated luxury.", imageUrl: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91" },
  { name: "Urban Classic", description: "Classic wardrobe essentials redesigned for a contemporary lifestyle.", imageUrl: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c" },
  { name: "Soft Contrast", description: "A balanced mix of light and dark shades with a clean modern finish.", imageUrl: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f" },
  { name: "Winter Muse", description: "A winter-ready ensemble combining warmth, texture and modern elegance.", imageUrl: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d" },
  { name: "Beyond Beige", description: "A creative interpretation of beige tones and sophisticated silhouettes.", imageUrl: "https://images.unsplash.com/photo-1496747611176-843222e1e57c" },
  { name: "Black Theory", description: "An exploration of black clothing through shape, texture and proportion.", imageUrl: "https://images.unsplash.com/photo-1509631179647-0177331693ae" },
  { name: "Modern Heritage", description: "Traditional fashion influences meet contemporary minimal design.", imageUrl: "https://images.unsplash.com/photo-1483985988355-763728e1935b" },
  { name: "Soft Geometry", description: "Geometric shapes and subtle styling create an architectural fashion look.", imageUrl: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b" },
  { name: "Evening Form", description: "Elegant evening styling with sophisticated shapes and refined details.", imageUrl: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91" },
  { name: "Neutral State", description: "A modern neutral wardrobe featuring soft grey, beige and cream tones.", imageUrl: "https://images.unsplash.com/photo-1525507119028-ed4c629a60a3" },
  { name: "The New Classic", description: "A fresh take on classic fashion with modern proportions and clean styling.", imageUrl: "https://images.unsplash.com/photo-1485968579580-b6d095142e6e" },
  { name: "Autumn Shadow", description: "Deep seasonal shades and layered outfits inspired by autumn evenings.", imageUrl: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b" },
  { name: "Ivory Structure", description: "Architectural styling in soft ivory tones with a refined finish.", imageUrl: "https://images.unsplash.com/photo-1539008835657-9e8e9680c956" },
  { name: "Silent Luxury", description: "Understated luxury expressed through quality-inspired styling and simplicity.", imageUrl: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1" },
  { name: "Night Edition", description: "A contemporary nighttime look with bold silhouettes and dark tones.", imageUrl: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f" },
  { name: "Pure Elegance", description: "A graceful combination of minimal styling and timeless fashion details.", imageUrl: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d" },
  { name: "Modern Rhythm", description: "Dynamic everyday fashion inspired by movement and contemporary culture.", imageUrl: "https://images.unsplash.com/photo-1483985988355-763728e1935b" },
  { name: "The Grey Edit", description: "A monochromatic grey collection featuring multiple tones and layered textures.", imageUrl: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b" },
  { name: "Warm Minimal", description: "Warm neutral shades and relaxed styling create a welcoming modern aesthetic.", imageUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb" },
  { name: "Timeless Motion", description: "A versatile fashion look designed around comfort and enduring style.", imageUrl: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c" },
  { name: "Sculpted Form", description: "Sculptural silhouettes and clean lines inspired by modern art and architecture.", imageUrl: "https://images.unsplash.com/photo-1496747611176-843222e1e57c" },
  { name: "Final Chapter", description: "A signature seasonal look celebrating modern elegance and creative expression.", imageUrl: "https://images.unsplash.com/photo-1509631179647-0177331693ae" },
  { name: "Eternal Neutral", description: "A timeless arrangement of neutral shades designed for effortless styling.", imageUrl: "https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc" },
];

// Derive a category from description keywords; fall back to "Lookbook".
const CATS = [
  ["wool|knit", "Knitwear"],
  ["trouser|pants|wide line|generous line", "Trousers"],
  ["tailor|suit|structure", "Tailoring"],
  ["evening|night|dark|midnight", "Evening"],
  ["linen|natural fabric|summer|cream|ivory", "Summer Carry-over"],
  ["black|monochrome|white", "Monochrome"],
  ["coat|outerwear|layer|silhouette", "Outerwear"],
  ["texture|warm|winter|proportion", "Knitwear"],
];
const catOf = (d) => {
  const t = d.toLowerCase();
  for (const [re, cat] of CATS) if (new RegExp(re).test(t)) return cat;
  return "Lookbook";
};
const firstSentence = (d) => (d.match(/^[^.!?]*[.!?]/) || [d])[0].trim();

export const looks = raw.map((l, i) => ({
  name: l.name,
  cat: catOf(l.description),
  pal: i % 5,
  tag: firstSentence(l.description),
  quote: l.description,
  imageUrl: l.imageUrl,
  slug: l.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""),
  n: i + 1,
}));

export const chapters = [
  { title: "Every card is a look.", sub: "The autumn tailoring season, one curved gallery." },
  { title: "Each one is cut by hand.", sub: "" },
  { title: "Pull one off the wall.", sub: "At the floor, a look lifts out and comes forward to meet you." },
];
export const finale = { title: "Until next season.", sub: "Maison Ardent · Autumn Tailoring" };
