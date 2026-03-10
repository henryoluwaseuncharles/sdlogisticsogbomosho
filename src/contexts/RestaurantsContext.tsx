import { createContext, ReactNode, useContext, useMemo, useState } from "react";
import { Restaurant, restaurants as seedRestaurants } from "@/data/restaurants";

const STORAGE_KEY = "sd_restaurants_v1";

type RestaurantInput = Omit<Restaurant, "id" | "menu"> & { id?: string; menu?: Restaurant["menu"] };
type MenuItemInput = Omit<Restaurant["menu"][number], "id"> & { id?: string };

interface RestaurantsContextType {
  restaurants: Restaurant[];
  addRestaurant: (input: RestaurantInput) => string;
  updateRestaurant: (id: string, updates: Partial<Omit<Restaurant, "id" | "menu">>) => void;
  removeRestaurant: (id: string) => void;
  addMenuItem: (restaurantId: string, input: MenuItemInput) => string;
  updateMenuItem: (
    restaurantId: string,
    itemId: string,
    updates: Partial<Omit<Restaurant["menu"][number], "id">>
  ) => void;
  removeMenuItem: (restaurantId: string, itemId: string) => void;
  syncWithSeedVendors: () => number;
  resetRestaurants: () => void;
}

const RestaurantsContext = createContext<RestaurantsContextType | undefined>(undefined);

const slugify = (value: string) =>
  value
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

const REQUIRED_MENU_PATCHES: Record<string, Restaurant["menu"][number][]> = {
  "alice-place": [{ id: "ap-57", name: "Takeaway", description: "Takeaway pack", price: 300, category: "Containers" }],
  "alata-milk-and-honey": [{ id: "amh-56", name: "Takeaway", description: "Takeaway pack", price: 300, category: "Containers" }],
  "lagos-kitchen": [{ id: "lk-26", name: "Takeaway", description: "Takeaway pack", price: 300, category: "Containers" }],
  "iya-samad": [{ id: "is-28", name: "Takeaway", description: "Takeaway pack", price: 300, category: "Containers" }],
  "iya-igbo": [{ id: "ii-1", name: "Takeaway", description: "Takeaway pack", price: 300, category: "Containers" }],
  "wa-wewo": [
    { id: "ww-23", name: "Takeaway", description: "Takeaway pack", price: 300, category: "Containers" },
    { id: "ww-24", name: "Efo", description: "Soup", price: 0, category: "Soups" },
    { id: "ww-25", name: "Ewedu", description: "Soup", price: 0, category: "Soups" },
    { id: "ww-26", name: "Abula", description: "Soup", price: 0, category: "Soups" },
    { id: "ww-27", name: "Egusi", description: "Soup", price: 0, category: "Soups" },
  ],
  "august-kitchen": [{ id: "ag-35", name: "Takeaway", description: "Takeaway pack", price: 300, category: "Containers" }],
  perozona: [{ id: "pz-20", name: "Takeaway", description: "Takeaway pack", price: 300, category: "Containers" }],
};

const ensureRequiredMenuPatches = (restaurant: Restaurant): Restaurant => {
  const patches = REQUIRED_MENU_PATCHES[restaurant.id];
  if (!patches?.length) return restaurant;

  const normalizedNames = new Set(restaurant.menu.map((item) => item.name.trim().toLowerCase()));
  const normalizedIds = new Set(restaurant.menu.map((item) => item.id));
  const missing = patches.filter(
    (patch) => !normalizedIds.has(patch.id) && !normalizedNames.has(patch.name.trim().toLowerCase())
  );

  if (missing.length === 0) return restaurant;

  return { ...restaurant, menu: [...restaurant.menu, ...missing] };
};

const normalizeRestaurant = (restaurant: Restaurant): Restaurant => ({
  ...restaurant,
  isOpen: restaurant.isOpen !== false,
});

const alignRestaurantWithSeedRules = (restaurant: Restaurant): Restaurant => {
  if (restaurant.id !== "iya-samad") {
    return normalizeRestaurant(ensureRequiredMenuPatches(restaurant));
  }

  const seededIyaSamad = seedRestaurants.find((r) => r.id === "iya-samad");
  if (!seededIyaSamad) return normalizeRestaurant(ensureRequiredMenuPatches(restaurant));

  // Keep admin edits, but always align this vendor's image with current seed asset.
  return normalizeRestaurant(ensureRequiredMenuPatches({ ...restaurant, img: seededIyaSamad.img }));
};

const mergeWithSeedVendors = (currentRestaurants: Restaurant[]) => {
  const base = currentRestaurants.map(alignRestaurantWithSeedRules);
  const existingIds = new Set(base.map((restaurant) => restaurant.id));
  const missingSeedVendors = seedRestaurants
    .filter((restaurant) => !existingIds.has(restaurant.id))
    .map((restaurant) => alignRestaurantWithSeedRules(restaurant));

  return {
    merged: [...base, ...missingSeedVendors],
    addedCount: missingSeedVendors.length,
  };
};

