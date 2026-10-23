import { useEffect, useState, type ReactNode } from "react";
import { Minus, Plus, UtensilsCrossed, CupSoda } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { MenuItem } from "@/data/restaurants";
import { CartAddOn } from "@/lib/cart";

interface ItemCustomizerProps {
  item: MenuItem | null;
  extras: MenuItem[];
  drinks: MenuItem[];
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onAdd: (item: MenuItem, addOns: CartAddOn[], quantity: number) => void;
}

type AddOnTab = "extras" | "drinks";

const Stepper = ({
  value,
  onChange,
  label,
}: {
  value: number;
  onChange: (value: number) => void;
  label: string;
}) => (
  <div className="flex items-center gap-2 shrink-0">
    <button
      type="button"
      aria-label={`Remove one ${label}`}
      disabled={value === 0}
      onClick={() => onChange(Math.max(0, value - 1))}
      className="w-7 h-7 rounded-full bg-muted flex items-center justify-center hover:bg-border transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
    >
      <Minus className="w-3.5 h-3.5 text-foreground" />
    </button>
    <span className="text-sm font-bold text-foreground w-4 text-center">{value}</span>
    <button
      type="button"
      aria-label={`Add one ${label}`}
      onClick={() => onChange(value + 1)}
      className="w-7 h-7 rounded-full bg-primary flex items-center justify-center hover:opacity-90 transition-opacity"
    >
      <Plus className="w-3.5 h-3.5 text-primary-foreground" />
    </button>
  </div>
);

const ItemCustomizer = ({ item, extras, drinks, open, onOpenChange, onAdd }: ItemCustomizerProps) => {
  const [plates, setPlates] = useState(1);
  const [selected, setSelected] = useState<Record<string, number>>({});
  const [activeTab, setActiveTab] = useState<AddOnTab>("extras");

  useEffect(() => {
    if (open) {
      setPlates(1);
      setSelected({});
      setActiveTab(extras.length > 0 || drinks.length === 0 ? "extras" : "drinks");
    }
  }, [open, item?.id, extras.length, drinks.length]);

  if (!item) return null;

  const options = [...extras, ...drinks];
  const extrasTotal = options.reduce((sum, option) => sum + (selected[option.id] ?? 0) * option.price, 0);
  const total = (item.price + extrasTotal) * plates;
  const hasAddOns = extrasTotal > 0;

  const updateOption = (id: string, quantity: number) => {
    setSelected((prev) => ({ ...prev, [id]: quantity }));
  };

  const handleAdd = () => {
    const addOns = options
      .filter((option) => (selected[option.id] ?? 0) > 0)
      .map((option) => ({
        id: option.id,
        name: option.name,
        price: option.price,
        quantity: selected[option.id] ?? 0,
      }));
    onAdd(item, addOns, plates);
    onOpenChange(false);
  };

  const tabs: { key: AddOnTab; label: string; icon: ReactNode; count: number; group: MenuItem[] }[] = [
    {
      key: "extras" as AddOnTab,
      label: "Extras",
      icon: <UtensilsCrossed className="w-4 h-4" />,
      count: extras.filter((option) => (selected[option.id] ?? 0) > 0).length,
      group: extras,
    },
    {
      key: "drinks" as AddOnTab,
      label: "Drinks",
      icon: <CupSoda className="w-4 h-4" />,
      count: drinks.filter((option) => (selected[option.id] ?? 0) > 0).length,
      group: drinks,
    },
  ].filter((tab) => tab.group.length > 0);

  const activeGroup = activeTab === "extras" ? extras : drinks;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg max-h-[90vh] flex flex-col p-0 gap-0">
        <DialogHeader className="p-5 pb-3 border-b border-border pr-12">
          <DialogTitle className="font-heading">{item.name}</DialogTitle>
          <DialogDescription>
            ₦{item.price.toLocaleString()} per plate · {item.description}
          </DialogDescription>
        </DialogHeader>

        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
          <div className="flex items-center justify-between gap-3 rounded-lg bg-muted px-3 py-2.5">
            <div>
              <p className="text-sm font-semibold text-foreground">Number of plates</p>
              <p className="text-xs text-muted-foreground">Same extras on each plate</p>
            </div>
            <Stepper value={plates} onChange={(value) => setPlates(Math.max(1, value))} label="plate" />
          </div>

          {options.length === 0 ? (
            <p className="text-sm text-muted-foreground">No extras or drinks available for this item.</p>
          ) : (
            <>
              <div className="flex gap-2">
                {tabs.map((tab) => (
                  <Button
                    key={tab.key}
                    type="button"
                    size="sm"
                    variant={activeTab === tab.key ? "default" : "outline"}
                    className="flex-1 rounded-full gap-1.5 font-semibold"
                    onClick={() => setActiveTab(tab.key)}
                  >
                    {tab.icon}
                    {tab.label}
                    {tab.count > 0 && (
                      <span className="ml-0.5 rounded-full bg-background/25 px-1.5 text-xs font-bold">
                        {tab.count}
                      </span>
                    )}
                  </Button>
                ))}
              </div>

              <div className="space-y-1">
                {activeGroup.length === 0 ? (
                  <p className="text-sm text-muted-foreground">Nothing available here.</p>
                ) : (
                  activeGroup.map((option) => (
                    <div
                      key={option.id}
                      className="flex items-center justify-between gap-3 rounded-lg px-2 py-2 hover:bg-muted/60 transition-colors"
                    >
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-foreground truncate">{option.name}</p>
                        <p className="text-xs text-muted-foreground">+₦{option.price.toLocaleString()}</p>
                      </div>
                      <Stepper
                        value={selected[option.id] ?? 0}
                        onChange={(quantity) => updateOption(option.id, quantity)}
                        label={option.name}
                      />
                    </div>
                  ))
                )}
              </div>
            </>
          )}
        </div>

        <div className="p-5 pt-3 border-t border-border">
          <Button className="w-full rounded-full font-bold gap-2" onClick={handleAdd}>
            <Plus className="w-4 h-4" />
            Add {plates} {plates === 1 ? "plate" : "plates"}
            {hasAddOns ? " with add-ons" : ""} · ₦{total.toLocaleString()}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ItemCustomizer;
