/* =========================================
   Classic Wrist Watches — Product Data
   Real-life watch images (free stock: Unsplash)
   ========================================= */

const PRODUCTS = [
    {
        id: 1, slug: 'classic-silver-kids', name: 'Classic Silver Kids',
        category: 'kids', price: 249.00,
        image: 'https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?w=800&q=80',
        icon: 'fa-clock', // fallback
        desc: 'Durable, water-resistant, easy-read dial',
        longDesc: 'A refined first timepiece for young wearers. Brushed stainless-steel case, scratch-resistant mineral crystal, and a soft silicone strap designed for daily adventures.',
        specs: { case: '32 mm stainless steel', water: '50 m', movement: 'Japanese quartz', strap: 'Silicone' }
    },
    {
        id: 2, slug: 'sporty-blue-boys', name: 'Sporty Blue Boys',
        category: 'boys', price: 329.00,
        image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80',
        icon: 'fa-stopwatch',
        desc: 'Rugged chronograph, silicone strap',
        longDesc: 'Built for motion. A bold chronograph face, tachymeter bezel and reinforced silicone strap — engineered for active lifestyles.',
        specs: { case: '40 mm stainless steel', water: '100 m', movement: 'Chronograph quartz', strap: 'Silicone' }
    },
    {
        id: 3, slug: 'rose-gold-girls', name: 'Rose Gold Girls',
        category: 'girls', price: 299.00,
        image: 'https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=800&q=80',
        icon: 'fa-clock',
        desc: 'Elegant rose gold tone, floral dial',
        longDesc: 'Quiet elegance. Rose-gold PVD finish, a subtle floral dial motif, and a slim profile that pairs beautifully with any outfit.',
        specs: { case: '30 mm rose-gold PVD', water: '30 m', movement: 'Japanese quartz', strap: 'Leather' }
    },
    {
        id: 4, slug: 'digital-camo-kids', name: 'Digital Camo Kids',
        category: 'kids', price: 199.00,
        image: 'https://images.unsplash.com/photo-1622434641406-a158123450f9?w=800&q=80',
        icon: 'fa-digital-tachograph',
        desc: 'Shockproof, LED backlight, camo print',
        longDesc: 'Playful and tough. Shock-resistant resin case with a digital display, LED backlight, alarm and stopwatch — built for curious young explorers.',
        specs: { case: '38 mm resin', water: '100 m', movement: 'Digital', strap: 'Resin' }
    },
    {
        id: 5, slug: 'leather-classic-boys', name: 'Leather Classic Boys',
        category: 'boys', price: 419.00,
        image: 'https://images.unsplash.com/photo-1533139502658-0198f920d8e8?w=800&q=80',
        icon: 'fa-clock',
        desc: 'Genuine leather, minimalist design',
        longDesc: 'Understated confidence. A genuine leather strap, slim case and clean three-hand dial — the everyday timepiece for a young gentleman.',
        specs: { case: '38 mm stainless steel', water: '50 m', movement: 'Japanese quartz', strap: 'Genuine leather' }
    },
    {
        id: 6, slug: 'butterfly-girls-watch', name: 'Butterfly Girls Watch',
        category: 'girls', price: 379.00,
        image: 'https://images.unsplash.com/photo-1547996160-81dfa63595aa?w=800&q=80',
        icon: 'fa-clock',
        desc: 'Butterfly charm, pastel leather strap',
        longDesc: "Whimsy with restraint. A delicate butterfly charm at 12 o'clock, pastel leather strap, and a polished steel case.",
        specs: { case: '28 mm stainless steel', water: '30 m', movement: 'Japanese quartz', strap: 'Leather' }
    },
    {
        id: 7, slug: 'racing-kids-watch', name: 'Racing Kids Watch',
        category: 'kids', price: 219.00,
        image: 'https://images.unsplash.com/photo-1548171916-c0dea7f94c9c?w=800&q=80',
        icon: 'fa-stopwatch',
        desc: 'Fun racing design, easy buckle',
        longDesc: 'Speed-inspired graphics, a bold racing dial and a quick-release buckle — built for young drivers of imagination.',
        specs: { case: '34 mm resin', water: '50 m', movement: 'Japanese quartz', strap: 'Silicone' }
    },
    {
        id: 8, slug: 'diver-boys-pro', name: 'Diver Boys Pro',
        category: 'boys', price: 489.00,
        image: 'https://images.unsplash.com/photo-1548169874-53e85f753f1e?w=800&q=80',
        icon: 'fa-water',
        desc: '200m water resistant, luminous hands',
        longDesc: 'A serious tool watch for young adventurers. Unidirectional rotating bezel, screw-down crown, luminous hands and 200 m water resistance.',
        specs: { case: '42 mm stainless steel', water: '200 m', movement: 'Automatic', strap: 'Steel bracelet' }
    },
    {
        id: 9, slug: 'pearl-girls-classic', name: 'Pearl Girls Classic',
        category: 'girls', price: 349.00,
        image: 'https://images.unsplash.com/photo-1509048191080-d2984bad6ae5?w=800&q=80',
        icon: 'fa-clock',
        desc: 'Pearl dial, stainless steel mesh',
        longDesc: 'Timeless grace. A mother-of-pearl dial with a stainless-steel mesh bracelet — a refined choice for any occasion.',
        specs: { case: '30 mm stainless steel', water: '30 m', movement: 'Japanese quartz', strap: 'Steel mesh' }
    }
];
