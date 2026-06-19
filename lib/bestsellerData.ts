// Shared types + data for the Bestsellers / Hot New Releases / Department pages.
// Real values are taken from the provided screenshots. Anything marked
// "placeholder" below is sample data standing in for products that weren't
// visible/legible in the screenshot — swap in real catalog data when ready.

export interface Product {
  rank: number;
  rating: number; // 0–5, used to render the star row
  reviews: string;
  price: string; // empty string if unknown — ProductCard hides the price line
  title: string;
  image: string;
  hasVideo?: boolean; // shows a small play icon on the thumbnail
}

export interface CategorySection {
  title: string;
  pageInfo?: string;
  products: Product[];
}

export interface Department {
  slug: string;
  name: string;
  subcategories?: string[];
}

export const departments: Department[] = [
  {
    slug: "amazon-launchpad",
    name: "Amazon Launchpad",
    subcategories: [
      "Body",
      "Collections",
      "Electronics",
      "Fashion Accessories",
      "Food",
      "Home",
      "Toys & Baby",
    ],
  },
  { slug: "amazon-renewed", name: "Amazon Renewed" },
  { slug: "apps-and-games", name: "Apps & Games" },
  {
    slug: "baby-products",
    name: "Baby Products",
    subcategories: [
      "Feeding",
      "Diapering",
      "Bath & Skin Care",
      "Nursery",
      "Baby Gear",
      "Toys",
    ],
  },
  {
    slug: "bags-wallets-and-luggage",
    name: "Bags, Wallets and Luggage",
    subcategories: [
      "Backpacks",
      "Handbags",
      "Wallets",
      "Luggage & Trolley Bags",
      "Laptop Bags",
    ],
  },
  { slug: "beauty", name: "Beauty" },
  { slug: "books", name: "Books" },
  { slug: "car-and-motorbike", name: "Car & Motorbike" },
  { slug: "clothing-and-accessories", name: "Clothing & Accessories" },
  { slug: "computers-and-accessories", name: "Computers & Accessories" },
  { slug: "electronics", name: "Electronics" },
  { slug: "garden-and-outdoors", name: "Garden & Outdoors" },
  { slug: "gift-cards", name: "Gift Cards" },
  { slug: "grocery-and-gourmet-foods", name: "Grocery & Gourmet Foods" },
  { slug: "health-and-personal-care", name: "Health & Personal Care" },
  { slug: "home-and-kitchen", name: "Home & Kitchen" },
  { slug: "home-improvement", name: "Home Improvement" },
  { slug: "industrial-and-scientific", name: "Industrial & Scientific" },
  { slug: "jewellery", name: "Jewellery" },
  { slug: "kindle-store", name: "Kindle Store" },
  { slug: "movies-and-tv-shows", name: "Movies & TV Shows" },
  { slug: "music", name: "Music" },
  { slug: "musical-instruments", name: "Musical Instruments" },
  { slug: "office-products", name: "Office Products" },
  { slug: "pet-supplies", name: "Pet Supplies" },
  { slug: "shoes-and-handbags", name: "Shoes & Handbags" },
  { slug: "software", name: "Software" },
  { slug: "sports-fitness-and-outdoors", name: "Sports, Fitness & Outdoors" },
  { slug: "toys-and-games", name: "Toys & Games" },
  { slug: "video-games", name: "Video Games" },
  { slug: "watches", name: "Watches" },
];

export function getDepartment(slug: string): Department | undefined {
  return departments.find((d) => d.slug === slug);
}

// ---------------------------------------------------------------------------
// Bestsellers page categories (5-up rows)
// ---------------------------------------------------------------------------

