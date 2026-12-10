import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import AdminShell from "@/components/admin/AdminShell";
import { useRestaurants } from "@/contexts/RestaurantsContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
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

type DraftMenuItem = {
  id: string;
  name: string;
  category: string;
  price: number;
  description: string;
};

const AdminAddVendor = () => {
  const { addRestaurant } = useRestaurants();
  const navigate = useNavigate();

  const [createName, setCreateName] = useState("");
  const [createCuisine, setCreateCuisine] = useState("");
  const [createRating, setCreateRating] = useState("4.5");
  const [createTime, setCreateTime] = useState("20-30");
  const [createTag, setCreateTag] = useState("");
  const [createImage, setCreateImage] = useState("");
  const [createDescription, setCreateDescription] = useState("");
  const [createDescriptionOnly, setCreateDescriptionOnly] = useState(false);
  const [isReadingImage, setIsReadingImage] = useState(false);

  const [itemName, setItemName] = useState("");
  const [itemCategory, setItemCategory] = useState(COMMON_MENU_CATEGORIES[0]);
  const [itemCustomCategory, setItemCustomCategory] = useState("");
  const [itemPrice, setItemPrice] = useState("0");
  const [itemDescription, setItemDescription] = useState("");
  const [draftMenu, setDraftMenu] = useState<DraftMenuItem[]>([]);
  const [localCategories, setLocalCategories] = useState<string[]>([]);
  const [newCategoryName, setNewCategoryName] = useState("");

  const availableCategories = useMemo(
    () => sortMenuCategories([...draftMenu.map((item) => item.category), ...localCategories, ...COMMON_MENU_CATEGORIES]),
    [draftMenu, localCategories]
  );

  const handleAddCategory = () => {
    const normalizedCategory = newCategoryName.trim();

    if (!normalizedCategory) {
      toast.error("Enter a category name.");
      return;
    }

    if (availableCategories.some((category) => category.toLowerCase() === normalizedCategory.toLowerCase())) {
      setItemCategory(
        availableCategories.find((category) => category.toLowerCase() === normalizedCategory.toLowerCase()) ??
          normalizedCategory
      );
      setNewCategoryName("");
      toast.message("Category already exists.");
      return;
    }

    setLocalCategories((previous) => [...previous, normalizedCategory]);
    setItemCategory(normalizedCategory);
    setNewCategoryName("");
    toast.success(`Category ${normalizedCategory} added.`);
  };

  const handleAddDraftItem = () => {
    const name = itemName.trim();
    const resolvedCategory = itemCategory === "__custom__" ? itemCustomCategory.trim() : itemCategory.trim();

    if (!name) {
      toast.error("Enter an item name before adding to price list.");
      return;
    }

    if (!resolvedCategory) {
      toast.error("Select a category or enter a custom category.");
      return;
    }

    const nextItem: DraftMenuItem = {
      id: `draft-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      name,
      category: resolvedCategory,
      price: Number(itemPrice) || 0,
      description: itemDescription.trim(),
    };

    setDraftMenu((previous) => [...previous, nextItem]);
    setItemName("");
    setItemCategory(resolvedCategory);
    setItemCustomCategory("");
    setItemPrice("0");
    setItemDescription("");
  };

  const handleCreateVendor = () => {
    const name = createName.trim();

    if (!name) {
      toast.error("Enter the vendor name.");
      return;
    }

    const newId = addRestaurant({
      name,
      cuisine: createCuisine.trim() || "Cuisine",
      rating: Number(createRating) || 4.5,
      time: createTime.trim() || "20-30",
      tag: createTag.trim() || null,
      img:
        createImage.trim() ||
        "https://images.unsplash.com/photo-1498837167922-ddd27525d352?w=1200&h=800&fit=crop",
      description: createDescription.trim(),
      isDescriptionOnly: createDescriptionOnly,
      menu: draftMenu
        .filter((item) => item.name !== "__category_placeholder__")
        .map((item, index) => ({
        id: `${new Date().getTime()}-${index}`,
        name: item.name,
        category: item.category,
        price: item.price,
        description: item.description,
        })),
    });

    setCreateName("");
    setCreateCuisine("");
    setCreateRating("4.5");
    setCreateTime("20-30");
    setCreateTag("");
    setCreateImage("");
    setCreateDescription("");
    setCreateDescriptionOnly(false);
    setDraftMenu([]);
    setLocalCategories([]);
    setNewCategoryName("");

    toast.success(`Website updated: ${name} added.`);
    navigate(`/admin/vendors/edit?vendor=${newId}`);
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
      setCreateImage(imageDataUrl);
      toast.success("Image loaded.");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Could not load image.");
    } finally {
      setIsReadingImage(false);
      event.target.value = "";
    }
  };

  return (
    <AdminShell title="Add Vendor & Price List">
      <div className="grid grid-cols-1 xl:grid-cols-[1.2fr,1fr] gap-6">
        <div className="bg-card border border-border rounded-xl p-4 space-y-3">
          <h2 className="font-heading font-bold text-foreground">New Vendor</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <Input placeholder="Vendor name" value={createName} onChange={(e) => setCreateName(e.target.value)} />
            <Input placeholder="Cuisine" value={createCuisine} onChange={(e) => setCreateCuisine(e.target.value)} />
            <Input
              placeholder="Rating (e.g. 4.6)"
              value={createRating}
              onChange={(e) => setCreateRating(e.target.value)}
            />
            <Input
              placeholder="Delivery time (e.g. 20-30)"
              value={createTime}
              onChange={(e) => setCreateTime(e.target.value)}
            />
            <Input placeholder="Tag (optional)" value={createTag} onChange={(e) => setCreateTag(e.target.value)} />
            <Input
              placeholder="Image URL or /src/assets path alias"
              value={createImage}
              onChange={(e) => setCreateImage(e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="vendor-image-upload">Vendor image from device</Label>
            <Input
              id="vendor-image-upload"
              type="file"
              accept="image/*"
              onChange={(e) => void handleImageUpload(e)}
              disabled={isReadingImage}
            />
            {createImage && (
              <img src={createImage} alt="Vendor preview" className="h-32 w-full rounded-lg object-cover border border-border" />
            )}
          </div>
          <Textarea
            placeholder="Vendor description"
            value={createDescription}
            onChange={(e) => setCreateDescription(e.target.value)}
          />
          <label className="flex items-center gap-2 text-sm text-foreground">
            <input
              type="checkbox"
              checked={createDescriptionOnly}
              onChange={(e) => setCreateDescriptionOnly(e.target.checked)}
            />
            Description-only vendor (no listed menu)
          </label>
          <Button onClick={handleCreateVendor}>Create Vendor</Button>
        </div>

        <div className="bg-card border border-border rounded-xl p-4 space-y-3">
          <h2 className="font-heading font-bold text-foreground">Initial Price List</h2>
          <div className="rounded-lg border border-border bg-muted/30 p-3 space-y-3">
            <Label>Categories</Label>
            <div className="grid grid-cols-1 md:grid-cols-[1fr_auto] gap-2">
              <Input
                placeholder="Add new category, e.g. Grills"
                value={newCategoryName}
                onChange={(e) => setNewCategoryName(e.target.value)}
              />
              <Button type="button" variant="outline" onClick={handleAddCategory}>
                Add Category
              </Button>
            </div>
            <div className="flex flex-wrap gap-2">
              {availableCategories.map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => setItemCategory(category)}
                  className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                    itemCategory === category
                      ? "border-primary bg-primary/10 text-primary"
                      : "border-border bg-background text-foreground hover:bg-muted"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
            <Input placeholder="Item name" value={itemName} onChange={(e) => setItemName(e.target.value)} />
            <select
              value={itemCategory}
              onChange={(e) => setItemCategory(e.target.value)}
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
            >
              {availableCategories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
              <option value="__custom__">Custom category</option>
            </select>
            <Input placeholder="Price" value={itemPrice} onChange={(e) => setItemPrice(e.target.value)} />
            <Button onClick={handleAddDraftItem}>Add to Price List</Button>
          </div>
          {itemCategory === "__custom__" && (
            <Input
              placeholder="Enter custom category"
              value={itemCustomCategory}
              onChange={(e) => setItemCustomCategory(e.target.value)}
            />
          )}
          <Textarea
            placeholder="Item description"
            value={itemDescription}
            onChange={(e) => setItemDescription(e.target.value)}
          />

          <div className="pt-2 border-t border-border space-y-2">
            <h3 className="font-semibold text-sm text-foreground">Draft Items ({draftMenu.length})</h3>
            <div className="space-y-2 max-h-[45vh] overflow-y-auto pr-1">
              {draftMenu.map((item) => (
                <div key={item.id} className="border border-border rounded-lg p-2">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-sm font-semibold text-foreground">{item.name}</p>
                      <p className="text-xs text-muted-foreground">{item.category} - NGN {item.price}</p>
                      {item.description && (
                        <p className="text-xs text-muted-foreground mt-1">{item.description}</p>
                      )}
                    </div>
                    <Button
                      size="sm"
                      variant="destructive"
                      onClick={() => setDraftMenu((previous) => previous.filter((entry) => entry.id !== item.id))}
                    >
                      Remove
                    </Button>
                  </div>
                </div>
              ))}
              {draftMenu.length === 0 && (
                <p className="text-xs text-muted-foreground">No items yet. Add menu items and prices here.</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </AdminShell>
  );
};

export default AdminAddVendor;
