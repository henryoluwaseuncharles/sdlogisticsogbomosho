import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useRestaurants } from "@/contexts/RestaurantsContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import {
  signInWithFirebaseEmailPassword,
  toFirebaseAuthErrorMessage,
} from "@/lib/firebaseAuth";

const ADMIN_SESSION_KEY = "sd_admin_unlocked";
const ADMIN_EMAIL_KEY = "sd_admin_email";
const ADMIN_TOKEN_KEY = "sd_admin_token";

const Admin = () => {
  const {
    restaurants,
    addRestaurant,
    updateRestaurant,
    removeRestaurant,
    addMenuItem,
    updateMenuItem,
    removeMenuItem,
  } = useRestaurants();

  const [selectedId, setSelectedId] = useState<string | null>(restaurants[0]?.id ?? null);
  const selectedRestaurant = useMemo(
    () => restaurants.find((r) => r.id === selectedId) ?? null,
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

  const [createName, setCreateName] = useState("");
  const [createCuisine, setCreateCuisine] = useState("");
  const [createRating, setCreateRating] = useState("4.5");
  const [createTime, setCreateTime] = useState("20-30");
  const [createTag, setCreateTag] = useState("");
  const [createImage, setCreateImage] = useState("");
  const [createDescription, setCreateDescription] = useState("");
  const [createDescriptionOnly, setCreateDescriptionOnly] = useState(false);

  const [newItemName, setNewItemName] = useState("");
  const [newItemCategory, setNewItemCategory] = useState("General");
  const [newItemPrice, setNewItemPrice] = useState("0");
  const [newItemDescription, setNewItemDescription] = useState("");
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [currentAdminEmail, setCurrentAdminEmail] = useState("");
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [loginError, setLoginError] = useState("");
  const [isAuthenticating, setIsAuthenticating] = useState(false);

  useEffect(() => {
    const unlocked = sessionStorage.getItem(ADMIN_SESSION_KEY) === "true";
    const savedEmail = sessionStorage.getItem(ADMIN_EMAIL_KEY) || "";
    setIsUnlocked(unlocked);
    setCurrentAdminEmail(savedEmail);
    setLoginEmail(savedEmail);
  }, []);

  useEffect(() => {
    if (!restaurants.length) {
      setSelectedId(null);
      return;
    }
    if (!selectedId || !restaurants.some((r) => r.id === selectedId)) {
      setSelectedId(restaurants[0].id);
    }
  }, [restaurants, selectedId]);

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
  }, [selectedRestaurant]);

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
      menu: [],
    });
    setCreateName("");
    setCreateCuisine("");
    setCreateRating("4.5");
    setCreateTime("20-30");
    setCreateTag("");
    setCreateImage("");
    setCreateDescription("");
    setCreateDescriptionOnly(false);
    setSelectedId(newId);
    toast.success(`Website updated: ${name} added.`);
  };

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

  const handleAddMenuItem = () => {
    if (!selectedRestaurant) return;
    const itemName = newItemName.trim() || "New Item";
    addMenuItem(selectedRestaurant.id, {
      name: itemName,
      category: newItemCategory.trim() || "General",
      price: Number(newItemPrice) || 0,
      description: newItemDescription.trim(),
    });
    setNewItemName("");
    setNewItemCategory("General");
    setNewItemPrice("0");
    setNewItemDescription("");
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

  const handleLogin = async () => {
    const email = loginEmail.trim();
    if (!email || !loginPassword) {
      setLoginError("Enter email and password.");
      return;
    }

    setIsAuthenticating(true);
    setLoginError("");

    try {
      const auth = await signInWithFirebaseEmailPassword(email, loginPassword);
      sessionStorage.setItem(ADMIN_SESSION_KEY, "true");
      sessionStorage.setItem(ADMIN_EMAIL_KEY, auth.email);
      sessionStorage.setItem(ADMIN_TOKEN_KEY, auth.idToken);
      setCurrentAdminEmail(auth.email);
      setLoginEmail(auth.email);
      setIsUnlocked(true);
      setLoginPassword("");
    } catch (error) {
      const message = error instanceof Error ? toFirebaseAuthErrorMessage(error.message) : "Login failed.";
      setLoginError(message);
    } finally {
      setIsAuthenticating(false);
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem(ADMIN_SESSION_KEY);
    sessionStorage.removeItem(ADMIN_EMAIL_KEY);
    sessionStorage.removeItem(ADMIN_TOKEN_KEY);
    setIsUnlocked(false);
    setCurrentAdminEmail("");
    setLoginPassword("");
  };

  if (!isUnlocked) {
    return (
      <div className="min-h-screen bg-background">
        <div className="container mx-auto px-4 py-16">
          <div className="max-w-md mx-auto bg-card border border-border rounded-xl p-6 space-y-4">
            <h1 className="font-heading text-2xl font-bold text-foreground">Admin Login</h1>
            <p className="text-sm text-muted-foreground">Enter your Firebase admin email and password.</p>
            <div className="space-y-2">
              <Label htmlFor="admin-email">Email</Label>
              <Input
                id="admin-email"
                type="email"
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="admin-password">Password</Label>
              <Input
                id="admin-password"
                type="password"
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") void handleLogin();
                }}
              />
            </div>
            {loginError && <p className="text-sm text-destructive">{loginError}</p>}
            <div className="flex items-center gap-2">
              <Button onClick={() => void handleLogin()} disabled={isAuthenticating}>
                {isAuthenticating ? "Checking..." : "Unlock Admin"}
              </Button>
              <Link to="/">
                <Button variant="outline">Back to site</Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8 space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="font-heading text-3xl font-bold text-foreground">Admin Dashboard</h1>
            <p className="text-sm text-muted-foreground">
              Signed in as {currentAdminEmail || "admin"}.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" onClick={handleLogout}>Logout</Button>
            <Link to="/">
              <Button>Back to site</Button>
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[320px,1fr] gap-6">
          <div className="bg-card border border-border rounded-xl p-4 space-y-4 h-fit">
            <h2 className="font-heading font-bold text-foreground">Vendors</h2>
            <div className="space-y-2 max-h-[50vh] overflow-y-auto">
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

          <div className="space-y-6">
            <div className="bg-card border border-border rounded-xl p-4 space-y-3">
              <h2 className="font-heading font-bold text-foreground">Create New Vendor</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <Input placeholder="Vendor name" value={createName} onChange={(e) => setCreateName(e.target.value)} />
                <Input placeholder="Cuisine" value={createCuisine} onChange={(e) => setCreateCuisine(e.target.value)} />
                <Input placeholder="Rating (e.g. 4.6)" value={createRating} onChange={(e) => setCreateRating(e.target.value)} />
                <Input placeholder="Delivery time (e.g. 20-30)" value={createTime} onChange={(e) => setCreateTime(e.target.value)} />
                <Input placeholder="Tag (optional)" value={createTag} onChange={(e) => setCreateTag(e.target.value)} />
                <Input placeholder="Image URL or /src/assets path alias" value={createImage} onChange={(e) => setCreateImage(e.target.value)} />
              </div>
              <Textarea placeholder="Vendor description" value={createDescription} onChange={(e) => setCreateDescription(e.target.value)} />
              <label className="flex items-center gap-2 text-sm text-foreground">
                <input
                  type="checkbox"
                  checked={createDescriptionOnly}
                  onChange={(e) => setCreateDescriptionOnly(e.target.checked)}
                />
                Description-only vendor (no listed menu)
              </label>
              <Button onClick={handleCreateVendor}>Add Vendor</Button>
            </div>

            {selectedRestaurant && (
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
                    <Input
                      placeholder="Category"
                      value={newItemCategory}
                      onChange={(e) => setNewItemCategory(e.target.value)}
                    />
                    <Input placeholder="Price" value={newItemPrice} onChange={(e) => setNewItemPrice(e.target.value)} />
                    <Button onClick={handleAddMenuItem}>Add Item</Button>
                  </div>
                  <Textarea
                    placeholder="Description"
                    value={newItemDescription}
                    onChange={(e) => setNewItemDescription(e.target.value)}
                  />
                </div>

                <div className="pt-3 border-t border-border space-y-2">
                  <h3 className="font-heading font-bold text-foreground">Menu Items ({selectedRestaurant.menu.length})</h3>
                  <div className="space-y-3">
                    {selectedRestaurant.menu.map((item) => (
                      <div key={item.id} className="border border-border rounded-lg p-3 space-y-2">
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
                          <Input
                            defaultValue={item.category}
                            onBlur={(e) =>
                              handleUpdateMenuItem(
                                selectedRestaurant.id,
                                item.id,
                                { category: e.target.value.trim() || item.category },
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
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Admin;