export const bestsellerCategories: CategorySection[] = [
  {
    title: "Home Improvement",
    pageInfo: "Page 1 of 4",
    products: [
      {
        rank: 1,
        rating: 4.1,
        reviews: "791",
        price: "₹220.00",
        title:
          "Happi Planet Magic Eraser | Pack of 4 | No Scratch Multi-Surface Cleaning Sponge | Removes 100+ Tough Stains | Just Add Water |…",
        image: "https://placehold.co/240x240?text=Magic+Eraser",
      },
      {
        rank: 2,
        rating: 4.0,
        reviews: "10,032",
        price: "₹268.00",
        title:
          "Zulaxy Photo Frame Hooks for Wall Without Drilling, 10 Pack Self Adhesive Hooks for Wall Heavy Duty Strong Nail Free for…",
        image: "https://placehold.co/240x240?text=Photo+Frame+Hooks",
        hasVideo: true,
      },
      {
        rank: 3,
        rating: 4.0,
        reviews: "578",
        price: "₹299.00",
        title:
          "DALUCI Bathroom Organiser Without Drill Set of 2 | Metal Corner Shelf Rack | Self Adhesive Wall Mounted Storage Organizer…",
        image: "https://placehold.co/240x240?text=Bathroom+Organiser",
      },
      {
        rank: 4,
        rating: 4.5,
        reviews: "1,030",
        price: "₹299.00",
        title:
          "ShineXPro Microfiber Cleaning Cloth Roll, 20Pcs, 4000 Times Washable - 10X Cheaper Than Paper Kitchen Towel Roll - Ultra…",
        image: "https://placehold.co/240x240?text=Cloth+Roll",
      },
      {
        rank: 5,
        rating: 4.0,
        reviews: "5,980",
        price: "₹845.00",
        title:
          "WaterScience Replacement Cartridge for CLEO Shower and Tap Filter for Hard Water | Borewell/Tanker Water Cartridge…",
        image: "https://placehold.co/240x240?text=Filter+Cartridge",
        hasVideo: true,
      },
    ],
  },
  {
    title: "Clothing & Accessories",
    pageInfo: "Page 1 of 4",
    products: [
      {
        rank: 1,
        rating: 4.2,
        reviews: "38,289",
        price: "₹449.00",
        title:
          "Jockey 1406 Women's High Coverage Super Combed Cotton Mid Waist Hipster with Concealed Waistband and Stay Fresh…",
        image: "https://placehold.co/240x240?text=Jockey+Hipster",
      },
      {
        rank: 2,
        rating: 4.0,
        reviews: "7,816",
        price: "₹799.00",
        title:
          "KLOSIA Women's Rayon Printed Anarkali Kurta and Pant with Dupatta Set",
        image: "https://placehold.co/240x240?text=Anarkali+Set",
      },
      {
        rank: 3,
        rating: 4.1,
        reviews: "3,309",
        price: "₹349.00",
        title:
          "TRYLO Riza T-FIT Women's Non-Padded,Non-Wired,Full Coverage,Seamless 100% Cotton Feel Fabric Bra Available in…",
        image: "https://placehold.co/240x240?text=Trylo+Bra",
      },
      {
        // title/reviews/price weren't visible in the screenshot (cut off) — replace with real data
        rank: 4,
        rating: 4.0,
        reviews: "—",
        price: "",
        title: "Women's Cotton Briefs, Pack of 5 — multicolor (sample placeholder)",
        image: "https://placehold.co/240x240?text=Briefs+Pack",
      },
      {
        rank: 5,
        rating: 4.0,
        reviews: "—",
        price: "",
        title: "Men's Cotton Polo T-Shirt (sample placeholder)",
        image: "https://placehold.co/240x240?text=Polo+Shirt",
      },
    ],
  },
  {
    title: "Garden & Outdoors",
    products: [
      {
        rank: 1,
        rating: 4.2,
        reviews: "20,036",
        price: "₹899.00",
        title:
          "LifeKrafts Polyester Magnetic Mosquito Net for All Door Types & Sizes, Auto-Closing Insect Screen/Curtain to Keep Mosquito…",
        image: "https://placehold.co/240x240?text=Mosquito+Net",
      },
      {
        rank: 2,
        rating: 4.0,
        reviews: "3,544",
        price: "₹366.00",
        title:
          "Shadow Securitronics Gecko Aerosol Based Odour Free Herbal Lizard Repellent Spray | Eco-Friendly & Biodegradable |…",
        image: "https://placehold.co/240x240?text=Lizard+Repellent",
      },
      {
        rank: 3,
        rating: 4.1,
        reviews: "4,469",
        price: "₹452.00",
        title:
          "Mortein Advanced Anti-Mosquito Racquet | Mosquito Bat | Electric Fly Swatter | Mosquito Killer Racket | Bat to Hit Mosquito, Multicolor",
        image: "https://placehold.co/240x240?text=Mosquito+Bat",
      },
      {
        rank: 4,
        rating: 4.0,
        reviews: "—",
        price: "",
        title: "Garden Hose Pipe with Spray Nozzle, 15m (sample placeholder)",
        image: "https://placehold.co/240x240?text=Garden+Hose",
      },
      {
        rank: 5,
        rating: 4.0,
        reviews: "—",
        price: "",
        title: "Outdoor Solar Garden Lights, Pack of 4 (sample placeholder)",
        image: "https://placehold.co/240x240?text=Solar+Lights",
      },
    ],
  },
  {
    title: "Watches",
    products: [
      {
        rank: 1,
        rating: 4.0,
        reviews: "4,202",
        price: "₹746.00",
        title:
          "LEDO Men's and Women's Watch Box Holder Organizer Case In 12 Slots of watches In PU Leather with Black & Gray",
        image: "https://placehold.co/240x240?text=Watch+Box",
      },
      {
        rank: 2,
        rating: 4.3,
        reviews: "15,236",
        price: "₹1,295.00",
        title: "Casio Youth Series Digital Black Dial Unisex Watch - F-91W-1Q(D002)",
        image: "https://placehold.co/240x240?text=Casio+F-91W",
      },
      {
        rank: 3,
        rating: 4.1,
        reviews: "4,725",
        price: "₹489.00",
        title:
          "Amazon Basics Unisex Faux Leather Watch Organiser Box with 6 Slots |Watch Organiser with Transparent Lid (Black)",
        image: "https://placehold.co/240x240?text=Watch+Organiser",
      },
      {
        rank: 4,
        rating: 4.0,
        reviews: "—",
        price: "",
        title: "Fastrack Analog Watch for Men (sample placeholder)",
        image: "https://placehold.co/240x240?text=Analog+Watch",
      },
      {
        rank: 5,
        rating: 4.0,
        reviews: "—",
        price: "",
        title: "Sonata Digital Watch for Kids (sample placeholder)",
        image: "https://placehold.co/240x240?text=Kids+Watch",
      },
    ],
  },
  {
    title: "Beauty",
    products: [
      {
        rank: 1,
        rating: 4.0,
        reviews: "34,937",
        price: "₹399.00",
        title:
          "Ghar Soaps Sandalwood & Saffron Magic Soaps For Bath (300 Gms Pack Of 3) | Paraben Free | Chandan & Kesar Bath Soap |…",
        image: "https://placehold.co/240x240?text=Magic+Soap",
      },
      {
        rank: 2,
        rating: 4.0,
        reviews: "285",
        // price wasn't legible in the source screenshot — fill in the real value
        price: "",
        title:
          "Ghar Soaps Magic De-Tan Face wash With Saffron & Glutathione 100ml | Tan Removal, Brightening and Glowing Skin I For All Skin Type I For Men & Women (Pack…",
        image: "https://placehold.co/240x240?text=De-Tan+Facewash",
      },
      {
        rank: 3,
        rating: 4.2,
        reviews: "33,659",
        price: "₹260.00",
        title:
          "Simple Kind To Skin Refreshing Facial Wash 150 ml | 100% Soap-Free Facewash that doesn't dry out your skin| For All Skin Types",
        image: "https://placehold.co/240x240?text=Facial+Wash",
      },
      {
        rank: 4,
        rating: 4.0,
        reviews: "—",
        price: "",
        title: "Mamaearth Vitamin C Face Serum (sample placeholder)",
        image: "https://placehold.co/240x240?text=Face+Serum",
      },
      {
        rank: 5,
        rating: 4.0,
        reviews: "—",
        price: "",
        title: "Nivea Soft Light Moisturizer Cream (sample placeholder)",
        image: "https://placehold.co/240x240?text=Moisturizer",
      },
    ],
  },
  {
    title: "Sports, Fitness & Outdoors",
    products: [
      {
        rank: 1,
        rating: 4.0,
        reviews: "4,777",
        price: "₹649.00",
        title:
          "Slovic Pull up Bar for Home for Kids & Adults [100 KG] | Pull up Bar Wall Mounted with Anti-Skid Grip | No-Drill Installation Pull-up Bars…",
        image: "https://placehold.co/240x240?text=Pull+Up+Bar",
      },
      {
        rank: 2,
        rating: 4.4,
        reviews: "26,513",
        price: "₹259.00",
        title:
          "Lifelong PVC Hex Fixed Dumbbells Pack of 2 (2kg*2) Black Color for Home Gym Equipment Fitness Barbell|Gym Exercise|Home…",
        image: "https://placehold.co/240x240?text=Dumbbells",
      },
      {
        rank: 3,
        rating: 4.0,
        reviews: "2,035",
        price: "₹474.00",
        title:
          "Boldfit Pull Up Bars For Home Workout -Chin Up Bar Gym Accessories for Men Door Way Adjustable Hanging Rod Without…",
        image: "https://placehold.co/240x240?text=Boldfit+Bar",
      },
      {
        rank: 4,
        rating: 4.0,
        reviews: "—",
        price: "",
        title: "Yoga Mat with Carry Strap, 6mm Thick (sample placeholder)",
        image: "https://placehold.co/240x240?text=Yoga+Mat",
      },
      {
        rank: 5,
        rating: 4.0,
        reviews: "—",
        price: "",
        title: "Resistance Bands Set, Pack of 5 (sample placeholder)",
        image: "https://placehold.co/240x240?text=Resistance+Bands",
      },
    ],
  },
];

