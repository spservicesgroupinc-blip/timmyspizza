export const ASSETS = {
  mascotLogo: '/src/assets/images/timmys_official_logo.png',
  heroPizza: '/src/assets/images/hero_bbq_pizza_1798654556281.jpg',
  bbqPlatter: '/src/assets/images/bbq_smoked_platter_1798654556127.jpg',
  chicagoPizza: '/src/assets/images/chicago_deep_dish_1798654558040.jpg',
  italianSub: '/src/assets/images/italian_sub_craft_1798654557752.jpg',
  railroaderPizza: '/src/assets/images/railroader_pizza_clean_1798656340718.jpg',
  trainWreckPizza: '/src/assets/images/train_wreck_clean_1798656341531.jpg',
  pulledPorkSandwich: '/src/assets/images/pulled_pork_clean_1798656342647.jpg',
  pulledPorkNachos: '/src/assets/images/pork_nachos_clean_1798656343125.jpg',
  hickorySmokedWings: '/src/assets/images/hickory_smoked_wings_1798656317832.jpg',
  grinderSub: '/src/assets/images/grinder_sub_1798656317983.jpg',
  bbqRibTips: '/src/assets/images/rib_tips_clean_1798656344883.jpg',
  sausageRoll: '/src/assets/images/sausage_roll_clean_1798656344524.jpg',
} as const;

export interface HeroSlide {
  id: string;
  src: string;
  alt: string;
  title: string;
  categoryLabel: string;
  categoryId: MenuCategoryId;
  objectPosition?: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-hero-bbq-pizza',
    src: ASSETS.heroPizza,
    alt: 'Freshly baked hickory-smoked BBQ pulled pork pizza with melted mozzarella cheese pull',
    title: 'Hickory BBQ Pizza',
    categoryLabel: 'Signature Pizza',
    categoryId: 'signature-pizzas',
    objectPosition: '62% center',
  },
  {
    id: 'slide-train-wreck',
    src: ASSETS.trainWreckPizza,
    alt: "Timmy's Train Wreck BBQ pizza topped with hickory-smoked pulled pork, yellow banana pepper rings, onions, bacon, diced tomatoes, mozzarella and cheddar",
    title: "Timmy's Train Wreck Pizza",
    categoryLabel: 'Signature BBQ Pie',
    categoryId: 'signature-pizzas',
    objectPosition: '58% center',
  },
  {
    id: 'slide-pulled-pork',
    src: ASSETS.pulledPorkSandwich,
    alt: 'Slow hickory-smoked pulled pork sandwich with caramelized dark bark and house BBQ sauce on a golden toasted bun',
    title: 'Pulled Pork Sandwich',
    categoryLabel: 'Pitmaster BBQ',
    categoryId: 'bbq-wings',
    objectPosition: '56% center',
  },
  {
    id: 'slide-railroader',
    src: ASSETS.railroaderPizza,
    alt: 'Railroader all-meat pizza loaded with Italian sausage, ground beef, bacon, pepperoni, ham, and melted mozzarella',
    title: 'Railroader All-Meat Pizza',
    categoryLabel: 'Signature Pizza',
    categoryId: 'signature-pizzas',
    objectPosition: '58% center',
  },
  {
    id: 'slide-wings',
    src: ASSETS.hickorySmokedWings,
    alt: 'Six hickory-smoked bone-in jumbo chicken wings with burnished skin and glossy house BBQ glaze',
    title: 'Hickory Smoked Wings',
    categoryLabel: 'Smoked Daily',
    categoryId: 'bbq-wings',
    objectPosition: '56% center',
  },
  {
    id: 'slide-nachos',
    src: ASSETS.pulledPorkNachos,
    alt: 'Crisp golden tortilla chips layered with smoked pulled pork, BBQ sauce, banana peppers, onions, melted cheddar and diced tomatoes',
    title: 'Pulled Pork Nachos',
    categoryLabel: 'Crowd Pleaser',
    categoryId: 'bbq-wings',
    objectPosition: '55% center',
  },
  {
    id: 'slide-grinder',
    src: ASSETS.grinderSub,
    alt: 'Twelve-inch Italian Grinder submarine sandwich on freshly baked Old World French bread with ham, salami, melted mozzarella, lettuce, onions and green peppers',
    title: 'Old World Grinder Sub',
    categoryLabel: 'Italian Submarines',
    categoryId: 'italian-subs',
    objectPosition: '56% center',
  },
  {
    id: 'slide-rib-tips',
    src: ASSETS.bbqRibTips,
    alt: 'Chopped hickory-smoked pork rib tips with caramelized bark and glossy reddish-brown BBQ glaze',
    title: 'Hickory BBQ Rib Tips',
    categoryLabel: 'Pitmaster BBQ',
    categoryId: 'bbq-wings',
    objectPosition: '56% center',
  },
  {
    id: 'slide-sausage-roll',
    src: ASSETS.sausageRoll,
    alt: 'Golden baked homemade pizza-dough sausage roll cut diagonally to show ground Italian sausage, cooked onions and melted mozzarella',
    title: 'Baked Sausage Roll',
    categoryLabel: 'Scratch Dough',
    categoryId: 'rolls-sides',
    objectPosition: '56% center',
  },
];

