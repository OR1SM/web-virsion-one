import { jsx, jsxs } from "react/jsx-runtime";
import { useRouterState, Link } from "@tanstack/react-router";
import * as React from "react";
import { useState } from "react";
import { Globe, Sun, Moon, ShoppingCart, X, Menu, MapPin, Phone, Mail, Facebook, Instagram, Youtube } from "lucide-react";
import { u as useI18n, c as useTheme, a as useCart } from "./router-Bf598ezL.js";
import { Slot } from "@radix-ui/react-slot";
import { cva } from "class-variance-authority";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";
const url = "/__l5e/assets-v1/6197e0e5-169c-442d-ad14-745c319a4f7d/my_logo_animtion.gif";
const logoAsset = {
  url
};
function cn(...inputs) {
  return twMerge(clsx(inputs));
}
const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground shadow hover:bg-primary/90",
        destructive: "bg-destructive text-destructive-foreground shadow-sm hover:bg-destructive/90",
        outline: "border border-input bg-background shadow-sm hover:bg-accent hover:text-accent-foreground",
        secondary: "bg-secondary text-secondary-foreground shadow-sm hover:bg-secondary/80",
        ghost: "hover:bg-accent hover:text-accent-foreground",
        link: "text-primary underline-offset-4 hover:underline"
      },
      size: {
        default: "h-9 px-4 py-2",
        sm: "h-8 rounded-md px-3 text-xs",
        lg: "h-10 rounded-md px-8",
        icon: "h-9 w-9"
      }
    },
    defaultVariants: {
      variant: "default",
      size: "default"
    }
  }
);
const Button = React.forwardRef(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return /* @__PURE__ */ jsx(Comp, { className: cn(buttonVariants({ variant, size, className })), ref, ...props });
  }
);
Button.displayName = "Button";
function Header() {
  const { t, lang, setLang } = useI18n();
  const { theme, toggle } = useTheme();
  const { count } = useCart();
  const [open, setOpen] = useState(false);
  const path = useRouterState({ select: (s) => s.location.pathname });
  const nav = [
    { to: "/", label: t.nav.home },
    { to: "/store", label: t.nav.store },
    { to: "/gifts", label: t.nav.gifts },
    { to: "/offers", label: t.nav.offers },
    { to: "/about", label: t.nav.about },
    { to: "/contact", label: t.nav.contact }
  ];
  return /* @__PURE__ */ jsxs("header", { className: "sticky top-0 z-50 border-b bg-background/85 backdrop-blur-md", children: [
    /* @__PURE__ */ jsx("a", { href: "#main", className: "skip-link", children: t.skipToContent }),
    /* @__PURE__ */ jsxs("div", { className: "mx-auto flex h-16 max-w-7xl items-center gap-4 px-4 sm:px-6", children: [
      /* @__PURE__ */ jsxs(Link, { to: "/", className: "flex items-center gap-2", "aria-label": t.brand, children: [
        /* @__PURE__ */ jsx("img", { src: logoAsset.url, alt: "", className: "h-10 w-auto" }),
        /* @__PURE__ */ jsx("span", { className: "font-display text-xl tracking-tight", children: t.brand })
      ] }),
      /* @__PURE__ */ jsx("nav", { className: "hidden lg:flex items-center gap-1 mx-auto", "aria-label": "Primary", children: nav.map((n) => {
        const active = path === n.to;
        return /* @__PURE__ */ jsx(
          Link,
          {
            to: n.to,
            className: `rounded-md px-3 py-2 text-sm font-medium transition-colors ${active ? "text-gold" : "text-foreground/80 hover:text-gold"}`,
            "aria-current": active ? "page" : void 0,
            children: n.label
          },
          n.to
        );
      }) }),
      /* @__PURE__ */ jsxs("div", { className: "ms-auto lg:ms-0 flex items-center gap-1", children: [
        /* @__PURE__ */ jsxs(
          Button,
          {
            variant: "ghost",
            size: "icon",
            onClick: () => setLang(lang === "en" ? "ar" : "en"),
            "aria-label": t.lang.switch,
            children: [
              /* @__PURE__ */ jsx(Globe, { size: 18 }),
              /* @__PURE__ */ jsx("span", { className: "sr-only", children: t.lang.switch })
            ]
          }
        ),
        /* @__PURE__ */ jsx(Button, { variant: "ghost", size: "icon", onClick: toggle, "aria-label": theme === "dark" ? t.theme.light : t.theme.dark, children: theme === "dark" ? /* @__PURE__ */ jsx(Sun, { size: 18 }) : /* @__PURE__ */ jsx(Moon, { size: 18 }) }),
        /* @__PURE__ */ jsx(Button, { asChild: true, variant: "ghost", size: "icon", "aria-label": `${t.nav.cart} (${count})`, children: /* @__PURE__ */ jsxs(Link, { to: "/cart", className: "relative", children: [
          /* @__PURE__ */ jsx(ShoppingCart, { size: 18 }),
          count > 0 && /* @__PURE__ */ jsx("span", { className: "absolute -top-1 -end-1 grid h-5 min-w-5 place-items-center rounded-full bg-gold px-1 text-[10px] font-bold text-primary-foreground", children: count })
        ] }) }),
        /* @__PURE__ */ jsx(Button, { variant: "ghost", size: "icon", className: "lg:hidden", onClick: () => setOpen((v) => !v), "aria-label": "Menu", "aria-expanded": open, children: open ? /* @__PURE__ */ jsx(X, { size: 18 }) : /* @__PURE__ */ jsx(Menu, { size: 18 }) })
      ] })
    ] }),
    open && /* @__PURE__ */ jsx("nav", { className: "lg:hidden border-t bg-background", "aria-label": "Mobile", children: /* @__PURE__ */ jsx("div", { className: "mx-auto max-w-7xl px-4 py-2 grid", children: nav.map((n) => /* @__PURE__ */ jsx(
      Link,
      {
        to: n.to,
        onClick: () => setOpen(false),
        className: `rounded-md px-3 py-3 text-sm font-medium ${path === n.to ? "text-gold bg-accent" : "text-foreground/80"}`,
        children: n.label
      },
      n.to
    )) }) })
  ] });
}
const TikTok = ({ size = 18 }) => /* @__PURE__ */ jsx("svg", { width: size, height: size, viewBox: "0 0 24 24", fill: "currentColor", "aria-hidden": "true", children: /* @__PURE__ */ jsx("path", { d: "M19.6 6.3a5.2 5.2 0 0 1-3.2-1.1V15a5.7 5.7 0 1 1-5.7-5.7c.3 0 .6 0 .9.1v2.9a2.8 2.8 0 1 0 2 2.7V2h2.8a5.2 5.2 0 0 0 3.2 4.3z" }) });
function Footer() {
  const { t } = useI18n();
  return /* @__PURE__ */ jsxs("footer", { className: "mt-24 border-t bg-secondary/40", children: [
    /* @__PURE__ */ jsxs("div", { className: "mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-4", children: [
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsx("img", { src: logoAsset.url, alt: "", className: "h-10 w-auto" }),
          /* @__PURE__ */ jsx("span", { className: "font-display text-xl", children: t.brand })
        ] }),
        /* @__PURE__ */ jsx("p", { className: "mt-3 text-sm text-muted-foreground", children: t.footer.tagline })
      ] }),
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("h3", { className: "font-display text-base mb-3", children: t.footer.quick }),
        /* @__PURE__ */ jsxs("ul", { className: "space-y-2 text-sm", children: [
          /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(Link, { to: "/store", className: "hover:text-gold", children: t.nav.store }) }),
          /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(Link, { to: "/offers", className: "hover:text-gold", children: t.nav.offers }) }),
          /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(Link, { to: "/gifts", className: "hover:text-gold", children: t.nav.gifts }) }),
          /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(Link, { to: "/about", className: "hover:text-gold", children: t.nav.about }) })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("h3", { className: "font-display text-base mb-3", children: t.footer.contact }),
        /* @__PURE__ */ jsxs("ul", { className: "space-y-2 text-sm text-muted-foreground", children: [
          /* @__PURE__ */ jsxs("li", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsx(MapPin, { size: 14 }),
            " ",
            t.contact.address
          ] }),
          /* @__PURE__ */ jsxs("li", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsx(Phone, { size: 14 }),
            " +962 6 123 4567"
          ] }),
          /* @__PURE__ */ jsxs("li", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsx(Mail, { size: 14 }),
            " hello@mosiqati.jo"
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("h3", { className: "font-display text-base mb-3", children: t.footer.follow }),
        /* @__PURE__ */ jsxs("div", { className: "flex gap-3", children: [
          /* @__PURE__ */ jsx("a", { href: "https://facebook.com", target: "_blank", rel: "noopener noreferrer", "aria-label": "Facebook", className: "rounded-full border p-2 hover:border-gold hover:text-gold", children: /* @__PURE__ */ jsx(Facebook, { size: 18 }) }),
          /* @__PURE__ */ jsx("a", { href: "https://instagram.com", target: "_blank", rel: "noopener noreferrer", "aria-label": "Instagram", className: "rounded-full border p-2 hover:border-gold hover:text-gold", children: /* @__PURE__ */ jsx(Instagram, { size: 18 }) }),
          /* @__PURE__ */ jsx("a", { href: "https://tiktok.com", target: "_blank", rel: "noopener noreferrer", "aria-label": "TikTok", className: "rounded-full border p-2 hover:border-gold hover:text-gold", children: /* @__PURE__ */ jsx(TikTok, { size: 18 }) }),
          /* @__PURE__ */ jsx("a", { href: "https://youtube.com", target: "_blank", rel: "noopener noreferrer", "aria-label": "YouTube", className: "rounded-full border p-2 hover:border-gold hover:text-gold", children: /* @__PURE__ */ jsx(Youtube, { size: 18 }) })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsx("div", { className: "border-t", children: /* @__PURE__ */ jsxs("p", { className: "mx-auto max-w-7xl px-4 py-4 text-xs text-muted-foreground sm:px-6", children: [
      "© ",
      (/* @__PURE__ */ new Date()).getFullYear(),
      " ",
      t.brand,
      ". ",
      t.footer.rights
    ] }) })
  ] });
}
function Layout({ children }) {
  return /* @__PURE__ */ jsxs("div", { className: "flex min-h-dvh flex-col", children: [
    /* @__PURE__ */ jsx(Header, {}),
    /* @__PURE__ */ jsx("main", { id: "main", className: "flex-1", children }),
    /* @__PURE__ */ jsx(Footer, {})
  ] });
}
export {
  Button as B,
  Layout as L,
  cn as c
};
