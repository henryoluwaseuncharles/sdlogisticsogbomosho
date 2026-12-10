import { createContext, ReactNode, useContext, useEffect, useMemo, useState } from "react";
import { doc, getDocFromServer, onSnapshot, serverTimestamp, setDoc } from "firebase/firestore";
import { Restaurant, restaurants as seedRestaurants } from "@/data/restaurants";
import { auth, db, isFirebaseConfigured } from "@/lib/firebase";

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

const RESTAURANTS_DOC_PATH = ["appData", "restaurants"] as const;

// Bump a vendor's menuVersion here when their seed menu changes in a release.
// Stored data with an older version gets the new seed menu once, then admin edits are preserved.
const SEED_MENU_VERSION_BY_RESTAURANT: Record<string, number> = {
  item7go: 2,
};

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

const upgradeMenuIfNeeded = (restaurant: Restaurant): Restaurant => {
  const seedVersion = SEED_MENU_VERSION_BY_RESTAURANT[restaurant.id];
  if (!seedVersion || (restaurant.menuVersion ?? 0) >= seedVersion) return restaurant;

  const seeded = seedRestaurants.find((item) => item.id === restaurant.id);
  if (!seeded) return restaurant;

  return { ...restaurant, menu: seeded.menu, menuVersion: seedVersion };
};

const alignRestaurantWithSeedRules = (restaurant: Restaurant): Restaurant => {
  const upgraded = upgradeMenuIfNeeded(restaurant);

  if (upgraded.id !== "iya-samad") {
    return normalizeRestaurant(ensureRequiredMenuPatches(upgraded));
  }

  const seededIyaSamad = seedRestaurants.find((r) => r.id === "iya-samad");
  if (!seededIyaSamad) return normalizeRestaurant(ensureRequiredMenuPatches(upgraded));

  // Keep admin edits, but always align this vendor's image with current seed asset.
  return normalizeRestaurant(ensureRequiredMenuPatches({ ...upgraded, img: seededIyaSamad.img }));
};

const buildAlignedRestaurants = (rawRestaurants: unknown[]) => {
  const aligned = rawRestaurants
    .map((restaurant) => {
      if (!restaurant || typeof restaurant !== "object") return null;
      return alignRestaurantWithSeedRules(restaurant as Restaurant);
    })
    .filter((restaurant): restaurant is Restaurant => !!restaurant && "id" in restaurant);

  return mergeWithSeedVendors(aligned).merged;
};

const hasPendingMenuUpgrade = (rawRestaurants: unknown[]) =>
  rawRestaurants.some((raw) => {
    if (!raw || typeof raw !== "object") return false;
    const restaurant = raw as Restaurant;
    const seedVersion = SEED_MENU_VERSION_BY_RESTAURANT[restaurant.id];
    return !!seedVersion && (restaurant.menuVersion ?? 0) < seedVersion;
  });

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

const stripUndefined = <T,>(value: T): T => {
  if (Array.isArray(value)) {
    return value.map((item) => stripUndefined(item)) as T;
  }
  if (value && typeof value === "object") {
    const entries = Object.entries(value as Record<string, unknown>)
      .filter(([, entry]) => entry !== undefined)
      .map(([key, entry]) => [key, stripUndefined(entry)]);
    return Object.fromEntries(entries) as T;
  }
  return value;
};

const sanitizeRestaurantsForFirestore = (input: Restaurant[]) => stripUndefined(input);

export const RestaurantsProvider = ({ children }: { children: ReactNode }) => {
  const [restaurants, setRestaurants] = useState<Restaurant[]>(seedRestaurants.map(normalizeRestaurant));
  const restaurantsDocRef = useMemo(
    () => (isFirebaseConfigured ? doc(db, ...RESTAURANTS_DOC_PATH) : null),
    []
  );

  useEffect(() => {
    if (!restaurantsDocRef) {
      // Offline/local mode: serve the bundled seed vendors.
      setRestaurants(seedRestaurants.map(normalizeRestaurant));
      return;
    }

    const unsubscribe = onSnapshot(
      restaurantsDocRef,
      (snapshot) => {
        if (!snapshot.exists()) {
          setRestaurants(seedRestaurants.map(normalizeRestaurant));
          void setDoc(
            restaurantsDocRef,
            { restaurants: seedRestaurants.map(normalizeRestaurant), updatedAt: serverTimestamp() },
            { merge: true }
          );
          return;
        }

        const data = snapshot.data();
        const rawRestaurants = Array.isArray(data?.restaurants) ? data.restaurants : [];
        const merged = buildAlignedRestaurants(rawRestaurants);
        setRestaurants(merged);

        // Only signed-in admins may write. Visitors still see the upgraded menu in
        // memory, and the admin's next save persists it for every device.
        if (hasPendingMenuUpgrade(rawRestaurants) && auth?.currentUser) {
          void setDoc(
            restaurantsDocRef,
            { restaurants: sanitizeRestaurantsForFirestore(merged), updatedAt: serverTimestamp() },
            { merge: true }
          ).catch((error) => {
            console.error("Failed to save upgraded menus to Firestore.", error);
          });
        }
      },
      (error) => {
        console.error("Failed to load restaurants from Firestore.", error);
        setRestaurants(seedRestaurants.map(normalizeRestaurant));
      }
    );

    return () => unsubscribe();
  }, [restaurantsDocRef]);

  // Keep installed and backgrounded devices in sync with the latest admin edits.
  useEffect(() => {
    if (!restaurantsDocRef) return;

    let cancelled = false;

    const refreshFromServer = async () => {
      try {
        const snapshot = await getDocFromServer(restaurantsDocRef);
        if (cancelled || !snapshot.exists()) return;
        const data = snapshot.data();
        const rawRestaurants = Array.isArray(data?.restaurants) ? data.restaurants : [];
        setRestaurants(buildAlignedRestaurants(rawRestaurants));
      } catch {
        // Keep the currently displayed data when the device is offline.
      }
    };

    const handleVisibilityChange = () => {
      if (document.visibilityState === "visible") void refreshFromServer();
    };

    window.addEventListener("focus", refreshFromServer);
    window.addEventListener("online", refreshFromServer);
    document.addEventListener("visibilitychange", handleVisibilityChange);
    const interval = window.setInterval(() => void refreshFromServer(), 5 * 60 * 1000);

    return () => {
      cancelled = true;
      window.removeEventListener("focus", refreshFromServer);
      window.removeEventListener("online", refreshFromServer);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      window.clearInterval(interval);
    };
  }, [restaurantsDocRef]);

  const saveRestaurants = (next: Restaurant[]) => {
    setRestaurants(next);
    if (!restaurantsDocRef) return;
    const sanitized = sanitizeRestaurantsForFirestore(next);
    void setDoc(restaurantsDocRef, { restaurants: sanitized, updatedAt: serverTimestamp() }, { merge: true }).catch(
      (error) => {
        console.error("Failed to save restaurants to Firestore.", error);
      }
    );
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
                image: input.image || null,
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
    const next = seedRestaurants.map(normalizeRestaurant);
    setRestaurants(next);
    if (!restaurantsDocRef) return;
    void setDoc(restaurantsDocRef, { restaurants: next, updatedAt: serverTimestamp() }, { merge: true }).catch(
      (error) => {
        console.error("Failed to reset restaurants in Firestore.", error);
      }
    );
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
