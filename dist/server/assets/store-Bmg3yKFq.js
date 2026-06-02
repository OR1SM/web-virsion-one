import { jsx, jsxs } from "react/jsx-runtime";
import { useState, useMemo } from "react";
import { Search } from "lucide-react";
import { L as Layout } from "./Layout-DlI1e3UT.js";
import { P as ProductCard } from "./ProductCard-CDWa_tCb.js";
import { I as Input } from "./input-DWpxM3ZI.js";
import { u as useI18n, R as Route, C as CATEGORIES, P as PRODUCTS } from "./router-Bf598ezL.js";
import { b as banner } from "./banner-DSHqjhyz.js";
import "@tanstack/react-router";
import "@radix-ui/react-slot";
import "class-variance-authority";
import "clsx";
import "tailwind-merge";
import "@tanstack/react-query";
import "sonner";
function StorePage() {
  const {
    t,
    lang
  } = useI18n();
  const search = Route.useSearch();
  const [cat, setCat] = useState(search.category ?? "all");
  const [q, setQ] = useState(search.q ?? "");
  const [sort, setSort] = useState("");
  const products = useMemo(() => {
    let list = PRODUCTS.slice();
    if (cat !== "all") list = list.filter((p) => p.category === cat);
    if (q.trim()) {
      const term = q.toLowerCase();
      list = list.filter((p) => p.name.en.toLowerCase().includes(term) || p.name.ar.includes(q) || p.description.en.toLowerCase().includes(term));
    }
    if (sort === "priceAsc") list.sort((a, b) => a.price - b.price);
    if (sort === "priceDesc") list.sort((a, b) => b.price - a.price);
    if (sort === "rating") list.sort((a, b) => b.rating - a.rating);
    return list;
  }, [cat, q, sort]);
  return /* @__PURE__ */ jsx(Layout, { children: /* @__PURE__ */ jsxs("div", { className: "mx-auto max-w-7xl px-4 sm:px-6 py-10", children: [
    /* @__PURE__ */ jsxs("div", { className: "relative overflow-hidden rounded-2xl mb-8", children: [
      /* @__PURE__ */ jsx("img", { src: banner, alt: "", width: 1920, height: 600, className: "h-44 sm:h-56 w-full object-cover" }),
      /* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-gradient-to-r from-black/80 to-black/20 flex items-center px-6 sm:px-10", children: /* @__PURE__ */ jsxs("div", { className: "text-white", children: [
        /* @__PURE__ */ jsx("h1", { className: "font-display text-3xl sm:text-4xl", children: t.nav.store }),
        /* @__PURE__ */ jsx("p", { className: "text-white/85 mt-1 max-w-md", children: t.hero.sub })
      ] }) })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "flex flex-col gap-4 lg:flex-row lg:items-center mb-8", children: [
      /* @__PURE__ */ jsxs("div", { className: "relative flex-1 max-w-md", children: [
        /* @__PURE__ */ jsx(Search, { size: 16, className: "absolute start-3 top-1/2 -translate-y-1/2 text-muted-foreground" }),
        /* @__PURE__ */ jsx(Input, { type: "search", placeholder: t.search, value: q, onChange: (e) => setQ(e.target.value), className: "ps-9", "aria-label": t.search })
      ] }),
      /* @__PURE__ */ jsxs("select", { value: sort, onChange: (e) => setSort(e.target.value), className: "h-9 rounded-md border bg-background px-3 text-sm", "aria-label": t.filters.sort, children: [
        /* @__PURE__ */ jsx("option", { value: "", children: t.filters.sort }),
        /* @__PURE__ */ jsx("option", { value: "priceAsc", children: t.filters.priceAsc }),
        /* @__PURE__ */ jsx("option", { value: "priceDesc", children: t.filters.priceDesc }),
        /* @__PURE__ */ jsx("option", { value: "rating", children: t.filters.rating })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "flex flex-wrap gap-2 mb-8", children: [
      /* @__PURE__ */ jsx("button", { onClick: () => setCat("all"), className: `rounded-full border px-4 py-1.5 text-sm transition ${cat === "all" ? "bg-gold text-primary-foreground border-gold" : "hover:border-gold"}`, children: t.filters.all }),
      CATEGORIES.map((c) => /* @__PURE__ */ jsx("button", { onClick: () => setCat(c.key), className: `rounded-full border px-4 py-1.5 text-sm transition ${cat === c.key ? "bg-gold text-primary-foreground border-gold" : "hover:border-gold"}`, children: t.categories[c.key] }, c.key))
    ] }),
    products.length === 0 ? /* @__PURE__ */ jsx("p", { className: "text-center text-muted-foreground py-16", children: "No products found." }) : /* @__PURE__ */ jsx("div", { className: "grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4", children: products.map((p) => /* @__PURE__ */ jsx(ProductCard, { product: p }, p.id)) })
  ] }) });
}
export {
  StorePage as component
};
