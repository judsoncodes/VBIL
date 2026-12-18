// Current range from the supplied Jayam Marketing catalog, pages 3–11.
const imagePath = (id) => `/products/${id}.webp`;

const pack = (weight, price, imageId, detail) => ({
  weight,
  mrp: `₹${price}`,
  ...(imageId && { image: imagePath(imageId) }),
  ...(detail && { detail })
});

const range = (category, categoryName, brand, products) =>
  products.map(([id, name, variants]) => ({
    id,
    name: `${brand} ${name}`,
    category,
    categoryName,
    image: imagePath(id),
    variants
  }));

const cookiePacks = () => [pack('350g', 50), pack('70g', 10), pack('30g', 5)];
const creamTouchPack = () => [pack('30g', 5)];
const bakeryBox = () => [pack('250g ATC', 80)];
const cookieJar = () => [pack('820g Jar', 200)];
const smallSnack = () => [pack('16g', 5)];
const waferRollJars = (largeJarImage) => [
  pack('225g Jar', 60, undefined, '₹1 per roll'),
  pack('450g Jar', 120, largeJarImage, '₹2 per roll')
];
const sweetPacks = (trayImage) => [pack('1.3kg Jar', 200), pack('400g Tray', 60, trayImage)];

export const PRODUCTS_CATALOG = [
  ...range('biscuits', 'Biscuits', 'ROSE', [
    ['saltino', 'Saltino', [pack('300g', 50), pack('70g', 10), pack('30g', 5)]],
    ['twister', 'Twister', [pack('300g', 50), pack('75g', 10), pack('40g', 5), pack('20g', 3)]],
    ['salty', 'Salty', [pack('300g', 50), pack('25g', 5), pack('10g', '2.50')]],
    ['chandamama', 'Chandamama', [pack('300g', 50), pack('20g', 5), pack('10g', 2)]],
    ['marie-delite', 'Marie Delite', [pack('225g', 35), pack('70g', 10), pack('35g', 5)]],
    ['chaipiyo', 'Chaipiyo', [pack('30g', 5), pack('12g', 2)]],
    ['milk-touch', 'Milk Touch', [pack('350g', 60), pack('70g', 10), pack('30g', 5)]],
    ['cashew-day', 'Cashew Day', [pack('60g', 10)]],
    ['bourbon', 'Bourbon Cream Biscuit', [pack('400g', 70)]],
    ['cream-touch-chocolate', 'Chocolate Cream Touch', creamTouchPack()],
    ['cream-touch-orange', 'Orange Cream Touch', creamTouchPack()],
    ['cream-touch-elachi', 'Elachi Cream Touch', creamTouchPack()],
    ['cream-touch-strawberry', 'Strawberry Cream Touch', creamTouchPack()],
    ['super-coconut', 'Super Coconut', [pack('300g', 50)]],
    ['glucose', 'Glucose Biscuits', [pack('350g', 50), pack('35g', 5), pack('15g', 2)]],
    ['raagi-biscuits', 'Raagi Biscuits', [pack('220g', 30), pack('250g', 60)]],
    ['osmania-biscuits', 'Osmania Biscuits', [pack('250g', 60)]]
  ]),
  ...range('cookies', 'Cookies', 'ROSE', [
    ['butter-cookie', 'Butter Cookies', cookiePacks()],
    ['fruit-cookie', 'Fruit Cookies', cookiePacks()],
    ['coconut-cookie', 'Coconut Cookies', cookiePacks()],
    ['milk-cookie', 'Milk Cookies', cookiePacks()],
    ['kaju-cookie', 'Kaju Cookies (ATC)', bakeryBox()],
    ['coconut-cookie-atc', 'Coconut Cookies (ATC)', bakeryBox()],
    ['osmania-cookie-atc', 'Osmania Cookies (ATC)', bakeryBox()],
    ['fruit-cookie-atc', 'Fruit Cookies (ATC)', bakeryBox()],
    ['butter-cookie-atc', 'Butter Cookies (ATC)', bakeryBox()],
    ['dark-choco-bounty', 'Dark Choco Bounty', [pack('72g', 30)]],
    ['birthday-cake-cookie', 'Birthday Cake', [pack('70g', 10)]],
    ['osmania-cookie', 'Osmania Cookies', [pack('400g', 70)]],
    ['chai-cookie', 'Chai Cookies', [pack('250g', 60)]],
    ['choco-cookie', 'Choco Chip Cookies', [pack('75g', 10), pack('35g', 5), pack('250g', 60, 'choco-cookie-250g')]],
    ['dark-choco-bounty-jar', 'Dark Choco Bounty Jar', cookieJar()],
    ['fruit-cookies-jar', 'Fruit Cookies Jar', cookieJar()],
    ['osmania-gold-jar', 'Osmania Gold Jar', cookieJar()],
    ['butter-gold-jar', 'Butter Gold Jar', cookieJar()],
    ['choco-chips-cookies-jar', 'Choco Chips Cookies Jar', cookieJar()],
    ['crunchy-coconut-jar', 'Crunchy Coconut Jar', cookieJar()],
    ['pulpy-orange-cookies-jar', 'Pulpy Orange Cookies Jar', cookieJar()]
  ]),
  ...range('papad', 'Papad & Snacks', 'ROSE', [
    ['tomato-papad', 'Tomato Papad', smallSnack()],
    ['biryani-papad', 'Biryani Papad', smallSnack()],
    ['onion-rings', 'Onion Rings Papad', smallSnack()],
    ['jeera-papad', 'Jeera Papad', smallSnack()],
    ['abcd-papad', 'ABCD Papad', [pack('14+2g', 5)]],
    ['3d-magic', '3D Magic Papad', smallSnack()],
    ['hot-wheels-papad', 'Hot Wheels Papad', smallSnack()],
    ['corn-flakes', 'Corn Flakes', smallSnack()],
    ['polo-rings-papad', 'Polo Rings Papad', smallSnack()],
    ['spicy-flower-papad', 'Spicy Flower Papad', smallSnack()],
    ['wave-chips-papad', 'Wave Chips Papad', smallSnack()]
  ]),
  ...range('rusk', 'Rusk', 'ROSE', [
    ['plain-rusk', 'Rusk', [pack('175g', 30), pack('65g', 10, 'rusk-65g'), pack('30g', 5, 'rusk-30g')]]
  ]),
  ...range('corn-popcorn', 'Popcorn', 'ROSE', [
    ['butter-popcorn', 'Pop Hooray! Salt & Butter', [pack('15g', 5)]],
    ['popcorn-cheese-tomato', 'Pop Hooray! Cheese & Tomato', [pack('15g', 5)]],
    ['popcorn-hyderabadi-biryani', 'Pop Hooray! Hyderabadi Biryani', [pack('15g', 5)]]
  ]),
  ...range('wafers', 'Wafers & Wafer Rolls', 'ROSE', [
    ['wafer-biscuit-jars', 'Assorted Flavour Wafer Biscuit Jars', [pack('540g Jar (30 × 18g)', 150)]],
    ['assorted-wafer-biscuits', 'Assorted Flavour Wafer Biscuits', [
      pack('90g (10 × 9g)', 20),
      pack('160g (40 × 4g)', 40, 'assorted-wafer-biscuits-160g')
    ]],
    ['wafer-roll-strawberry', 'Strawberry Wafer Rolls', waferRollJars('wafer-roll-strawberry-450g')],
    ['wafer-roll-orange', 'Orange Wafer Rolls', waferRollJars('wafer-roll-orange-450g')],
    ['wafer-roll-chocolate', 'Chocolate Wafer Rolls', waferRollJars('wafer-roll-chocolate-450g')],
    ['wafer-rolls-vanilla', 'Vanilla Wafer Rolls', waferRollJars('wafer-roll-vanilla-450g')],
    ['wafer-roll-pineapple', 'Pineapple Wafer Rolls', waferRollJars('wafer-roll-pineapple-450g')],
    ['wafer-roll-coconut', 'Coconut Wafer Rolls', waferRollJars('wafer-roll-coconut-450g')]
  ]),
  ...range('coated', 'Coated Snacks', 'ROSE', [
    ['choco-crunch', 'Choco Crunch', [pack('15g', 5)]],
    ['hyderabadi-chocobullets', 'Choco Bullets', [pack('18g', 5)]],
    ['choco-biscotti', 'Choco Biscotti', [pack('18g', 5)]]
  ]),
  ...range('excellence', 'Excellence Foods', 'Excellence', [
    ['nellai-mixture', 'Nellai Mixture', [pack('450g', 120)]],
    ['khara-boondi', 'Khara Boondi', [pack('450g', 120)]],
    ['khara-sev', 'Khara Sev', [pack('450g', 120)]],
    ['murukkulu', 'Murukkulu', [pack('450g', 120)]],
    ['kala-jamun', 'Kala Jamun', sweetPacks('kala-jamun-tray')],
    ['badusha', 'Badusha', sweetPacks('badusha-tray')]
  ])
];
