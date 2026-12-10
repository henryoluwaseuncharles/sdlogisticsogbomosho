import { useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { toast } from "sonner";
import AdminShell from "@/components/admin/AdminShell";
import { useRestaurants } from "@/contexts/RestaurantsContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { readImageFileAsDataUrl } from "@/lib/imageUpload";
import { sortMenuCategories } from "@/lib/menuOrder";

const COMMON_MENU_CATEGORIES = [
  "Rice & Grains",
  "Plate with Chicken",
  "Plate with Beef",
  "Plate with Fish",
  "Plate with Croaker",
  "Shawarma",
  "Swallow",
  "Protein",
  "Soups",
  "Snacks",
  "Bread",
  "Desserts",
  "Extras",
  "Sides",
  "Containers",
  "Drinks",
  "General",
];

type MenuItemCategoryEditorProps = {
  currentCategory: string;
  availableCategories: string[];
  onSave: (nextCategory: string) => void;
};

const MenuItemCategoryEditor = ({
  currentCategory,
  availableCategories,
  onSave,
}: MenuItemCategoryEditorProps) => {
  const hasExistingCategory = availableCategories.includes(currentCategory);
  const [selectedCategory, setSelectedCategory] = useState(hasExistingCategory ? currentCategory : "__custom__");
  const [customCategory, setCustomCategory] = useState(hasExistingCategory ? "" : currentCategory);

  useEffect(() => {
    const categoryExists = availableCategories.includes(currentCategory);
    setSelectedCategory(categoryExists ? currentCategory : "__custom__");
    setCustomCategory(categoryExists ? "" : currentCategory);
  }, [availableCategories, currentCategory]);

  const commitCategory = () => {
    const nextCategory =
      selectedCategory === "__custom__" ? customCategory.trim() || currentCategory : selectedCategory;
    onSave(nextCategory);
  };

  return (
    <div className="space-y-2">
      <Select
        value={selectedCategory}
        onValueChange={(value) => {
          setSelectedCategory(value);
          if (value !== "__custom__") {
            onSave(value);
          }
        }}
      >
        <SelectTrigger>
          <SelectValue placeholder="Select category" />
        </SelectTrigger>
        <SelectContent>
          {availableCategories.map((category) => (
            <SelectItem key={category} value={category}>
              {category}
            </SelectItem>
          ))}
          <SelectItem value="__custom__">Custom category</SelectItem>
        </SelectContent>
      </Select>
      {selectedCategory === "__custom__" && (
        <Input
          value={customCategory}
          placeholder="Enter custom category"
          onChange={(e) => setCustomCategory(e.target.value)}
          onBlur={commitCategory}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.currentTarget.blur();
            }
          }}
        />
      )}
    </div>
  );
};

