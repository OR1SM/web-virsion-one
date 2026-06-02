import { jsxs, jsx } from "react/jsx-runtime";
import { Link } from "@tanstack/react-router";
import { Music, Truck, Shield, Award, ArrowRight } from "lucide-react";
import { L as Layout, B as Button } from "./Layout-DlI1e3UT.js";
import { P as ProductCard } from "./ProductCard-CDWa_tCb.js";
import { u as useI18n, P as PRODUCTS, C as CATEGORIES } from "./router-Bf598ezL.js";
import { b as banner } from "./banner-DSHqjhyz.js";
import "react";
import "@radix-ui/react-slot";
import "class-variance-authority";
import "clsx";
import "tailwind-merge";
import "@tanstack/react-query";
import "sonner";
const hero = "/assets/hero-CY2qmnL8.jpg";
function Index() {
  const {
    t,
    lang
  } = useI18n();
  const featured = PRODUCTS.filter((p) => p.featured).slice(0, 4);
  const benefits = [{
    Icon: Music,
    ...t.benefits.curated
  }, {
    Icon: Truck,
    ...t.benefits.delivery
  }, {
    Icon: Shield,
    ...t.benefits.warranty
  }, {
    Icon: Award,
    ...t.benefits.service
  }];
  return /* @__PURE__ */ jsxs(Layout, { children: [
    /* @__PURE__ */ jsxs("section", { className: "relative isolate overflow-hidden", children: [
      /* @__PURE__ */ jsx("img", { src: hero, alt: "", width: 1920, height: 1080, className: "absolute inset-0 -z-10 size-full object-cover" }),
      /* @__PURE__ */ jsx("div", { className: "absolute inset-0 -z-10 bg-gradient-to-br from-black/80 via-black/60 to-black/40" }),
      /* @__PURE__ */ jsx("div", { className: "mx-auto grid min-h-[78vh] max-w-7xl place-items-center px-4 py-24 sm:px-6", children: /* @__PURE__ */ jsxs("div", { className: "max-w-2xl text-center text-white", children: [
        /* @__PURE__ */ jsx("p", { className: "text-xs uppercase tracking-[0.3em] text-gold mb-4", children: t.hero.eyebrow }),
        /* @__PURE__ */ jsx("h1", { className: "font-display text-4xl sm:text-6xl leading-[1.05] mb-6", children: t.hero.title }),
        /* @__PURE__ */ jsx("p", { className: "text-lg text-white/85 mb-8", children: t.hero.sub }),
        /* @__PURE__ */ jsxs("div", { className: "flex flex-wrap justify-center gap-3", children: [
          /* @__PURE__ */ jsx(Button, { asChild: true, size: "lg", className: "bg-gradient-gold text-primary-foreground border-0 hover:opacity-90", children: /* @__PURE__ */ jsxs(Link, { to: "/store", children: [
            t.hero.ctaShop,
            " ",
            /* @__PURE__ */ jsx(ArrowRight, { size: 16, className: "ms-1 rtl:rotate-180" })
          ] }) }),
          /* @__PURE__ */ jsx(Button, { asChild: true, size: "lg", variant: "outline", className: "bg-white/10 text-white border-white/40 hover:bg-white/20", children: /* @__PURE__ */ jsx(Link, { to: "/offers", children: t.hero.ctaOffers }) })
        ] })
      ] }) })
    ] }),
    /* @__PURE__ */ jsx("section", { className: "mx-auto max-w-7xl px-4 sm:px-6 py-16", children: /* @__PURE__ */ jsx("div", { className: "grid gap-6 sm:grid-cols-2 lg:grid-cols-4", children: benefits.map(({
      Icon,
      t: title,
      d
    }) => /* @__PURE__ */ jsxs("div", { className: "rounded-xl border bg-card p-5", children: [
      /* @__PURE__ */ jsx(Icon, { className: "text-gold mb-3", size: 24 }),
      /* @__PURE__ */ jsx("h3", { className: "font-display text-lg mb-1", children: title }),
      /* @__PURE__ */ jsx("p", { className: "text-sm text-muted-foreground", children: d })
    ] }, title)) }) }),
    /* @__PURE__ */ jsxs("section", { className: "mx-auto max-w-7xl px-4 sm:px-6 py-12", children: [
      /* @__PURE__ */ jsxs("div", { className: "flex items-end justify-between mb-8", children: [
        /* @__PURE__ */ jsx("h2", { className: "font-display text-3xl", children: t.sections.featuredCategories }),
        /* @__PURE__ */ jsxs(Link, { to: "/store", className: "text-sm text-gold hover:underline", children: [
          t.hero.ctaShop,
          " →"
        ] })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "grid gap-4 grid-cols-2 md:grid-cols-4", children: CATEGORIES.slice(0, 8).map((c) => /* @__PURE__ */ jsxs(Link, { to: "/store", search: {
        category: c.key
      }, className: "group relative aspect-square overflow-hidden rounded-xl", children: [
        /* @__PURE__ */ jsx("img", { src: c.image, alt: t.categories[c.key], loading: "lazy", className: "size-full object-cover transition-transform duration-500 group-hover:scale-110" }),
        /* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" }),
        /* @__PURE__ */ jsx("div", { className: "absolute inset-x-0 bottom-0 p-4 text-white font-display text-lg", children: t.categories[c.key] })
      ] }, c.key)) })
    ] }),
    /* @__PURE__ */ jsx("section", { className: "mx-auto max-w-7xl px-4 sm:px-6 py-12", children: /* @__PURE__ */ jsxs("div", { className: "relative overflow-hidden rounded-2xl", children: [
      /* @__PURE__ */ jsx("img", { src: banner, alt: "", width: 1920, height: 600, loading: "lazy", className: "h-64 sm:h-80 w-full object-cover animate-[pulse_8s_ease-in-out_infinite]" }),
      /* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-gradient-to-r from-black/80 to-transparent" }),
      /* @__PURE__ */ jsx("div", { className: "absolute inset-0 flex items-center p-8 sm:p-12", children: /* @__PURE__ */ jsxs("div", { className: "max-w-md text-white", children: [
        /* @__PURE__ */ jsx("p", { className: "text-gold text-xs uppercase tracking-[0.3em] mb-2", children: t.sections.offers }),
        /* @__PURE__ */ jsx("h3", { className: "font-display text-3xl sm:text-4xl mb-4", children: t.offers.bundleT }),
        /* @__PURE__ */ jsx("p", { className: "text-white/85 mb-5", children: t.offers.bundle }),
        /* @__PURE__ */ jsx(Button, { asChild: true, className: "bg-gradient-gold text-primary-foreground border-0", children: /* @__PURE__ */ jsx(Link, { to: "/offers", children: t.offers.shopOffer }) })
      ] }) })
    ] }) }),
    /* @__PURE__ */ jsxs("section", { className: "mx-auto max-w-7xl px-4 sm:px-6 py-12", children: [
      /* @__PURE__ */ jsx("h2", { className: "font-display text-3xl mb-8", children: t.sections.featuredProducts }),
      /* @__PURE__ */ jsx("div", { className: "grid gap-6 sm:grid-cols-2 lg:grid-cols-4", children: featured.map((p) => /* @__PURE__ */ jsx(ProductCard, { product: p }, p.id)) })
    ] }),
    /* @__PURE__ */ jsx("section", { className: "bg-secondary/50 py-16 mt-12", children: /* @__PURE__ */ jsxs("div", { className: "mx-auto max-w-7xl px-4 sm:px-6", children: [
      /* @__PURE__ */ jsx("h2", { className: "font-display text-3xl mb-10 text-center", children: t.sections.testimonials }),
      /* @__PURE__ */ jsx("div", { className: "grid gap-6 md:grid-cols-3", children: t.testimonials.map((q, i) => /* @__PURE__ */ jsxs("figure", { className: "rounded-xl bg-card border p-6", children: [
        /* @__PURE__ */ jsxs("blockquote", { className: "text-foreground/90 italic", lang, children: [
          '"',
          q.quote,
          '"'
        ] }),
        /* @__PURE__ */ jsxs("figcaption", { className: "mt-4 text-sm", children: [
          /* @__PURE__ */ jsx("span", { className: "font-semibold", children: q.name }),
          /* @__PURE__ */ jsxs("span", { className: "text-muted-foreground", children: [
            " — ",
            q.role
          ] })
        ] })
      ] }, i)) })
    ] }) })
  ] });
}
export {
  Index as component
};