// ---------------------------------------------------------------------------
// Hot New Releases page categories (5-up rows)
// ---------------------------------------------------------------------------

export const hotNewReleaseCategories: CategorySection[] = [
  {
    title: "Home & Kitchen",
    pageInfo: "Page 1 of 4",
    products: [
      {
        rank: 1,
        rating: 4.0,
        reviews: "285",
        price: "₹549.00",
        title:
          "WARMEO BENTO Microwave-Safe Stainless Steel Lunchbox with 3 compartments,bpa Free,Perfect for Office, School, Travelling, 750ml…",
        image: "https://placehold.co/240x240?text=Bento+Lunchbox",
        hasVideo: true,
      },
      {
        rank: 2,
        rating: 4.1,
        reviews: "1,235",
        price: "₹498.00",
        title:
          "BSB HOME 100% Cotton Reversible Dohar Double Bed Size | AC Blanket Lightweight Summer Comforter | Soft Breathable Bed…",
        image: "https://placehold.co/240x240?text=Dohar+Blanket",
      },
      {
        rank: 3,
        rating: 4.5,
        reviews: "17,801",
        price: "₹246.00",
        title:
          "Fevicryl Mould It Clay 900 g | Clay Set for Modelling and Sculpting | Quick Air Dry Clay for Art and Craft | Create Murals, 3D Art,…",
        image: "https://placehold.co/240x240?text=Modelling+Clay",
        hasVideo: true,
      },
      {
        rank: 4,
        rating: 4.0,
        reviews: "123",
        price: "₹299.00",
        title:
          "Wixidoor 3-Tier Spice Rack, 13.8 Inch Wood Step Shelf Countertop Spice Storage Holder, Kitchen Pantry Cabinet Organizer…",
        image: "https://placehold.co/240x240?text=Spice+Rack",
      },
      {
        rank: 5,
        rating: 4.0,
        reviews: "552",
        price: "₹379.00",
        title:
          "Speedex Customised Stainless Steel Water Bottle 1 Ltr with Name – Personalised Engraved Sipper Cap Bottle for Kids, Men &…",
        image: "https://placehold.co/240x240?text=Water+Bottle",
      },
    ],
  },
  {
    title: "Home Improvement",
    pageInfo: "Page 1 of 4",
    // Row wasn't loaded yet in the screenshot (only rank badges were visible) —
    // these five are placeholders, replace with the real listings.
    products: [
      {
        rank: 1,
        rating: 4.0,
        reviews: "—",
        price: "",
        title: "Home Improvement new release #1 (sample placeholder)",
        image: "https://placehold.co/240x240?text=New+Release+1",
      },
      {
        rank: 2,
        rating: 4.0,
        reviews: "—",
        price: "",
        title: "Home Improvement new release #2 (sample placeholder)",
        image: "https://placehold.co/240x240?text=New+Release+2",
      },
      {
        rank: 3,
        rating: 4.0,
        reviews: "—",
        price: "",
        title: "Home Improvement new release #3 (sample placeholder)",
        image: "https://placehold.co/240x240?text=New+Release+3",
      },
      {
        rank: 4,
        rating: 4.0,
        reviews: "—",
        price: "",
        title: "Home Improvement new release #4 (sample placeholder)",
        image: "https://placehold.co/240x240?text=New+Release+4",
      },
      {
        rank: 5,
        rating: 4.0,
        reviews: "—",
        price: "",
        title: "Home Improvement new release #5 (sample placeholder)",
        image: "https://placehold.co/240x240?text=New+Release+5",
      },
    ],
  },
];

