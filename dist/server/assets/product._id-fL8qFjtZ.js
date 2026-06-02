import { jsx, jsxs } from "react/jsx-runtime";
import { useState, useEffect } from "react";
import { Minus, Plus, ShoppingCart } from "lucide-react";
import { L as Layout, B as Button } from "./Layout-DlI1e3UT.js";
import { S as StarRating, P as ProductCard } from "./ProductCard-CDWa_tCb.js";
import { I as Input } from "./input-DWpxM3ZI.js";
import { T as Textarea } from "./textarea-BDY1lo9m.js";
import { b as Route, u as useI18n, a as useCart, r as relatedProducts } from "./router-Bf598ezL.js";
import "@tanstack/react-router";
import "@radix-ui/react-slot";
import "class-variance-authority";
import "clsx";
import "tailwind-merge";
import "@tanstack/react-query";
import "sonner";
const KEY = "mosiqati-reviews";
function readAll() {
  try {
    return JSON.parse(localStorage.getItem(KEY) || "{}");
  } catch {
    return {};
  }
}
function useReviews(productId) {
  const [reviews, setReviews] = useState([]);
  useEffect(() => {
    setReviews(readAll()[productId] || []);
  }, [productId]);
  const add = (r) => {
    const all = readAll();
    const next = [{ ...r, date: (/* @__PURE__ */ new Date()).toISOString() }, ...all[productId] || []];
    all[productId] = next;
    localStorage.setItem(KEY, JSON.stringify(all));
    setReviews(next);
  };
  return { reviews, add };
}
function ProductPage() {
  const product = Route.useLoaderData();
  const {
    t,
    lang
  } = useI18n();
  const {
    add
  } = useCart();
  const [qty, setQty] = useState(1);
  const {
    reviews,
    add: addReview
  } = useReviews(product.id);
  const [reviewer, setReviewer] = useState("");
  const [reviewText, setReviewText] = useState("");
  const [reviewRating, setReviewRating] = useState(5);
  const related = relatedProducts(product);
  const allReviewCount = reviews.length + product.reviewCount;
  const allRatingAvg = reviews.length ? ((product.rating * product.reviewCount + reviews.reduce((s, r) => s + r.rating, 0)) / allReviewCount).toFixed(1) : product.rating.toFixed(1);
  return /* @__PURE__ */ jsx(Layout, { children: /* @__PURE__ */ jsxs("div", { className: "mx-auto max-w-7xl px-4 sm:px-6 py-10", children: [
    /* @__PURE__ */ jsxs("div", { className: "grid gap-10 lg:grid-cols-2", children: [
      /* @__PURE__ */ jsx("div", { className: "aspect-square overflow-hidden rounded-2xl border bg-secondary", children: /* @__PURE__ */ jsx("img", { src: product.image, alt: product.name[lang], width: 800, height: 800, className: "size-full object-cover" }) }),
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("h1", { className: "font-display text-3xl sm:text-4xl", children: product.name[lang] }),
        /* @__PURE__ */ jsxs("div", { className: "mt-3 flex items-center gap-2 text-sm text-muted-foreground", children: [
          /* @__PURE__ */ jsx(StarRating, { value: Number(allRatingAvg) }),
          /* @__PURE__ */ jsxs("span", { children: [
            allRatingAvg,
            " · ",
            allReviewCount,
            " ",
            t.product.reviews
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "mt-5 flex items-baseline gap-3", children: [
          /* @__PURE__ */ jsxs("span", { className: "font-display text-4xl text-gold", children: [
            product.price,
            " ",
            t.product.currency
          ] }),
          product.oldPrice && /* @__PURE__ */ jsx("span", { className: "text-lg text-muted-foreground line-through", children: product.oldPrice })
        ] }),
        /* @__PURE__ */ jsx("p", { className: "mt-6 text-foreground/85 leading-relaxed", children: product.description[lang] }),
        /* @__PURE__ */ jsxs("div", { className: "mt-8", children: [
          /* @__PURE__ */ jsx("h2", { className: "font-display text-lg mb-3", children: t.product.specifications }),
          /* @__PURE__ */ jsx("ul", { className: "list-disc ps-5 space-y-1 text-sm text-muted-foreground", children: product.specs[lang].map((s) => /* @__PURE__ */ jsx("li", { children: s }, s)) })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "mt-8 flex flex-wrap items-center gap-4", children: [
          /* @__PURE__ */ jsxs("div", { className: "flex items-center rounded-md border", role: "group", "aria-label": t.product.quantity, children: [
            /* @__PURE__ */ jsx("button", { onClick: () => setQty((q) => Math.max(1, q - 1)), className: "p-3 hover:bg-accent", "aria-label": "Decrease", children: /* @__PURE__ */ jsx(Minus, { size: 14 }) }),
            /* @__PURE__ */ jsx("span", { className: "px-4 min-w-10 text-center", children: qty }),
            /* @__PURE__ */ jsx("button", { onClick: () => setQty((q) => q + 1), className: "p-3 hover:bg-accent", "aria-label": "Increase", children: /* @__PURE__ */ jsx(Plus, { size: 14 }) })
          ] }),
          /* @__PURE__ */ jsxs(Button, { size: "lg", className: "gap-2", onClick: () => add(product.id, qty), children: [
            /* @__PURE__ */ jsx(ShoppingCart, { size: 18 }),
            " ",
            t.product.addToCart
          ] })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("section", { className: "mt-16", children: [
      /* @__PURE__ */ jsx("h2", { className: "font-display text-2xl mb-6", children: t.sections.reviews }),
      /* @__PURE__ */ jsxs("div", { className: "grid gap-8 lg:grid-cols-2", children: [
        /* @__PURE__ */ jsx("div", { className: "space-y-4", children: reviews.length === 0 ? /* @__PURE__ */ jsx("p", { className: "text-muted-foreground", children: t.product.noReviews }) : reviews.map((r, i) => /* @__PURE__ */ jsxs("article", { className: "rounded-lg border bg-card p-4", children: [
          /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between", children: [
            /* @__PURE__ */ jsx("p", { className: "font-semibold", children: r.name }),
            /* @__PURE__ */ jsx(StarRating, { value: r.rating, size: 14 })
          ] }),
          /* @__PURE__ */ jsx("p", { className: "mt-2 text-sm text-foreground/85", children: r.text })
        ] }, i)) }),
        /* @__PURE__ */ jsxs("form", { onSubmit: (e) => {
          e.preventDefault();
          if (!reviewer.trim() || !reviewText.trim()) return;
          addReview({
            name: reviewer.trim(),
            rating: reviewRating,
            text: reviewText.trim()
          });
          setReviewer("");
          setReviewText("");
          setReviewRating(5);
        }, className: "rounded-xl border bg-card p-6 space-y-4", children: [
          /* @__PURE__ */ jsx("h3", { className: "font-display text-lg", children: t.product.writeReview }),
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("label", { className: "text-sm mb-1 block", children: t.product.yourName }),
            /* @__PURE__ */ jsx(Input, { value: reviewer, onChange: (e) => setReviewer(e.target.value), required: true, maxLength: 60 })
          ] }),
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("label", { className: "text-sm mb-1 block", children: t.product.rating }),
            /* @__PURE__ */ jsx(StarRating, { value: reviewRating, size: 22, onChange: setReviewRating })
          ] }),
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("label", { className: "text-sm mb-1 block", children: t.product.yourReview }),
            /* @__PURE__ */ jsx(Textarea, { value: reviewText, onChange: (e) => setReviewText(e.target.value), required: true, maxLength: 500, rows: 4 })
          ] }),
          /* @__PURE__ */ jsx(Button, { type: "submit", children: t.product.submit })
        ] })
      ] })
    ] }),
    related.length > 0 && /* @__PURE__ */ jsxs("section", { className: "mt-16", children: [
      /* @__PURE__ */ jsx("h2", { className: "font-display text-2xl mb-6", children: t.sections.related }),
      /* @__PURE__ */ jsx("div", { className: "grid gap-6 sm:grid-cols-2 lg:grid-cols-3", children: related.map((p) => /* @__PURE__ */ jsx(ProductCard, { product: p }, p.id)) })
    ] })
  ] }) });
}
export {
  ProductPage as component
};
