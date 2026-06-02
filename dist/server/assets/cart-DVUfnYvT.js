import { jsx, jsxs } from "react/jsx-runtime";
import { Link } from "@tanstack/react-router";
import { Minus, Plus, Trash2 } from "lucide-react";
import { L as Layout, B as Button } from "./Layout-DlI1e3UT.js";
import { u as useI18n, a as useCart } from "./router-Bf598ezL.js";
import "react";
import "@radix-ui/react-slot";
import "class-variance-authority";
import "clsx";
import "tailwind-merge";
import "@tanstack/react-query";
import "sonner";
function CartPage() {
  const {
    t,
    lang
  } = useI18n();
  const {
    resolved,
    subtotal,
    setQty,
    remove
  } = useCart();
  const shipping = subtotal === 0 ? 0 : subtotal >= 200 ? 0 : 8;
  const total = subtotal + shipping;
  return /* @__PURE__ */ jsx(Layout, { children: /* @__PURE__ */ jsxs("div", { className: "mx-auto max-w-5xl px-4 sm:px-6 py-12", children: [
    /* @__PURE__ */ jsx("h1", { className: "font-display text-4xl mb-8", children: t.cart.title }),
    resolved.length === 0 ? /* @__PURE__ */ jsxs("div", { className: "rounded-xl border bg-card p-12 text-center", children: [
      /* @__PURE__ */ jsx("p", { className: "text-muted-foreground mb-6", children: t.cart.empty }),
      /* @__PURE__ */ jsx(Button, { asChild: true, children: /* @__PURE__ */ jsx(Link, { to: "/store", children: t.cart.continue }) })
    ] }) : /* @__PURE__ */ jsxs("div", { className: "grid gap-8 lg:grid-cols-[1fr_360px]", children: [
      /* @__PURE__ */ jsx("ul", { className: "space-y-3", children: resolved.map(({
        product,
        qty
      }) => /* @__PURE__ */ jsxs("li", { className: "flex gap-4 rounded-xl border bg-card p-4", children: [
        /* @__PURE__ */ jsx("img", { src: product.image, alt: "", className: "h-24 w-24 rounded-md object-cover" }),
        /* @__PURE__ */ jsxs("div", { className: "flex-1", children: [
          /* @__PURE__ */ jsx(Link, { to: "/product/$id", params: {
            id: product.id
          }, className: "font-display text-lg hover:text-gold", children: product.name[lang] }),
          /* @__PURE__ */ jsxs("p", { className: "text-sm text-gold mt-1", children: [
            product.price,
            " ",
            t.product.currency
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "mt-3 flex items-center gap-3", children: [
            /* @__PURE__ */ jsxs("div", { className: "flex items-center rounded-md border", children: [
              /* @__PURE__ */ jsx("button", { onClick: () => setQty(product.id, qty - 1), className: "p-2 hover:bg-accent", "aria-label": "Decrease", children: /* @__PURE__ */ jsx(Minus, { size: 12 }) }),
              /* @__PURE__ */ jsx("span", { className: "px-3 text-sm", children: qty }),
              /* @__PURE__ */ jsx("button", { onClick: () => setQty(product.id, qty + 1), className: "p-2 hover:bg-accent", "aria-label": "Increase", children: /* @__PURE__ */ jsx(Plus, { size: 12 }) })
            ] }),
            /* @__PURE__ */ jsxs("button", { onClick: () => remove(product.id), className: "text-sm text-muted-foreground hover:text-destructive inline-flex items-center gap-1", "aria-label": t.cart.remove, children: [
              /* @__PURE__ */ jsx(Trash2, { size: 14 }),
              " ",
              t.cart.remove
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("p", { className: "font-display text-lg whitespace-nowrap", children: [
          (product.price * qty).toFixed(0),
          " ",
          t.product.currency
        ] })
      ] }, product.id)) }),
      /* @__PURE__ */ jsxs("aside", { className: "h-fit rounded-xl border bg-card p-6 space-y-3", children: [
        /* @__PURE__ */ jsxs("div", { className: "flex justify-between text-sm", children: [
          /* @__PURE__ */ jsx("span", { children: t.cart.subtotal }),
          /* @__PURE__ */ jsxs("span", { children: [
            subtotal.toFixed(0),
            " ",
            t.product.currency
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "flex justify-between text-sm", children: [
          /* @__PURE__ */ jsx("span", { children: t.cart.shipping }),
          /* @__PURE__ */ jsx("span", { children: shipping === 0 ? t.cart.free : `${shipping} ${t.product.currency}` })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "border-t pt-3 flex justify-between font-display text-lg", children: [
          /* @__PURE__ */ jsx("span", { children: t.cart.total }),
          /* @__PURE__ */ jsxs("span", { className: "text-gold", children: [
            total.toFixed(0),
            " ",
            t.product.currency
          ] })
        ] }),
        /* @__PURE__ */ jsx(Button, { className: "w-full mt-2", size: "lg", children: t.cart.checkout }),
        /* @__PURE__ */ jsx(Button, { asChild: true, variant: "outline", className: "w-full", children: /* @__PURE__ */ jsx(Link, { to: "/store", children: t.cart.continue }) })
      ] })
    ] })
  ] }) });
}
export {
  CartPage as component
};
