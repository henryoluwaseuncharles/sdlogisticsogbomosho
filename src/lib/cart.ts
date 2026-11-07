import { MenuItem } from "@/data/restaurants";

export interface CartAddOn {
  id: string;
  name: string;
  price: number;
  quantity: number;
}

export interface CartItem extends MenuItem {
  quantity: number;
  restaurantId: string;
  lineId: string;
  addOns: CartAddOn[];
  bundleId: string;
}

export const getCartLineUnitPrice = (item: Pick<CartItem, "price" | "addOns">) =>
  item.price + item.addOns.reduce((sum, addOn) => sum + addOn.price * addOn.quantity, 0);

export const getCartLineTotal = (item: Pick<CartItem, "price" | "quantity" | "addOns">) =>
  getCartLineUnitPrice(item) * item.quantity;
