import { jsx, jsxs } from "react/jsx-runtime";
import { Check } from "lucide-react";
import { L as Layout } from "./Layout-DlI1e3UT.js";
import { u as useI18n } from "./router-Bf598ezL.js";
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
  return /* @__PURE__ */ jsx(Layout, { children: /* @__PURE__ */ jsxs("div", { className: "mx-auto max-w-4xl px-4 sm:px-6 py-16", children: [
    /* @__PURE__ */ jsxs("header", { className: "text-center mb-14", children: [
      /* @__PURE__ */ jsx("p", { className: "text-gold text-xs uppercase tracking-[0.3em] mb-3", children: t.brand }),
      /* @__PURE__ */ jsx("h1", { className: "font-display text-4xl sm:text-5xl mb-5", children: t.about.title }),
      /* @__PURE__ */ jsx("p", { className: "text-lg text-muted-foreground leading-relaxed", children: t.about.story })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "grid gap-6 md:grid-cols-2 mb-14", children: [
      /* @__PURE__ */ jsxs("div", { className: "rounded-xl border bg-card p-6", children: [
        /* @__PURE__ */ jsx("h2", { className: "font-display text-xl text-gold mb-2", children: t.about.missionT }),
        /* @__PURE__ */ jsx("p", { className: "text-foreground/85", children: t.about.mission })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "rounded-xl border bg-card p-6", children: [
        /* @__PURE__ */ jsx("h2", { className: "font-display text-xl text-gold mb-2", children: t.about.visionT }),
        /* @__PURE__ */ jsx("p", { className: "text-foreground/85", children: t.about.vision })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("section", { className: "mb-14", children: [
      /* @__PURE__ */ jsx("h2", { className: "font-display text-2xl mb-6 text-center", children: t.about.valuesT }),
      /* @__PURE__ */ jsx("ul", { className: "grid sm:grid-cols-2 gap-3", children: t.about.values.map((v) => /* @__PURE__ */ jsxs("li", { className: "flex items-center gap-3 rounded-lg border bg-card px-4 py-3", children: [
        /* @__PURE__ */ jsx(Check, { className: "text-gold", size: 18 }),
        " ",
        /* @__PURE__ */ jsx("span", { children: v })
      ] }, v)) })
    ] }),
    /* @__PURE__ */ jsxs("section", { children: [
      /* @__PURE__ */ jsx("h2", { className: "font-display text-2xl mb-6 text-center", children: t.about.teamT }),
      /* @__PURE__ */ jsx("div", { className: "grid gap-6 sm:grid-cols-3", children: t.about.team.map((m) => /* @__PURE__ */ jsxs("div", { className: "text-center", children: [
        /* @__PURE__ */ jsx("div", { className: "mx-auto mb-3 grid h-24 w-24 place-items-center rounded-full bg-gradient-gold font-display text-2xl text-primary-foreground", children: m.name.split(" ").map((p) => p[0]).join("").slice(0, 2) }),
        /* @__PURE__ */ jsx("p", { className: "font-display text-lg", children: m.name }),
        /* @__PURE__ */ jsx("p", { className: "text-sm text-muted-foreground", children: m.role })
      ] }, m.name)) })
    ] })
  ] }) });
};
export {
  SplitComponent as component
};
