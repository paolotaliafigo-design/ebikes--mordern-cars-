import { findProduct, type Product } from "../data/catalog";

export type CartLine = { id: string; size: string | null; quantity: number };
export type FullLine = CartLine & { product: Product };

const KEY = "cart-v1";
const sameLine = (a: CartLine, id: string, size: string | null) => a.id === id && a.size === size;

/** Lines whose product or size has left the catalogue are dropped. */
export function readCart(): FullLine[] {
  let saved: unknown;
  try {
    saved = JSON.parse(localStorage.getItem(KEY) ?? "[]");
  } catch {
    return [];
  }
  if (!Array.isArray(saved)) return [];
  return saved.flatMap((line: CartLine) => {
    const product = findProduct(line?.id);
    if (!product) return [];
    const validSize = product.sizes.length ? product.sizes.includes(line.size ?? "") : line.size === null;
    const quantity = Math.min(Math.floor(Number(line.quantity)), product.max);
    return validSize && quantity > 0 ? [{ id: line.id, size: line.size, quantity, product }] : [];
  });
}

function save(lines: CartLine[]) {
  localStorage.setItem(KEY, JSON.stringify(lines.map(({ id, size, quantity }) => ({ id, size, quantity }))));
  document.dispatchEvent(new Event("cart:change"));
}

export function setQuantity(id: string, size: string | null, quantity: number) {
  const lines = readCart();
  const line = lines.find((l) => sameLine(l, id, size));
  if (line) line.quantity = Math.min(quantity, line.product.max);
  save(lines.filter((l) => l.quantity > 0));
}

export function addToCart(id: string, size: string | null) {
  const line = readCart().find((l) => sameLine(l, id, size));
  if (line) setQuantity(id, size, line.quantity + 1);
  else save([...readCart(), { id, size, quantity: 1 }]);
}

export const clearCart = () => save([]);
export const cartTotal = (lines: FullLine[]) => lines.reduce((sum, l) => sum + l.product.price * l.quantity, 0);