export const BUSINESS_INFO = {
  name: "Timmy's Pizza & BBQ",
  fullName: "Timmy's Pizza & Barbeque of Garrett",
  street: '105 N Randolph St',
  cityStateZip: 'Garrett, IN 46738',
  fullAddress: '105 N Randolph St, Garrett, IN 46738',
  phoneDisplay: '(260) 357-6666',
  phoneHref: 'tel:+12603576666',
  cateringPhoneDisplay: '(260) 760-0425',
  cateringPhoneHref: 'tel:+12607600425',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=105+N+Randolph+St+Garrett+IN+46738',
  toastOrderUrl: 'https://order.toasttab.com/online/timmys-pizza-and-bbq-105-north-randolph-street',
  toastRewardsSignupUrl: 'https://www.toasttab.com/timmys-pizza-and-bbq-105-north-randolph-street/rewardsSignup',
  toastRewardsLookupUrl: 'https://www.toasttab.com/timmys-pizza-and-bbq-105-north-randolph-street/rewardsLookup',
  toastNewsletterUrl: 'https://www.toasttab.com/timmys-pizza-and-bbq-105-north-randolph-street/marketing-signup',
  doorDashUrl: 'https://www.doordash.com/store/timmys-pizza-&-bbq-garrett-52677385/',
  facebookUrl: 'https://www.facebook.com/TimmysPizzaAndBBQGarrettIndiana',
  yelpUrl: 'https://www.yelp.com/menu/timmys-pizza-and-bbq-garrett',
  payments: ['Cash (4% Discount)', 'Visa', 'MasterCard', 'Discover'],
  amenities: ['Dine-In', 'Curbside Pickup', 'DoorDash Delivery', 'Free Parking', 'Outdoor Seating', 'Free Wi-Fi'],
  smokeNotice:
    'Due to our authentic hickory smoking process, all smoked meats may feature a natural pink interior smoke ring.',
} as const;

export type MenuCategoryId =
  | 'signature-pizzas'
  | 'build-your-own'
  | 'bbq-wings'
  | 'italian-subs'
  | 'crazy-dough'
  | 'rolls-sides';

export interface MenuCategory {
  id: MenuCategoryId;
  label: string;
  shortLabel: string;
  subtitle: string;
}

export const MENU_CATEGORIES: MenuCategory[] = [
  {
    id: 'signature-pizzas',
    label: 'Signature Pizzas',
    shortLabel: 'Pizzas',
    subtitle: 'Homemade dough and sauce crafted from scratch daily · 12" Medium & 14" Large',
  },
  {
    id: 'build-your-own',
    label: 'Pizza Your Way',
    shortLabel: 'Build Your Own',
    subtitle: 'Customize size, crust style, and toppings with live cash & card pricing',
  },
  {
    id: 'bbq-wings',
    label: 'Bar-B-Que & Wings',
    shortLabel: 'BBQ & Wings',
    subtitle: 'Real hardwood hickory-smoked sandwiches, nachos, rib tips, and jumbo wings',
  },
  {
    id: 'italian-subs',
    label: 'Italian Submarines',
    shortLabel: 'Italian Subs',
    subtitle: 'Whole subs ~12" on French bread baked from scratch the Old World way',
  },
  {
    id: 'crazy-dough',
    label: 'Crazy Dough & Bread',
    shortLabel: 'Crazy Dough',
    subtitle: 'Single-serving pizza made delicious — like a snowflake, no two are ever the same',
  },
  {
    id: 'rolls-sides',
    label: 'Rolls, Dips & Drinks',
    shortLabel: 'Rolls & Drinks',
    subtitle: 'Baked dough rolls, 75¢ house dipping sauces, and cold sodas',
  },
];

