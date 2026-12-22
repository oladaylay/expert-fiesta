// === Product catalog ===
// Real Chow Republic products and pricing (from invoice history, updated from the latest
// catalogue). `image` is an emoji fallback; `photo`, where present, is a real product photo
// and takes priority over the emoji in the shop and cart.
const PRODUCTS = [
  {
    id: "chicken-laps",
    name: "Chicken Laps",
    category: "Fresh Poultry",
    price: 5800,
    unit: "per kg",
    image: "🐔",
    photo: "images/products/chicken-laps.jpg",
    photoPosition: "center 78%",
    description: "Fresh chicken laps (thigh and drumstick), sold by the kilo."
  },
  {
    id: "chicken-quarters",
    name: "Chicken Quarters",
    category: "Fresh Poultry",
    price: 5800,
    unit: "per kg",
    image: "🐔",
    photo: "images/products/chicken-quarters.jpg",
    description: "Fresh chicken quarters (chest, wings, thighs & drumstick), sold by the kilo."
  },
  {
    id: "boneless-chicken-breast",
    name: "Boneless Chicken Breast",
    category: "Fresh Poultry",
    price: 7000,
    unit: "per kg",
    image: "🐔",
    photo: "images/products/boneless-chicken-breast.jpg",
    description: "Fresh boneless chicken breast, sold by the kilo."
  },
  {
    id: "chicken-wings",
    name: "Chicken Wings",
    category: "Fresh Poultry",
    price: 6000,
    unit: "per kg",
    image: "🐔",
    photo: "images/products/chicken-wings.jpg",
    description: "Fresh chicken wings, sold by the kilo."
  },
  {
    id: "chicken-gizzard",
    name: "Chicken Gizzard",
    category: "Fresh Poultry",
    price: 6000,
    unit: "per kg",
    image: "🐔",
    photo: "images/products/chicken-gizzard.jpg",
    description: "Fresh chicken gizzards, sold by the kilo."
  },
  {
    id: "chicken-head-feet",
    name: "Chicken Head & Feet",
    category: "Fresh Poultry",
    price: 3200,
    unit: "per kg",
    image: "🐔",
    photo: "images/products/chicken-head-feet.jpg",
    description: "Chicken head and feet for stock and pepper soup, sold by the kilo."
  },
  {
    id: "whole-chicken",
    name: "Whole Chicken",
    category: "Fresh Poultry",
    price: 15000,
    unit: "per each",
    image: "🐔",
    photo: "images/products/whole-chicken.jpg",
    description: "One whole fresh chicken."
  },
  {
    id: "smoked-chicken-pack",
    name: "Smoked Chicken Pack",
    category: "Smoked & Grilled",
    price: 7500,
    unit: "per pack",
    image: "🔥",
    photo: "images/products/smoked-chicken-pack.jpg",
    description: "Smoked chicken, packed per kg."
  },
  {
    id: "smoked-chicken-laps",
    name: "Smoked Chicken Laps",
    category: "Smoked & Grilled",
    price: 7500,
    unit: "per pack",
    image: "🔥",
    photo: "images/products/smoked-chicken-laps.jpg",
    description: "Smoked chicken laps, packed per kg."
  },
  {
    id: "smoked-turkey-pack",
    name: "Smoked Turkey Pack",
    category: "Turkey",
    price: 18000,
    unit: "per pack",
    image: "🦃",
    photo: "images/products/smoked-turkey-pack.jpg",
    description: "Smoked turkey, packed per kg."
  },
  {
    id: "smoked-mackerel-pack",
    name: "Smoked Mackerel Pack",
    category: "Fish",
    price: 15000,
    unit: "per pack",
    image: "🐟",
    photo: "images/products/smoked-mackerel-pack.jpg",
    description: "Smoked mackerel (3 pieces), packed."
  },
  {
    id: "bulk-5kg-chicken-quarters",
    name: "5kg Chicken Quarters",
    category: "Bulk Packs",
    price: 29000,
    unit: "per 5kg box",
    image: "📦",
    photo: "images/products/chicken-quarters.jpg",
    description: "Five-kilo box of fresh chicken quarters."
  },
  {
    id: "bulk-5kg-chicken-laps",
    name: "5kg Chicken Laps",
    category: "Bulk Packs",
    price: 29000,
    unit: "per 5kg box",
    image: "📦",
    photo: "images/products/chicken-laps.jpg",
    photoPosition: "center 78%",
    description: "Five-kilo box of fresh chicken laps."
  },
  {
    id: "bulk-10kg-chicken-quarters",
    name: "10kg Chicken Quarters Bag",
    category: "Bulk Packs",
    price: 58000,
    unit: "per 10kg box",
    image: "📦",
    photo: "images/products/chicken-quarters.jpg",
    description: "Ten-kilo box of fresh chicken quarters."
  },
  {
    id: "bulk-10kg-chicken-laps",
    name: "10kg Chicken Laps Bag",
    category: "Bulk Packs",
    price: 58000,
    unit: "per 10kg box",
    image: "📦",
    photo: "images/products/chicken-laps.jpg",
    photoPosition: "center 78%",
    description: "Ten-kilo box of fresh chicken laps. Our best seller."
  },
  {
    id: "bulk-5kg-smoked-chicken-box",
    name: "5kg Smoked Chicken Box",
    category: "Bulk Packs",
    price: 40000,
    unit: "per 5kg box",
    image: "📦",
    photo: "images/products/smoked-chicken-pack.jpg",
    description: "Five-kilo box of smoked chicken for events and stocking up."
  },
  {
    id: "bulk-5kg-smoked-turkey-box",
    name: "5kg Smoked Turkey Box",
    category: "Bulk Packs",
    price: 88000,
    unit: "per 5kg box",
    image: "📦",
    photo: "images/products/smoked-turkey-pack.jpg",
    description: "Five-kilo box of smoked turkey."
  },
  {
    id: "bulk-10kg-fresh-turkey",
    name: "10kg Turkey Bag",
    category: "Bulk Packs",
    price: 100000,
    unit: "per 10kg bag",
    image: "📦",
    photo: "images/products/bulk-10kg-fresh-turkey.jpg",
    photoPosition: "center 52%",
    description: "Ten-kilo bag of fresh turkey blankets."
  },
  {
    id: "platter-20pc-chicken",
    name: "20-Piece Chicken Platter",
    category: "Platters & Bundles",
    price: 40000,
    unit: "per platter",
    image: "🍽️",
    photo: "images/products/platter-20pc-chicken.jpg",
    description: "Platter of 20 pieces of grilled chicken ready-to-eat, made for sharing."
  },
  {
    id: "platter-bbq-gizzards",
    name: "BBQ Chicken Gizzards",
    category: "Platters & Bundles",
    price: 50000,
    unit: "per platter",
    image: "🍽️",
    photo: "images/products/platter-bbq-gizzards.jpg",
    description: "20 grilled chicken gizzards, on skewers, ready-to-eat, served as a platter."
  },
  {
    id: "platter-mixed-bbq-combo",
    name: "Mixed (BBQ Combo) Platter",
    category: "Platters & Bundles",
    price: 65000,
    unit: "per platter",
    image: "🍽️",
    photo: "images/products/platter-mixed-bbq-combo.jpg",
    description: "Mixed BBQ combo platter: turkey, chicken, mackerel."
  },
  {
    id: "platter-fried-plantain",
    name: "Fried Plantain Platter",
    category: "Platters & Bundles",
    price: 10000,
    unit: "per platter",
    image: "🍽️",
    photo: "images/products/platter-fried-plantain.jpg",
    description: "Platter of fried plantain, a side for grills."
  },
  {
    id: "platter-fried-yam",
    name: "Fried Yam Platter",
    category: "Platters & Bundles",
    price: 10000,
    unit: "per platter",
    image: "🍽️",
    photo: "images/products/platter-fried-yam.jpg",
    description: "Platter of fried yam, a side for grills."
  },
  {
    id: "platter-fried-potatoes",
    name: "Fried Potatoes Platter",
    category: "Platters & Bundles",
    price: 10000,
    unit: "per platter",
    image: "🍽️",
    photo: "images/products/platter-fried-potatoes.jpg",
    description: "Platter of fried potatoes, a side for grills."
  },
  {
    id: "bundle-smokey-goodness",
    name: "Smokey-Goodness Bundle",
    category: "Platters & Bundles",
    price: 60000,
    unit: "per bundle",
    image: "🍽️",
    photo: "images/products/bundle-smokey-goodness.jpg",
    description: "Value bundle from the Smoky-Goodness range."
  },

  // --- Previously sold items, re-added below. Not invoiced since 2025 — prices are the last
  // one quoted, so confirm/update before relying on them. ---
  {
    id: "smoked-goat-meat-pack",
    name: "Smoked Goat Meat Pack",
    category: "Goat, Ram & Pork",
    price: 8250,
    unit: "per pack",
    image: "🐐",
    photo: "images/products/smoked-goat-meat-pack.jpg",
    description: "Smoked goat meat, packed and ready to eat."
  },
  {
    id: "smoked-ram-pack",
    name: "Smoked Ram Pack",
    category: "Goat, Ram & Pork",
    price: 10000,
    unit: "per pack",
    image: "🐐",
    photo: "images/products/smoked-ram-pack.jpg",
    description: "Smoked ram meat, packed and ready to eat."
  },
  {
    id: "bulk-5kg-smoked-ram-box",
    name: "5kg Smoked Ram Box",
    category: "Goat, Ram & Pork",
    price: 33500,
    unit: "per 5kg box",
    image: "🐐",
    photo: "images/products/bulk-5kg-smoked-ram-box.jpg",
    photoPosition: "center 54%",
    description: "Five-kilo box of smoked ram."
  },
  {
    id: "bulk-5kg-smoked-goat-box",
    name: "5kg Smoked Goat Box",
    category: "Goat, Ram & Pork",
    price: 32000,
    unit: "per 5kg box",
    image: "🐐",
    photo: "images/products/smoked-goat-meat-pack.jpg",
    description: "Five-kilo box of smoked goat meat."
  },
  {
    id: "fresh-goat-meat-pack",
    name: "Fresh Goat Meat Pack",
    category: "Goat, Ram & Pork",
    price: 5000,
    unit: "per pack",
    image: "🐐",
    photo: "images/products/fresh-goat-meat-pack.jpg",
    description: "Fresh goat meat, packed by the portion."
  },
  {
    id: "fresh-ram-pack",
    name: "Fresh Ram Pack",
    category: "Goat, Ram & Pork",
    price: 4000,
    unit: "per pack",
    image: "🐐",
    photo: "images/products/fresh-ram-pack.jpg",
    photoPosition: "center 46%",
    description: "Fresh ram meat, packed by the portion."
  },
  {
    id: "fresh-pork",
    name: "Fresh Pork",
    category: "Goat, Ram & Pork",
    price: 2500,
    unit: "per kg",
    image: "🐐",
    photo: "images/products/fresh-pork.jpg",
    photoPosition: "center 44%",
    inStock: false,
    description: "Fresh pork, sold by the kilo."
  },
  {
    id: "smoked-pork",
    name: "Smoked Pork",
    category: "Goat, Ram & Pork",
    price: 3500,
    unit: "per pack",
    image: "🐐",
    photo: "images/products/smoked-pork.jpg",
    photoPosition: "center 54%",
    description: "Smoked pork, packed and ready to eat."
  },
  {
    id: "smoked-catfish-pack",
    name: "Smoked Catfish Pack",
    category: "Fish",
    price: 6000,
    unit: "per pack",
    image: "🐟",
    photo: "images/products/smoked-catfish-pack.jpg",
    description: "Smoked catfish, packed and ready to eat."
  },
  {
    id: "bulk-5kg-smoked-catfish-box",
    name: "5kg Smoked Catfish Box",
    category: "Fish",
    price: 29000,
    unit: "per 5kg box",
    image: "🐟",
    photo: "images/products/smoked-catfish-pack.jpg",
    description: "Five-kilo box of smoked catfish."
  },
  {
    id: "fresh-catfish",
    name: "Fresh Catfish",
    category: "Fish",
    price: 1500,
    unit: "per kg",
    image: "🐟",
    photo: "images/products/fresh-catfish.jpg",
    photoPosition: "center 54%",
    inStock: false,
    description: "Fresh catfish, sold by the kilo."
  },
  {
    id: "bulk-10kg-boneless-chicken-breast",
    name: "10kg Boneless Chicken Breast",
    category: "Bulk Packs",
    price: 52000,
    unit: "per 10kg box",
    image: "📦",
    photo: "images/products/boneless-chicken-breast.jpg",
    description: "Ten-kilo box of boneless chicken breast."
  },
  {
    id: "bulk-10kg-chicken-gizzards",
    name: "10kg Chicken Gizzard Bag",
    category: "Bulk Packs",
    price: 60000,
    unit: "per 10kg box",
    image: "📦",
    photo: "images/products/chicken-gizzard.jpg",
    description: "Ten-kilo box of chicken gizzards."
  },
  {
    id: "bulk-5kg-fresh-turkey",
    name: "5kg Turkey Bag",
    category: "Bulk Packs",
    price: 50000,
    unit: "per 5kg bag",
    image: "🦃",
    photo: "images/products/bulk-5kg-fresh-turkey.jpg",
    description: "Five-kilo bag of fresh turkey blankets."
  },
  {
    id: "fresh-turkey",
    name: "Fresh Turkey",
    category: "Turkey",
    price: 10000,
    unit: "per kg",
    image: "🦃",
    photo: "images/products/fresh-turkey.jpg",
    photoPosition: "center 40%",
    description: "Fresh turkey, sold by the kilo."
  },
  {
    id: "turkey",
    name: "Whole Turkey",
    category: "Turkey",
    price: 9000,
    unit: "per each",
    image: "🦃",
    photo: "images/products/turkey.jpg",
    photoPosition: "center 40%",
    inStock: false,
    description: "One whole turkey."
  },
  {
    id: "platter-20pc-turkey",
    name: "20-Piece Turkey Platter",
    category: "Platters & Bundles",
    price: 60000,
    unit: "per platter",
    image: "🍽️",
    photo: "images/products/platter-20pc-turkey.jpg",
    description: "Platter of 20 pieces of grilled turkey, made for sharing."
  },
  {
    id: "platter-20pc-fish-bbq",
    name: "20-Piece Fish BBQ Platter",
    category: "Platters & Bundles",
    price: 20000,
    unit: "per platter",
    image: "🍽️",
    photo: "images/products/platter-20pc-fish-bbq.jpg",
    description: "Platter of 20 pieces of grilled fish BBQ."
  },
  {
    id: "platter-20pc-bbq-chicken-drumstick-thigh",
    name: "20-Piece BBQ Drumsticks/Thighs",
    category: "Platters & Bundles",
    price: 45000,
    unit: "per platter",
    image: "🍽️",
    photo: "images/products/platter-20pc-bbq-chicken-drumstick-thigh.jpg",
    description: "Platter of 20 pieces of BBQ chicken drumstick and thigh."
  },
  {
    id: "platter-20pc-grilled-corn",
    name: "20-Piece Grilled Corn Platter",
    category: "Platters & Bundles",
    price: 10000,
    unit: "per platter",
    image: "🍽️",
    photo: "images/products/platter-20pc-grilled-corn.jpg",
    photoPosition: "center 52%",
    description: "Platter of 20 pieces of grilled corn."
  },
  {
    id: "marinated-chicken-pack",
    name: "Marinated Chicken Pack",
    category: "Smoked & Grilled",
    price: 20000,
    unit: "per pack",
    image: "🔥",
    photo: "images/products/marinated-chicken-pack.jpg",
    photoPosition: "center 54%",
    description: "Marinated chicken, ready to grill."
  },
  {
    id: "eggs-regular",
    name: "Eggs (Regular)",
    category: "Eggs",
    price: 6000,
    unit: "per crate",
    image: "🥚",
    photo: "images/products/eggs-regular.jpg",
    photoPosition: "center 42%",
    description: "Regular-size eggs, sold by the crate."
  },
  {
    id: "eggs-xl",
    name: "Eggs - XL",
    category: "Eggs",
    price: 8000,
    unit: "per crate",
    image: "🥚",
    photo: "images/products/eggs-xl.jpg",
    photoPosition: "center 54%",
    description: "Extra-large eggs, sold by the crate."
  },
  {
    id: "eggs-family-pack",
    name: "Crate of Eggs",
    category: "Eggs",
    price: 6000,
    unit: "per crate",
    image: "🥚",
    photo: "images/products/eggs-crate.jpg",
    photoPosition: "center 44%",
    description: "Full crate of eggs."
  },
  {
    id: "chicken-neck",
    name: "Chicken Neck",
    category: "Fresh Poultry",
    price: 1200,
    unit: "per kg",
    image: "🐔",
    photo: "images/products/chicken-neck.jpg",
    photoPosition: "center 52%",
    description: "Fresh chicken necks, sold by the kilo."
  },
  {
    id: "chicken-liver",
    name: "Chicken Liver",
    category: "Fresh Poultry",
    price: 950,
    unit: "per kg",
    image: "🐔",
    photo: "images/products/chicken-liver.jpg",
    photoPosition: "center 54%",
    description: "Fresh chicken liver, sold by the kilo."
  },
  {
    id: "chicken-bone",
    name: "Chicken Bone",
    category: "Fresh Poultry",
    price: 1050,
    unit: "per kg",
    image: "🐔",
    photo: "images/products/chicken-bone.jpg",
    photoPosition: "center 54%",
    description: "Chicken bones for stock, sold by the kilo."
  }
];

const PRODUCT_CATEGORIES = ["All", ...new Set(PRODUCTS.map(p => p.category))];

function getProductById(id) {
  return PRODUCTS.find(p => p.id === id);
}