// ---------------------------------------------------------------------------
// Department drill-down pages (3-up grid, e.g. /bestsellers/amazon-launchpad)
// ---------------------------------------------------------------------------

const curatedDepartmentProducts: Record<string, Product[]> = {
  "amazon-launchpad": [
    {
      rank: 1,
      rating: 4.0,
      reviews: "2,595",
      price: "₹2,142.00",
      title:
        "ROSIER A2 Gir Cow Ghee (1 litre) | Traditional Bilona Method A2 Gir Cow Ghee | Grassfed, Pure and Healthy Desi Cow Ghee (Glass Bottl…",
      image: "https://placehold.co/280x280?text=A2+Cow+Ghee",
    },
    {
      rank: 2,
      rating: 4.0,
      reviews: "919",
      price: "₹195.00",
      title:
        "Underrated 25% AHA + 2% BHA + 5% PHA Peeling Solution 20g | For Face & Body | Gentle Exfoliating Serum for Tan Removal | For…",
      image: "https://placehold.co/280x280?text=Peeling+Solution",
      hasVideo: true,
    },
    {
      rank: 3,
      rating: 4.5,
      reviews: "236",
      price: "₹895.00",
      title:
        "Baby Forest Khilta Mukhra Baby Face Cream for Kids 50g | With Shea Butter, Saffron and Almond Oil | Ayurvedic Natural Face Moisturizer for…",
      image: "https://placehold.co/280x280?text=Baby+Face+Cream",
      hasVideo: true,
    },
    // #4–#6 hadn't loaded in the screenshot yet — placeholders below
    {
      rank: 4,
      rating: 4.0,
      reviews: "—",
      price: "",
      title: "Amazon Launchpad pick #4 (sample placeholder)",
      image: "https://placehold.co/280x280?text=Launchpad+4",
    },
    {
      rank: 5,
      rating: 4.0,
      reviews: "—",
      price: "",
      title: "Amazon Launchpad pick #5 (sample placeholder)",
      image: "https://placehold.co/280x280?text=Launchpad+5",
    },
    {
      rank: 6,
      rating: 4.0,
      reviews: "—",
      price: "",
      title: "Amazon Launchpad pick #6 (sample placeholder)",
      image: "https://placehold.co/280x280?text=Launchpad+6",
    },
    {
      rank: 7,
      rating: 4.0,
      reviews: "—",
      price: "",
      title: "Amazon Launchpad pick #7 (sample placeholder)",
      image: "https://placehold.co/280x280?text=Launchpad+7",
    },
    {
      rank: 8,
      rating: 4.0,
      reviews: "—",
      price: "",
      title: "Amazon Launchpad pick #8 (sample placeholder)",
      image: "https://placehold.co/280x280?text=Launchpad+8",
    },
    {
      rank: 9,
      rating: 4.0,
      reviews: "—",
      price: "",
      title: "Amazon Launchpad pick #9 (sample placeholder)",
      image: "https://placehold.co/280x280?text=Launchpad+9",
    },
  ],

  // Fully placeholder, but themed to the department as requested — swap in
  // your real baby-products catalog when it's ready.
  "baby-products": [
    { rank: 1, rating: 4.2, reviews: "612", price: "₹399.00", title: "Soft Cotton Baby Onesies, Pack of 5 — Newborn Bodysuits", image: "https://placehold.co/280x280?text=Baby+Onesies" },
    { rank: 2, rating: 4.0, reviews: "348", price: "₹249.00", title: "BPA-Free Silicone Baby Feeding Bowl & Spoon Set", image: "https://placehold.co/280x280?text=Feeding+Set" },
    { rank: 3, rating: 4.3, reviews: "1,204", price: "₹3,499.00", title: "Foldable Lightweight Baby Stroller with Reclining Seat", image: "https://placehold.co/280x280?text=Baby+Stroller" },
    { rank: 4, rating: 4.1, reviews: "276", price: "₹459.00", title: "Baby Swaddle Wrap Blanket, Pack of 3", image: "https://placehold.co/280x280?text=Swaddle+Wrap" },
    { rank: 5, rating: 3.9, reviews: "532", price: "₹1,299.00", title: "Wooden Baby Walker with Adjustable Height & Safety Rail", image: "https://placehold.co/280x280?text=Baby+Walker" },
    { rank: 6, rating: 4.4, reviews: "890", price: "₹329.00", title: "Anti-Colic Baby Feeding Bottle, 250ml, Pack of 2", image: "https://placehold.co/280x280?text=Feeding+Bottle" },
    { rank: 7, rating: 4.0, reviews: "201", price: "₹349.00", title: "Hooded Baby Bath Towel, Super Soft Cotton", image: "https://placehold.co/280x280?text=Bath+Towel" },
    { rank: 8, rating: 4.2, reviews: "455", price: "₹899.00", title: "Baby Diaper Bag Backpack with Changing Mat", image: "https://placehold.co/280x280?text=Diaper+Bag" },
    { rank: 9, rating: 4.1, reviews: "667", price: "₹699.00", title: "Musical Baby Activity Gym Play Mat", image: "https://placehold.co/280x280?text=Activity+Mat" },
  ],

  "bags-wallets-and-luggage": [
    { rank: 1, rating: 4.3, reviews: "5,120", price: "₹1,199.00", title: "40L Water-Resistant Travel Backpack with Laptop Sleeve", image: "https://placehold.co/280x280?text=Travel+Backpack" },
    { rank: 2, rating: 4.1, reviews: "2,344", price: "₹599.00", title: "Genuine Leather Bifold Wallet for Men with Card Slots", image: "https://placehold.co/280x280?text=Leather+Wallet" },
    { rank: 3, rating: 4.0, reviews: "987", price: "₹2,799.00", title: "Hardshell Cabin Luggage Trolley Bag, 55cm", image: "https://placehold.co/280x280?text=Cabin+Luggage" },
    { rank: 4, rating: 4.2, reviews: "1,560", price: "₹449.00", title: "Anti-Theft Sling Crossbody Bag for Travel", image: "https://placehold.co/280x280?text=Sling+Bag" },
    { rank: 5, rating: 4.4, reviews: "722", price: "₹699.00", title: "Foldable Duffel Bag for Gym & Weekend Travel", image: "https://placehold.co/280x280?text=Duffel+Bag" },
    { rank: 6, rating: 4.0, reviews: "310", price: "₹399.00", title: "RFID-Blocking Women's Clutch Wallet", image: "https://placehold.co/280x280?text=Clutch+Wallet" },
    { rank: 7, rating: 4.1, reviews: "640", price: "₹3,499.00", title: "Expandable Check-In Luggage Trolley Bag, 75cm", image: "https://placehold.co/280x280?text=Checkin+Luggage" },
    { rank: 8, rating: 3.9, reviews: "215", price: "₹299.00", title: "Canvas Tote Bag with Zipper Closure", image: "https://placehold.co/280x280?text=Tote+Bag" },
    { rank: 9, rating: 4.0, reviews: "488", price: "₹249.00", title: "Slim Card Holder Wallet with Coin Pouch", image: "https://placehold.co/280x280?text=Card+Holder" },
  ],
};

// Generic fallback so every department route renders something sensible,
// even ones we haven't curated sample data for yet.
function generatePlaceholderProducts(departmentName: string): Product[] {
  return Array.from({ length: 9 }, (_, i) => {
    const rank = i + 1;
    return {
      rank,
      rating: 3.8 + (i % 4) * 0.2,
      reviews: `${(rank * 137).toLocaleString("en-IN")}`,
      price: `₹${(rank * 199).toLocaleString("en-IN")}.00`,
      title: `${departmentName} Sample Item ${rank} — replace with real product data`,
      image: `https://placehold.co/280x280?text=${encodeURIComponent(
        departmentName
      )}+${rank}`,
    };
  });
}

export function getDepartmentProducts(department: Department): Product[] {
  return curatedDepartmentProducts[department.slug] ?? generatePlaceholderProducts(department.name);
}