export interface MenuItemVariant {
  label: string;
  cashPrice: number;
}

export interface MenuItem {
  id: string;
  category: MenuCategoryId;
  name: string;
  description: string;
  kicker?: string;
  variants: MenuItemVariant[];
  note?: string;
  image?: string;
  imageAlt?: string;
}

export interface HighlightItem {
  id: string;
  menuItemId: string;
  category: MenuCategoryId;
  name: string;
  description: string;
  cashPrice: number;
  variantLabel: string;
  kicker: string;
  image: string;
  imageAlt: string;
}

export const MENU_HIGHLIGHTS: HighlightItem[] = [
  {
    id: 'hl-pulled-pork',
    menuItemId: 'bbq-pulled-pork-sandwich',
    category: 'bbq-wings',
    name: 'Pulled Pork Sandwich',
    description: 'Slow hickory-smoked pulled pork finished with Timmy’s signature house BBQ sauce.',
    cashPrice: 8.99,
    variantLabel: 'Sandwich',
    kicker: 'House Favorite',
    image: ASSETS.pulledPorkSandwich,
    imageAlt: 'Hickory-smoked pulled pork sandwich on a toasted golden bun with house BBQ sauce',
  },
  {
    id: 'hl-pulled-pork-nachos',
    menuItemId: 'bbq-pulled-pork-nachos',
    category: 'bbq-wings',
    name: 'Pulled Pork Nachos',
    description: 'Pulled pork, house BBQ sauce, onions, sweet banana peppers, cheddar cheese & tomatoes.',
    cashPrice: 11.99,
    variantLabel: 'Full Order',
    kicker: 'Crowd Pleaser',
    image: ASSETS.pulledPorkNachos,
    imageAlt: 'Crisp tortilla chips loaded with smoked pulled pork, cheddar, banana peppers, onions and tomatoes',
  },
  {
    id: 'hl-rib-tips',
    menuItemId: 'bbq-rib-tips',
    category: 'bbq-wings',
    name: 'Hickory Rib Tips',
    description: 'Tender hardwood-smoked rib tips glazed in Timmy’s competition-tested BBQ sauce.',
    cashPrice: 10.99,
    variantLabel: 'Order',
    kicker: 'Smoked Daily',
    image: ASSETS.bbqRibTips,
    imageAlt: 'Chopped hickory-smoked pork rib tips with caramelized bark and house BBQ glaze',
  },
  {
    id: 'hl-wings',
    menuItemId: 'wings-6pc',
    category: 'bbq-wings',
    name: 'Hickory Smoked Wings',
    description: '6 pc slow-smoked jumbo wings tossed in Hot, Mild, or BBQ. Ranch or Bleu Cheese on request.',
    cashPrice: 9.99,
    variantLabel: '6 pc',
    kicker: 'Pitmaster Pick',
    image: ASSETS.hickorySmokedWings,
    imageAlt: 'Six hickory-smoked bone-in chicken wings glazed in glossy BBQ sauce',
  },
];

