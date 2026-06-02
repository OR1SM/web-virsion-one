import { jsx, jsxs } from "react/jsx-runtime";
import { Link } from "@tanstack/react-router";
import { Sparkles, Clock, Tag } from "lucide-react";
import { L as Layout, B as Button } from "./Layout-DlI1e3UT.js";
import { P as ProductCard } from "./ProductCard-CDWa_tCb.js";
import { u as useI18n, P as PRODUCTS } from "./router-Bf598ezL.js";
import { b as banner } from "./banner-DSHqjhyz.js";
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
  const onSale = PRODUCTS.filter((p) => p.onSale);
  const promos = [{
    Icon: Sparkles,
    title: t.offers.bundleT,
    body: t.offers.bundle
  }, {
    Icon: Clock,
    title: t.offers.seasonalT,
    body: t.offers.seasonal
  }, {
    Icon: Tag,
    title: "Student discount",
    body: "10% off for music students with valid ID."
  }];
  return /* @__PURE__ */ jsx(Layout, { children: /* @__PURE__ */ jsxs("div", { className: "mx-auto max-w-7xl px-4 sm:px-6 py-12", children: [
    /* @__PURE__ */ jsxs("div", { className: "relative overflow-hidden rounded-2xl mb-10", children: [
      /* @__PURE__ */ jsx("img", { src: banner, alt: "", width: 1920, height: 600, className: "h-56 sm:h-72 w-full object-cover" }),
      /* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-gradient-to-r from-black/85 to-black/30 flex items-center px-8 sm:px-12", children: /* @__PURE__ */ jsxs("div", { className: "text-white max-w-lg", children: [
        /* @__PURE__ */ jsx("p", { className: "text-gold text-xs uppercase tracking-[0.3em] mb-2", children: t.offers.title }),
        /* @__PURE__ */ jsx("h1", { className: "font-display text-3xl sm:text-5xl mb-3", children: t.offers.title }),
        /* @__PURE__ */ jsx("p", { className: "text-white/85", children: t.offers.sub })
      ] }) })
    ] }),
    /* @__PURE__ */ jsx("div", { className: "grid gap-6 md:grid-cols-3 mb-12", children: promos.map(({
      Icon,
      title,
      body
    }) => /* @__PURE__ */ jsxs("div", { className: "rounded-xl border bg-card p-6", children: [
      /* @__PURE__ */ jsx(Icon, { className: "text-gold mb-3", size: 22 }),
      /* @__PURE__ */ jsx("h3", { className: "font-display text-lg mb-2", children: title }),
      /* @__PURE__ */ jsx("p", { className: "text-sm text-muted-foreground mb-4", children: body }),
      /* @__PURE__ */ jsx(Button, { asChild: true, variant: "outline", size: "sm", children: /* @__PURE__ */ jsx(Link, { to: "/store", children: t.offers.shopOffer }) })
    ] }, title)) }),
    /* @__PURE__ */ jsx("h2", { className: "font-display text-2xl mb-6", children: t.sections.offers }),
    /* @__PURE__ */ jsx("div", { className: "grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4", children: onSale.map((p) => /* @__PURE__ */ jsx(ProductCard, { product: p }, p.id)) })
  ] }) });
};
export {
  SplitComponent as component
};
