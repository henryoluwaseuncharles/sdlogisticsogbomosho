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
    id: "bella-napoli",
    name: "Bella Napoli",
    cuisine: "Italian",
    rating: 4.8,
    time: "25-35",
    fee: "Free",
    tag: "Popular",
    img: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=800&h=400&fit=crop",
    description: "Authentic Italian cuisine made with fresh, locally sourced ingredients. From classic wood-fired pizzas to handmade pasta.",
    menu: [
      { id: "bn1", name: "Margherita Pizza", description: "San Marzano tomatoes, fresh mozzarella, basil", price: 14.99, category: "Pizza", popular: true, image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=300&h=200&fit=crop" },
      { id: "bn2", name: "Pepperoni Pizza", description: "Spicy pepperoni, mozzarella, tomato sauce", price: 16.99, category: "Pizza", image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=300&h=200&fit=crop" },
      { id: "bn3", name: "Spaghetti Carbonara", description: "Guanciale, egg yolk, pecorino, black pepper", price: 17.99, category: "Pasta", popular: true, image: "https://images.unsplash.com/photo-1612874742237-6526221588e3?w=300&h=200&fit=crop" },
      { id: "bn4", name: "Fettuccine Alfredo", description: "Creamy parmesan sauce, butter, fresh herbs", price: 15.99, category: "Pasta", image: "https://images.unsplash.com/photo-1645112411341-6c4fd023714a?w=300&h=200&fit=crop" },
      { id: "bn5", name: "Caesar Salad", description: "Romaine, croutons, parmesan, caesar dressing", price: 11.99, category: "Starters", image: "https://images.unsplash.com/photo-1550304943-4f24f54ddde9?w=300&h=200&fit=crop" },
      { id: "bn6", name: "Bruschetta", description: "Toasted bread, tomatoes, garlic, fresh basil", price: 9.99, category: "Starters" },
      { id: "bn7", name: "Tiramisu", description: "Classic Italian dessert with mascarpone and espresso", price: 8.99, category: "Desserts", popular: true },
      { id: "bn8", name: "Panna Cotta", description: "Vanilla bean cream with berry compote", price: 7.99, category: "Desserts" },
    ],
  },
  {
    id: "tokyo-bites",
    name: "Tokyo Bites",
    cuisine: "Japanese",
    rating: 4.9,
    time: "30-40",
    fee: "$2.99",
    tag: "Top Rated",
    img: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=800&h=400&fit=crop",
    description: "Premium Japanese dining featuring the freshest sushi, ramen, and traditional dishes prepared by expert chefs.",
    menu: [
      { id: "tb1", name: "Salmon Nigiri (6pc)", description: "Fresh Atlantic salmon over seasoned rice", price: 13.99, category: "Sushi", popular: true, image: "https://images.unsplash.com/photo-1553621042-f6e147245754?w=300&h=200&fit=crop" },
      { id: "tb2", name: "Dragon Roll", description: "Eel, avocado, cucumber, tobiko", price: 16.99, category: "Sushi", image: "https://images.unsplash.com/photo-1617196034796-73dfa7b1fd56?w=300&h=200&fit=crop" },
      { id: "tb3", name: "Tonkotsu Ramen", description: "Rich pork broth, chashu, soft egg, nori", price: 15.99, category: "Ramen", popular: true, image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=300&h=200&fit=crop" },
      { id: "tb4", name: "Spicy Miso Ramen", description: "Spicy miso broth, ground pork, bean sprouts", price: 14.99, category: "Ramen" },
      { id: "tb5", name: "Chicken Katsu", description: "Panko-breaded chicken, tonkatsu sauce, cabbage", price: 14.99, category: "Mains" },
      { id: "tb6", name: "Edamame", description: "Steamed soybeans with sea salt", price: 5.99, category: "Starters" },
      { id: "tb7", name: "Mochi Ice Cream (3pc)", description: "Strawberry, matcha, mango", price: 7.99, category: "Desserts" },
    ],
  },
  {
    id: "green-bowl",
    name: "Green Bowl",
    cuisine: "Healthy",
    rating: 4.7,
    time: "15-25",
    fee: "Free",
    tag: "Fast",
    img: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800&h=400&fit=crop",
    description: "Fresh, wholesome bowls and smoothies crafted for a balanced lifestyle. Plant-forward meals that taste incredible.",
    menu: [
      { id: "gb1", name: "Açaí Power Bowl", description: "Açaí, banana, granola, berries, honey", price: 12.99, category: "Bowls", popular: true, image: "https://images.unsplash.com/photo-1590301157890-4810ed352733?w=300&h=200&fit=crop" },
      { id: "gb2", name: "Quinoa Buddha Bowl", description: "Quinoa, avocado, chickpeas, tahini dressing", price: 13.99, category: "Bowls", popular: true },
      { id: "gb3", name: "Grilled Chicken Salad", description: "Mixed greens, grilled chicken, feta, walnuts", price: 14.99, category: "Salads" },
      { id: "gb4", name: "Green Goddess Smoothie", description: "Spinach, banana, mango, almond milk", price: 8.99, category: "Smoothies" },
      { id: "gb5", name: "Protein Wrap", description: "Grilled chicken, hummus, veggies, whole wheat wrap", price: 11.99, category: "Wraps" },
    ],
  },
  {
    id: "burger-lab",
    name: "Burger Lab",
    cuisine: "American",
    rating: 4.6,
    time: "20-30",
    fee: "$1.99",
    tag: null,
    img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&h=400&fit=crop",
    description: "Gourmet burgers crafted with premium beef, unique sauces, and creative toppings. Every bite is an experiment in flavor.",
    menu: [
      { id: "bl1", name: "Classic Smash Burger", description: "Double patty, American cheese, pickles, special sauce", price: 13.99, category: "Burgers", popular: true, image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=300&h=200&fit=crop" },
      { id: "bl2", name: "Bacon BBQ Burger", description: "Crispy bacon, BBQ sauce, onion rings, cheddar", price: 15.99, category: "Burgers", popular: true },
      { id: "bl3", name: "Truffle Mushroom Burger", description: "Sautéed mushrooms, truffle aioli, Swiss cheese", price: 16.99, category: "Burgers" },
      { id: "bl4", name: "Loaded Fries", description: "Cheese sauce, bacon bits, jalapeños, sour cream", price: 8.99, category: "Sides" },
      { id: "bl5", name: "Onion Rings", description: "Beer-battered, served with ranch", price: 6.99, category: "Sides" },
      { id: "bl6", name: "Chocolate Milkshake", description: "Thick, creamy, topped with whipped cream", price: 6.99, category: "Drinks" },
    ],
  },
  {
    id: "spice-route",
    name: "Spice Route",
    cuisine: "Indian",
    rating: 4.8,
    time: "30-45",
    fee: "Free",
    tag: "New",
    img: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=800&h=400&fit=crop",
    description: "A journey through India's finest flavors. Traditional recipes with aromatic spices and fresh ingredients.",
    menu: [
      { id: "sr1", name: "Butter Chicken", description: "Creamy tomato curry, tender chicken, naan", price: 16.99, category: "Mains", popular: true, image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=300&h=200&fit=crop" },
      { id: "sr2", name: "Chicken Biryani", description: "Fragrant basmati rice, spiced chicken, raita", price: 15.99, category: "Mains", popular: true },
      { id: "sr3", name: "Paneer Tikka Masala", description: "Grilled paneer in spiced tomato gravy", price: 14.99, category: "Mains" },
      { id: "sr4", name: "Garlic Naan", description: "Freshly baked with garlic butter", price: 3.99, category: "Breads" },
      { id: "sr5", name: "Samosa (2pc)", description: "Crispy pastry, spiced potato filling, chutney", price: 6.99, category: "Starters" },
      { id: "sr6", name: "Mango Lassi", description: "Sweet yogurt drink with Alphonso mango", price: 4.99, category: "Drinks" },
    ],
  },
  {
    id: "le-petit-cafe",
    name: "Le Petit Café",
    cuisine: "French",
    rating: 4.5,
    time: "20-30",
    fee: "$2.49",
    tag: null,
    img: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&h=400&fit=crop",
    description: "Charming French café serving classic bistro fare, pastries, and artisan coffee in a cozy atmosphere.",
    menu: [
      { id: "lpc1", name: "Croque Monsieur", description: "Ham, Gruyère, béchamel on brioche", price: 13.99, category: "Mains", popular: true },
      { id: "lpc2", name: "French Onion Soup", description: "Caramelized onions, Gruyère crouton", price: 10.99, category: "Starters" },
      { id: "lpc3", name: "Croissant aux Amandes", description: "Almond cream filled, toasted almonds", price: 5.99, category: "Pastries", popular: true },
      { id: "lpc4", name: "Quiche Lorraine", description: "Bacon, Gruyère, cream in flaky pastry", price: 12.99, category: "Mains" },
      { id: "lpc5", name: "Crème Brûlée", description: "Vanilla custard, caramelized sugar", price: 8.99, category: "Desserts" },
    ],
  },
];
