import { money, photo } from "../data/catalog";
import { addToCart, cartTotal, readCart, setQuantity } from "./cart";

const $ = <T extends HTMLElement>(selector: string) => document.querySelector<T>(selector)!;
const dialog = $<HTMLDialogElement>("[data-cart]");
const list = $("[data-cart-lines]");

function el<K extends keyof HTMLElementTagNameMap>(tag: K, props: Partial<HTMLElementTagNameMap[K]> = {}, ...children: (Node | string)[]) {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...children);
  return node;
}

function render() {
  const lines = readCart();
  const count = lines.reduce((n, l) => n + l.quantity, 0);
  $("[data-cart-count]").textContent = String(count);
  $("[data-cart-foot]").hidden = count === 0;
  $("[data-cart-total]").textContent = money(cartTotal(lines));

  if (!count) {
    list.replaceChildren(el("p", { className: "cart-empty" }, "Nothing in here yet. Pick a bike, or a car, and it will show up."));
    return;
  }
  list.replaceChildren(
    ...lines.map(({ id, size, quantity, product }) => {
      const label = size ? `${product.name}, ${size}` : product.name;
      const step = (text: string, aria: string, next: number, disabled = false) => {
        const button = el("button", { type: "button", disabled, onclick: () => {
          setQuantity(id, size, next);
          // The list was rebuilt, so put keyboard focus back on the same control.
          const again = [...list.querySelectorAll("button")].find((b) => b.ariaLabel === aria && !b.disabled);
          (again ?? $("[data-cart-close]")).focus();
        } }, text);
        button.setAttribute("aria-label", aria);
        return button;
      };
      return el("article", { className: "cart-line" },
        el("img", { src: photo(id, 240), alt: "", width: 96, height: 72 }),
        el("div", {},
          el("a", { href: `/products/${id}` }, product.name),
          el("p", {}, size ? (size === "One size" ? size : `Size ${size}`) : product.kind),
          el("div", { className: "stepper" },
            step("−", `One less ${label}`, quantity - 1),
            el("span", {}, String(quantity)),
            step("+", `One more ${label}`, quantity + 1, quantity >= product.max),
            step("Remove", `Remove ${label}`, 0))),
        el("strong", {}, money(product.price * quantity)));
    }),
  );
}

$("[data-cart-open]").addEventListener("click", () => dialog.showModal());
$("[data-cart-close]").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (e) => { if (e.target === dialog) dialog.close(); });

document.querySelector<HTMLFormElement>("[data-buy]")?.addEventListener("submit", (e) => {
  e.preventDefault();
  const form = e.currentTarget as HTMLFormElement;
  addToCart(form.dataset.buy!, new FormData(form).get("size") as string | null);
  dialog.showModal();
});

document.addEventListener("cart:change", render);
window.addEventListener("storage", render);
window.addEventListener("pageshow", render);
render();
