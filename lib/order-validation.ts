import { getProduct } from "./products";

export type OrderInput = {
  name?: unknown;
  phone?: unknown;
  email?: unknown;
  location?: unknown;
  productSlug?: unknown;
  quantity?: unknown;
};

export type ValidOrder = {
  name: string;
  phone: string;
  email: string;
  location: string;
  productSlug: string;
  productName: string;
  quantity: number;
  pricePerPiece: number;
  totalPrice: number;
};

const clean = (value: unknown, max = 300) => typeof value === "string" ? value.trim().slice(0, max) : "";

export function validateOrder(input: OrderInput): { data?: ValidOrder; errors?: Record<string, string> } {
  const name = clean(input.name, 100);
  const phone = clean(input.phone, 30);
  const email = clean(input.email, 160).toLowerCase();
  const location = clean(input.location, 500);
  const productSlug = clean(input.productSlug, 100);
  const quantity = Number(input.quantity);
  const errors: Record<string, string> = {};

  if (name.length < 2) errors.name = "Please enter your full name.";
  if (!/^[+\d][\d\s()-]{6,24}$/.test(phone)) errors.phone = "Please enter a valid phone number.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = "Please enter a valid email address.";
  if (location.length < 5) errors.location = "Kindly share your exact location.";
  if (!Number.isInteger(quantity) || quantity < 1 || quantity > 10) errors.quantity = "Quantity must be between 1 and 10.";
  const product = getProduct(productSlug);
  if (!productSlug || product.slug !== productSlug) errors.product = "Please select a valid product.";

  if (Object.keys(errors).length) return { errors };
  return { data: { name, phone, email, location, productSlug, productName: product.name, quantity, pricePerPiece: product.price, totalPrice: product.price * quantity } };
}
