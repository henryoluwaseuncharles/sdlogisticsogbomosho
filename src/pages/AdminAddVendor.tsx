import { useState } from "react";
import { toast } from "sonner";
import AdminShell from "@/components/admin/AdminShell";
import { useRestaurants } from "@/contexts/RestaurantsContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

type DraftMenuItem = {
  id: string;
  name: string;
  category: string;
  price: number;
  description: string;
};

const AdminAddVendor = () => {
  const { addRestaurant } = useRestaurants();

  const [createName, setCreateName] = useState("");
  const [createCuisine, setCreateCuisine] = useState("");
  const [createRating, setCreateRating] = useState("4.5");
  const [createTime, setCreateTime] = useState("20-30");
  const [createTag, setCreateTag] = useState("");
  const [createImage, setCreateImage] = useState("");
  const [createDescription, setCreateDescription] = useState("");
  const [createDescriptionOnly, setCreateDescriptionOnly] = useState(false);

  const [itemName, setItemName] = useState("");
  const [itemCategory, setItemCategory] = useState("General");
  const [itemPrice, setItemPrice] = useState("0");
  const [itemDescription, setItemDescription] = useState("");
  const [draftMenu, setDraftMenu] = useState<DraftMenuItem[]>([]);

  const handleAddDraftItem = () => {
    const name = itemName.trim();
    if (!name) {
      toast.error("Enter an item name before adding to price list.");
      return;
    }

    const nextItem: DraftMenuItem = {
      id: `draft-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      name,
      category: itemCategory.trim() || "General",
      price: Number(itemPrice) || 0,
      description: itemDescription.trim(),
    };

    setDraftMenu((previous) => [...previous, nextItem]);
    setItemName("");
    setItemCategory("General");
    setItemPrice("0");
    setItemDescription("");
  };

  const handleCreateVendor = () => {
    const name = createName.trim() || "New Vendor";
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
      menu: draftMenu.map((item, index) => ({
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

    toast.success(`Website updated: ${name} added.`);
    toast.message(`You can now edit ${name} on the Edit Vendors page.`, {
      description: `Vendor ID: ${newId}`,
    });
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
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
            <Input placeholder="Item name" value={itemName} onChange={(e) => setItemName(e.target.value)} />
            <Input placeholder="Category" value={itemCategory} onChange={(e) => setItemCategory(e.target.value)} />
            <Input placeholder="Price" value={itemPrice} onChange={(e) => setItemPrice(e.target.value)} />
            <Button onClick={handleAddDraftItem}>Add to Price List</Button>
          </div>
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
