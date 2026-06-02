import { jsx, jsxs } from "react/jsx-runtime";
import { Link } from "@tanstack/react-router";
import { Star, ShoppingCart } from "lucide-react";
import { u as useI18n, a as useCart } from "./router-Bf598ezL.js";
import { B as Button } from "./Layout-DlI1e3UT.js";
function StarRating({ value, size = 16, onChange, label }) {
  const interactive = !!onChange;
  return /* @__PURE__ */ jsx("div", { className: "inline-flex items-center gap-0.5", role: interactive ? "radiogroup" : "img", "aria-label": label ?? `Rating ${value} of 5`, children: [1, 2, 3, 4, 5].map((i) => {
    const filled = i <= Math.round(value);
    const Cmp = interactive ? "button" : "span";
    return /* @__PURE__ */ jsx(
      Cmp,
      {
        type: interactive ? "button" : void 0,
        onClick: interactive ? () => onChange(i) : void 0,
        "aria-label": interactive ? `${i} stars` : void 0,
        className: interactive ? "p-0.5 hover:scale-110 transition-transform" : "",
        children: /* @__PURE__ */ jsx(
          Star,
          {
            size,
            className: filled ? "fill-gold text-gold" : "text-muted-foreground/40",
            strokeWidth: 1.5
          }
        )
      },
      i
    );
  }) });
}
function ProductCard({ product }) {
  const { t, lang } = useI18n();
  const { add } = useCart();
  return /* @__PURE__ */ jsxs("article", { className: "group flex flex-col overflow-hidden rounded-xl border bg-card transition-all hover:shadow-elegant hover:border-gold/40", children: [
    /* @__PURE__ */ jsxs(
      Link,
      {
        to: "/product/$id",
        params: { id: product.id },
        className: "relative block aspect-square overflow-hidden bg-secondary",
        children: [
          /* @__PURE__ */ jsx(
            "img",
            {
              src: product.image,
              alt: product.name[lang],
              loading: "lazy",
              width: 800,
              height: 800,
              className: "size-full object-cover transition-transform duration-500 group-hover:scale-105"
            }
          ),
          product.onSale && /* @__PURE__ */ jsx("span", { className: "absolute top-3 start-3 rounded-full bg-gold px-3 py-1 text-xs font-semibold text-primary-foreground", children: t.onSale })
        ]
      }
    ),
    /* @__PURE__ */ jsxs("div", { className: "flex flex-1 flex-col gap-2 p-4", children: [
      /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2 text-xs text-muted-foreground", children: [
        /* @__PURE__ */ jsx(StarRating, { value: product.rating, size: 14 }),
        /* @__PURE__ */ jsxs("span", { children: [
          "(",
          product.reviewCount,
          ")"
        ] })
      ] }),
      /* @__PURE__ */ jsx("h3", { className: "font-display text-lg leading-tight", children: /* @__PURE__ */ jsx(Link, { to: "/product/$id", params: { id: product.id }, className: "hover:text-gold transition-colors", children: product.name[lang] }) }),
      /* @__PURE__ */ jsx("p", { className: "line-clamp-2 text-sm text-muted-foreground", children: product.description[lang] }),
      /* @__PURE__ */ jsx("div", { className: "mt-auto flex items-end justify-between pt-2", children: /* @__PURE__ */ jsxs("div", { className: "flex items-baseline gap-2", children: [
        /* @__PURE__ */ jsxs("span", { className: "font-display text-xl text-gold", children: [
          product.price,
          " ",
          t.product.currency
        ] }),
        product.oldPrice && /* @__PURE__ */ jsx("span", { className: "text-xs text-muted-foreground line-through", children: product.oldPrice })
      ] }) }),
      /* @__PURE__ */ jsxs("div", { className: "flex gap-2 pt-2", children: [
        /* @__PURE__ */ jsxs(Button, { onClick: () => add(product.id), className: "flex-1 gap-1.5", size: "sm", children: [
          /* @__PURE__ */ jsx(ShoppingCart, { size: 14 }),
          " ",
          t.product.addToCart
        ] }),
        /* @__PURE__ */ jsx(Button, { asChild: true, variant: "outline", size: "sm", children: /* @__PURE__ */ jsx(Link, { to: "/product/$id", params: { id: product.id }, children: t.product.viewDetails }) })
      ] })
    ] })
  ] });
}
export {
  ProductCard as P,
  StarRating as S
};
