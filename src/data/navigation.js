const categories = [
  {
    id: 'biscuits',
    name: 'Biscuits',
    tagline: 'Tea biscuits, crackers, and cream-filled favourites.',
    description: 'Browse Marie Delite, Saltino, Bourbon, Cream Touch and more.'
  },
  {
    id: 'cookies',
    name: 'Cookies',
    tagline: 'Bakery cookies in packs, ATC boxes, and jars.',
    description: 'Browse Osmania, Butter, Fruit, Coconut, and Choco Chip Cookies.'
  },
  {
    id: 'papad',
    name: 'Papad & Snacks',
    tagline: 'Crunchy papad, rings, wheels, and chips.',
    description: 'Browse Biryani Papad, Onion Rings Papad, 3D Magic, and more.'
  },
  {
    id: 'rusk',
    name: 'Rusk',
    tagline: 'Crisp tea rusk in three pack sizes.',
    description: 'Browse ROSE Rusk in 175g, 65g, and 30g packs.'
  },
  {
    id: 'corn-popcorn',
    name: 'Popcorn',
    tagline: 'Pop Hooray! in three savoury flavours.',
    description: 'Browse Salt & Butter, Cheese & Tomato, and Hyderabadi Biryani Pop Hooray! popcorn.'
  },
  {
    id: 'wafers',
    name: 'Wafers & Wafer Rolls',
    tagline: 'Assorted wafer biscuits and six flavours of wafer rolls.',
    description: 'Browse assorted wafer biscuits and Strawberry, Orange, Chocolate, Vanilla, Pineapple, and Coconut wafer rolls.'
  },
  {
    id: 'coated',
    name: 'Coated Snacks',
    tagline: 'Choco Crunch, Choco Bullets, and Choco Biscotti.',
    description: 'Browse the ROSE coated snack range.'
  },
  {
    id: 'excellence',
    name: 'Excellence Foods',
    tagline: 'Traditional namkeen and sweets in packs, jars, and trays.',
    description: 'Browse Nellai Mixture, Khara Boondi, Khara Sev, Murukkulu, Kala Jamun, and Badusha.'
  }
];

export const CATEGORIES_LIST = categories.map((category) => ({
  ...category,
  path: '/products/' + category.id,
  heroImage: '/campaign-editorial/categories/' + category.id + '.webp',
  lineupImage: '/product-campaign/lineups/' + category.id + '.webp'
}));

export const NAVIGATION_LINKS = [
  { name: "Home", path: "/" },
  {
    name: "About & Leadership",
    path: "/about",
    dropdown: [
      { name: "About VBIL", path: "/about", description: "35+ Years of bakery heritage & excellence" },
      { name: "Chairman Profile", path: "/chairman", description: "Founder & Chairman Sri D.S. Jabamany" },
      { name: "Executive Leadership", path: "/leadership", description: "MD P.J.E. Rajiah & Management Team" },
      { name: "Infrastructure & Factory", path: "/infrastructure", description: "Turkayamjal automated manufacturing plant" },
      { name: "Quality Control", path: "/quality", description: "FSSAI & international quality certifications" }
    ]
  },
  {
    name: "Products",
    path: "/products",
    dropdown: [
      { name: "All Products", path: "/products", description: "Explore the current product catalog" },
      ...CATEGORIES_LIST
    ]
  },
  {
    name: "Distributors & Trade",
    path: "/distributors",
    dropdown: [
      { name: "Nearest Stockist Finder", path: "/distributors", description: "Locate authorized distributors across South India" },
      { name: "Apply for Distributorship", path: "/distributors#b2b-form", description: "Become an authorized ROSE stockist" },
      { name: "Place a Bulk Order", path: "/order-request", description: "Wholesale bulk quote & carton ordering portal", badge: "B2B" }
    ]
  },
  { name: "Contact Us", path: "/contact" }
];