const loadInitialRestaurants = (): Restaurant[] => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return seedRestaurants.map(normalizeRestaurant);
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return seedRestaurants.map(normalizeRestaurant);
    const storedRestaurants = parsed.map((restaurant) => {
      if (!restaurant || typeof restaurant !== "object") return restaurant;
      return alignRestaurantWithSeedRules(restaurant as Restaurant);
    });
    const safeRestaurants = storedRestaurants.filter(
      (restaurant): restaurant is Restaurant => !!restaurant && typeof restaurant === "object" && "id" in restaurant
    );
    return mergeWithSeedVendors(safeRestaurants).merged;
  } catch {
    return seedRestaurants.map(normalizeRestaurant);
  }
};

export const RestaurantsProvider = ({ children }: { children: ReactNode }) => {
  const [restaurants, setRestaurants] = useState<Restaurant[]>(loadInitialRestaurants);

  const saveRestaurants = (next: Restaurant[]) => {
    setRestaurants(next);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  };

  const addRestaurant = (input: RestaurantInput) => {
    const baseId = input.id?.trim() || slugify(input.name || "vendor");
    let id = baseId || `vendor-${Date.now()}`;
    let counter = 1;
    while (restaurants.some((r) => r.id === id)) {
      id = `${baseId}-${counter++}`;
    }

    const next: Restaurant = {
      id,
      name: input.name || "New Vendor",
      cuisine: input.cuisine || "Cuisine",
      rating: Number.isFinite(input.rating) ? input.rating : 4.5,
      time: input.time || "20-30",
      tag: input.tag ?? null,
      isOpen: input.isOpen !== false,
      img: input.img || "https://images.unsplash.com/photo-1498837167922-ddd27525d352?w=1200&h=800&fit=crop",
      description: input.description || "",
      isDescriptionOnly: !!input.isDescriptionOnly,
      menu: input.menu || [],
    };

    saveRestaurants([...restaurants, next]);
    return id;
  };

  const updateRestaurant = (id: string, updates: Partial<Omit<Restaurant, "id" | "menu">>) => {
    const next = restaurants.map((r) => (r.id === id ? { ...r, ...updates } : r));
    saveRestaurants(next);
  };

  const removeRestaurant = (id: string) => {
    const next = restaurants.filter((r) => r.id !== id);
    saveRestaurants(next);
  };

  const addMenuItem = (restaurantId: string, input: MenuItemInput) => {
    const baseItemId = input.id?.trim() || `${slugify(restaurantId)}-${Date.now()}`;
    let itemId = baseItemId;

    const target = restaurants.find((r) => r.id === restaurantId);
    if (target) {
      let counter = 1;
      while (target.menu.some((m) => m.id === itemId)) {
        itemId = `${baseItemId}-${counter++}`;
      }
    }

    const next = restaurants.map((r) =>
      r.id === restaurantId
        ? {
            ...r,
            menu: [
              ...r.menu,
              {
                id: itemId,
                name: input.name || "New Item",
                description: input.description || "",
                price: Number.isFinite(input.price) ? input.price : 0,
                category: input.category || "General",
                image: input.image || undefined,
                popular: !!input.popular,
              },
            ],
          }
        : r
    );

    saveRestaurants(next);
    return itemId;
  };

  const updateMenuItem = (
    restaurantId: string,
    itemId: string,
    updates: Partial<Omit<Restaurant["menu"][number], "id">>
  ) => {
    const next = restaurants.map((r) =>
      r.id === restaurantId
        ? {
            ...r,
            menu: r.menu.map((m) => (m.id === itemId ? { ...m, ...updates } : m)),
          }
        : r
    );
    saveRestaurants(next);
  };

  const removeMenuItem = (restaurantId: string, itemId: string) => {
    const next = restaurants.map((r) =>
      r.id === restaurantId ? { ...r, menu: r.menu.filter((m) => m.id !== itemId) } : r
    );
    saveRestaurants(next);
  };

  const syncWithSeedVendors = () => {
    const { merged, addedCount } = mergeWithSeedVendors(restaurants);
    saveRestaurants(merged);
    return addedCount;
  };

  const resetRestaurants = () => {
    localStorage.removeItem(STORAGE_KEY);
    setRestaurants(seedRestaurants.map(normalizeRestaurant));
  };

  const value = useMemo(
    () => ({
      restaurants,
      addRestaurant,
      updateRestaurant,
      removeRestaurant,
      addMenuItem,
      updateMenuItem,
      removeMenuItem,
      syncWithSeedVendors,
      resetRestaurants,
    }),
    [restaurants]
  );

  return <RestaurantsContext.Provider value={value}>{children}</RestaurantsContext.Provider>;
};

export const useRestaurants = () => {
  const ctx = useContext(RestaurantsContext);
  if (!ctx) throw new Error("useRestaurants must be used within RestaurantsProvider");
  return ctx;
};