export const MENU_ITEMS: MenuItem[] = [
  // SIGNATURE PIZZAS
  {
    id: 'pizza-train-wreck',
    category: 'signature-pizzas',
    name: "Timmy's Train Wreck",
    kicker: 'Signature BBQ Pie',
    description:
      "The ultimate BBQ pizza — hickory-smoked pulled pork, sweet banana peppers, onions, bacon, and fresh tomatoes over Timmy's secret BBQ sauce, topped with mozzarella and cheddar.",
    image: ASSETS.trainWreckPizza,
    imageAlt: "Timmy's Train Wreck BBQ pizza with hickory-smoked pulled pork, banana pepper rings, bacon, tomatoes, mozzarella and cheddar",
    variants: [
      { label: '12" Med', cashPrice: 19.75 },
      { label: '14" Lg', cashPrice: 22.75 },
    ],
  },
  {
    id: 'pizza-railroader',
    category: 'signature-pizzas',
    name: 'Railroader',
    kicker: 'All-Meat Favorite',
    description:
      "A meat lover's fantasy — loaded with Italian sausage, fresh ground beef, bacon, pepperoni, and tender ham, held together by a generous layer of fresh mozzarella.",
    image: ASSETS.railroaderPizza,
    imageAlt: 'Railroader all-meat pizza topped with Italian sausage, beef, bacon, pepperoni, ham and melted mozzarella',
    variants: [
      { label: '12" Med', cashPrice: 19.75 },
      { label: '14" Lg', cashPrice: 22.75 },
    ],
  },
  {
    id: 'pizza-deluxe',
    category: 'signature-pizzas',
    name: 'Deluxe Pizza',
    kicker: 'House Classic',
    description:
      'Italian sausage paired with pepperoni, onions, green peppers, green olives, and mushrooms, smothered in melted mozzarella over scratch-made sauce.',
    variants: [
      { label: '12" Med', cashPrice: 19.75 },
      { label: '14" Lg', cashPrice: 22.75 },
    ],
  },
  {
    id: 'pizza-buffalo',
    category: 'signature-pizzas',
    name: "Timmy's Buffalo Style",
    kicker: 'Most Popular Spicy',
    description:
      'Tender chicken marinated and laid in a southern-style hot sauce, topped with fresh onions and a generous mound of mozzarella cheese.',
    variants: [
      { label: '12" Med', cashPrice: 19.75 },
      { label: '14" Lg', cashPrice: 22.75 },
    ],
  },
  {
    id: 'pizza-cowboy',
    category: 'signature-pizzas',
    name: 'The Cowboy',
    kicker: 'Western Specialty',
    description:
      'Italian sausage, pepperoni, onions, sweet banana peppers, cheddar, and mozzarella cheese built on our special BBQ sauce.',
    variants: [
      { label: '12" Med', cashPrice: 19.75 },
      { label: '14" Lg', cashPrice: 22.75 },
    ],
  },
  {
    id: 'pizza-bbq-chicken',
    category: 'signature-pizzas',
    name: 'BBQ Chicken Pizza',
    description:
      'Seasoned chicken loaded onto our balanced not-too-tangy, not-too-sweet barbeque sauce with green peppers, onions, ripe tomatoes, and mozzarella.',
    variants: [
      { label: '12" Med', cashPrice: 19.75 },
      { label: '14" Lg', cashPrice: 22.75 },
    ],
  },
  {
    id: 'pizza-chicken-club',
    category: 'signature-pizzas',
    name: 'Chicken Club Pizza',
    description:
      'Seasoned chicken, crisp bacon, onions, green peppers, fresh tomatoes, and mozzarella cheese baked on a creamy white sauce.',
    variants: [
      { label: '12" Med', cashPrice: 19.75 },
      { label: '14" Lg', cashPrice: 22.75 },
    ],
  },
  {
    id: 'pizza-vegetarian',
    category: 'signature-pizzas',
    name: 'The Vegetarian',
    description:
      'Fresh onions, green and black olives, thin-sliced mushrooms, green peppers, plump ripe tomatoes, and pure mozzarella. Banana & jalapeño peppers upon request.',
    variants: [
      { label: '12" Med', cashPrice: 19.75 },
      { label: '14" Lg', cashPrice: 22.75 },
    ],
  },

  // BAR-B-QUE & WINGS
  {
    id: 'bbq-pulled-pork-sandwich',
    category: 'bbq-wings',
    name: 'Pulled Pork Sandwich',
    kicker: 'Best Seller',
    description: 'Slow-smoked over real hickory hardwood and piled high with Timmy’s signature BBQ sauce.',
    image: ASSETS.pulledPorkSandwich,
    imageAlt: 'Pulled pork sandwich on a toasted golden bun with dark smoked bark and house BBQ sauce',
    variants: [{ label: 'Sandwich', cashPrice: 8.99 }],
  },
  {
    id: 'bbq-pulled-chicken-sandwich',
    category: 'bbq-wings',
    name: 'Pulled Chicken BBQ Sandwich',
    description: 'Tender hickory-smoked pulled chicken finished with our house-crafted barbeque glaze.',
    variants: [{ label: 'Sandwich', cashPrice: 8.99 }],
  },
  {
    id: 'bbq-pulled-pork-nachos',
    category: 'bbq-wings',
    name: 'Pulled Pork Nachos',
    kicker: 'Popular',
    description:
      'Smoked pulled pork, BBQ sauce, onions, banana peppers, cheddar cheese, and fresh tomatoes. Jalapeño peppers added upon request.',
    image: ASSETS.pulledPorkNachos,
    imageAlt: 'Pulled pork nachos layered with melted cheddar, banana peppers, onions, diced tomatoes and BBQ sauce',
    variants: [{ label: 'Full Order', cashPrice: 11.99 }],
  },
  {
    id: 'bbq-pulled-chicken-nachos',
    category: 'bbq-wings',
    name: 'Pulled Chicken Nachos',
    description:
      'Smoked pulled chicken, BBQ sauce, onions, banana peppers, cheddar cheese, and fresh tomatoes. Jalapeño peppers added upon request.',
    variants: [{ label: 'Full Order', cashPrice: 11.99 }],
  },
  {
    id: 'bbq-rib-tips',
    category: 'bbq-wings',
    name: 'Rib Tips',
    kicker: 'Smoked Daily',
    description: 'Juicy, deeply seasoned hickory-smoked rib tips glazed in Timmy’s pitmaster BBQ sauce.',
    image: ASSETS.bbqRibTips,
    imageAlt: 'Chopped hickory-smoked pork rib tips with caramelized bark and glossy BBQ glaze',
    variants: [{ label: 'Order', cashPrice: 10.99 }],
  },
  {
    id: 'wings-6pc',
    category: 'bbq-wings',
    name: 'Hickory Smoked Wings',
    kicker: 'Hot · Mild · BBQ',
    description:
      'Jumbo wings slow-smoked over hickory wood and tossed in Hot, Mild, or BBQ sauce. Served with Ranch or Bleu Cheese upon request.',
    image: ASSETS.hickorySmokedWings,
    imageAlt: 'Six bone-in hickory-smoked chicken wings with burnished skin and glossy BBQ glaze',
    variants: [
      { label: '6 pc', cashPrice: 9.99 },
      { label: '12 pc', cashPrice: 16.99 },
      { label: '25 pc', cashPrice: 30.99 },
    ],
  },

  // ITALIAN SUBMARINES
  {
    id: 'sub-grinder',
    category: 'italian-subs',
    name: 'Grinder',
    kicker: 'House Favorite',
    description:
      'Ham, salami, crisp lettuce, onions, green peppers, mozzarella cheese, and house pizza sauce on freshly baked Old World French bread.',
    image: ASSETS.grinderSub,
    imageAlt: 'Twelve-inch Grinder sub on rustic French bread with ham, salami, melted mozzarella, lettuce, onions, green peppers and pizza sauce',
    variants: [
      { label: 'Half (~6")', cashPrice: 7.99 },
      { label: 'Whole (~12")', cashPrice: 13.5 },
    ],
  },
  {
    id: 'sub-stromboli',
    category: 'italian-subs',
    name: 'Stromboli',
    description: 'Savory Italian sausage, sweet banana peppers, onions, melted mozzarella, and scratch pizza sauce.',
    variants: [
      { label: 'Half (~6")', cashPrice: 7.99 },
      { label: 'Whole (~12")', cashPrice: 13.5 },
    ],
  },
  {
    id: 'sub-chicken-club',
    category: 'italian-subs',
    name: 'Chicken Club Sub',
    description: 'Seasoned chicken, smoky bacon, mozzarella cheese, onions, green peppers, ripe tomatoes, and Ranch.',
    variants: [
      { label: 'Half (~6")', cashPrice: 7.99 },
      { label: 'Whole (~12")', cashPrice: 13.5 },
    ],
  },
  {
    id: 'sub-cordon-blu',
    category: 'italian-subs',
    name: "Timmy's Cordon Blu",
    description: 'Seasoned chicken, tender ham, crisp bacon, melted mozzarella cheese, and creamy Ranch dressing.',
    variants: [
      { label: 'Half (~6")', cashPrice: 7.99 },
      { label: 'Whole (~12")', cashPrice: 13.5 },
    ],
  },
  {
    id: 'sub-buffalo-chicken',
    category: 'italian-subs',
    name: 'Buffalo Chicken Sub',
    description: 'Chicken smothered in spicy Buffalo sauce, melted mozzarella cheese, fresh onions, and Ranch dressing.',
    variants: [
      { label: 'Half (~6")', cashPrice: 7.99 },
      { label: 'Whole (~12")', cashPrice: 13.5 },
    ],
  },
  {
    id: 'sub-ham-cheese',
    category: 'italian-subs',
    name: 'Ham & Cheese',
    description: 'Tender sliced ham stacked generously with melted mozzarella cheese and our scratch-made pizza sauce.',
    variants: [
      { label: 'Half (~6")', cashPrice: 7.99 },
      { label: 'Whole (~12")', cashPrice: 13.5 },
    ],
  },

  // CRAZY DOUGH & BREAD
  {
    id: 'crazy-dough-specialty',
    category: 'crazy-dough',
    name: 'Crazy Dough Pizza — Specialty',
    kicker: 'Local Legend',
    description:
      'Individual hand-crafted personal pie topped with any of our specialty combinations. Like a snowflake, no two are ever the same.',
    variants: [{ label: 'Personal', cashPrice: 9.99 }],
  },
  {
    id: 'crazy-dough-two-top',
    category: 'crazy-dough',
    name: 'Crazy Dough Pizza — Two Toppings',
    description: 'Single-serving scratch-dough pizza built with your choice of two regular toppings and mozzarella.',
    variants: [{ label: 'Personal', cashPrice: 7.99 }],
  },
  {
    id: 'crazy-dough-cheese',
    category: 'crazy-dough',
    name: 'Crazy Dough with Cheese',
    description: 'Warm, golden scratch-baked crazy dough smothered in bubbling mozzarella cheese.',
    variants: [{ label: 'Order', cashPrice: 6.99 }],
  },
  {
    id: 'garlic-bread-cheese',
    category: 'crazy-dough',
    name: 'Garlic Bread with Cheese',
    description: 'House-baked Old World French bread brushed with garlic butter and baked golden under mozzarella.',
    variants: [{ label: 'Order', cashPrice: 6.99 }],
  },

  // ROLLS, DIPS & DRINKS
  {
    id: 'roll-sausage',
    category: 'rolls-sides',
    name: 'Sausage Roll',
    kicker: 'Guest Favorite',
    description:
      'Ground Italian sausage, juicy onions, and a mound of mozzarella wrapped in homemade pizza dough. Served with BBQ sauce upon request.',
    image: ASSETS.sausageRoll,
    imageAlt: 'Baked homemade pizza-dough sausage roll sliced diagonally showing Italian sausage, cooked onions and melted mozzarella',
    variants: [{ label: 'Full Roll', cashPrice: 13.5 }],
  },
  {
    id: 'roll-pizza',
    category: 'rolls-sides',
    name: 'Pizza Roll',
    description:
      'Build your own baked roll with any two pizza toppings, scratch pizza sauce, and mozzarella wrapped in fresh dough.',
    variants: [{ label: 'Full Roll', cashPrice: 13.5 }],
  },
  {
    id: 'dips-cup',
    category: 'rolls-sides',
    name: 'House Dipping Sauces',
    description: 'Garlic Butter · Nacho Cheese · Ranch · Bleu Cheese · BBQ Sauce · Pizza Sauce · Buffalo Sauce.',
    variants: [{ label: 'Cup', cashPrice: 0.75 }],
  },
  {
    id: 'drink-can',
    category: 'rolls-sides',
    name: 'Can of Soda / Pop',
    description: 'Ice-cold assorted 12 oz canned sodas.',
    variants: [{ label: '12 oz Can', cashPrice: 1.25 }],
  },
  {
    id: 'drink-2liter',
    category: 'rolls-sides',
    name: '2-Liter Soda',
    description: 'Assorted family-size 2-liter sodas for dine-in or carryout.',
    variants: [{ label: '2 Liter', cashPrice: 3.99 }],
  },
];

