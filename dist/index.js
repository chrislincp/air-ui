import { jsx as t, jsxs as y, Fragment as ne } from "react/jsx-runtime";
import { useState as A, useEffect as V, useCallback as ie, useRef as T, useImperativeHandle as we, useLayoutEffect as F, useId as re, useMemo as oe, useContext as Te, createContext as Ie, Fragment as Ge } from "react";
import { X as te, EyeOff as Qe, Eye as Xe, Check as be, ChevronDown as Ne, Search as Le, AlertCircle as Pe, AlertTriangle as $e, CheckCircle2 as Ke, Info as Fe, Sun as Ye, Moon as Je, Monitor as Ze, ArrowUp as He, ArrowDown as qe, ArrowUpDown as et, Copy as tt, ChevronLeft as nt, ChevronRight as rt, GripVertical as it } from "lucide-react";
import { createPortal as Be } from "react-dom";
function E(...e) {
  return e.filter(Boolean).join(" ");
}
function Se() {
  return typeof window > "u" || !window.matchMedia ? "light" : window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}
function ze(e, n, i) {
  if (typeof window > "u") return i;
  try {
    const r = window.localStorage.getItem(e);
    if (r && n.includes(r)) return r;
  } catch {
  }
  return i;
}
const at = ["light", "dark", "system"], st = ["blue", "indigo", "emerald", "amber", "rose"];
function Ct(e = {}) {
  var N;
  const {
    storageKey: n = "air_ui_theme",
    accentStorageKey: i = "air_ui_accent",
    defaultMode: r = "system",
    defaultAccent: s = "blue"
  } = e, [c, l] = A(
    () => ze(n, at, r)
  ), [a, f] = A(
    () => ze(i, st, s)
  ), [o, h] = A(Se), u = c === "system" ? o : c;
  V(() => {
    if (typeof window > "u" || !window.matchMedia) return;
    const g = window.matchMedia("(prefers-color-scheme: dark)"), m = (w) => h(w.matches ? "dark" : "light");
    return h(g.matches ? "dark" : "light"), g.addEventListener("change", m), () => g.removeEventListener("change", m);
  }, []);
  const d = (N = e.themeColor) == null ? void 0 : N[u];
  V(() => {
    const g = document.documentElement;
    g.setAttribute("data-theme", u), g.style.colorScheme = u;
    const m = document.querySelector('meta[name="theme-color"]');
    m && d && (m.content = d);
    try {
      window.localStorage.setItem(n, c);
    } catch {
    }
  }, [c, u, n, d]), V(() => {
    const g = document.documentElement;
    a === "blue" ? g.removeAttribute("data-accent") : g.setAttribute("data-accent", a);
    try {
      window.localStorage.setItem(i, a);
    } catch {
    }
  }, [a, i]);
  const b = ie((g) => l(g), []), v = ie((g) => f(g), []), D = ie(() => {
    l((g) => (g === "system" ? Se() : g) === "dark" ? "light" : "dark");
  }, []);
  return {
    mode: c,
    resolvedTheme: u,
    accent: a,
    setMode: b,
    setAccent: v,
    toggleTheme: D
  };
}
const ce = ({ label: e = "加载中", size: n = 16 }) => /* @__PURE__ */ t(
  "span",
  {
    role: e ? "status" : void 0,
    "aria-label": e || void 0,
    "aria-hidden": !e || void 0,
    className: "air-spinner",
    style: { width: n, height: n }
  }
);
function se({
  variant: e = "secondary",
  size: n = "md",
  loading: i = !1,
  iconOnly: r = !1,
  leftIcon: s,
  rightIcon: c,
  disabled: l,
  className: a,
  children: f,
  ...o
}) {
  const h = l || i || "href" in o && o.href == null, u = E(
    "air-btn",
    `air-btn--${e}`,
    `air-btn--${n}`,
    r && "air-btn--icon",
    a
  ), d = /* @__PURE__ */ y(ne, { children: [
    i ? /* @__PURE__ */ t(ce, { size: 14, label: "" }) : s,
    !(r && i) && f,
    !i && c
  ] });
  return "href" in o ? /* @__PURE__ */ t(
    "a",
    {
      ...o,
      className: u,
      href: h ? void 0 : o.href,
      role: h ? "link" : o.role,
      "aria-disabled": h || o["aria-disabled"],
      "aria-busy": i || o["aria-busy"],
      tabIndex: h ? -1 : o.tabIndex,
      onClick: h ? (b) => {
        b.preventDefault(), b.stopPropagation();
      } : o.onClick,
      children: d
    }
  ) : /* @__PURE__ */ t(
    "button",
    {
      ...o,
      type: o.type ?? "button",
      disabled: h,
      "aria-busy": i || o["aria-busy"],
      className: u,
      children: d
    }
  );
}
function ae({ label: e, variant: n = "ghost", title: i, ...r }) {
  return /* @__PURE__ */ t(
    se,
    {
      ...r,
      variant: n,
      iconOnly: !0,
      "aria-label": r["aria-label"] ?? e,
      title: i ?? e
    }
  );
}
function Et(e) {
  return /* @__PURE__ */ t(se, { ...e, href: e.href });
}
function St({
  tone: e = "neutral",
  size: n = "sm",
  dot: i = !1,
  className: r,
  children: s,
  ...c
}) {
  return /* @__PURE__ */ y(
    "span",
    {
      className: E(
        "air-badge",
        `air-badge--${e}`,
        n === "md" && "air-badge--md",
        r
      ),
      ...c,
      children: [
        i && /* @__PURE__ */ t("span", { className: "air-badge__dot", "aria-hidden": "true" }),
        s
      ]
    }
  );
}
function zt({
  variant: e = "default",
  title: n,
  description: i,
  extra: r,
  footer: s,
  noPadding: c = !1,
  className: l,
  children: a,
  ...f
}) {
  const o = e === "interactive" && !!f.onClick, h = n !== void 0 || i !== void 0 || r !== void 0;
  return /* @__PURE__ */ y(
    "div",
    {
      className: E(
        "air-card",
        e === "recessed" && "air-card--recessed",
        e === "interactive" && "air-card--interactive",
        l
      ),
      ...f,
      role: f.role ?? (o ? "button" : void 0),
      tabIndex: f.tabIndex ?? (o ? 0 : void 0),
      onKeyDown: (u) => {
        var d;
        (d = f.onKeyDown) == null || d.call(f, u), !(!o || u.defaultPrevented || u.target !== u.currentTarget) && (u.key === "Enter" || u.key === " ") && (u.preventDefault(), u.repeat || u.currentTarget.click());
      },
      children: [
        h && /* @__PURE__ */ y("div", { className: "air-card__header", children: [
          /* @__PURE__ */ y("div", { children: [
            n !== void 0 && /* @__PURE__ */ t("h3", { className: "air-card__title", children: n }),
            i !== void 0 && /* @__PURE__ */ t("p", { className: "air-card__desc", children: i })
          ] }),
          r
        ] }),
        /* @__PURE__ */ t("div", { className: c ? void 0 : "air-card__body", children: a }),
        s !== void 0 && /* @__PURE__ */ t("div", { className: "air-card__footer", children: s })
      ]
    }
  );
}
function At({ label: e, value: n, hint: i, extra: r, className: s }) {
  return /* @__PURE__ */ y("div", { className: E("air-stat", s), children: [
    /* @__PURE__ */ y("div", { className: "air-stat__top", children: [
      /* @__PURE__ */ t("span", { children: e }),
      r
    ] }),
    /* @__PURE__ */ t("div", { className: "air-stat__value", children: n }),
    i !== void 0 && /* @__PURE__ */ t("div", { className: "air-stat__hint", children: i })
  ] });
}
function Mt({ label: e, hint: n, error: i, required: r, htmlFor: s, className: c, children: l }) {
  return /* @__PURE__ */ y("div", { className: E("air-field", c), children: [
    e !== void 0 && /* @__PURE__ */ y("label", { className: "air-field__label", htmlFor: s, children: [
      e,
      r && /* @__PURE__ */ t("span", { className: "air-field__req", children: "*" })
    ] }),
    l,
    i ? /* @__PURE__ */ t("span", { className: "air-field__error", role: "alert", children: i }) : n && /* @__PURE__ */ t("span", { className: "air-field__hint", children: n })
  ] });
}
function _e({
  ref: e,
  size: n = "md",
  invalid: i = !1,
  onClear: r,
  showPasswordToggle: s,
  type: c,
  leftSlot: l,
  rightSlot: a,
  disabled: f,
  className: o,
  containerClassName: h,
  ...u
}) {
  const d = T(null);
  we(e, () => d.current, []);
  const [b, v] = A(!1), D = c === "password" && s, N = r && !f && !u.readOnly && u.value != null && u.value !== "";
  return /* @__PURE__ */ y(
    "div",
    {
      className: E(
        "air-input-wrap",
        i && "air-input-wrap--invalid",
        f && "air-input-wrap--disabled",
        h
      ),
      children: [
        l && /* @__PURE__ */ t("span", { className: "air-input__addon", children: l }),
        /* @__PURE__ */ t(
          "input",
          {
            ref: d,
            type: D && b ? "text" : c,
            disabled: f,
            "aria-invalid": i || void 0,
            className: E(
              "air-input",
              n === "sm" && "air-input--sm",
              N && "air-input--clearable",
              o
            ),
            ...u
          }
        ),
        N && /* @__PURE__ */ t(
          "button",
          {
            className: "air-inline-action",
            type: "button",
            "aria-label": "清空",
            onMouseDown: (g) => g.preventDefault(),
            onClick: () => {
              var g;
              (g = d.current) == null || g.focus(), r();
            },
            children: /* @__PURE__ */ t(te, { size: 14 })
          }
        ),
        D && /* @__PURE__ */ t(
          "button",
          {
            className: "air-inline-action",
            type: "button",
            disabled: f,
            "aria-label": b ? "隐藏密码" : "显示密码",
            onClick: () => v(!b),
            children: b ? /* @__PURE__ */ t(Qe, { size: 15 }) : /* @__PURE__ */ t(Xe, { size: 15 })
          }
        ),
        a && /* @__PURE__ */ t("span", { className: "air-input__addon air-input__addon--right", children: a })
      ]
    }
  );
}
function Tt({ invalid: e = !1, className: n, ...i }) {
  return /* @__PURE__ */ t(
    "textarea",
    {
      "aria-invalid": e || void 0,
      className: E("air-textarea", e && "air-textarea--invalid", n),
      ...i
    }
  );
}
function Oe({
  kind: e,
  label: n,
  ref: i,
  onChange: r,
  className: s,
  disabled: c,
  indeterminate: l = !1,
  ...a
}) {
  const f = T(null);
  we(i, () => f.current, []), F(() => {
    f.current && (f.current.indeterminate = l);
  });
  const o = e === "switch";
  return /* @__PURE__ */ y(
    "label",
    {
      className: E(
        "air-toggle-label",
        c && "air-toggle-label--disabled",
        (!o || n !== void 0) && s
      ),
      children: [
        /* @__PURE__ */ y(
          "span",
          {
            className: E(
              o ? "air-switch" : "air-checkbox",
              o && n === void 0 && s
            ),
            children: [
              /* @__PURE__ */ t(
                "input",
                {
                  ...a,
                  type: "checkbox",
                  "aria-readonly": a.readOnly || a["aria-readonly"],
                  role: o ? "switch" : a.role,
                  onClick: (h) => {
                    var u;
                    a.readOnly ? h.preventDefault() : (u = a.onClick) == null || u.call(a, h);
                  },
                  ref: f,
                  disabled: c,
                  onChange: (h) => {
                    a.readOnly || r == null || r(h.currentTarget.checked), l && (h.currentTarget.indeterminate = !0);
                  }
                }
              ),
              o ? /* @__PURE__ */ t("span", { className: "air-switch__thumb" }) : l ? /* @__PURE__ */ t("span", { "aria-hidden": "true", children: "−" }) : /* @__PURE__ */ t(be, { size: 12, strokeWidth: 3, "aria-hidden": "true" })
            ]
          }
        ),
        n !== void 0 && /* @__PURE__ */ t("span", { children: n })
      ]
    }
  );
}
function It(e) {
  return /* @__PURE__ */ t(Oe, { ...e, kind: "switch" });
}
function Ae({ indeterminate: e = !1, ...n }) {
  return /* @__PURE__ */ t(Oe, { ...n, indeterminate: e, kind: "checkbox" });
}
function ke(e, n, i) {
  const [r, s] = A(e), c = T(i), l = r && !e;
  return F(() => {
    l || (c.current = i);
  }), F(() => {
    var o, h;
    if (e) {
      s(!0);
      return;
    }
    if (!r) return;
    const a = ((h = (o = n.current) == null ? void 0 : o.getAnimations) == null ? void 0 : h.call(o).filter(
      (u) => "transitionProperty" in u && ["opacity", "transform", "grid-template-rows"].includes(String(u.transitionProperty))
    )) ?? [];
    if (!a.length) {
      s(!1);
      return;
    }
    let f = !1;
    return Promise.allSettled(a.map((u) => u.finished)).then(() => {
      f || s(!1);
    }), () => {
      f = !0;
    };
  }, [e, r, n]), { present: e || r, leaving: l, content: l ? c.current : i };
}
function xe(e, n = "base") {
  const i = getComputedStyle(e).getPropertyValue("--air-duration-" + n).trim();
  return i.endsWith("ms") ? parseFloat(i) : parseFloat(i) * 1e3 || 0;
}
function De(e, n = !1) {
  const i = T(null), r = T(null);
  return F(() => {
    const s = i.current, c = s == null ? void 0 : s.parentElement;
    if (!s || !c) return;
    const l = c.querySelector(e);
    function a(o = !1) {
      if (!s || !c) return;
      if (!l || !l.offsetWidth) {
        c.removeAttribute("data-air-indicator"), r.current = null;
        return;
      }
      const h = l.offsetLeft + (n ? 8 : 0), u = l.offsetTop + (n ? l.offsetHeight - 1 : 0), d = [h, u, l.offsetWidth, l.offsetHeight].join(",");
      if (r.current && s.dataset.target === d) {
        r.current = l;
        return;
      }
      s.dataset.target = d, s.style.transitionProperty = o ? "transform, width, height" : "none", s.style.transform = "translate(" + h + "px," + u + "px)", s.style.width = (n ? Math.max(0, l.offsetWidth - 16) : l.offsetWidth) + "px", s.style.height = (n ? 2 : l.offsetHeight) + "px", c.setAttribute("data-air-indicator", ""), r.current = l;
    }
    a(!!r.current && r.current !== l);
    const f = new ResizeObserver(() => a());
    f.observe(c);
    for (const o of c.children) o !== s && f.observe(o);
    return () => f.disconnect();
  }), i;
}
function Ue(e = !1) {
  const n = T(null), i = T(/* @__PURE__ */ new Map());
  return F(() => {
    const r = n.current, s = /* @__PURE__ */ new Map(), c = i.current;
    if (i.current = s, !r) return;
    const l = e ? r.offsetHeight : 0, a = xe(r), f = getComputedStyle(r).getPropertyValue("--air-ease").trim() || "ease";
    for (const o of r.children)
      o instanceof HTMLElement && s.set(o, o.offsetTop - l);
    for (const [o, h] of s) {
      const u = c.get(o);
      if (!a || u === void 0 || u === h) continue;
      const d = o.getAnimations().find((v) => v.id === "air-move"), b = d && parseFloat(getComputedStyle(o).translate.split(" ")[1]) || 0;
      d == null || d.cancel(), o.animate([{ translate: "0 " + (u - h + b) + "px" }, { translate: "0 0" }], {
        id: "air-move",
        duration: a,
        easing: f
      });
    }
  }), n;
}
function ve(e) {
  if (e)
    return () => {
      const n = e.parentElement;
      if (!n || !e.isConnected) return;
      const i = e.classList.contains("air-toast"), r = xe(e, i ? "exit" : "fast");
      if (!r) return;
      const { left: s, top: c, width: l, height: a } = e.getBoundingClientRect();
      if (!l || !a) return;
      const f = e.closest("dialog[open]") ?? document.body, o = n.classList.contains("air-toast-viewport--bottom-right");
      queueMicrotask(() => {
        if (e.isConnected || !f.isConnected || !i && !n.isConnected) return;
        const h = e.cloneNode(!0);
        h.inert = !0, h.setAttribute("aria-hidden", "true"), h.removeAttribute("id"), h.querySelectorAll("[id]").forEach((v) => v.removeAttribute("id")), Object.assign(h.style, {
          animation: "none",
          pointerEvents: "none",
          position: "fixed",
          left: s + "px",
          top: c + "px",
          width: l + "px",
          height: a + "px",
          margin: 0,
          zIndex: "var(--air-z-toast)"
        }), f.appendChild(h);
        const u = i ? "translateY(" + (o ? 8 : -8) + "px)" : "scale(.88)", d = h.animate(
          [
            { opacity: 1, transform: "none" },
            { opacity: 0, transform: u }
          ],
          { duration: r, easing: "ease-in" }
        ), b = () => h.remove();
        d.finished.then(b, b);
      });
    };
}
function lt({
  value: e,
  options: n,
  onChange: i,
  size: r = "md",
  className: s,
  ariaLabel: c
}) {
  const l = De(".air-segmented__item--active");
  return /* @__PURE__ */ y(
    "div",
    {
      role: "group",
      "aria-label": c,
      className: E("air-segmented", r === "sm" && "air-segmented--sm", s),
      children: [
        /* @__PURE__ */ t("span", { className: "air-indicator", ref: l, "aria-hidden": "true" }),
        n.map((a) => {
          const f = a.value === e;
          return /* @__PURE__ */ y(
            "button",
            {
              type: "button",
              "aria-pressed": f,
              disabled: a.disabled,
              onClick: () => i(a.value),
              className: E("air-segmented__item", f && "air-segmented__item--active"),
              children: [
                a.icon,
                /* @__PURE__ */ t("span", { children: a.label })
              ]
            },
            a.value
          );
        })
      ]
    }
  );
}
function Lt({
  value: e,
  items: n,
  onChange: i,
  onClose: r,
  className: s,
  ariaLabel: c
}) {
  const l = re(), a = T(null), f = De(".air-tabs__item--active", !0), o = n.filter((v) => !v.disabled), h = o.find((v) => v.value === e) ?? o[0], u = n.some((v) => v.content !== void 0);
  function d(v) {
    var D, N;
    (N = (D = a.current) == null ? void 0 : D.querySelectorAll('[role="tab"]')[n.indexOf(v)]) == null || N.focus();
  }
  function b(v) {
    if (!r || !v.closable || v.disabled) return;
    const D = o.indexOf(v), N = v === h ? o[D + 1] ?? o[D - 1] : h;
    N && (d(N), v === h && i(N.value)), r(v.value);
  }
  return /* @__PURE__ */ y(ne, { children: [
    /* @__PURE__ */ y("div", { ref: a, role: "tablist", "aria-label": c, className: E("air-tabs", s), children: [
      /* @__PURE__ */ t("span", { className: "air-indicator", ref: f, "aria-hidden": "true" }),
      n.map((v, D) => {
        const N = v === h, g = v.closable && r;
        return /* @__PURE__ */ y("div", { role: "presentation", className: "air-tabs__entry", children: [
          /* @__PURE__ */ y(
            "button",
            {
              type: "button",
              role: "tab",
              disabled: v.disabled,
              id: l + "-" + D,
              "aria-controls": u ? l + "-panel" : void 0,
              "aria-selected": N,
              tabIndex: N ? 0 : -1,
              onKeyDown: (m) => {
                if (m.key === "Delete" && g) {
                  m.preventDefault(), b(v);
                  return;
                }
                const w = o.indexOf(v), _ = {
                  Home: 0,
                  End: o.length - 1,
                  ArrowLeft: (w + o.length - 1) % o.length,
                  ArrowRight: (w + 1) % o.length
                }, x = o[_[m.key]];
                x && (m.preventDefault(), i(x.value), d(x));
              },
              onClick: () => i(v.value),
              className: E("air-tabs__item", N && "air-tabs__item--active"),
              children: [
                v.icon,
                /* @__PURE__ */ t("span", { children: v.label }),
                v.badge
              ]
            }
          ),
          g && /* @__PURE__ */ t(
            "button",
            {
              type: "button",
              className: "air-inline-action",
              disabled: v.disabled,
              "aria-label": "关闭" + (typeof v.label == "string" ? v.label : v.value),
              onClick: () => b(v),
              children: /* @__PURE__ */ t(te, { size: 13 })
            }
          )
        ] }, v.value);
      })
    ] }),
    u && h && /* @__PURE__ */ t(
      "div",
      {
        role: "tabpanel",
        id: l + "-panel",
        "aria-labelledby": l + "-" + n.indexOf(h),
        tabIndex: 0,
        className: "air-tabs__panel",
        children: h.content
      },
      h.value
    )
  ] });
}
function de({
  open: e,
  anchor: n,
  id: i,
  activeId: r,
  multiple: s,
  label: c,
  role: l = "listbox",
  width: a,
  maxHeight: f = 280,
  className: o,
  onDismiss: h,
  children: u
}) {
  var m;
  const d = T(null), { present: b, leaving: v, content: D } = ke(e, d, u), N = T(h), g = T(null);
  return F(() => {
    var w;
    N.current = h, e && ((w = g.current) == null || w.call(g));
  }), F(() => {
    var W, j;
    const w = n.current, _ = d.current;
    if (!e || !w || !_) return;
    for (const M of ((W = _.closest("dialog[open]")) == null ? void 0 : W.getAnimations()) ?? [])
      "transitionProperty" in M && M.transitionProperty === "transform" && M.finish();
    const x = window.visualViewport, S = 8, L = 5;
    function p() {
      if (!w || !_) return;
      const M = w.getBoundingClientRect(), G = (x == null ? void 0 : x.offsetLeft) ?? 0, K = (x == null ? void 0 : x.offsetTop) ?? 0, q = (x == null ? void 0 : x.width) ?? document.documentElement.clientWidth, J = (x == null ? void 0 : x.height) ?? document.documentElement.clientHeight, Q = K + J;
      if (!M.width || M.bottom <= K || M.top >= Q) {
        N.current();
        return;
      }
      const Z = Math.min(
        a ?? Math.max(M.width, 200),
        Math.max(0, q - S * 2)
      );
      _.style.width = `${Z}px`, _.style.left = `${Math.max(
        G + S,
        Math.min(M.left, G + q - S - Z)
      )}px`;
      const B = Math.max(0, Q - S - M.bottom - L), le = Math.max(0, M.top - L - K - S), X = f, k = B < Math.min(_.scrollHeight + 4, X) && le > B;
      _.style.maxHeight = `${Math.min(X, k ? le : B)}px`, _.dataset.side = k ? "top" : "bottom", _.style.top = `${k ? M.top - L - _.offsetHeight : M.bottom + L}px`;
    }
    function z(M) {
      M.target instanceof Node && (_ != null && _.contains(M.target)) || p();
    }
    function P(M) {
      const G = M.composedPath();
      w && _ && !G.includes(w) && !G.includes(_) && N.current();
    }
    g.current = p, p();
    function $(M) {
      M.key !== "Escape" || M.isComposing || M.defaultPrevented || (M.preventDefault(), M.stopPropagation(), N.current(), l !== "tooltip" && (w == null || w.focus({ preventScroll: !0 })));
    }
    l === "listbox" ? (j = _.querySelector(".air-dropdown__search input")) == null || j.focus({ preventScroll: !0 }) : (l === "dialog" || l === "menu") && (_.querySelector("button:not(:disabled), input:not(:disabled), a[href]") ?? _).focus({ preventScroll: !0 }), document.addEventListener("keydown", $);
    const H = new ResizeObserver(p);
    return H.observe(w), H.observe(_), document.addEventListener("pointerdown", P, !0), document.addEventListener("focusin", P, !0), window.addEventListener("scroll", z, !0), window.addEventListener("resize", p), x == null || x.addEventListener("resize", p), x == null || x.addEventListener("scroll", p), () => {
      document.removeEventListener("keydown", $), g.current = null, H.disconnect(), document.removeEventListener("pointerdown", P, !0), document.removeEventListener("focusin", P, !0), window.removeEventListener("scroll", z, !0), window.removeEventListener("resize", p), x == null || x.removeEventListener("resize", p), x == null || x.removeEventListener("scroll", p);
    };
  }, [e, n, l, a, f]), F(() => {
    const w = d.current;
    if (!e || !w || !r) return;
    const _ = document.getElementById(r);
    !_ || !w.contains(_) || _.scrollIntoView({ block: "nearest" });
  }, [e, r]), b ? Be(
    /* @__PURE__ */ t(
      "div",
      {
        ref: d,
        "aria-hidden": v || void 0,
        "data-air-leaving": v || void 0,
        inert: v,
        className: E("air-dropdown", o),
        role: l,
        "aria-multiselectable": l === "listbox" ? s : void 0,
        tabIndex: l === "dialog" || l === "menu" ? -1 : void 0,
        id: i,
        "aria-label": c,
        onMouseDown: (w) => {
          l === "listbox" && !(w.target instanceof HTMLInputElement) && w.preventDefault();
        },
        children: D
      }
    ),
    ((m = n.current) == null ? void 0 : m.closest("dialog[open]")) ?? document.body
  ) : null;
}
function We(e) {
  return e.normalize("NFKC").toLowerCase().trim();
}
function ot(e, n) {
  if (n.length === 0) return !0;
  const i = [e.label, e.hint ?? "", ...e.keywords ?? []].map(We).join(" ");
  return n.every((r) => i.includes(r));
}
function Re({ itemCount: e, children: n }) {
  const i = T(null), [r, s] = A(!1), [c, l] = A(!1), a = ie(() => {
    const f = i.current;
    f && (s(f.scrollTop > 2), l(f.scrollTop + f.clientHeight < f.scrollHeight - 2));
  }, []);
  return V(() => {
    a();
    const f = i.current;
    if (!f) return;
    const o = new ResizeObserver(a);
    return o.observe(f), () => o.disconnect();
  }, [e, a]), /* @__PURE__ */ t(
    "div",
    {
      className: "air-dropdown__list-wrap",
      "data-scroll-top": r ? "true" : void 0,
      "data-scroll-bottom": c ? "true" : void 0,
      children: /* @__PURE__ */ t("div", { ref: i, className: "air-dropdown__list", onScroll: a, children: n })
    }
  );
}
function Ce(e, n) {
  const [i, r] = A(-1), s = i < 0 || e[i] && !n(e[i]) ? i : e.findIndex((l) => !n(l));
  function c(l) {
    const a = l === "ArrowUp" || l === "End" ? -1 : 1, f = a === 1 ? 0 : e.length - 1, o = s < 0 || l === "Home" || l === "End" ? f : s + a;
    for (let h = o; h >= 0 && h < e.length; h += a)
      if (!n(e[h])) {
        r(h);
        break;
      }
  }
  return { active: s, setActive: r, move: c };
}
function Ee(e, n, i) {
  const r = We(n).split(/\s+/).filter(Boolean);
  return r.length ? e.filter((s) => i ? i(s, n) : ot(s, r)) : e;
}
function Pt({
  label: e = "选择项",
  id: n,
  onClear: i,
  loading: r = !1,
  invalid: s = !1,
  size: c = "md",
  value: l,
  options: a,
  onChange: f,
  placeholder: o = "请选择…",
  "aria-describedby": h,
  filterOption: u,
  searchable: d = !1,
  searchPlaceholder: b = "搜索关键词…",
  emptyText: v = "没有匹配的选项",
  disabled: D = !1,
  className: N
}) {
  const g = re(), m = T({ text: "", time: 0 }), w = T(null), [_, x] = A(!1), [S, L] = A(""), p = a.findIndex((k) => k.value === l), z = p >= 0 ? a[p] : void 0, P = D || r || a.length === 0, $ = _ && !P;
  V(() => {
    P && q();
  }, [P]);
  const H = oe(
    () => Ee(a, d ? S : "", u),
    [a, S, d, u]
  ), { active: W, setActive: j, move: M } = Ce(
    H,
    (k) => !!k.disabled
  ), G = $ && H[W] ? `${g}-${W}` : void 0, K = a.length > 8;
  function q() {
    m.current = { text: "", time: 0 }, x(!1), j(-1), L("");
  }
  function J(k = Math.max(0, p), O = !1) {
    if (!P) {
      if (L(""), O) {
        let U = a.length - 1;
        for (; U >= 0 && a[U].disabled; ) U--;
        j(U);
      } else j(k);
      x(!0);
    }
  }
  function Q(k) {
    var O;
    !k || k.disabled || (q(), (O = w.current) == null || O.focus({ preventScroll: !0 }), k.value !== l && f(k.value));
  }
  function Z(k) {
    if (P || k.nativeEvent.isComposing || (k.key === "Escape" && $ ? (k.preventDefault(), q()) : k.key === "Enter" || k.key === " " ? (k.preventDefault(), $ ? Q(H[W]) : J()) : k.key === "ArrowDown" || k.key === "ArrowUp" ? (k.preventDefault(), $ ? M(k.key) : J(Math.max(0, p), p < 0 && k.key === "ArrowUp")) : (k.key === "Home" || k.key === "End") && (k.preventDefault(), $ ? M(k.key) : J(0, k.key === "End")), k.defaultPrevented) || k.key.length !== 1 || k.altKey || k.ctrlKey || k.metaKey) return;
    const O = performance.now(), U = k.key.normalize("NFKC").toLowerCase(), R = O - m.current.time < 700 ? m.current.text : "", ue = R !== "" && [...R].every((Y) => Y === U), fe = ue ? U : R + U, pe = ($ ? W : p) + (R && !ue ? 0 : 1);
    m.current = { text: fe, time: O };
    for (let Y = 0; Y < a.length; Y++) {
      const C = (pe + Y + a.length) % a.length;
      if (!a[C].disabled && a[C].label.normalize("NFKC").toLowerCase().startsWith(fe)) {
        k.preventDefault(), J(C);
        break;
      }
    }
  }
  function B(k) {
    var O;
    k.nativeEvent.isComposing || (k.key === "Escape" ? (k.preventDefault(), q(), (O = w.current) == null || O.focus({ preventScroll: !0 })) : k.key === "ArrowDown" || k.key === "ArrowUp" ? (k.preventDefault(), M(k.key)) : k.key === "Enter" && H.length > 0 && (k.preventDefault(), Q(H[W])));
  }
  const le = l != null && (l !== "" || !!z) && !D && !r, X = /* @__PURE__ */ y(
    "button",
    {
      "aria-invalid": s || void 0,
      "aria-busy": r || void 0,
      "aria-describedby": h,
      "aria-haspopup": "listbox",
      "data-value": String(l ?? ""),
      id: n,
      ref: w,
      type: "button",
      role: "combobox",
      "aria-label": e,
      "aria-expanded": $,
      "aria-controls": $ ? g : void 0,
      "aria-activedescendant": G,
      disabled: P,
      className: E(
        "air-select-trigger",
        c === "sm" && "air-select-trigger--sm",
        !i && N
      ),
      onClick: () => $ ? q() : J(),
      onKeyDown: Z,
      children: [
        /* @__PURE__ */ t("span", { className: z ? void 0 : "air-select-trigger__placeholder", children: z ? z.label : o }),
        r ? /* @__PURE__ */ t(ce, { size: 14, label: "" }) : /* @__PURE__ */ t(Ne, { size: 15, className: "air-select-trigger__caret" })
      ]
    }
  );
  return /* @__PURE__ */ y(ne, { children: [
    i ? /* @__PURE__ */ y("div", { className: E("air-select-clearable", N), children: [
      X,
      le && /* @__PURE__ */ t(
        "button",
        {
          type: "button",
          "aria-label": "清空" + e,
          className: "air-inline-action",
          onClick: () => {
            var k;
            q(), (k = w.current) == null || k.focus(), i();
          },
          children: /* @__PURE__ */ t(te, { size: 14 })
        }
      )
    ] }) : X,
    /* @__PURE__ */ y(
      de,
      {
        open: $,
        anchor: w,
        id: g,
        activeId: G,
        label: e,
        onDismiss: q,
        children: [
          d && /* @__PURE__ */ t("div", { className: "air-dropdown__search", children: /* @__PURE__ */ t(
            "input",
            {
              type: "search",
              "aria-label": "筛选" + e,
              "aria-controls": g,
              "aria-activedescendant": G,
              value: S,
              placeholder: b,
              onChange: (k) => {
                L(k.target.value), j(0);
              },
              onKeyDown: B
            }
          ) }),
          /* @__PURE__ */ t(Re, { itemCount: H.length, children: H.length === 0 ? /* @__PURE__ */ t("div", { className: "air-dropdown__empty", children: v }) : H.map((k, O) => {
            const U = k.value === l;
            return /* @__PURE__ */ y(
              "button",
              {
                id: `${g}-${O}`,
                type: "button",
                role: "option",
                tabIndex: -1,
                "data-value": String(k.value),
                disabled: k.disabled,
                "aria-selected": U,
                "data-active": O === W ? "true" : void 0,
                className: E(
                  "air-dropdown__option",
                  U && "air-dropdown__option--selected"
                ),
                onMouseEnter: () => !k.disabled && j(O),
                onMouseDown: (R) => {
                  R.button === 0 && (R.preventDefault(), Q(k));
                },
                onClick: (R) => {
                  R.detail === 0 && Q(k);
                },
                children: [
                  /* @__PURE__ */ y("span", { className: "air-dropdown__option-main", children: [
                    U && /* @__PURE__ */ t(be, { size: 14, style: { flex: "none" } }),
                    /* @__PURE__ */ t("span", { className: "air-dropdown__option-label", children: k.label })
                  ] }),
                  k.hint && /* @__PURE__ */ t("span", { className: "air-dropdown__option-hint", children: k.hint })
                ]
              },
              String(k.value)
            );
          }) }),
          K && /* @__PURE__ */ y("div", { className: "air-dropdown__footer", children: [
            /* @__PURE__ */ t("span", { children: S.trim() ? `匹配 ${H.length} / ${a.length} 项` : `共 ${a.length} 项` }),
            /* @__PURE__ */ t("span", { children: "↑↓ 切换 · Enter 确认" })
          ] })
        ]
      }
    )
  ] });
}
function $t({
  label: e = "多选项",
  id: n,
  "aria-describedby": i,
  searchable: r = !0,
  filterOption: s,
  loading: c = !1,
  invalid: l = !1,
  size: a = "md",
  maxTagCount: f,
  removable: o = !0,
  clearable: h = !0,
  values: u,
  options: d,
  onChange: b,
  placeholder: v = "搜索并选择多项…",
  searchPlaceholder: D = "输入名称筛选…",
  emptyText: N = "没有匹配的选项",
  max: g,
  maxVisible: m,
  selectedFirst: w,
  renderTag: _,
  disabled: x = !1,
  className: S
}) {
  const L = re(), p = T(null), [z, P] = A(!1), [$, H] = A(""), W = oe(() => new Map(d.map((C) => [C.value, C])), [d]), j = oe(() => new Set(u), [u]), [M, G] = A(/* @__PURE__ */ new Set()), K = x || c, q = z && !K, J = g !== void 0 && u.length >= g, Q = u.slice(0, f === void 0 ? void 0 : Math.max(0, f)), Z = oe(() => r && $.trim() ? Ee(d, $, s) : w ? [...d].sort((C, I) => Number(M.has(I.value)) - Number(M.has(C.value))) : d, [d, $, r, s, w, M]), B = Z.slice(0, m), le = (C) => !!C.disabled || J && !j.has(C.value), { active: X, setActive: k, move: O } = Ce(B, le), U = q && B[X] ? `${L}-${X}` : void 0;
  function R() {
    P(!1), H(""), k(-1);
  }
  V(() => {
    K && R();
  }, [K]);
  function ue() {
    if (!K) {
      if (z) return R();
      G(j), P(!0), k(r ? -1 : 0);
    }
  }
  function fe(C) {
    var I;
    C.nativeEvent.isComposing || K || (C.key === "Escape" ? (C.preventDefault(), R(), (I = p.current) == null || I.focus()) : C.key === "ArrowUp" || C.key === "ArrowDown" || !r && (C.key === "Home" || C.key === "End") ? (C.preventDefault(), O(C.key)) : C.key === "Enter" || !r && C.key === " " ? (C.preventDefault(), B[X] && Y(B[X].value)) : C.key === "Backspace" && o && !$ && u.length && (C.preventDefault(), Y(u[u.length - 1])));
  }
  const pe = d.length > 8 || g !== void 0 || Z.length > B.length;
  function Y(C) {
    var I;
    K || (I = W.get(C)) != null && I.disabled || (j.has(C) ? b(u.filter((ee) => ee !== C)) : J || b([...u, C]));
  }
  return /* @__PURE__ */ y(ne, { children: [
    /* @__PURE__ */ y(
      "div",
      {
        id: n,
        ref: p,
        role: "combobox",
        tabIndex: K ? -1 : 0,
        "aria-busy": c || void 0,
        "aria-invalid": l || void 0,
        "aria-describedby": i,
        "aria-label": e,
        "aria-disabled": K,
        "aria-expanded": q,
        "aria-controls": q ? L : void 0,
        "aria-activedescendant": U,
        className: E("air-select-trigger", a === "sm" && "air-select-trigger--sm", S),
        onClick: ue,
        onKeyDown: (C) => {
          if (!(K || C.target !== C.currentTarget || C.nativeEvent.isComposing)) {
            if (q) return fe(C);
            ["Enter", " ", "ArrowDown", "ArrowUp"].includes(C.key) && (C.preventDefault(), ue());
          }
        },
        children: [
          /* @__PURE__ */ y("div", { className: "air-multi-tags", children: [
            u.length === 0 ? /* @__PURE__ */ t("span", { className: "air-select-trigger__placeholder", children: v }) : Q.map((C) => {
              const I = W.get(C);
              return /* @__PURE__ */ y("span", { ref: ve, className: "air-multi-tag", children: [
                /* @__PURE__ */ t("span", { children: _ ? _(C, I) : (I == null ? void 0 : I.label) ?? String(C) }),
                o && /* @__PURE__ */ t(
                  "button",
                  {
                    type: "button",
                    className: "air-multi-tag__remove",
                    disabled: K || (I == null ? void 0 : I.disabled),
                    "aria-label": `移除 ${(I == null ? void 0 : I.label) ?? String(C)}`,
                    onClick: (ee) => {
                      ee.stopPropagation(), Y(C);
                    },
                    children: /* @__PURE__ */ t(te, { size: 12 })
                  }
                )
              ] }, String(C));
            }),
            Q.length < u.length && /* @__PURE__ */ y("span", { ref: ve, className: "air-multi-tag", children: [
              "+",
              u.length - Q.length
            ] })
          ] }),
          h && !K && u.some((C) => {
            var I;
            return !((I = W.get(C)) != null && I.disabled);
          }) && /* @__PURE__ */ t(
            "button",
            {
              type: "button",
              className: "air-multi-tag__remove",
              "aria-label": "清空全部",
              onClick: (C) => {
                C.stopPropagation(), b(u.filter((I) => {
                  var ee;
                  return (ee = W.get(I)) == null ? void 0 : ee.disabled;
                }));
              },
              children: /* @__PURE__ */ t(te, { size: 14 })
            }
          ),
          c ? /* @__PURE__ */ t(ce, { size: 14, label: "" }) : /* @__PURE__ */ t(Ne, { size: 15, className: "air-select-trigger__caret" })
        ]
      }
    ),
    /* @__PURE__ */ y(
      de,
      {
        open: q,
        anchor: p,
        id: L,
        activeId: U,
        label: e,
        multiple: !0,
        onDismiss: R,
        children: [
          r && /* @__PURE__ */ t("div", { className: "air-dropdown__search", children: /* @__PURE__ */ t(
            "input",
            {
              "aria-controls": L,
              "aria-activedescendant": U,
              "aria-label": "筛选" + e,
              value: $,
              placeholder: g !== void 0 ? `${D}（已选 ${u.length}/${g}）` : D,
              onChange: (C) => {
                H(C.target.value), k(0);
              },
              onKeyDown: fe
            }
          ) }),
          /* @__PURE__ */ t(Re, { itemCount: B.length, children: B.length === 0 ? /* @__PURE__ */ t("div", { className: "air-dropdown__empty", children: N }) : B.map((C, I) => {
            const ee = j.has(C.value), he = le(C);
            return /* @__PURE__ */ y(
              "button",
              {
                id: `${L}-${I}`,
                type: "button",
                role: "option",
                tabIndex: -1,
                "data-value": String(C.value),
                disabled: he,
                "aria-selected": ee,
                "data-active": I === X ? "true" : void 0,
                className: E(
                  "air-dropdown__option",
                  ee && "air-dropdown__option--selected"
                ),
                onMouseEnter: () => !he && k(I),
                onClick: (me) => {
                  me.detail === 0 && !he && Y(C.value);
                },
                onMouseDown: (me) => {
                  me.button !== 0 || he || (me.preventDefault(), Y(C.value));
                },
                children: [
                  /* @__PURE__ */ y("span", { className: "air-dropdown__option-main", children: [
                    ee && /* @__PURE__ */ t(be, { size: 14, style: { flex: "none" } }),
                    /* @__PURE__ */ t("span", { className: "air-dropdown__option-label", children: C.label })
                  ] }),
                  C.hint && /* @__PURE__ */ t("span", { className: "air-dropdown__option-hint", children: C.hint })
                ]
              },
              String(C.value)
            );
          }) }),
          pe && /* @__PURE__ */ y("div", { className: "air-dropdown__footer", children: [
            /* @__PURE__ */ t("span", { children: Z.length > B.length ? `显示前 ${B.length} / ${Z.length} 项` : `共 ${Z.length} 项` }),
            /* @__PURE__ */ t("span", { children: g !== void 0 ? `已选 ${u.length} / ${g}` : `已选 ${u.length} 项` })
          ] })
        ]
      }
    )
  ] });
}
function Me(e) {
  if (e.target !== e.currentTarget) return !1;
  const { left: n, top: i, right: r, bottom: s } = e.currentTarget.getBoundingClientRect();
  return e.clientX < n || e.clientX >= r || e.clientY < i || e.clientY >= s;
}
function ge({
  open: e,
  onClose: n,
  title: i,
  description: r,
  footer: s,
  size: c = "md",
  header: l,
  width: a,
  ariaLabel: f,
  initialFocus: o,
  dismissible: h = !0,
  hideCloseButton: u = !1,
  closeOnBackdrop: d = !0,
  keepMounted: b = !0,
  className: v,
  children: D
}) {
  const N = re(), g = T(null), m = T(!1), { present: w, leaving: _, content: x } = ke(
    e,
    g,
    /* @__PURE__ */ y(ne, { children: [
      (l !== void 0 || i !== void 0 || !u) && /* @__PURE__ */ y("div", { className: "air-dialog__header", children: [
        l ?? /* @__PURE__ */ y("div", { children: [
          i !== void 0 && /* @__PURE__ */ t("h3", { id: N, className: "air-dialog__title", children: i }),
          r !== void 0 && /* @__PURE__ */ t("p", { className: "air-dialog__desc", children: r })
        ] }),
        !u && /* @__PURE__ */ t(
          ae,
          {
            disabled: !h,
            label: "关闭弹窗",
            size: "sm",
            variant: "ghost",
            onClick: n,
            children: /* @__PURE__ */ t(te, { size: 16 })
          }
        )
      ] }),
      /* @__PURE__ */ t("div", { className: "air-dialog__body", children: D }),
      s !== void 0 && /* @__PURE__ */ t("div", { className: "air-dialog__footer", children: s })
    ] })
  );
  return F(() => {
    const S = g.current;
    return () => {
      S != null && S.open && S.close();
    };
  }, []), F(() => {
    var L;
    const S = g.current;
    S && (e ? S.open || (S.showModal(), o && ((L = S.querySelector(o)) == null || L.focus())) : S.open && S.close());
  }, [e, o]), /* @__PURE__ */ t(
    "dialog",
    {
      ref: g,
      "aria-hidden": _ || void 0,
      "data-air-leaving": _ || void 0,
      inert: _ || void 0,
      "aria-label": f,
      style: { width: a },
      "aria-labelledby": i && l === void 0 ? N : void 0,
      className: E(
        "air-dialog",
        c === "sm" && "air-dialog--sm",
        c === "lg" && "air-dialog--lg",
        v
      ),
      onCancel: (S) => {
        S.preventDefault(), e && h && n();
      },
      onPointerDownCapture: (S) => {
        m.current = d && S.button === 0 && Me(S);
      },
      onClick: (S) => {
        d && m.current && Me(S) && e && h && n();
      },
      children: (w || b) && x
    }
  );
}
function ct({
  open: e,
  title: n,
  message: i,
  details: r,
  confirmLabel: s = "确认继续",
  cancelLabel: c = "取消",
  danger: l = !1,
  loading: a = !1,
  onConfirm: f,
  onCancel: o
}) {
  return /* @__PURE__ */ y(
    ge,
    {
      open: e,
      onClose: o,
      initialFocus: "[data-cancel]",
      dismissible: !a,
      title: n,
      size: "sm",
      footer: /* @__PURE__ */ y(ne, { children: [
        /* @__PURE__ */ t(se, { "data-cancel": !0, variant: "secondary", onClick: o, disabled: a, children: c }),
        /* @__PURE__ */ t(se, { variant: l ? "danger" : "primary", onClick: f, loading: a, children: s })
      ] }),
      children: [
        /* @__PURE__ */ t("div", { style: { fontSize: "var(--air-text-base)", color: "var(--air-muted)", lineHeight: 1.6 }, children: i }),
        r && r.length > 0 && /* @__PURE__ */ t("ul", { className: "air-confirm-details", children: r.map((h, u) => /* @__PURE__ */ t("li", { children: h }, u)) })
      ]
    }
  );
}
const Ve = Ie(null), Kt = ({ children: e }) => {
  const [n, i] = A(), r = T(void 0), s = ie((l) => {
    var a;
    (a = r.current) == null || a.call(r, l), r.current = void 0, i(void 0);
  }, []), c = ie(
    (l) => new Promise((a) => {
      var f;
      (f = r.current) == null || f.call(r, !1), r.current = a, i(l);
    }),
    []
  );
  return V(() => {
    const l = () => s(!1);
    return window.addEventListener("popstate", l), () => {
      var a;
      window.removeEventListener("popstate", l), (a = r.current) == null || a.call(r, !1);
    };
  }, [s]), /* @__PURE__ */ y(Ve.Provider, { value: c, children: [
    e,
    /* @__PURE__ */ t(
      ct,
      {
        ...n ?? { title: null, message: null },
        open: !!n,
        onCancel: () => s(!1),
        onConfirm: () => s(!0)
      }
    )
  ] });
}, Ft = () => {
  const e = Te(Ve);
  if (!e) throw new Error("useConfirm requires ConfirmProvider");
  return e;
};
function Ht({
  open: e,
  commands: n = [],
  getResults: i,
  placeholder: r = "搜索页面、命令或切换主题…",
  className: s,
  searchLabel: c = r,
  emptyText: l = "没有匹配的命令",
  footer: a,
  onClose: f
}) {
  const o = re(), h = T(null), [u, d] = A(""), [b, v] = A(0), D = oe(() => {
    if (!e) return [];
    if (i) return i(u, n);
    const m = u.trim().toLowerCase();
    return m ? n.filter(
      (w) => [w.label, w.group, w.hint, ...w.keywords ?? []].join(" ").toLowerCase().includes(m)
    ) : n;
  }, [e, n, u, i]), N = D[b] && !D[b].disabled ? b : D.findIndex((m) => !m.disabled);
  V(() => {
    e || (d(""), v(0));
  }, [e]), V(() => {
    var m, w;
    (w = (m = h.current) == null ? void 0 : m.querySelector('[data-active="true"]')) == null || w.scrollIntoView({ block: "nearest" });
  }, [N, D.length]);
  const g = (m) => {
    !m || m.disabled || (f(), m.action());
  };
  return /* @__PURE__ */ y(
    ge,
    {
      open: e,
      ariaLabel: "快速命令面板",
      initialFocus: "input",
      onClose: f,
      hideCloseButton: !0,
      className: E("air-cmd-dialog", s),
      footer: a,
      children: [
        /* @__PURE__ */ y("div", { className: "air-cmd__bar", children: [
          /* @__PURE__ */ t(Le, { size: 16, style: { color: "var(--air-subtle)", flex: "none" } }),
          /* @__PURE__ */ t(
            "input",
            {
              type: "search",
              "aria-label": c,
              "aria-controls": o,
              "aria-activedescendant": N < 0 ? void 0 : o + "-" + N,
              className: "air-cmd__input",
              placeholder: r,
              value: u,
              onChange: (m) => {
                d(m.target.value), v(0);
              },
              onKeyDown: (m) => {
                if (!(m.nativeEvent.isComposing || N < 0)) {
                  if (m.key === "Enter")
                    m.preventDefault(), g(D[N]);
                  else if (m.key === "ArrowDown" || m.key === "ArrowUp") {
                    m.preventDefault();
                    const w = m.key === "ArrowDown" ? 1 : -1;
                    let _ = N;
                    do
                      _ = (_ + w + D.length) % D.length;
                    while (D[_].disabled);
                    v(_);
                  }
                }
              }
            }
          ),
          /* @__PURE__ */ t("kbd", { className: "air-kbd", children: "Esc" })
        ] }),
        /* @__PURE__ */ y(
          "div",
          {
            className: "air-cmd__list",
            id: o,
            ref: h,
            role: "listbox",
            "aria-label": "快捷指令列表",
            children: [
              !D.length && /* @__PURE__ */ t("div", { className: "air-dropdown__empty", children: l }),
              D.map((m, w) => {
                var _;
                return /* @__PURE__ */ y(Ge, { children: [
                  m.group && m.group !== ((_ = D[w - 1]) == null ? void 0 : _.group) && /* @__PURE__ */ t("div", { className: "air-cmd__group", children: m.group }),
                  /* @__PURE__ */ y(
                    "button",
                    {
                      type: "button",
                      id: o + "-" + w,
                      role: "option",
                      tabIndex: -1,
                      disabled: m.disabled,
                      "aria-selected": w === N,
                      "data-active": w === N,
                      className: "air-cmd__item",
                      onMouseEnter: () => {
                        m.disabled || v(w);
                      },
                      onClick: () => g(m),
                      children: [
                        /* @__PURE__ */ y("span", { className: "air-cmd__item-left", children: [
                          m.icon,
                          /* @__PURE__ */ t("span", { children: m.label })
                        ] }),
                        m.hint && /* @__PURE__ */ t("span", { className: "air-cmd__hint", children: m.hint })
                      ]
                    }
                  )
                ] }, m.id);
              })
            ]
          }
        )
      ]
    }
  );
}
const je = Ie(null), dt = {
  info: { icon: /* @__PURE__ */ t(Fe, { size: 16 }), color: "var(--air-accent)" },
  success: { icon: /* @__PURE__ */ t(Ke, { size: 16 }), color: "var(--air-success)" },
  warning: { icon: /* @__PURE__ */ t($e, { size: 16 }), color: "var(--air-warning)" },
  danger: { icon: /* @__PURE__ */ t(Pe, { size: 16 }), color: "var(--air-danger)" }
};
let ut = 1;
function qt({
  children: e,
  position: n = "top-center"
}) {
  const i = Ue(n === "bottom-right"), [r, s] = A([]), [c, l] = A(null), a = r.length > 0;
  F(() => {
    if (!a) return;
    const d = () => {
      var v;
      return l(
        ((v = document.activeElement) == null ? void 0 : v.closest("dialog[open]")) ?? Array.from(document.querySelectorAll("dialog[open]")).at(-1) ?? document.body
      );
    };
    d();
    const b = new MutationObserver(d);
    return b.observe(document.body, {
      subtree: !0,
      childList: !0,
      attributes: !0,
      attributeFilter: ["open"]
    }), () => b.disconnect();
  }, [a]);
  const f = T(/* @__PURE__ */ new Map()), o = ie((d) => {
    window.clearTimeout(f.current.get(d)), f.current.delete(d), s((b) => b.filter((v) => v.id !== d));
  }, []);
  F(() => {
    const d = f.current;
    return () => {
      d.forEach((b) => window.clearTimeout(b)), d.clear();
    };
  }, []), F(() => {
    for (const [d, b] of f.current)
      r.some((v) => v.id === d) || (window.clearTimeout(b), f.current.delete(d));
    for (const d of r) {
      if (f.current.has(d.id)) continue;
      const b = d.durationMs ?? (d.loading ? 0 : 3200);
      b > 0 && f.current.set(
        d.id,
        window.setTimeout(() => o(d.id), b)
      );
    }
  }, [r, o]);
  const h = ie((d) => {
    const b = ut++, v = d.tone ?? "info";
    return s((D) => [...D.slice(-4), { ...d, id: b, tone: v }]), b;
  }, []), u = ie((d, b) => {
    (b.durationMs !== void 0 || b.loading !== void 0) && (window.clearTimeout(f.current.get(d)), f.current.delete(d)), s(
      (v) => v.map(
        (D) => D.id === d ? {
          ...D,
          ...b,
          id: d,
          title: b.title ?? D.title,
          tone: b.tone ?? D.tone
        } : D
      )
    );
  }, []);
  return /* @__PURE__ */ y(je.Provider, { value: { push: h, update: u, dismiss: o }, children: [
    e,
    a && c && Be(
      /* @__PURE__ */ t(
        "div",
        {
          ref: i,
          className: `air-toast-viewport air-toast-viewport--${n}`,
          "aria-live": "polite",
          "aria-atomic": "true",
          children: r.map((d) => {
            const b = dt[d.tone];
            return /* @__PURE__ */ y("div", { ref: ve, className: "air-toast", role: "status", children: [
              /* @__PURE__ */ t("span", { style: { color: b.color, marginTop: 2, flex: "none" }, children: d.loading ? /* @__PURE__ */ t(ce, { size: 14, label: "" }) : b.icon }),
              /* @__PURE__ */ y("div", { style: { flex: 1, minWidth: 0 }, children: [
                /* @__PURE__ */ t("div", { className: "air-toast__title", children: d.title }),
                d.description && /* @__PURE__ */ t("div", { className: "air-toast__desc", children: d.description })
              ] }),
              /* @__PURE__ */ t(
                ae,
                {
                  label: "关闭通知",
                  size: "sm",
                  variant: "ghost",
                  onClick: () => o(d.id),
                  children: /* @__PURE__ */ t(te, { size: 14 })
                }
              )
            ] }, d.id);
          })
        }
      ),
      c
    )
  ] });
}
function Bt() {
  const e = Te(je);
  if (!e)
    throw new Error("useToast must be used inside <ToastProvider>");
  return e;
}
const ft = {
  info: /* @__PURE__ */ t(Fe, { size: 16 }),
  success: /* @__PURE__ */ t(Ke, { size: 16 }),
  warning: /* @__PURE__ */ t($e, { size: 16 }),
  danger: /* @__PURE__ */ t(Pe, { size: 16 })
};
function Ot({
  tone: e = "info",
  title: n,
  children: i,
  action: r,
  onDismiss: s,
  className: c
}) {
  return /* @__PURE__ */ y("div", { className: E("air-banner", `air-banner--${e}`, c), role: "status", children: [
    /* @__PURE__ */ y("div", { className: "air-banner__main", children: [
      /* @__PURE__ */ t("span", { className: "air-banner__icon", "aria-hidden": "true", children: ft[e] }),
      /* @__PURE__ */ y("div", { children: [
        n !== void 0 && /* @__PURE__ */ t("div", { className: "air-banner__title", children: n }),
        /* @__PURE__ */ t("div", { children: i })
      ] })
    ] }),
    /* @__PURE__ */ y("div", { style: { display: "flex", alignItems: "center", gap: 6, flex: "none" }, children: [
      r,
      s && /* @__PURE__ */ t(ae, { label: "关闭提示", size: "sm", variant: "ghost", onClick: s, children: /* @__PURE__ */ t(te, { size: 14 }) })
    ] })
  ] });
}
function ht({
  open: e,
  keepMounted: n,
  children: i
}) {
  const r = T(null), { present: s, content: c } = ke(e, r, i);
  return !n && !s ? null : /* @__PURE__ */ t("div", { ref: r, className: "air-fold", "data-open": e, hidden: !s, inert: !e, children: /* @__PURE__ */ t("div", { children: /* @__PURE__ */ t("div", { className: "air-accordion__content", children: c }) }) });
}
function mt({
  items: e,
  openIds: n,
  onOpenChange: i,
  keepMounted: r,
  defaultOpenIds: s = [],
  multiple: c = !0,
  className: l
}) {
  const [a, f] = A(s), o = n ?? a, h = (u) => {
    const d = o.includes(u) ? o.filter((b) => b !== u) : c ? [...o, u] : [u];
    n === void 0 && f(d), i == null || i(d);
  };
  return /* @__PURE__ */ t("div", { className: E("air-accordion", l), children: e.map((u) => {
    const d = o.includes(u.id);
    return /* @__PURE__ */ y(
      "div",
      {
        className: E("air-accordion__item", d && "air-accordion__item--open"),
        children: [
          /* @__PURE__ */ y(
            "button",
            {
              type: "button",
              className: "air-accordion__trigger",
              "aria-expanded": d,
              onClick: () => h(u.id),
              children: [
                /* @__PURE__ */ t("span", { children: u.title }),
                /* @__PURE__ */ t(Ne, { size: 16, className: "air-accordion__chevron" })
              ]
            }
          ),
          /* @__PURE__ */ t(ht, { open: d, keepMounted: r, children: u.content })
        ]
      },
      u.id
    );
  }) });
}
function Ut({ icon: e, title: n, description: i, action: r, className: s }) {
  return /* @__PURE__ */ y("div", { className: E("air-empty", s), children: [
    e && /* @__PURE__ */ t("div", { className: "air-empty__icon", children: e }),
    /* @__PURE__ */ t("h4", { className: "air-empty__title", children: n }),
    i && /* @__PURE__ */ t("p", { className: "air-empty__desc", children: i }),
    r && /* @__PURE__ */ t("div", { style: { marginTop: 8 }, children: r })
  ] });
}
function Wt({ mode: e, onChange: n, size: i = "sm" }) {
  return /* @__PURE__ */ t(
    lt,
    {
      ariaLabel: "外观模式",
      size: i,
      value: e,
      onChange: n,
      options: [
        { value: "light", label: "浅色", icon: /* @__PURE__ */ t(Ye, { size: 13 }) },
        { value: "dark", label: "深色", icon: /* @__PURE__ */ t(Je, { size: 13 }) },
        { value: "system", label: "系统", icon: /* @__PURE__ */ t(Ze, { size: 13 }) }
      ]
    }
  );
}
const Rt = ({ shortcut: e, ...n }) => {
  const i = T(null);
  V(() => {
    if (!e) return;
    function s(c) {
      var a;
      if (c.key !== e || c.isComposing || c.defaultPrevented || c.metaKey || c.ctrlKey || c.altKey || c.target instanceof Element && c.target.closest("input,textarea,select,[contenteditable=true]"))
        return;
      const l = (a = i.current) == null ? void 0 : a.querySelector("input");
      !l || l.disabled || !l.getClientRects().length || document.querySelector("dialog[open]") && !l.closest("dialog[open]") || (c.preventDefault(), l.focus());
    }
    return document.addEventListener("keydown", s), () => document.removeEventListener("keydown", s);
  }, [e]);
  const r = /* @__PURE__ */ t(
    _e,
    {
      type: "search",
      leftSlot: /* @__PURE__ */ t(Le, { size: 15 }),
      rightSlot: e && /* @__PURE__ */ t("kbd", { className: "air-kbd", children: e }),
      ...n
    }
  );
  return e ? /* @__PURE__ */ t("div", { ref: i, children: r }) : r;
}, Vt = ({
  value: e,
  options: n,
  onChange: i,
  selectionOnly: r,
  maxVisible: s = 80,
  emptyText: c = "没有匹配的选项",
  filterOption: l,
  disabled: a,
  readOnly: f,
  ...o
}) => {
  const h = re(), u = T(null), [d, b] = A(null), v = d !== null && !a && !f;
  V(() => {
    (a || f) && S();
  }, [a, f]);
  const D = n.find((p) => p.value === e), N = v ? Ee(n, d, l).slice(0, s) : [], { active: g, setActive: m, move: w } = Ce(N, (p) => !!p.disabled), _ = N[g] ? h + "-" + g : void 0;
  function x() {
    v || a || f || (b(r && D ? "" : e), m(-1));
  }
  function S() {
    b(null), m(-1);
  }
  function L(p) {
    !p || p.disabled || (i(p.value), S());
  }
  return /* @__PURE__ */ y(ne, { children: [
    /* @__PURE__ */ t(
      _e,
      {
        ...o,
        ref: u,
        role: "combobox",
        autoComplete: "off",
        "aria-autocomplete": "list",
        disabled: a,
        readOnly: f,
        "aria-expanded": v,
        "aria-controls": v ? h : void 0,
        "aria-activedescendant": _,
        value: v ? d : (D == null ? void 0 : D.label) ?? e,
        placeholder: v && D ? D.label : o.placeholder,
        onFocus: (p) => {
          var z;
          (z = o.onFocus) == null || z.call(o, p), x();
        },
        onClick: (p) => {
          var z;
          (z = o.onClick) == null || z.call(o, p), x();
        },
        onClear: () => {
          var p, z;
          (p = o.onClear) == null || p.call(o), i(""), b(""), m(-1), (z = u.current) == null || z.focus();
        },
        onChange: (p) => {
          const z = p.target.value;
          b(z), m(0), r || i(z);
        },
        onKeyDown: (p) => {
          var z;
          (z = o.onKeyDown) == null || z.call(o, p), !(p.defaultPrevented || p.nativeEvent.isComposing) && (p.key === "Escape" && v && (p.preventDefault(), p.stopPropagation(), S()), p.key === "Enter" && v && (p.preventDefault(), L(g < 0 ? N.find((P) => !P.disabled) : N[g])), (p.key === "ArrowDown" || p.key === "ArrowUp") && (p.preventDefault(), x(), v ? w(p.key) : m(0)));
        }
      }
    ),
    /* @__PURE__ */ t(
      de,
      {
        open: v,
        anchor: u,
        id: h,
        activeId: _,
        label: o["aria-label"] ?? o.placeholder ?? "建议",
        onDismiss: S,
        children: /* @__PURE__ */ y("div", { className: "air-dropdown__list", children: [
          N.map((p, z) => /* @__PURE__ */ y(
            "button",
            {
              type: "button",
              className: "air-dropdown__option",
              role: "option",
              "aria-selected": e === p.value,
              id: h + "-" + z,
              disabled: p.disabled,
              tabIndex: -1,
              "data-active": z === g,
              onMouseEnter: () => !p.disabled && m(z),
              onClick: () => L(p),
              children: [
                p.label,
                p.hint && /* @__PURE__ */ t("small", { children: p.hint })
              ]
            },
            p.value
          )),
          !N.length && /* @__PURE__ */ t("div", { className: "air-dropdown__empty", children: c })
        ] })
      }
    )
  ] });
}, jt = ({
  value: e,
  onChange: n,
  min: i,
  max: r,
  step: s = 1,
  precision: c,
  allowEmpty: l = !1,
  controls: a = !0,
  onClear: f,
  disabled: o,
  readOnly: h,
  ...u
}) => {
  const [d, b] = A(null), v = (g) => {
    const m = Math.max(0, Math.min(100, c ?? 12));
    return Math.max(i ?? -1 / 0, Math.min(r ?? 1 / 0, Number(g.toFixed(m))));
  };
  function D(g) {
    if (o || h) return;
    const m = d && Number.isFinite(Number(d)) ? Number(d) : e ?? 0;
    b(null), n(v(m + g * s));
  }
  const N = (g, m) => /* @__PURE__ */ t(
    "button",
    {
      className: "air-inline-action",
      type: "button",
      disabled: o || h || m !== void 0 && e === m && d === null,
      "aria-label": g > 0 ? "增加" : "减少",
      onMouseDown: (w) => w.preventDefault(),
      onClick: () => D(g),
      children: g > 0 ? "+" : "−"
    }
  );
  return /* @__PURE__ */ t(
    _e,
    {
      ...u,
      type: "number",
      value: d ?? e ?? "",
      onClear: f && (() => {
        b(null), f();
      }),
      min: i,
      max: r,
      step: s,
      disabled: o,
      readOnly: h,
      leftSlot: a ? N(-1, i) : u.leftSlot,
      rightSlot: a ? N(1, r) : u.rightSlot,
      onChange: (g) => {
        const m = g.target.valueAsNumber;
        b(g.target.value), Number.isFinite(m) && v(m) === m && n(m);
      },
      onBlur: (g) => {
        var m;
        if (d !== null && !o && !h) {
          const w = d === "" ? l ? null : e : v(Number(d));
          w !== e && (w === null || Number.isFinite(w)) && n(w);
        }
        b(null), (m = u.onBlur) == null || m.call(u, g);
      },
      onKeyDown: (g) => {
        var m;
        (m = u.onKeyDown) == null || m.call(u, g), !(g.defaultPrevented || g.nativeEvent.isComposing) && (g.key === "Enter" && (g.preventDefault(), g.currentTarget.blur()), (g.key === "ArrowUp" || g.key === "ArrowDown") && (g.preventDefault(), D(g.key === "ArrowUp" ? 1 : -1)));
      }
    }
  );
}, Gt = ({
  className: e,
  ...n
}) => /* @__PURE__ */ t("input", { ...n, className: E("air-slider", e), type: "range" }), vt = ({ label: e, card: n, className: i, ...r }) => /* @__PURE__ */ y("label", { className: E("air-radio", n && "air-radio--card", i), children: [
  /* @__PURE__ */ t("input", { ...r, type: "radio" }),
  e
] });
function Qt({
  label: e,
  name: n,
  value: i,
  options: r,
  onChange: s,
  disabled: c,
  card: l
}) {
  const a = re();
  return /* @__PURE__ */ t("div", { className: "air-space", role: "radiogroup", "aria-label": e, children: r.map((f) => /* @__PURE__ */ t(
    vt,
    {
      name: n ?? a,
      card: l,
      label: f.label,
      value: f.value,
      checked: f.value === i,
      disabled: c || f.disabled,
      onChange: () => s(f.value)
    },
    f.value
  )) });
}
const Xt = ({ id: e, className: n, width: i = 320, ...r }) => {
  const s = re();
  return /* @__PURE__ */ t(
    de,
    {
      role: "dialog",
      width: i,
      id: e ?? s,
      className: E("air-popover", n),
      ...r
    }
  );
}, Yt = ({ content: e, children: n }) => {
  const i = re(), r = T(null), [s, c] = A(!1), [l, a] = A(null), f = s || !!l;
  return F(() => {
    if (!l) return;
    const o = l.getAttribute("aria-describedby");
    return l.setAttribute("aria-describedby", [o, i].filter(Boolean).join(" ")), () => {
      var u;
      const h = (u = l.getAttribute("aria-describedby")) == null ? void 0 : u.split(/\s+/).filter((d) => d !== i).join(" ");
      h ? l.setAttribute("aria-describedby", h) : l.removeAttribute("aria-describedby");
    };
  }, [i, l]), /* @__PURE__ */ y(
    "span",
    {
      ref: r,
      className: "air-tooltip-trigger",
      onMouseEnter: () => c(!0),
      onMouseLeave: () => c(!1),
      onFocus: (o) => a(o.target),
      onBlur: () => a(null),
      children: [
        n,
        /* @__PURE__ */ t(
          de,
          {
            open: f,
            anchor: r,
            id: i,
            role: "tooltip",
            width: 200,
            className: "air-tooltip",
            label: typeof e == "string" ? e : "说明",
            onDismiss: () => {
              c(!1), a(null);
            },
            children: e
          }
        )
      ]
    }
  );
}, Jt = ({
  items: e,
  children: n,
  label: i,
  ...r
}) => {
  const s = re(), c = T(null), [l, a] = A(!1), f = r.disabled || r.loading, o = l && !f;
  return we(r.ref, () => c.current, []), V(() => {
    f && a(!1);
  }, [f]), /* @__PURE__ */ y(ne, { children: [
    /* @__PURE__ */ t(
      se,
      {
        ...r,
        ref: c,
        "aria-haspopup": "menu",
        "aria-expanded": o,
        "aria-controls": o ? s : void 0,
        onClick: (h) => {
          var u;
          (u = r.onClick) == null || u.call(r, h), h.defaultPrevented || a(!l);
        },
        onKeyDown: (h) => {
          var u;
          (u = r.onKeyDown) == null || u.call(r, h), !h.defaultPrevented && h.key === "ArrowDown" && (h.preventDefault(), a(!0));
        },
        children: n
      }
    ),
    /* @__PURE__ */ t(
      de,
      {
        open: o,
        anchor: c,
        id: s,
        role: "menu",
        label: i,
        className: "air-menu",
        onDismiss: () => a(!1),
        children: /* @__PURE__ */ t(
          "div",
          {
            onKeyDown: (h) => {
              var v;
              const u = [
                ...h.currentTarget.querySelectorAll("button:enabled")
              ], d = u.indexOf(h.target);
              if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(h.key)) return;
              h.preventDefault();
              const b = h.key === "Home" ? 0 : h.key === "End" ? u.length - 1 : (d + (h.key === "ArrowDown" ? 1 : -1) + u.length) % u.length;
              (v = u[b]) == null || v.focus();
            },
            children: e.map((h, u) => {
              var d;
              return /* @__PURE__ */ y("div", { children: [
                h.group && h.group !== ((d = e[u - 1]) == null ? void 0 : d.group) && /* @__PURE__ */ t("small", { children: h.group }),
                /* @__PURE__ */ t(
                  "button",
                  {
                    role: "menuitem",
                    tabIndex: -1,
                    type: "button",
                    disabled: h.disabled,
                    "data-danger": h.danger,
                    className: "air-dropdown__option",
                    onClick: () => {
                      var b;
                      a(!1), (b = c.current) == null || b.focus(), h.onSelect();
                    },
                    children: h.label
                  }
                )
              ] }, h.id);
            })
          }
        )
      }
    )
  ] });
}, Zt = ({
  className: e,
  side: n = "right",
  ...i
}) => /* @__PURE__ */ t(ge, { ...i, className: E("air-drawer", "air-drawer--" + n, e) }), en = ({
  className: e,
  label: n,
  ...i
}) => {
  const r = Number(i.max) > 0 ? Number(i.max) : 1, s = Math.min(1, Math.max(0, Number(i.value) / r || 0)), c = /* @__PURE__ */ t(
    "progress",
    {
      ...i,
      className: E("air-progress", e),
      style: { "--air-progress-value": s * 100 + "%", ...i.style }
    }
  );
  return n ? /* @__PURE__ */ y("label", { className: "air-progress-label", children: [
    n,
    c
  ] }) : c;
}, tn = ({
  children: e,
  selected: n,
  onSelect: i,
  onRemove: r,
  disabled: s,
  removeLabel: c
}) => /* @__PURE__ */ y(
  "span",
  {
    ref: r ? ve : void 0,
    className: E(
      "air-tag",
      n && "air-tag--selected",
      i && "air-tag--selectable",
      s && "air-tag--disabled"
    ),
    children: [
      i ? /* @__PURE__ */ t("button", { type: "button", disabled: s, "aria-pressed": !!n, onClick: i, children: e }) : e,
      r && /* @__PURE__ */ t(
        "button",
        {
          type: "button",
          "aria-label": c ?? (typeof e == "string" ? "移除 " + e : "移除"),
          disabled: s,
          onClick: r,
          children: /* @__PURE__ */ t(te, { size: 12 })
        }
      )
    ]
  }
), nn = ({
  items: e,
  columns: n = 1
}) => /* @__PURE__ */ t(
  "dl",
  {
    className: "air-descriptions",
    style: { gridTemplateColumns: "repeat(" + n + ", minmax(0,1fr))" },
    children: e.map((i, r) => /* @__PURE__ */ y("div", { children: [
      /* @__PURE__ */ t("dt", { children: i.label }),
      /* @__PURE__ */ t("dd", { children: i.value })
    ] }, r))
  }
), rn = ({
  title: e,
  children: n,
  open: i,
  defaultOpen: r = !1,
  onOpenChange: s,
  keepMounted: c = !0
}) => {
  const [l, a] = A(r);
  return /* @__PURE__ */ t(
    mt,
    {
      keepMounted: c,
      items: [{ id: "panel", title: e, content: n }],
      openIds: i ?? l ? ["panel"] : [],
      onOpenChange: (f) => {
        a(!!f.length), s == null || s(!!f.length);
      }
    }
  );
}, an = ({ children: e, className: n, ...i }) => /* @__PURE__ */ t("kbd", { ...i, className: E("air-kbd", n), children: e }), sn = ({
  className: e,
  loading: n = !0,
  children: i,
  ...r
}) => n ? /* @__PURE__ */ t("div", { "aria-hidden": "true", ...r, className: E("air-skeleton", e) }) : /* @__PURE__ */ t("div", { className: "air-reveal", children: i }), ln = ({ items: e, current: n }) => /* @__PURE__ */ t("ol", { className: "air-steps", children: e.map((i, r) => /* @__PURE__ */ t("li", { "aria-current": r === n ? "step" : void 0, "data-done": r < n, children: i }, r)) });
function on({
  compact: e,
  sticky: n,
  loading: i,
  className: r,
  children: s,
  ...c
}) {
  const l = E(
    "air-table",
    e && "air-table--compact",
    n && "air-table--sticky",
    r
  );
  return c.rows === void 0 ? /* @__PURE__ */ y("div", { className: "air-table-wrap", "aria-busy": i, children: [
    i && /* @__PURE__ */ t("div", { className: "air-table-state", children: /* @__PURE__ */ t(ce, { size: 20 }) }),
    /* @__PURE__ */ t("table", { ...c, className: l, children: s })
  ] }) : /* @__PURE__ */ t(bt, { ...c, loading: i, className: l });
}
function bt({
  rows: e,
  columns: n,
  rowKey: i,
  sort: r,
  onSortChange: s,
  selectedKeys: c,
  onSelectionChange: l,
  loading: a,
  emptyText: f = "暂无数据",
  ...o
}) {
  var L;
  const [h, u] = A(null), [d, b] = A([]), v = r === void 0 ? h : r, D = (L = n.find((p) => p.key === (v == null ? void 0 : v.key))) == null ? void 0 : L.compare, N = v && D ? [...e].sort((p, z) => D(p, z) * (v.direction === "asc" ? 1 : -1)) : e, g = new Set(c ?? d), m = N.map(i), w = m.filter((p) => g.has(p)), _ = m.length > 0 && m.length === w.length;
  function x(p) {
    const z = (v == null ? void 0 : v.key) !== p ? { key: p, direction: "asc" } : v.direction === "asc" ? { key: p, direction: "desc" } : null;
    r === void 0 && u(z), s == null || s(z);
  }
  function S(p) {
    c === void 0 && b(p), l == null || l(p);
  }
  return /* @__PURE__ */ t("div", { className: "air-table-wrap", children: /* @__PURE__ */ y("table", { ...o, "aria-busy": a, children: [
    /* @__PURE__ */ t("thead", { children: /* @__PURE__ */ y("tr", { children: [
      l && /* @__PURE__ */ t("th", { scope: "col", children: /* @__PURE__ */ t(
        Ae,
        {
          "aria-label": "全选当前行",
          checked: _,
          indeterminate: !_ && w.length > 0,
          disabled: a || !m.length,
          onChange: (p) => S(p ? m : [])
        }
      ) }),
      n.map((p) => {
        const z = (v == null ? void 0 : v.key) === p.key ? v.direction : void 0, P = z === "asc" ? He : z === "desc" ? qe : et;
        return /* @__PURE__ */ t(
          "th",
          {
            scope: "col",
            "aria-sort": z === "asc" ? "ascending" : z === "desc" ? "descending" : void 0,
            children: p.compare ? /* @__PURE__ */ y(
              "button",
              {
                type: "button",
                className: "air-table-sort",
                disabled: a,
                onClick: () => x(p.key),
                children: [
                  p.title,
                  /* @__PURE__ */ t(P, { size: 14, "aria-hidden": "true" })
                ]
              }
            ) : p.title
          },
          p.key
        );
      })
    ] }) }),
    /* @__PURE__ */ t("tbody", { children: a || !N.length ? /* @__PURE__ */ t("tr", { children: /* @__PURE__ */ t(
      "td",
      {
        className: "air-table-state",
        colSpan: n.length + +!!l,
        children: a ? /* @__PURE__ */ t(ce, { size: 20 }) : /* @__PURE__ */ t("span", { role: "status", children: f })
      }
    ) }) : N.map((p, z) => /* @__PURE__ */ y("tr", { "data-selected": g.has(m[z]) || void 0, children: [
      l && /* @__PURE__ */ t("td", { children: /* @__PURE__ */ t(
        Ae,
        {
          "aria-label": "选择第" + (z + 1) + "行",
          checked: g.has(m[z]),
          onChange: (P) => S(P ? [...w, m[z]] : w.filter(($) => $ !== m[z]))
        }
      ) }),
      n.map((P) => /* @__PURE__ */ t("td", { children: P.render(p) }, P.key))
    ] }, m[z])) })
  ] }) });
}
const gt = () => {
  const [e, n] = A(!1), i = T(void 0);
  return V(() => () => window.clearTimeout(i.current), []), { copied: e, copy: async (s) => {
    try {
      return await navigator.clipboard.writeText(s), n(!0), window.clearTimeout(i.current), i.current = window.setTimeout(() => n(!1), 2e3), !0;
    } catch {
      return n(!1), !1;
    }
  } };
}, cn = ({
  text: e,
  onResult: n,
  children: i = "复制",
  onClick: r,
  leftIcon: s = /* @__PURE__ */ t(tt, { size: 14 }),
  ...c
}) => {
  const { copied: l, copy: a } = gt(), [f, o] = A(!1);
  return /* @__PURE__ */ t(
    se,
    {
      ...c,
      leftIcon: l ? /* @__PURE__ */ t(be, { size: 14 }) : s,
      onClick: async (h) => {
        if (r == null || r(h), h.defaultPrevented) return;
        const u = await a(e);
        o(!u), n == null || n(u);
      },
      children: l ? "已复制" : f ? "复制失败，请重试" : i
    }
  );
}, dn = ({
  accept: e,
  maxFiles: n,
  maxSize: i,
  multiple: r,
  disabled: s,
  children: c,
  onFiles: l,
  onReject: a,
  drop: f
}) => {
  const o = T(null), [h, u] = A(!1), [d, b] = A(""), v = {
    type: "文件类型不符合要求",
    size: "文件超过大小限制",
    count: "文件数量超过限制"
  };
  function D(N) {
    if (!(N != null && N.length) || s) return;
    const g = Array.from(N), m = e == null ? void 0 : e.toLowerCase().split(",").map((x) => x.trim()).filter(Boolean), w = r ? n : 1, _ = [];
    for (const x of g)
      w !== void 0 && g.length > w ? _.push({ file: x, reason: "count" }) : i !== void 0 && x.size > i ? _.push({ file: x, reason: "size" }) : m != null && m.length && !m.some(
        (S) => S.startsWith(".") ? x.name.toLowerCase().endsWith(S) : S.endsWith("/*") ? x.type.toLowerCase().startsWith(S.slice(0, -1)) : x.type.toLowerCase() === S
      ) && _.push({ file: x, reason: "type" });
    if (_.length) {
      b(v[_[0].reason]), a == null || a(
        _.map(({ file: x }) => x),
        _
      );
      return;
    }
    b(""), l(g);
  }
  return /* @__PURE__ */ y(
    "span",
    {
      className: E("air-file", f && "air-file--drop", h && "air-file--over"),
      onDragOver: (N) => {
        f && (N.preventDefault(), u(!s));
      },
      onDragLeave: () => u(!1),
      onDrop: (N) => {
        f && (N.preventDefault(), u(!1), D(N.dataTransfer.files));
      },
      children: [
        /* @__PURE__ */ t(
          "input",
          {
            ref: o,
            type: "file",
            hidden: !0,
            accept: e,
            disabled: s,
            multiple: r,
            onChange: (N) => {
              const g = N.target.files;
              D(g), N.target.value = "";
            }
          }
        ),
        /* @__PURE__ */ t(se, { size: "sm", disabled: s, onClick: () => {
          var N;
          return (N = o.current) == null ? void 0 : N.click();
        }, children: c }),
        d && !a && /* @__PURE__ */ t("small", { role: "alert", children: d })
      ]
    }
  );
}, pt = ({
  fallback: e = "图片加载失败",
  placeholder: n,
  className: i,
  src: r,
  onLoad: s,
  onError: c,
  ...l
}) => {
  const [a, f] = A();
  return a && a.src === r && a.failed ? /* @__PURE__ */ t("span", { role: "status", children: e }) : /* @__PURE__ */ y(ne, { children: [
    (!a || a.src !== r) && n,
    /* @__PURE__ */ t(
      "img",
      {
        ...l,
        src: r,
        className: E(a && a.src === r && "air-image-ready", i),
        onLoad: (o) => {
          f({ src: r, failed: !1 }), s == null || s(o);
        },
        onError: (o) => {
          f({ src: r, failed: !0 }), c == null || c(o);
        }
      }
    )
  ] });
};
function yt({ src: e, alt: n, direction: i }) {
  const [r, s] = A({}), c = r.current !== e, l = c ? r.current : r.previous;
  return /* @__PURE__ */ y(
    "div",
    {
      className: "air-preview-frame",
      style: { "--air-shift": i * 16 + "px" },
      children: [
        l && /* @__PURE__ */ t(
          "img",
          {
            src: l,
            alt: "",
            "aria-hidden": "true",
            className: c ? void 0 : "air-image-old",
            onAnimationEnd: () => s(
              (a) => a.previous === l ? { current: a.current } : a
            )
          },
          "previous-" + l
        ),
        /* @__PURE__ */ t(
          pt,
          {
            src: e,
            alt: n,
            placeholder: /* @__PURE__ */ t("span", { className: "air-preview-loading", children: /* @__PURE__ */ t(ce, { label: "图片加载中", size: 20 }) }),
            onLoad: (a) => {
              const f = xe(a.currentTarget) > 0;
              s((o) => ({
                current: e,
                previous: f && o.current !== e ? o.current : void 0
              }));
            },
            onError: () => s({})
          },
          e
        )
      ]
    }
  );
}
const un = ({
  images: e,
  index: n,
  onChange: i,
  onClose: r,
  alt: s = "图片预览"
}) => {
  const [c, l] = A(1);
  function a(f) {
    l(f), i((n + f + e.length) % e.length);
  }
  return /* @__PURE__ */ t(
    ge,
    {
      open: !!e[n],
      keepMounted: !1,
      onClose: r,
      title: s,
      width: "min(92vw, 1100px)",
      className: "air-preview",
      initialFocus: ".air-preview-content",
      children: /* @__PURE__ */ y(
        "div",
        {
          tabIndex: 0,
          className: "air-preview-content",
          onKeyDown: (f) => {
            f.key === "ArrowLeft" && a(-1), f.key === "ArrowRight" && a(1);
          },
          children: [
            e.length > 1 && /* @__PURE__ */ t(ae, { label: "上一张", onClick: () => a(-1), children: /* @__PURE__ */ t(nt, {}) }),
            /* @__PURE__ */ t(yt, { src: e[n], direction: c, alt: s + " " + (n + 1) }),
            e.length > 1 && /* @__PURE__ */ t(ae, { label: "下一张", onClick: () => a(1), children: /* @__PURE__ */ t(rt, {}) })
          ]
        }
      )
    }
  );
}, wt = ({ className: e, ...n }) => /* @__PURE__ */ t("div", { role: "group", ...n, className: E("air-button-group", e) });
function fn({
  label: e,
  options: n,
  values: i,
  multiple: r,
  onChange: s
}) {
  return /* @__PURE__ */ t(wt, { "aria-label": e, children: n.map((c) => {
    const l = i.includes(c.value);
    return /* @__PURE__ */ t(
      "button",
      {
        type: "button",
        disabled: c.disabled,
        "aria-pressed": l,
        className: "air-btn air-btn--sm air-btn--secondary",
        onClick: () => s(
          r ? l ? i.filter((a) => a !== c.value) : [...i, c.value] : [c.value]
        ),
        children: c.label
      },
      c.value
    );
  }) });
}
const hn = ({ className: e, ...n }) => /* @__PURE__ */ t("div", { ...n, className: E("air-shell", e) }), mn = ({ className: e, ...n }) => /* @__PURE__ */ t("aside", { ...n, className: E("air-sidebar", e) }), vn = ({ className: e, ...n }) => /* @__PURE__ */ t("header", { ...n, className: E("air-sidebar-header", e) }), bn = ({ className: e, ...n }) => /* @__PURE__ */ t("footer", { ...n, className: E("air-sidebar-footer", e) }), gn = ({
  className: e,
  label: n,
  children: i,
  ...r
}) => {
  const s = De(".air-nav-item[aria-current]");
  return /* @__PURE__ */ y("nav", { ...r, className: E("air-nav", e), "aria-label": n, children: [
    /* @__PURE__ */ t("span", { className: "air-indicator", ref: s, "aria-hidden": "true" }),
    /* @__PURE__ */ t("small", { children: n }),
    i
  ] });
}, pn = ({
  active: e,
  icon: n,
  badge: i,
  children: r,
  className: s,
  ...c
}) => /* @__PURE__ */ y(
  "button",
  {
    type: "button",
    ...c,
    className: E("air-nav-item", s),
    "aria-current": e ? "page" : void 0,
    children: [
      n,
      r,
      i != null && /* @__PURE__ */ t("span", { children: i })
    ]
  }
), yn = ({ className: e, ...n }) => /* @__PURE__ */ t("main", { ...n, className: E("air-main", e) }), Nt = ({ className: e, ...n }) => /* @__PURE__ */ t("header", { ...n, className: E("air-page-header", e) }), wn = ({ className: e, ...n }) => /* @__PURE__ */ t("div", { ...n, className: E("air-page-content", e) }), Nn = ({ className: e, ...n }) => /* @__PURE__ */ t("div", { ...n, className: E("air-space", e) }), _n = ({ className: e, ...n }) => /* @__PURE__ */ t("div", { ...n, className: E("air-stack", e) }), kn = ({ className: e, ...n }) => /* @__PURE__ */ t("div", { role: "group", ...n, className: E("air-toolbar", e) }), xn = ({
  className: e,
  heading: n,
  actions: i,
  children: r,
  ...s
}) => /* @__PURE__ */ y("section", { ...s, className: E("air-section", e), children: [
  (n || i) && /* @__PURE__ */ y(Nt, { children: [
    /* @__PURE__ */ t("strong", { children: n }),
    i
  ] }),
  r
] }), Dn = ({ children: e }) => /* @__PURE__ */ t("div", { role: "separator", className: "air-divider", children: e });
function Cn({
  items: e,
  itemKey: n,
  renderItem: i,
  onChange: r,
  label: s,
  disabled: c,
  removable: l
}) {
  const a = Ue(), [f, o] = A();
  function h(u, d) {
    if (c || u === d || d < 0 || d >= e.length) return;
    const b = [...e];
    b.splice(d, 0, ...b.splice(u, 1)), r(b);
  }
  return /* @__PURE__ */ t("ol", { ref: a, className: "air-reorder", "aria-label": s, children: e.map((u, d) => /* @__PURE__ */ y(
    "li",
    {
      "data-drag": f === d,
      onDragOver: (b) => {
        f !== void 0 && b.preventDefault();
      },
      onDrop: (b) => {
        f !== void 0 && (b.preventDefault(), h(f, d), o(void 0));
      },
      children: [
        /* @__PURE__ */ t(
          "span",
          {
            draggable: !c && e.length > 1,
            className: "air-grip",
            "aria-hidden": "true",
            onDragStart: (b) => {
              b.dataTransfer.setData("text/plain", String(d)), o(d);
            },
            onDragEnd: () => o(void 0),
            children: /* @__PURE__ */ t(it, { size: 15 })
          }
        ),
        /* @__PURE__ */ t("div", { children: i(u, d) }),
        /* @__PURE__ */ t(
          ae,
          {
            size: "sm",
            label: "上移第" + (d + 1) + "项",
            disabled: c || !d,
            onClick: () => h(d, d - 1),
            children: /* @__PURE__ */ t(He, { size: 14 })
          }
        ),
        /* @__PURE__ */ t(
          ae,
          {
            size: "sm",
            label: "下移第" + (d + 1) + "项",
            disabled: c || d === e.length - 1,
            onClick: () => h(d, d + 1),
            children: /* @__PURE__ */ t(qe, { size: 14 })
          }
        ),
        l && /* @__PURE__ */ t(
          ae,
          {
            size: "sm",
            label: "移除第" + (d + 1) + "项",
            disabled: c,
            onClick: () => r(e.filter((b, v) => v !== d)),
            children: /* @__PURE__ */ t(te, { size: 14 })
          }
        )
      ]
    },
    n(u)
  )) });
}
const En = ({
  root: e,
  hasMore: n,
  loading: i,
  onLoadMore: r,
  count: s,
  children: c,
  label: l = "显示更多",
  rootMargin: a = "160px"
}) => {
  const f = T(null), o = T(r);
  return F(() => {
    o.current = r;
  }), V(() => {
    if (!n || i || !f.current || typeof IntersectionObserver > "u")
      return;
    const h = new IntersectionObserver(
      (u) => {
        u.some((d) => d.isIntersecting) && (h.disconnect(), o.current());
      },
      { root: e == null ? void 0 : e.current, rootMargin: a }
    );
    return h.observe(f.current), () => h.disconnect();
  }, [e, a, n, i, s]), /* @__PURE__ */ y(ne, { children: [
    c,
    n && /* @__PURE__ */ t("div", { ref: f, className: "air-more", children: /* @__PURE__ */ t(se, { size: "sm", loading: i, onClick: r, children: l }) })
  ] });
};
function ye(e, n) {
  let i = 0, r = e.length - 1;
  for (; i < r; ) {
    const s = i + r + 1 >>> 1;
    e[s] <= n ? i = s : r = s - 1;
  }
  return i;
}
function Sn({
  items: e,
  itemKey: n,
  renderItem: i,
  height: r,
  estimate: s = 44,
  overscan: c = 3,
  scrollToIndex: l,
  label: a
}) {
  const f = T(null), [o, h] = A(0), [u, d] = A(/* @__PURE__ */ new Map()), b = oe(() => e.map(n), [e, n]), v = oe(() => {
    const m = [0];
    for (const w of b)
      m.push(m[m.length - 1] + (u.get(w) ?? s));
    return m;
  }, [b, u, s]), D = Math.max(0, ye(v, o) - c), N = Math.min(e.length, ye(v, o + r) + 1 + c), g = T({ offsets: v, keys: b, index: void 0 });
  return F(() => {
    const m = f.current;
    if (!m) return;
    const w = g.current, _ = l !== void 0 && b[l] !== void 0 ? l : void 0;
    if (_ !== void 0 && _ !== w.index)
      m.scrollTop = v[_];
    else if (w.offsets !== v) {
      const x = ye(w.offsets, m.scrollTop);
      b[x] !== void 0 && b[x] === w.keys[x] && (m.scrollTop += v[x] - w.offsets[x]);
    }
    g.current = { offsets: v, keys: b, index: _ }, h(m.scrollTop);
  }, [l, v, b]), F(() => {
    const m = f.current;
    if (!m) return;
    const w = new ResizeObserver((_) => {
      d((x) => {
        let S = x;
        for (const L of _) {
          const p = b[Number(L.target.dataset.index)], z = L.target.getBoundingClientRect().height;
          z > 0 && z !== x.get(p) && (S === x && (S = new Map(x)), S.set(p, z));
        }
        return S;
      });
    });
    return m.querySelectorAll(":scope > div > [data-index]").forEach((_) => w.observe(_)), () => w.disconnect();
  }, [b, D, N]), /* @__PURE__ */ t(
    "div",
    {
      role: "list",
      className: "air-virtual-list",
      "aria-label": a,
      ref: f,
      style: { height: r, overflow: "auto", overflowAnchor: "none" },
      onScroll: (m) => h(m.currentTarget.scrollTop),
      children: /* @__PURE__ */ t("div", { style: { height: v[e.length], position: "relative" }, children: e.slice(D, N).map((m, w) => {
        const _ = D + w;
        return /* @__PURE__ */ t(
          "div",
          {
            role: "listitem",
            "aria-posinset": _ + 1,
            "aria-setsize": e.length,
            "data-index": _,
            style: {
              position: "absolute",
              top: v[_],
              width: "100%",
              display: "flow-root"
            },
            children: i(m, _)
          },
          b[_]
        );
      }) })
    }
  );
}
export {
  mt as Accordion,
  hn as AppShell,
  Vt as AutoComplete,
  St as Badge,
  se as Button,
  wt as ButtonGroup,
  zt as Card,
  Ae as Checkbox,
  rn as Collapse,
  Ht as CommandPalette,
  ct as ConfirmDialog,
  Kt as ConfirmProvider,
  cn as CopyButton,
  nn as Descriptions,
  ge as Dialog,
  Dn as Divider,
  Zt as Drawer,
  Jt as DropdownMenu,
  de as DropdownPopup,
  Ut as EmptyState,
  Mt as Field,
  dn as FilePicker,
  ae as IconButton,
  pt as Image,
  un as ImagePreview,
  En as InfiniteScroll,
  _e as Input,
  jt as InputNumber,
  an as Kbd,
  Et as LinkButton,
  yn as Main,
  $t as MultiSelect,
  gn as NavGroup,
  pn as NavItem,
  Ot as NoticeBanner,
  wn as PageContent,
  Nt as PageHeader,
  Xt as Popover,
  en as Progress,
  vt as Radio,
  Qt as RadioGroup,
  Cn as ReorderList,
  Rt as SearchInput,
  xn as Section,
  lt as SegmentedControl,
  Pt as Select,
  mn as Sidebar,
  bn as SidebarFooter,
  vn as SidebarHeader,
  sn as Skeleton,
  Gt as Slider,
  Nn as Space,
  ce as Spinner,
  _n as Stack,
  At as StatCard,
  ln as Steps,
  It as Switch,
  on as Table,
  Lt as Tabs,
  tn as Tag,
  Tt as Textarea,
  Wt as ThemeToggle,
  qt as ToastProvider,
  fn as ToggleGroup,
  kn as Toolbar,
  Yt as Tooltip,
  Sn as VirtualList,
  E as cn,
  gt as useClipboard,
  Ft as useConfirm,
  Ct as useTheme,
  Bt as useToast
};
