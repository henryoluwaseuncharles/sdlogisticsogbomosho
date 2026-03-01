import waWewoImg from "@/assets/wa-wewo.jpg";

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image?: string;
  popular?: boolean;
}

export interface Restaurant {
  id: string;
  name: string;
  cuisine: string;
  rating: number;
  time: string;
  fee: string;
  tag: string | null;
  img: string;
  description: string;
  menu: MenuItem[];
}

export const restaurants: Restaurant[] = [
  {
    id: "item7go",
    name: "Item7go",
    cuisine: "Fast Food",
    rating: 4.8,
    time: "15-25",
    fee: "Free",
    tag: "Popular",
    img: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=800&h=400&fit=crop",
    description: "Quick bites and affordable meals loved across Ogbomosho. From rice combos to wraps — always fresh.",
    menu: [
      { id: "i7-1", name: "Jollof Rice & Chicken", description: "Smoky party-style jollof with grilled chicken", price: 2500, category: "Rice", popular: true, image: "https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?w=300&h=200&fit=crop" },
      { id: "i7-2", name: "Fried Rice & Beef", description: "Veggie fried rice with peppered beef", price: 2500, category: "Rice", image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=300&h=200&fit=crop" },
      { id: "i7-3", name: "Chicken Burger", description: "Crispy chicken patty, lettuce, mayo", price: 1800, category: "Burgers", popular: true },
      { id: "i7-4", name: "Beef Shawarma", description: "Spiced beef, veggies, garlic sauce in wrap", price: 2000, category: "Wraps" },
      { id: "i7-5", name: "Meat Pie", description: "Flaky pastry with seasoned minced meat", price: 800, category: "Snacks" },
      { id: "i7-6", name: "Doughnut (3pc)", description: "Soft sugar-coated doughnuts", price: 600, category: "Snacks" },
    ],
  },
  {
    id: "alice-place",
    name: "Alice Place",
    cuisine: "Nigerian Cuisine",
    rating: 4.7,
    time: "20-30",
    fee: "Free",
    tag: "Top Rated",
    img: "https://images.unsplash.com/photo-1567521464027-f127ff144326?w=800&h=400&fit=crop",
    description: "Authentic home-style Nigerian dishes made with love. The best amala and soups in Ogbomosho.",
    menu: [
      { id: "ap-1", name: "Amala & Ewedu", description: "Smooth amala with ewedu and gbegiri soup", price: 1500, category: "Swallow", popular: true },
      { id: "ap-2", name: "Pounded Yam & Egusi", description: "Pounded yam with rich egusi soup and assorted meat", price: 2500, category: "Swallow", popular: true },
      { id: "ap-3", name: "Eba & Okra Soup", description: "Garri with fresh okra soup and fish", price: 2000, category: "Swallow" },
      { id: "ap-4", name: "Jollof Rice & Plantain", description: "Jollof rice with fried plantain and turkey", price: 2500, category: "Rice" },
      { id: "ap-5", name: "Pepper Soup", description: "Spicy goat meat pepper soup", price: 2000, category: "Soups" },
    ],
  },
  {
    id: "alata-milk-and-honey",
    name: "Alata Milk and Honey",
    cuisine: "Drinks & Smoothies",
    rating: 4.6,
    time: "10-20",
    fee: "Free",
    tag: "Fast",
    img: "https://images.unsplash.com/photo-1544145945-f90425340c7e?w=800&h=400&fit=crop",
    description: "Refreshing drinks, smoothies, and milkshakes to cool you down. Fresh fruits blended to perfection.",
    menu: [
      { id: "amh-1", name: "Zobo Drink", description: "Chilled hibiscus drink with ginger and pineapple", price: 500, category: "Drinks", popular: true },
      { id: "amh-2", name: "Chapman", description: "Classic Nigerian cocktail with Fanta, Sprite & bitters", price: 800, category: "Drinks", popular: true },
      { id: "amh-3", name: "Banana Smoothie", description: "Fresh banana blended with milk and honey", price: 1000, category: "Smoothies" },
      { id: "amh-4", name: "Tiger Nut Milk (Kunun Aya)", description: "Creamy tiger nut drink with coconut", price: 800, category: "Smoothies" },
      { id: "amh-5", name: "Fresh Yoghurt Parfait", description: "Layered yoghurt with granola and fruits", price: 1200, category: "Desserts" },
    ],
  },
  {
    id: "lagos-kitchen",
    name: "Lagos Kitchen",
    cuisine: "Nigerian & Continental",
    rating: 4.8,
    time: "25-35",
    fee: "₦300",
    tag: "New",
    img: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=800&h=400&fit=crop",
    description: "Bringing Lagos-style flavors to Ogbomosho. Sizzling grills, tasty rice dishes, and more.",
    menu: [
      { id: "lk-1", name: "Ofada Rice & Sauce", description: "Local rice with spicy ofada sauce and assorted", price: 3000, category: "Rice", popular: true },
      { id: "lk-2", name: "Peppered Chicken", description: "Grilled chicken in fiery pepper sauce", price: 2500, category: "Grills", popular: true },
      { id: "lk-3", name: "Spaghetti Bolognese", description: "Spaghetti with rich meat sauce", price: 2000, category: "Pasta" },
      { id: "lk-4", name: "Grilled Tilapia", description: "Whole grilled tilapia with pepper sauce", price: 3500, category: "Grills" },
      { id: "lk-5", name: "Coleslaw", description: "Fresh cabbage and carrot salad", price: 500, category: "Sides" },
    ],
  },
  {
    id: "ace-supermarket",
    name: "Ace Supermarket",
    cuisine: "Groceries & Essentials",
    rating: 4.5,
    time: "15-30",
    fee: "₦200",
    tag: null,
    img: "https://images.unsplash.com/photo-1604719312566-8912e9227c6a?w=800&h=400&fit=crop",
    description: "Your go-to supermarket in Ogbomosho. Groceries, snacks, drinks, and household items delivered.",
    menu: [
      { id: "as-1", name: "Pack of Indomie (x5)", description: "Instant noodles, assorted flavors", price: 1500, category: "Groceries", popular: true },
      { id: "as-2", name: "Coke (50cl x6)", description: "Coca-Cola pack of 6", price: 1800, category: "Drinks" },
      { id: "as-3", name: "Golden Penny Spaghetti", description: "500g pack", price: 800, category: "Groceries" },
      { id: "as-4", name: "Peak Milk (Tin)", description: "Evaporated milk, 170g tin", price: 600, category: "Groceries" },
      { id: "as-5", name: "Bread (Sliced)", description: "Freshly baked sliced bread", price: 1200, category: "Bakery", popular: true },
    ],
  },
  {
    id: "chicken-republic",
    name: "Chicken Republic",
    cuisine: "Fast Food",
    rating: 4.7,
    time: "20-30",
    fee: "₦250",
    tag: "Popular",
    img: "https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?w=800&h=400&fit=crop",
    description: "Nigeria's favorite chicken spot. Crispy fried chicken, burgers, rice meals, and more.",
    menu: [
      { id: "cr-1", name: "Crunchy Chicken Meal", description: "2pc crunchy fried chicken with jollof rice", price: 3500, category: "Meals", popular: true },
      { id: "cr-2", name: "Chicken Wrap", description: "Grilled chicken in tortilla with veggies", price: 2500, category: "Wraps", popular: true },
      { id: "cr-3", name: "Popcorn Chicken", description: "Bite-sized crispy chicken pieces", price: 1800, category: "Snacks" },
      { id: "cr-4", name: "Chips & Ketchup", description: "Golden fries with ketchup", price: 1000, category: "Sides" },
      { id: "cr-5", name: "Chicken Burger", description: "Crispy chicken fillet burger", price: 2200, category: "Burgers" },
    ],
  },
  {
    id: "perozona",
    name: "Perozona",
    cuisine: "Grills & BBQ",
    rating: 4.6,
    time: "25-40",
    fee: "Free",
    tag: null,
    img: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800&h=400&fit=crop",
    description: "Smoky grills, suya, and BBQ done right. Perfect for when you want that charcoal flavor.",
    menu: [
      { id: "pz-1", name: "Suya (Beef)", description: "Spiced grilled beef skewers with onions", price: 2000, category: "Grills", popular: true },
      { id: "pz-2", name: "Chicken Suya", description: "Grilled chicken strips with yaji spice", price: 2500, category: "Grills", popular: true },
      { id: "pz-3", name: "Ram Suya", description: "Tender grilled ram with suya spice", price: 3000, category: "Grills" },
      { id: "pz-4", name: "Suya Jollof Rice", description: "Jollof rice topped with sliced suya", price: 2500, category: "Combos" },
    ],
  },
  {
    id: "bitemore",
    name: "Bitemore",
    cuisine: "Snacks & Fast Food",
    rating: 4.5,
    time: "15-25",
    fee: "₦150",
    tag: null,
    img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&h=400&fit=crop",
    description: "Quick bites, sharwama, burgers, and snacks to keep you going throughout the day.",
    menu: [
      { id: "bm-1", name: "Mega Shawarma", description: "Large beef shawarma with extra sauce", price: 2500, category: "Wraps", popular: true },
      { id: "bm-2", name: "Mini Pizza", description: "Personal-size pizza with toppings", price: 2000, category: "Pizza" },
      { id: "bm-3", name: "Spring Rolls (4pc)", description: "Crispy veggie spring rolls", price: 800, category: "Snacks" },
      { id: "bm-4", name: "Sausage Roll (2pc)", description: "Flaky pastry with seasoned sausage", price: 600, category: "Snacks" },
    ],
  },
  {
    id: "iya-samad",
    name: "Iya Samad",
    cuisine: "Local Dishes",
    rating: 4.9,
    time: "20-35",
    fee: "Free",
    tag: "Top Rated",
    img: "https://images.unsplash.com/photo-1567521464027-f127ff144326?w=800&h=400&fit=crop",
    description: "Mama's cooking at its finest. Hearty local meals with generous portions and unbeatable taste.",
    menu: [
      { id: "is-1", name: "Amala Special", description: "Amala with ewedu, gbegiri, and assorted meat", price: 2000, category: "Swallow", popular: true },
      { id: "is-2", name: "Beans & Plantain", description: "Honey beans with fried ripe plantain", price: 1500, category: "Local", popular: true },
      { id: "is-3", name: "Yam Porridge", description: "Spicy yam pottage with palm oil and fish", price: 1500, category: "Local" },
      { id: "is-4", name: "Moi Moi", description: "Steamed bean pudding with egg and fish", price: 500, category: "Sides" },
    ],
  },
  {
    id: "iya-igbo",
    name: "Iya Igbo",
    cuisine: "Eastern Nigerian",
    rating: 4.7,
    time: "25-35",
    fee: "₦200",
    tag: null,
    img: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800&h=400&fit=crop",
    description: "Igbo delicacies prepared with authentic recipes. Ofe Nsala, Abacha, and more.",
    menu: [
      { id: "ig-1", name: "Ofe Nsala & Pounded Yam", description: "White soup with catfish and pounded yam", price: 3000, category: "Swallow", popular: true },
      { id: "ig-2", name: "Abacha (African Salad)", description: "Cassava flakes with ugba and palm oil dressing", price: 1500, category: "Local" },
      { id: "ig-3", name: "Ofe Oha & Fufu", description: "Ora leaf soup with assorted meat and fufu", price: 2500, category: "Swallow" },
      { id: "ig-4", name: "Nkwobi", description: "Spicy cow foot in palm oil sauce", price: 3000, category: "Specials", popular: true },
    ],
  },
  {
    id: "bangees",
    name: "Bangees",
    cuisine: "Shawarma & Grills",
    rating: 4.6,
    time: "15-25",
    fee: "Free",
    tag: "Fast",
    img: "https://images.unsplash.com/photo-1529006557810-274b9b2fc783?w=800&h=400&fit=crop",
    description: "Home of the loaded shawarma. Grills, wraps, and quick bites for every craving.",
    menu: [
      { id: "bg-1", name: "Loaded Shawarma", description: "Double meat shawarma with all toppings", price: 3000, category: "Wraps", popular: true },
      { id: "bg-2", name: "Chicken Shawarma", description: "Classic chicken shawarma wrap", price: 2000, category: "Wraps" },
      { id: "bg-3", name: "Grilled Chicken Wings", description: "Spiced and chargrilled wings (6pc)", price: 2500, category: "Grills", popular: true },
      { id: "bg-4", name: "Fries & Chicken", description: "Crispy fries with grilled chicken strips", price: 2000, category: "Combos" },
    ],
  },
  {
    id: "wa-wewo",
    name: "Wá Wewọ́",
    cuisine: "Local Fast Food",
    rating: 4.5,
    time: "15-20",
    fee: "Free",
    tag: null,
    img: waWewoImg,
    description: "Affordable and quick local meals. Rice, beans, swallow, and more — always ready. Take out available.",
    menu: [
      // Swallow
      { id: "ww-1", name: "Amala", description: "Smooth amala served with your choice of soup", price: 400, category: "Swallow", popular: true },
      { id: "ww-2", name: "Semo", description: "Semovita served with your choice of soup", price: 400, category: "Swallow" },
      { id: "ww-3", name: "Eba", description: "Garri served with your choice of soup", price: 400, category: "Swallow" },
      { id: "ww-4", name: "Fufu", description: "Fufu served with your choice of soup", price: 400, category: "Swallow" },
      { id: "ww-5", name: "Iyan (Pounded Yam)", description: "Pounded yam served with your choice of soup", price: 500, category: "Swallow" },
      // Rice & Grains
      { id: "ww-6", name: "White Rice", description: "White rice with stew", price: 400, category: "Rice & Grains", popular: true },
      { id: "ww-7", name: "Beans", description: "Cooked beans served hot", price: 400, category: "Rice & Grains" },
      { id: "ww-8", name: "Jollof Rice", description: "Smoky party-style jollof rice", price: 500, category: "Rice & Grains", popular: true },
      { id: "ww-9", name: "Fried Rice", description: "Veggie fried rice", price: 500, category: "Rice & Grains" },
      { id: "ww-10", name: "Pasta", description: "Spaghetti or macaroni with sauce", price: 500, category: "Rice & Grains" },
      // Sides
      { id: "ww-11", name: "Plantain (3pcs)", description: "Fried ripe plantain", price: 200, category: "Sides" },
      // Protein
      { id: "ww-12", name: "Beef", description: "Peppered beef", price: 500, category: "Protein", popular: true },
      { id: "ww-13", name: "Assorted Meat", description: "Mixed assorted meat", price: 500, category: "Protein" },
      { id: "ww-14", name: "Boiled Egg", description: "Boiled egg", price: 400, category: "Protein" },
      { id: "ww-15", name: "Fried Meat", description: "Deep fried seasoned meat", price: 500, category: "Protein" },
      { id: "ww-16", name: "Goat Meat", description: "Peppered goat meat", price: 1500, category: "Protein" },
      { id: "ww-17", name: "Assorted Goat Meat", description: "Mixed goat meat assorted", price: 1000, category: "Protein" },
      { id: "ww-18", name: "Ponmo", description: "Peppered cow skin", price: 500, category: "Protein" },
      { id: "ww-19", name: "Titus Fish", description: "Fried titus fish", price: 1200, category: "Protein" },
      { id: "ww-20", name: "Peppered Panla (Small)", description: "Peppered stockfish - small size", price: 1000, category: "Protein" },
      { id: "ww-21", name: "Peppered Panla (Medium)", description: "Peppered stockfish - medium size", price: 1200, category: "Protein" },
      { id: "ww-22", name: "Peppered Panla (Large)", description: "Peppered stockfish - large size", price: 1500, category: "Protein" },
    ],
  },
];