export const CRUST_UPGRADES = [
  {
    id: 'original',
    name: 'Homemade Hand-Tossed',
    detail: 'Scratch-made dough baked golden',
    medAdd: 0,
    lgAdd: 0,
    mediumOnly: false,
  },
  {
    id: 'pan',
    name: "Timmy's Original Pan Style",
    detail: 'Thick, airy pan-baked golden crust',
    medAdd: 3.0,
    lgAdd: 6.0,
    mediumOnly: false,
  },
  {
    id: 'chicago',
    name: 'Chicago Style',
    detail: 'Extra cheese, extra topping, double crust & secret spice',
    medAdd: 9.0,
    lgAdd: 10.0,
    mediumOnly: false,
  },
  {
    id: 'gluten-friendly',
    name: 'Gluten Friendly Thin',
    detail: '12" Medium thin crust only',
    medAdd: 4.0,
    lgAdd: 0,
    mediumOnly: true,
  },
] as const;

export const REGULAR_TOPPINGS = [
  'Sausage',
  'Pepperoni',
  'Ham',
  'Beef',
  'Green Peppers',
  'Banana Peppers',
  'Onions',
  'Jalapeños',
  'Green Olives',
  'Black Olives',
  'Mushrooms',
  'Tomatoes',
  'Anchovies',
] as const;

