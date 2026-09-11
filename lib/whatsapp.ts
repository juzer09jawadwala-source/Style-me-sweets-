import type { CartLine } from "./cart";
import { getProduct, priceFor, VARIANTS } from "./products";
import { site, waHref } from "./site";
import { inr } from "./utils";

/**
 * Turns the cart into a plain-text WhatsApp order.
 * The owner receives a readable, itemised message he can reply to directly —
 * no payment gateway, no dashboard, no monthly fee.
 */
export function buildOrderMessage(
  lines: CartLine[],
  totals: { subtotal: number; delivery: number; total: number }
) {
  const items = lines
    .map((line, i) => {
      const product = getProduct(line.slug);
      if (!product) return null;
      const variant = VARIANTS[line.variant];
      const lineTotal = priceFor(product, line.variant) * line.qty;
      return `${i + 1}. ${product.name} — ${variant.label} × ${line.qty} — ${inr(
        lineTotal
      )}`;
    })
    .filter(Boolean)
    .join("\n");

  return [
    `Hello ${site.brand}! I'd like to place an order.`,
    "",
    items,
    "",
    `Subtotal: ${inr(totals.subtotal)}`,
    totals.delivery > 0
      ? `Delivery: ${inr(totals.delivery)}`
      : "Delivery: Free",
    `Total: ${inr(totals.total)}`,
    "",
    "Name: ",
    "Delivery address: ",
    "Preferred date & time: ",
    "Notes (allergies, gifting, message card): ",
  ].join("\n");
}

export function orderHref(
  lines: CartLine[],
  totals: { subtotal: number; delivery: number; total: number }
) {
  return waHref(buildOrderMessage(lines, totals));
}

export const enquiryHref = waHref(
  `Hi ${site.brand}! I'd like to know more about your brownies.`
);

export function productEnquiryHref(productName: string) {
  return waHref(`Hi ${site.brand}! I'm interested in the ${productName} brownies.`);
}
