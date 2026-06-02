import { jsx, jsxs } from "react/jsx-runtime";
import { Gift } from "lucide-react";
import { L as Layout, B as Button } from "./Layout-DlI1e3UT.js";
import { P as ProductCard } from "./ProductCard-CDWa_tCb.js";
import { u as useI18n, P as PRODUCTS } from "./router-Bf598ezL.js";
import "@tanstack/react-router";
import "react";
import "@radix-ui/react-slot";
import "class-variance-authority";
import "clsx";
import "tailwind-merge";
import "@tanstack/react-query";
import "sonner";
const SplitComponent = () => {
  const {
    t
  } = useI18n();
  const gifts = PRODUCTS.filter((p) => p.isGift || p.price < 100);
  return /* @__PURE__ */ jsx(Layout, { children: /* @__PURE__ */ jsxs("div", { className: "mx-auto max-w-7xl px-4 sm:px-6 py-12", children: [
    /* @__PURE__ */ jsxs("header", { className: "text-center max-w-2xl mx-auto mb-12", children: [
      /* @__PURE__ */ jsx(Gift, { className: "mx-auto text-gold mb-3", size: 32 }),
      /* @__PURE__ */ jsx("h1", { className: "font-display text-4xl mb-3", children: t.gifts.title }),
      /* @__PURE__ */ jsx("p", { className: "text-muted-foreground", children: t.gifts.sub })
    ] }),
    /* @__PURE__ */ jsxs("section", { className: "mb-12 rounded-2xl border bg-gradient-to-br from-accent to-secondary p-8 sm:p-12 text-center", children: [
      /* @__PURE__ */ jsx("h2", { className: "font-display text-2xl sm:text-3xl mb-2", children: t.gifts.cardsT }),
      /* @__PURE__ */ jsx("p", { className: "text-muted-foreground max-w-xl mx-auto mb-5", children: t.gifts.cards }),
      /* @__PURE__ */ jsx(Button, { className: "bg-gradient-gold text-primary-foreground border-0", children: t.gifts.buyCard })
    ] }),
    /* @__PURE__ */ jsx("div", { className: "grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4", children: gifts.map((p) => /* @__PURE__ */ jsx(ProductCard, { product: p }, p.id)) })
  ] }) });
};
export {
  SplitComponent as component
};