export const SPECIAL_TOPPINGS = ['Bacon', 'Chicken'] as const;

export const DIPPING_SAUCES = [
  'Garlic Butter',
  'Nacho Cheese',
  'Ranch',
  'Bleu Cheese',
  'BBQ Sauce',
  'Pizza Sauce',
  'Buffalo Sauce',
] as const;

export interface ReviewQuote {
  id: string;
  quote: string;
  source: string;
  highlight: string;
  rating: string;
}

export const REVIEWS: ReviewQuote[] = [
  {
    id: 'rev-1',
    quote: 'Best Chicago style pizza around Indiana — perfect every time.',
    source: 'Garrett Guest Review',
    highlight: 'Chicago Style Pizza',
    rating: '5.0 / 5',
  },
  {
    id: 'rev-2',
    quote: 'The Chicago Style pizza is massive and can easily feed a family of four.',
    source: 'Verified Local Diner',
    highlight: 'Generous Portions',
    rating: '5.0 / 5',
  },
  {
    id: 'rev-3',
    quote: 'Specialties like smoked wings, crazy dough, and sausage rolls are highly recommended.',
    source: 'Yelp Community',
    highlight: 'Wings & Crazy Dough',
    rating: '4.5 / 5',
  },
  {
    id: 'rev-4',
    quote: 'Excellent service, great care for the customer, and great pride in the business — 5 stars just for that!',
    source: 'Northeast Indiana Diner',
    highlight: 'Family Hospitality',
    rating: '5.0 / 5',
  },
];

export const REPUTATION_STATS = [
  { value: '1999', label: 'Smoking BBQ Since' },
  { value: '4.5 / 5', label: 'Yelp & Restaurantji (90+ Ratings)' },
  { value: '30+ Yrs', label: 'Scratch Pizza Craft' },
  { value: 'Up to 1,000', label: 'Catering Capacity' },
] as const;

export const STORY_MILESTONES = [
  {
    year: '1999',
    title: 'The Backyard Smoker',
    body: 'Timmy started a home BBQ catering operation with a hand-built backyard smoker. Neighbors knew when Timmy was cooking up a storm because you could smell the hickory smoke two blocks down the street.',
  },
  {
    year: 'Competitions',
    title: 'National BBQ Circuit & Trophies',
    body: 'Taking northeast Indiana smoke on the road, Timmy’s became a regular at BBQ fairs and regional competitions across the nation — routinely bringing home a trophy or two.',
  },
  {
    year: 'Scratch Kitchen',
    title: 'Old World Bread & Homemade Dough',
    body: 'Over 30 years of pizza experience and 18+ years of pitmaster craft came under one roof: dough and sauce made from scratch, French sub rolls baked the Old World way, and massive Chicago-style double-crust pies.',
  },
] as const;
