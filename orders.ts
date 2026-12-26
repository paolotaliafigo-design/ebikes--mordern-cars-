import type { APIRoute } from "astro";
import { randomInt } from "node:crypto";
import { eq } from "drizzle-orm";
import { db } from "../../../db/index.js";
import { orders, type OrderLine } from "../../../db/schema.js";
import { findProduct, shop } from "../../data/catalog";

export const prerender = false;

const LIMITS = { name: 120, email: 200, phone: 40, address: 200, city: 100, postcode: 20, country: 80, notes: 1000 };
const OPTIONAL = ["phone", "notes"];
type Customer = Record<keyof typeof LIMITS, string>;

class BadOrder extends Error {}

function parseCustomer(input: any): Customer {
  const customer = {} as Customer;
  for (const [field, max] of Object.entries(LIMITS)) {
    const value = typeof input?.[field] === "string" ? input[field].trim() : "";
    if (!value && !OPTIONAL.includes(field)) throw new BadOrder(`Your ${field} is missing.`);
    if (value.length > max) throw new BadOrder(`Your ${field} is too long.`);
    customer[field as keyof Customer] = value;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customer.email)) throw new BadOrder("That email address does not look right.");
  return customer;
}

/** Names and prices always come from the catalogue, never from the browser. */
function parseLines(input: unknown): OrderLine[] {
  if (!Array.isArray(input) || !input.length) throw new BadOrder("Your cart is empty.");
  if (input.length > 50) throw new BadOrder("That is too many items for one order.");
  const seen = new Set<string>();
  return input.map((line) => {
    const product = findProduct(line?.id);
    if (!product) throw new BadOrder("Something in your cart is no longer sold. Refresh the page and try again.");
    const size = product.sizes.length ? line.size : null;
    if (size !== null && !product.sizes.includes(size)) throw new BadOrder(`Choose a size for ${product.name}.`);
    if (!Number.isInteger(line.quantity) || line.quantity < 1 || line.quantity > product.max)
      throw new BadOrder(`You can order up to ${product.max} of ${product.name}.`);
    const key = `${product.id}/${size}`;
    if (seen.has(key)) throw new BadOrder(`${product.name} is in your cart twice.`);
    seen.add(key);
    return { productId: product.id, name: product.name, size, quantity: line.quantity, unitPrice: product.price };
  });
}

const ALPHABET = "23456789ABCDEFGHJKMNPQRSTVWXYZ";
const newReference = () => Array.from({ length: 8 }, () => ALPHABET[randomInt(ALPHABET.length)]).join("");

export const POST: APIRoute = async ({ request }) => {
  try {
    const body = await request.json().catch(() => null);
    const customer = parseCustomer(body?.customer);
    const lines = parseLines(body?.lines);
    const requestKey = body.requestKey;
    if (typeof requestKey !== "string" || !/^[0-9a-f-]{36}$/.test(requestKey)) throw new BadOrder("Refresh the page and try again.");

    const total = lines.reduce((sum, l) => sum + l.unitPrice * l.quantity, 0);
    const [created] = await db
      .insert(orders)
      .values({ ...customer, reference: newReference(), requestKey, lines, total, currency: shop.currency })
      .onConflictDoNothing({ target: orders.requestKey })
      .returning({ reference: orders.reference });
    if (created) return Response.json(created, { status: 201 });

    const [existing] = await db.select({ reference: orders.reference }).from(orders).where(eq(orders.requestKey, requestKey));
    return Response.json(existing);
  } catch (err) {
    if (err instanceof BadOrder) return Response.json({ error: err.message }, { status: 400 });
    console.error("Order could not be saved", err);
    return Response.json({ error: "We could not reserve your order. Your cart is still here, so try again in a moment." }, { status: 500 });
  }
};