const AdminEditVendors = () => {
  const { restaurants, updateRestaurant, removeRestaurant, addMenuItem, updateMenuItem, removeMenuItem } =
    useRestaurants();
  const [searchParams, setSearchParams] = useSearchParams();

  const [selectedId, setSelectedId] = useState<string | null>(restaurants[0]?.id ?? null);
  const selectedRestaurant = useMemo(
    () => restaurants.find((restaurant) => restaurant.id === selectedId) ?? null,
    [restaurants, selectedId]
  );

  const [vendorName, setVendorName] = useState("");
  const [vendorCuisine, setVendorCuisine] = useState("");
  const [vendorRating, setVendorRating] = useState("4.5");
  const [vendorTime, setVendorTime] = useState("20-30");
  const [vendorTag, setVendorTag] = useState("");
  const [vendorImage, setVendorImage] = useState("");
  const [vendorDescription, setVendorDescription] = useState("");
  const [vendorDescriptionOnly, setVendorDescriptionOnly] = useState(false);
  const [isReadingImage, setIsReadingImage] = useState(false);

  const [newItemName, setNewItemName] = useState("");
  const [newItemCategory, setNewItemCategory] = useState(COMMON_MENU_CATEGORIES[0]);
  const [newItemCustomCategory, setNewItemCustomCategory] = useState("");
  const [newItemPrice, setNewItemPrice] = useState("0");
  const [newItemDescription, setNewItemDescription] = useState("");
  const [addedItemId, setAddedItemId] = useState<string | null>(null);
  const [addedItemBanner, setAddedItemBanner] = useState("");

  const menuItemRefs = useRef<Record<string, HTMLDivElement | null>>({});

  const availableCategories = useMemo(() => {
    const vendorCategories = selectedRestaurant?.menu.map((item) => item.category) ?? [];
    return sortMenuCategories([...vendorCategories, ...COMMON_MENU_CATEGORIES]);
  }, [selectedRestaurant]);

  useEffect(() => {
    const requestedVendorId = searchParams.get("vendor");
    if (requestedVendorId && restaurants.some((restaurant) => restaurant.id === requestedVendorId)) {
      setSelectedId(requestedVendorId);
      setSearchParams((previous) => {
        const next = new URLSearchParams(previous);
        next.delete("vendor");
        return next;
      });
      return;
    }

    if (!restaurants.length) {
      setSelectedId(null);
      return;
    }
    if (!selectedId || !restaurants.some((restaurant) => restaurant.id === selectedId)) {
      setSelectedId(restaurants[0].id);
    }
  }, [restaurants, searchParams, selectedId, setSearchParams]);

  useEffect(() => {
    if (!selectedRestaurant) return;
    setVendorName(selectedRestaurant.name);
    setVendorCuisine(selectedRestaurant.cuisine);
    setVendorRating(String(selectedRestaurant.rating));
    setVendorTime(selectedRestaurant.time);
    setVendorTag(selectedRestaurant.tag ?? "");
    setVendorImage(selectedRestaurant.img);
    setVendorDescription(selectedRestaurant.description);
    setVendorDescriptionOnly(!!selectedRestaurant.isDescriptionOnly);
    setNewItemCategory(selectedRestaurant.menu[0]?.category ?? COMMON_MENU_CATEGORIES[0]);
    setNewItemCustomCategory("");
    setAddedItemId(null);
    setAddedItemBanner("");
  }, [selectedRestaurant]);

  useEffect(() => {
    if (!addedItemId) return;
    const node = menuItemRefs.current[addedItemId];
    if (!node) return;
    node.scrollIntoView({ behavior: "smooth", block: "center" });
    const timer = window.setTimeout(() => setAddedItemId(null), 3000);
    return () => window.clearTimeout(timer);
  }, [addedItemId]);

  useEffect(() => {
    if (!addedItemBanner) return;
    const timer = window.setTimeout(() => setAddedItemBanner(""), 4000);
    return () => window.clearTimeout(timer);
  }, [addedItemBanner]);

  const handleSaveVendor = () => {
    if (!selectedRestaurant) return;
    const updatedName = vendorName.trim() || selectedRestaurant.name;
    updateRestaurant(selectedRestaurant.id, {
      name: updatedName,
      cuisine: vendorCuisine.trim() || selectedRestaurant.cuisine,
      rating: Number(vendorRating) || selectedRestaurant.rating,
      time: vendorTime.trim() || selectedRestaurant.time,
      tag: vendorTag.trim() || null,
      img: vendorImage.trim() || selectedRestaurant.img,
      description: vendorDescription.trim(),
      isDescriptionOnly: vendorDescriptionOnly,
    });
    toast.success(`Website updated: ${updatedName} saved.`);
  };

  const handleImageUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      toast.error("Select an image file.");
      return;
    }

    setIsReadingImage(true);
    try {
      const imageDataUrl = await readImageFileAsDataUrl(file);
      setVendorImage(imageDataUrl);
      toast.success("Image loaded.");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Could not load image.");
    } finally {
      setIsReadingImage(false);
      event.target.value = "";
    }
  };

  const handleAddMenuItem = () => {
    if (!selectedRestaurant) return;
    const itemName = newItemName.trim() || "New Item";
    const resolvedCategory =
      newItemCategory === "__custom__" ? newItemCustomCategory.trim() : newItemCategory.trim();

    if (!resolvedCategory) {
      toast.error("Select a category or enter a custom category.");
      return;
    }

    const newId = addMenuItem(selectedRestaurant.id, {
      name: itemName,
      category: resolvedCategory,
      price: Number(newItemPrice) || 0,
      description: newItemDescription.trim(),
    });
    setNewItemName("");
    setNewItemCategory(availableCategories[0] ?? COMMON_MENU_CATEGORIES[0]);
    setNewItemCustomCategory("");
    setNewItemPrice("0");
    setNewItemDescription("");
    setAddedItemId(newId);
    setAddedItemBanner(`Added "${itemName}" to ${selectedRestaurant.name}.`);
    toast.success(`Website updated: ${itemName} added to ${selectedRestaurant.name}.`);
  };

  const handleUpdateMenuItem = (
    restaurantId: string,
    itemId: string,
    updates: {
      name?: string;
      category?: string;
      price?: number;
      description?: string;
      popular?: boolean;
    },
    message: string
  ) => {
    updateMenuItem(restaurantId, itemId, updates);
    toast.success(`Website updated: ${message}.`);
  };

  return (
    <AdminShell title="Edit Vendors & Price List">
      <div className="grid grid-cols-1 lg:grid-cols-[320px,1fr] gap-6">
        <div className="bg-card border border-border rounded-xl p-4 space-y-4 h-fit">
          <h2 className="font-heading font-bold text-foreground">Vendors</h2>
          <div className="space-y-2 max-h-[60vh] overflow-y-auto">
            {restaurants.map((vendor) => (
              <button
                key={vendor.id}
                onClick={() => setSelectedId(vendor.id)}
                className={`w-full text-left p-3 rounded-lg border transition-colors ${
                  selectedId === vendor.id ? "border-primary bg-primary/10" : "border-border hover:bg-muted"
                }`}
              >
                <p className="font-semibold text-sm text-foreground">{vendor.name}</p>
                <p className="text-xs text-muted-foreground">{vendor.cuisine}</p>
              </button>
            ))}
          </div>
        </div>

        {selectedRestaurant ? (
          <div className="bg-card border border-border rounded-xl p-4 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-heading font-bold text-foreground">Edit Vendor: {selectedRestaurant.name}</h2>
              <Button
                variant="destructive"
                onClick={() => {
                  removeRestaurant(selectedRestaurant.id);
                  toast.success(`Website updated: ${selectedRestaurant.name} removed.`);
                }}
              >
                Delete Vendor
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div className="space-y-1">
                <Label>Name</Label>
                <Input value={vendorName} onChange={(e) => setVendorName(e.target.value)} />
              </div>
              <div className="space-y-1">
                <Label>Cuisine</Label>
                <Input value={vendorCuisine} onChange={(e) => setVendorCuisine(e.target.value)} />
              </div>
              <div className="space-y-1">
                <Label>Rating</Label>
                <Input value={vendorRating} onChange={(e) => setVendorRating(e.target.value)} />
              </div>
              <div className="space-y-1">
                <Label>Delivery Time</Label>
                <Input value={vendorTime} onChange={(e) => setVendorTime(e.target.value)} />
              </div>
              <div className="space-y-1">
                <Label>Tag</Label>
                <Input value={vendorTag} onChange={(e) => setVendorTag(e.target.value)} />
              </div>
              <div className="space-y-1">
                <Label>Image</Label>
                <Input value={vendorImage} onChange={(e) => setVendorImage(e.target.value)} />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-vendor-image-upload">Upload vendor image</Label>
              <Input
                id="edit-vendor-image-upload"
                type="file"
                accept="image/*"
                onChange={(e) => void handleImageUpload(e)}
                disabled={isReadingImage}
              />
              {vendorImage && (
                <img src={vendorImage} alt="Vendor preview" className="h-32 w-full rounded-lg object-cover border border-border" />
              )}
            </div>
            <div className="space-y-1">
              <Label>Description</Label>
              <Textarea value={vendorDescription} onChange={(e) => setVendorDescription(e.target.value)} />
            </div>
            <label className="flex items-center gap-2 text-sm text-foreground">
              <input
                type="checkbox"
                checked={vendorDescriptionOnly}
                onChange={(e) => setVendorDescriptionOnly(e.target.checked)}
              />
              Description-only vendor (no listed menu)
            </label>
            <Button onClick={handleSaveVendor}>Save Vendor</Button>

            <div className="pt-3 border-t border-border space-y-3">
              <h3 className="font-heading font-bold text-foreground">Add Menu Item</h3>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-2">
                <Input placeholder="Name" value={newItemName} onChange={(e) => setNewItemName(e.target.value)} />
                <Select value={newItemCategory} onValueChange={setNewItemCategory}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent>
                    {availableCategories.map((category) => (
                      <SelectItem key={category} value={category}>
                        {category}
                      </SelectItem>
                    ))}
                    <SelectItem value="__custom__">Custom category</SelectItem>
                  </SelectContent>
                </Select>
                <Input placeholder="Price" value={newItemPrice} onChange={(e) => setNewItemPrice(e.target.value)} />
                <Button onClick={handleAddMenuItem}>Add Item</Button>
              </div>
              {newItemCategory === "__custom__" && (
                <Input
                  placeholder="Enter custom category"
                  value={newItemCustomCategory}
                  onChange={(e) => setNewItemCustomCategory(e.target.value)}
                />
              )}
              <Textarea
                placeholder="Description"
                value={newItemDescription}
                onChange={(e) => setNewItemDescription(e.target.value)}
              />
            </div>

            <div className="pt-3 border-t border-border space-y-2">
              <h3 className="font-heading font-bold text-foreground">
                Menu Items ({selectedRestaurant.menu.length})
              </h3>
              {addedItemBanner && (
                <div className="rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-700">
                  {addedItemBanner}
                </div>
              )}
              <div className="space-y-3">
                {selectedRestaurant.menu.map((item) => (
                  <div
                    key={item.id}
                    ref={(node) => {
                      menuItemRefs.current[item.id] = node;
                    }}
                    className={`border border-border rounded-lg p-3 space-y-2 transition-shadow ${
                      addedItemId === item.id ? "ring-2 ring-emerald-400 shadow-sm" : ""
                    }`}
                  >
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-2">
                      <Input
                        defaultValue={item.name}
                        onBlur={(e) =>
                          handleUpdateMenuItem(
                            selectedRestaurant.id,
                            item.id,
                            { name: e.target.value.trim() || item.name },
                            `${item.name} name changed`
                          )
                        }
                      />
                      <MenuItemCategoryEditor
                        currentCategory={item.category}
                        availableCategories={availableCategories}
                        onSave={(nextCategory) =>
                          handleUpdateMenuItem(
                            selectedRestaurant.id,
                            item.id,
                            { category: nextCategory },
                            `${item.name} category changed`
                          )
                        }
                      />
                      <Input
                        type="number"
                        defaultValue={item.price}
                        onBlur={(e) =>
                          handleUpdateMenuItem(
                            selectedRestaurant.id,
                            item.id,
                            { price: Number(e.target.value) },
                            `${item.name} price changed`
                          )
                        }
                      />
                      <Button
                        variant="destructive"
                        onClick={() => {
                          removeMenuItem(selectedRestaurant.id, item.id);
                          toast.success(`Website updated: ${item.name} removed.`);
                        }}
                      >
                        Delete Item
                      </Button>
                    </div>
                    <Textarea
                      defaultValue={item.description}
                      onBlur={(e) =>
                        handleUpdateMenuItem(
                          selectedRestaurant.id,
                          item.id,
                          { description: e.target.value },
                          `${item.name} description changed`
                        )
                      }
                    />
                    <div className="flex items-center gap-2 text-sm">
                      <input
                        type="checkbox"
                        checked={!!item.popular}
                        onChange={(e) =>
                          handleUpdateMenuItem(
                            selectedRestaurant.id,
                            item.id,
                            { popular: e.target.checked },
                            `${item.name} popularity updated`
                          )
                        }
                      />
                      <span>Popular item</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="bg-card border border-border rounded-xl p-6">
            <p className="text-sm text-muted-foreground">No vendor available. Add one from the Add Vendor page.</p>
          </div>
        )}
      </div>
    </AdminShell>
  );
};

export default AdminEditVendors;
