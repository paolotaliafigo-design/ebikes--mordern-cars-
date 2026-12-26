import { integer, jsonb, pgTable, serial, text, timestamp } from "drizzle-orm/pg-core";

export type OrderLine = {
  productId: string;
  name: string;
  size: string | null;
  quantity: number;
  unitPrice: number;
};

export const orders = pgTable("orders", {
  id: serial().primaryKey(),
  reference: text().notNull().unique(),
  // Sent by the browser so a retried submit never creates a second order.
  requestKey: text("request_key").notNull().unique(),
  status: text().notNull().default("reserved"),
  name: text().notNull(),
  email: text().notNull(),
  phone: text().notNull().default(""),
  address: text().notNull(),
  city: text().notNull(),
  postcode: text().notNull(),
  country: text().notNull(),
  notes: text().notNull().default(""),
  lines: jsonb().$type<OrderLine[]>().notNull(),
  // Whole currency units, matching the catalogue.
  total: integer().notNull(),
  currency: text().notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});
