import { jsx, jsxs } from "react/jsx-runtime";
import { useState } from "react";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { z } from "zod";
import { toast } from "sonner";
import { L as Layout, B as Button } from "./Layout-DlI1e3UT.js";
import { I as Input } from "./input-DWpxM3ZI.js";
import { T as Textarea } from "./textarea-BDY1lo9m.js";
import { u as useI18n } from "./router-Bf598ezL.js";
import "@tanstack/react-router";
import "@radix-ui/react-slot";
import "class-variance-authority";
import "clsx";
import "tailwind-merge";
import "@tanstack/react-query";
const schema = z.object({
  name: z.string().trim().min(2).max(80),
  email: z.string().trim().email().max(120),
  phone: z.string().trim().min(6).max(20).regex(/^[+\d\s-]+$/),
  subject: z.string().trim().min(2).max(120),
  message: z.string().trim().min(5).max(1e3)
});
function ContactPage() {
  const {
    t
  } = useI18n();
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: ""
  });
  const [errors, setErrors] = useState({});
  const submit = (e) => {
    e.preventDefault();
    const result = schema.safeParse(form);
    if (!result.success) {
      const errs = {};
      for (const issue of result.error.issues) errs[issue.path[0]] = issue.message;
      setErrors(errs);
      return;
    }
    setErrors({});
    toast.success(t.contact.sent);
    setForm({
      name: "",
      email: "",
      phone: "",
      subject: "",
      message: ""
    });
  };
  const field = (name, label, type = "text", as = "input") => /* @__PURE__ */ jsxs("div", { children: [
    /* @__PURE__ */ jsx("label", { htmlFor: name, className: "text-sm mb-1 block", children: label }),
    as === "textarea" ? /* @__PURE__ */ jsx(Textarea, { id: name, value: form[name], onChange: (e) => setForm({
      ...form,
      [name]: e.target.value
    }), rows: 5, required: true, "aria-invalid": !!errors[name], "aria-describedby": errors[name] ? `${name}-err` : void 0 }) : /* @__PURE__ */ jsx(Input, { id: name, type, value: form[name], onChange: (e) => setForm({
      ...form,
      [name]: e.target.value
    }), required: true, "aria-invalid": !!errors[name], "aria-describedby": errors[name] ? `${name}-err` : void 0 }),
    errors[name] && /* @__PURE__ */ jsx("p", { id: `${name}-err`, className: "mt-1 text-xs text-destructive", children: errors[name] })
  ] });
  return /* @__PURE__ */ jsx(Layout, { children: /* @__PURE__ */ jsxs("div", { className: "mx-auto max-w-6xl px-4 sm:px-6 py-12", children: [
    /* @__PURE__ */ jsxs("header", { className: "text-center mb-10", children: [
      /* @__PURE__ */ jsx("h1", { className: "font-display text-4xl mb-2", children: t.contact.title }),
      /* @__PURE__ */ jsx("p", { className: "text-muted-foreground", children: t.contact.sub })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "grid gap-8 lg:grid-cols-[1fr_1.3fr]", children: [
      /* @__PURE__ */ jsxs("aside", { className: "rounded-xl border bg-card p-6 h-fit", children: [
        /* @__PURE__ */ jsx("h2", { className: "font-display text-xl mb-4", children: t.contact.info }),
        /* @__PURE__ */ jsxs("ul", { className: "space-y-3 text-sm", children: [
          /* @__PURE__ */ jsxs("li", { className: "flex gap-3", children: [
            /* @__PURE__ */ jsx(MapPin, { className: "text-gold shrink-0", size: 18 }),
            " ",
            t.contact.address
          ] }),
          /* @__PURE__ */ jsxs("li", { className: "flex gap-3", children: [
            /* @__PURE__ */ jsx(Phone, { className: "text-gold shrink-0", size: 18 }),
            " +962 6 123 4567"
          ] }),
          /* @__PURE__ */ jsxs("li", { className: "flex gap-3", children: [
            /* @__PURE__ */ jsx(Mail, { className: "text-gold shrink-0", size: 18 }),
            " hello@mosiqati.jo"
          ] }),
          /* @__PURE__ */ jsxs("li", { className: "flex gap-3", children: [
            /* @__PURE__ */ jsx(Clock, { className: "text-gold shrink-0", size: 18 }),
            " ",
            t.contact.hours
          ] })
        ] }),
        /* @__PURE__ */ jsx("h3", { className: "font-display text-base mt-6 mb-3", children: t.contact.location }),
        /* @__PURE__ */ jsx("iframe", { title: "MOSIQATI store map", src: "https://www.openstreetmap.org/export/embed.html?bbox=35.91%2C31.94%2C35.94%2C31.96&layer=mapnik", className: "w-full h-56 rounded-lg border", loading: "lazy" })
      ] }),
      /* @__PURE__ */ jsxs("form", { onSubmit: submit, className: "rounded-xl border bg-card p-6 space-y-4", noValidate: true, children: [
        field("name", t.contact.name),
        /* @__PURE__ */ jsxs("div", { className: "grid sm:grid-cols-2 gap-4", children: [
          field("email", t.contact.email, "email"),
          field("phone", t.contact.phone, "tel")
        ] }),
        field("subject", t.contact.subject),
        field("message", t.contact.message, "text", "textarea"),
        /* @__PURE__ */ jsx(Button, { type: "submit", size: "lg", children: t.contact.send })
      ] })
    ] })
  ] }) });
}
export {
  ContactPage as component
};
