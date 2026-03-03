import waWewoImg from "@/assets/wa-wewo.jpg";
import danjumaBakeryImg from "@/assets/danjuma-bakery.jpg";
import item7goImg from "@/assets/item7go.jpg";
import lagosKitchenImg from "@/assets/lagos-kitchen.jpg";
import alicePlaceImg from "@/assets/alice-place.jpg";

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
    cuisine: "Party Rice & Shawarma",
    rating: 4.8,
    time: "15-25",
    fee: "Free",
    tag: "Popular",
    img: item7goImg,
    description: "Party rice, shawarma, and more — so good! Ogbomosho's go-to spot for delicious plates.",
    menu: [
      // Plates
      { id: "i7-1", name: "A Plate with Chicken", description: "Rice plate served with chicken", price: 3000, category: "Plates", popular: true },
      { id: "i7-2", name: "A Plate with Beef", description: "Rice plate served with beef", price: 2000, category: "Plates", popular: true },
      { id: "i7-3", name: "A Plate with Fish", description: "Rice plate served with fish", price: 2800, category: "Plates" },
      { id: "i7-4", name: "A Plate with Croaker Fish", description: "Rice plate served with croaker fish", price: 3800, category: "Plates" },
      // Extras
      { id: "i7-5", name: "Extra Chicken", description: "Additional chicken portion", price: 1500, category: "Extras" },
      { id: "i7-6", name: "Extra Rice", description: "Additional rice portion", price: 700, category: "Extras" },
      { id: "i7-7", name: "Extra Plantain", description: "Additional fried plantain", price: 300, category: "Extras" },
      { id: "i7-8", name: "Extra Fish", description: "Additional fish portion", price: 1000, category: "Extras" },
      { id: "i7-9", name: "Croaker Fish", description: "Extra croaker fish portion", price: 2000, category: "Extras" },
      { id: "i7-10", name: "Extra Beef", description: "Additional beef portion", price: 200, category: "Extras" },
      // Shawarma & Desserts
      { id: "i7-11", name: "Beef Shawarma", description: "Spiced beef shawarma wrap", price: 2800, category: "Shawarma", popular: true },
      { id: "i7-12", name: "Chicken Shawarma", description: "Chicken shawarma wrap", price: 3000, category: "Shawarma" },
      { id: "i7-13", name: "Coleslaw", description: "Fresh coleslaw side", price: 500, category: "Sides" },
    ],
  },
  {
    id: "alice-place",
    name: "Alice Place",
    cuisine: "Nigerian & Continental",
    rating: 4.7,
    time: "20-30",
    fee: "Free",
    tag: "Top Rated",
    img: alicePlaceImg,
    description: "Authentic home-style Nigerian and continental dishes made with love. The best spot in Ogbomosho.",
    menu: [
      // Rice & Grains
      { id: "ap-1", name: "Fried Rice", description: "Veggie fried rice", price: 600, category: "Rice & Grains", popular: true },
      { id: "ap-2", name: "Jollof Rice", description: "Smoky party-style jollof rice", price: 600, category: "Rice & Grains", popular: true },
      { id: "ap-3", name: "Ofada Rice", description: "Local ofada rice", price: 600, category: "Rice & Grains" },
      { id: "ap-4", name: "Ofada Rice & Sauce", description: "Ofada rice with spicy sauce", price: 600, category: "Rice & Grains" },
      { id: "ap-5", name: "Ofada Sausage Rice", description: "Ofada rice with sausage", price: 600, category: "Rice & Grains" },
      { id: "ap-6", name: "Mashed Beans", description: "Mashed beans dish", price: 600, category: "Rice & Grains" },
      { id: "ap-7", name: "Pasta", description: "Spaghetti or macaroni with sauce", price: 600, category: "Rice & Grains" },
      { id: "ap-8", name: "Rice and Beans", description: "Rice and beans combo", price: 700, category: "Rice & Grains" },
      { id: "ap-9", name: "Chinese Food", description: "Chinese-style fried rice", price: 600, category: "Rice & Grains" },
      // Swallow
      { id: "ap-10", name: "Poundo Yam", description: "Poundo yam with soup", price: 600, category: "Swallow" },
      { id: "ap-11", name: "Eba", description: "Garri with soup", price: 400, category: "Swallow" },
      // Soups & Sides
      { id: "ap-12", name: "Efo Riro", description: "Vegetable soup", price: 500, category: "Soups & Sides" },
      { id: "ap-13", name: "Okro Soup", description: "Fresh okra soup", price: 700, category: "Soups & Sides" },
      { id: "ap-14", name: "Moi Moi", description: "Steamed bean pudding", price: 500, category: "Soups & Sides" },
      // Protein
      { id: "ap-15", name: "Beef", description: "Peppered beef", price: 1200, category: "Protein", popular: true },
      { id: "ap-16", name: "Hake Fish", description: "Fried hake fish", price: 1200, category: "Protein" },
      { id: "ap-17", name: "Assorted Meat", description: "Mixed assorted meat", price: 1000, category: "Protein" },
      { id: "ap-18", name: "Asun", description: "Spicy smoked goat meat", price: 2000, category: "Protein" },
      { id: "ap-19", name: "Titus Fish", description: "Fried titus fish", price: 1200, category: "Protein" },
      { id: "ap-20", name: "Turkey (Medium)", description: "Peppered turkey - medium", price: 4000, category: "Protein" },
      { id: "ap-21", name: "Turkey (Large)", description: "Peppered turkey - large", price: 5000, category: "Protein" },
      { id: "ap-22", name: "Bokoto", description: "Cow leg (bokoto)", price: 1200, category: "Protein" },
      { id: "ap-23", name: "Croaker Fish", description: "Fried croaker fish", price: 1000, category: "Protein" },
      { id: "ap-24", name: "Boiled Egg", description: "Boiled egg", price: 400, category: "Protein" },
      { id: "ap-25", name: "Goat Meat", description: "Peppered goat meat", price: 2000, category: "Protein" },
      // Specials
      { id: "ap-26", name: "Catfish Pepper Soup", description: "Spicy catfish pepper soup", price: 1200, category: "Specials", popular: true },
      // Snacks & Pastries
      { id: "ap-27", name: "Meat Pie", description: "Flaky pastry with meat filling", price: 1000, category: "Snacks & Pastries" },
      { id: "ap-28", name: "Burger", description: "Classic burger", price: 2500, category: "Snacks & Pastries" },
      { id: "ap-29", name: "Chicken and Chips", description: "Fried chicken with fries", price: 2500, category: "Snacks & Pastries" },
      { id: "ap-30", name: "Alice Roll", description: "Signature Alice pastry roll", price: 600, category: "Snacks & Pastries" },
      { id: "ap-31", name: "Cake", description: "Freshly baked cake slice", price: 800, category: "Snacks & Pastries" },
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
    cuisine: "Nigerian Cuisine",
    rating: 4.8,
    time: "25-35",
    fee: "₦300",
    tag: "New",
    img: lagosKitchenImg,
    description: "Bringing Lagos-style flavors to Ogbomosho. Sizzling grills, tasty rice dishes, and more.",
    menu: [
      // Swallow
      { id: "lk-1", name: "Amala", description: "Smooth amala with your choice of soup", price: 300, category: "Swallow", popular: true },
      { id: "lk-2", name: "Eba", description: "Garri served with your choice of soup", price: 300, category: "Swallow" },
      { id: "lk-3", name: "Fufu", description: "Fufu served with your choice of soup", price: 300, category: "Swallow" },
      { id: "lk-4", name: "Semo", description: "Semovita served with your choice of soup", price: 300, category: "Swallow" },
      { id: "lk-5", name: "Iyan (Pounded Yam)", description: "Pounded yam with your choice of soup", price: 500, category: "Swallow" },
      // Soups
      { id: "lk-6", name: "Efo Riro", description: "Vegetable soup", price: 0, category: "Soups (pick with swallow)" },
      { id: "lk-7", name: "Egusi", description: "Melon seed soup", price: 0, category: "Soups (pick with swallow)" },
      { id: "lk-8", name: "Ila (Okra)", description: "Okra soup", price: 0, category: "Soups (pick with swallow)" },
      { id: "lk-9", name: "Ewedu", description: "Jute leaf soup", price: 0, category: "Soups (pick with swallow)" },
      { id: "lk-10", name: "Gbegiri", description: "Bean soup", price: 0, category: "Soups (pick with swallow)" },
      // Rice & Grains
      { id: "lk-11", name: "Jollof Rice", description: "Smoky party-style jollof rice", price: 400, category: "Rice & Grains", popular: true },
      { id: "lk-12", name: "Fried Rice", description: "Veggie fried rice", price: 400, category: "Rice & Grains" },
      { id: "lk-13", name: "White Rice", description: "White rice with stew", price: 300, category: "Rice & Grains" },
      { id: "lk-14", name: "Beans", description: "Cooked beans served hot", price: 300, category: "Rice & Grains" },
      // Protein
      { id: "lk-15", name: "Beef (Small)", description: "Peppered beef - small portion", price: 250, category: "Protein", popular: true },
      { id: "lk-16", name: "Beef (Big)", description: "Peppered beef - big portion", price: 600, category: "Protein" },
      { id: "lk-17", name: "Fish (Small)", description: "Fried fish - small", price: 1000, category: "Protein" },
      { id: "lk-18", name: "Fish (Medium)", description: "Fried fish - medium", price: 1500, category: "Protein" },
      { id: "lk-19", name: "Fish (Large)", description: "Fried fish - large", price: 2000, category: "Protein" },
      { id: "lk-20", name: "Assorted Meat", description: "Mixed assorted meat", price: 500, category: "Protein" },
      { id: "lk-21", name: "Ponmo", description: "Peppered cow skin", price: 300, category: "Protein" },
      { id: "lk-22", name: "Goat Meat", description: "Peppered goat meat", price: 1000, category: "Protein" },
      { id: "lk-23", name: "Egg", description: "Boiled egg", price: 400, category: "Protein" },
      { id: "lk-24", name: "Wara", description: "Local cheese (wara)", price: 600, category: "Protein" },
      // Sides
      { id: "lk-25", name: "Plantain", description: "Fried ripe plantain", price: 100, category: "Sides" },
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
  {
    id: "danjuma-bakery",
    name: "Danjuma Bakery",
    cuisine: "Bakery & Pastries",
    rating: 4.6,
    time: "10-20",
    fee: "₦200",
    tag: "New",
    img: danjumaBakeryImg,
    description: "Fresh bread, pastries, and drinks daily. From meat pies to specialty loaves — Ogbomosho's favorite bakery spot.",
    menu: [
      // Bread
      { id: "dj-1", name: "Butter Slice Bread", description: "Sliced buttered bread loaf", price: 1200, category: "Bread", popular: true },
      { id: "dj-2", name: "Drum Bread", description: "Large drum-shaped bread", price: 1500, category: "Bread" },
      { id: "dj-3", name: "Dome Bread", description: "Dome-shaped soft bread", price: 800, category: "Bread" },
      { id: "dj-4", name: "Fruit Bread", description: "Bread with mixed dried fruits", price: 1500, category: "Bread" },
      { id: "dj-5", name: "Bachelor Bread", description: "Single-serve bread loaf", price: 1000, category: "Bread" },
      { id: "dj-6", name: "Buttered Bread", description: "Soft buttered bread loaf", price: 1000, category: "Bread" },
      { id: "dj-7", name: "Chocolate Bachelor Bread", description: "Chocolate-flavored bachelor bread", price: 1000, category: "Bread" },
      { id: "dj-8", name: "Cinnamon Bread", description: "Bread with cinnamon swirl", price: 1500, category: "Bread" },
      { id: "dj-9", name: "Coconut Bread", description: "Coconut-infused bread loaf", price: 1500, category: "Bread", popular: true },
      { id: "dj-10", name: "Delight Loaf", description: "Soft delight bread loaf", price: 800, category: "Bread" },
      { id: "dj-11", name: "Family & Friends Bread", description: "Large bread for sharing", price: 1000, category: "Bread" },
      { id: "dj-12", name: "Milk Bite Bread", description: "Milk-flavored bread", price: 1500, category: "Bread" },
      { id: "dj-13", name: "Sardine Bread", description: "Bread stuffed with sardine filling", price: 1500, category: "Bread" },
      { id: "dj-14", name: "Spices Bread", description: "Spiced bread loaf", price: 1500, category: "Bread" },
      { id: "dj-15", name: "Vanilla Bread", description: "Vanilla-flavored bread loaf", price: 1000, category: "Bread" },
      // Pastries
      { id: "dj-16", name: "Meat Pie", description: "Flaky pastry with seasoned meat filling", price: 700, category: "Pastries", popular: true },
      { id: "dj-17", name: "Egg Roll", description: "Boiled egg wrapped in dough and fried", price: 500, category: "Pastries", popular: true },
      { id: "dj-18", name: "Moi Moi", description: "Steamed bean pudding", price: 500, category: "Pastries" },
      { id: "dj-19", name: "Donut", description: "Soft sugar-coated donut", price: 300, category: "Pastries" },
      { id: "dj-20", name: "Crispy", description: "Crispy fried pastry snack", price: 1000, category: "Pastries" },
      { id: "dj-21", name: "Chicken Pie", description: "Pie with seasoned chicken filling", price: 1000, category: "Pastries" },
      { id: "dj-22", name: "Cake", description: "Freshly baked cake slice", price: 600, category: "Pastries" },
      { id: "dj-23", name: "Beef Roll", description: "Beef wrapped in pastry and fried", price: 500, category: "Pastries" },
      // Drinks
      { id: "dj-24", name: "Hollandia Yoghurt", description: "Hollandia yoghurt drink", price: 2000, category: "Drinks" },
      { id: "dj-25", name: "Exotic", description: "Exotic malt drink", price: 2000, category: "Drinks" },
      { id: "dj-26", name: "Active", description: "Active energy malt drink", price: 2000, category: "Drinks" },
      { id: "dj-27", name: "Small Exotic", description: "Small exotic malt drink", price: 800, category: "Drinks" },
      { id: "dj-28", name: "Small Active", description: "Small active energy drink", price: 800, category: "Drinks" },
      { id: "dj-29", name: "Small Hollandia", description: "Small Hollandia yoghurt", price: 800, category: "Drinks" },
      { id: "dj-30", name: "Can Malt", description: "Canned malt drink", price: 800, category: "Drinks" },
      { id: "dj-31", name: "Can Active", description: "Canned active drink", price: 800, category: "Drinks" },
      { id: "dj-32", name: "Can Coca-Cola", description: "Canned Coca-Cola", price: 700, category: "Drinks" },
      { id: "dj-33", name: "Can Monster", description: "Canned Monster energy drink", price: 1800, category: "Drinks" },
      { id: "dj-34", name: "Can Schweppes", description: "Canned Schweppes drink", price: 700, category: "Drinks" },
      { id: "dj-35", name: "Can Fayrouz", description: "Canned Fayrouz drink", price: 700, category: "Drinks" },
      { id: "dj-36", name: "Fanta", description: "Fanta orange drink", price: 500, category: "Drinks" },
      { id: "dj-37", name: "Coke", description: "Coca-Cola bottle", price: 500, category: "Drinks", popular: true },
      { id: "dj-38", name: "Teem", description: "Teem lemon-lime drink", price: 500, category: "Drinks" },
      { id: "dj-39", name: "Fearless", description: "Fearless energy drink", price: 500, category: "Drinks" },
      { id: "dj-40", name: "Small Sosa", description: "Small Sosa drink", price: 600, category: "Drinks" },
      { id: "dj-41", name: "Malt", description: "Malt bottle drink", price: 600, category: "Drinks" },
      { id: "dj-42", name: "Sprite", description: "Sprite lemon-lime drink", price: 500, category: "Drinks" },
      { id: "dj-43", name: "Viju Milk", description: "Viju milk drink", price: 700, category: "Drinks" },
      { id: "dj-44", name: "Nutri Milk", description: "Nutri milk drink", price: 700, category: "Drinks" },
      { id: "dj-45", name: "Big Sosa", description: "Large Sosa drink", price: 1500, category: "Drinks" },
      { id: "dj-46", name: "Bottle Water", description: "Bottled water", price: 300, category: "Drinks" },
      { id: "dj-47", name: "Purpy", description: "Purpy juice drink", price: 1800, category: "Drinks" },
    ],
  },
];
