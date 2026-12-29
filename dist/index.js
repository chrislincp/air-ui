import { jsxs as g, jsx as n, Fragment as j } from "react/jsx-runtime";
import { useState as z, useEffect as B, useCallback as W, useRef as L, useLayoutEffect as V, useId as R, useMemo as X, useContext as he, createContext as fe, Fragment as Ce } from "react";
import { X as Q, EyeOff as De, Eye as Se, Check as ee, ChevronDown as ne, Search as me, AlertCircle as ve, AlertTriangle as pe, CheckCircle2 as ge, Info as be, Sun as xe, Moon as Ee, Monitor as ze, Copy as Me, ChevronLeft as Ae, ChevronRight as Te, GripVertical as Ie, ArrowUp as Le, ArrowDown as $e } from "lucide-react";
import { createPortal as we } from "react-dom";
function D(...e) {
  return e.filter(Boolean).join(" ");
}
function oe() {
  return typeof window > "u" || !window.matchMedia ? "light" : window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}
function ce(e, t, r) {
  if (typeof window > "u") return r;
  try {
    const a = window.localStorage.getItem(e);
    if (a && t.includes(a)) return a;
  } catch {
  }
  return r;
}
const Pe = ["light", "dark", "system"], Ke = ["blue", "indigo", "emerald", "amber", "rose"];
function Ze(e = {}) {
  var m;
  const {
    storageKey: t = "air_ui_theme",
    accentStorageKey: r = "air_ui_accent",
    defaultMode: a = "system",
    defaultAccent: l = "blue"
  } = e, [i, s] = z(
    () => ce(t, Pe, a)
  ), [c, u] = z(
    () => ce(r, Ke, l)
  ), [h, p] = z(oe), d = i === "system" ? h : i;
  B(() => {
    if (typeof window > "u" || !window.matchMedia) return;
    const f = window.matchMedia("(prefers-color-scheme: dark)"), o = (_) => p(_.matches ? "dark" : "light");
    return p(f.matches ? "dark" : "light"), f.addEventListener("change", o), () => f.removeEventListener("change", o);
  }, []);
  const b = (m = e.themeColor) == null ? void 0 : m[d];
  B(() => {
    const f = document.documentElement;
    f.setAttribute("data-theme", d), f.style.colorScheme = d;
    const o = document.querySelector('meta[name="theme-color"]');
    o && b && (o.content = b);
    try {
      window.localStorage.setItem(t, i);
    } catch {
    }
  }, [i, d, t, b]), B(() => {
    const f = document.documentElement;
    c === "blue" ? f.removeAttribute("data-accent") : f.setAttribute("data-accent", c);
    try {
      window.localStorage.setItem(r, c);
    } catch {
    }
  }, [c, r]);
  const y = W((f) => s(f), []), S = W((f) => u(f), []), w = W(() => {
    s((f) => (f === "system" ? oe() : f) === "dark" ? "light" : "dark");
  }, []);
  return {
    mode: i,
    resolvedTheme: d,
    accent: c,
    setMode: y,
    setAccent: S,
    toggleTheme: w
  };
}
function Y({
  variant: e = "secondary",
  size: t = "md",
  loading: r = !1,
  leftIcon: a,
  rightIcon: l,
  disabled: i,
  className: s,
  children: c,
  type: u = "button",
  ...h
}) {
  return /* @__PURE__ */ g(
    "button",
    {
      type: u,
      disabled: i || r,
      className: D("air-btn", `air-btn--${e}`, `air-btn--${t}`, s),
      ...h,
      children: [
        r ? /* @__PURE__ */ n("span", { className: "air-spinner", "aria-hidden": "true" }) : a,
        c,
        !r && l
      ]
    }
  );
}
function G({
  label: e,
  variant: t = "ghost",
  size: r = "md",
  className: a,
  type: l = "button",
  children: i,
  ...s
}) {
  return /* @__PURE__ */ n(
    "button",
    {
      type: l,
      "aria-label": e,
      title: s.title ?? e,
      className: D(
        "air-btn",
        "air-btn--icon",
        `air-btn--${t}`,
        `air-btn--${r}`,
        a
      ),
      ...s,
      children: i
    }
  );
}
function et({
  tone: e = "neutral",
  size: t = "sm",
  dot: r = !1,
  className: a,
  children: l,
  ...i
}) {
  return /* @__PURE__ */ g(
    "span",
    {
      className: D(
        "air-badge",
        `air-badge--${e}`,
        t === "md" && "air-badge--md",
        a
      ),
      ...i,
      children: [
        r && /* @__PURE__ */ n("span", { className: "air-badge__dot", "aria-hidden": "true" }),
        l
      ]
    }
  );
}
function tt({
  variant: e = "default",
  title: t,
  description: r,
  extra: a,
  footer: l,
  noPadding: i = !1,
  className: s,
  children: c,
  ...u
}) {
  const h = t !== void 0 || r !== void 0 || a !== void 0;
  return /* @__PURE__ */ g(
    "div",
    {
      className: D(
        "air-card",
        e === "recessed" && "air-card--recessed",
        e === "interactive" && "air-card--interactive",
        s
      ),
      ...u,
      children: [
        h && /* @__PURE__ */ g("div", { className: "air-card__header", children: [
          /* @__PURE__ */ g("div", { children: [
            t !== void 0 && /* @__PURE__ */ n("h3", { className: "air-card__title", children: t }),
            r !== void 0 && /* @__PURE__ */ n("p", { className: "air-card__desc", children: r })
          ] }),
          a
        ] }),
        /* @__PURE__ */ n("div", { className: i ? void 0 : "air-card__body", children: c }),
        l !== void 0 && /* @__PURE__ */ n("div", { className: "air-card__footer", children: l })
      ]
    }
  );
}
function nt({ label: e, value: t, hint: r, extra: a, className: l }) {
  return /* @__PURE__ */ g("div", { className: D("air-stat", l), children: [
    /* @__PURE__ */ g("div", { className: "air-stat__top", children: [
      /* @__PURE__ */ n("span", { children: e }),
      a
    ] }),
    /* @__PURE__ */ n("div", { className: "air-stat__value", children: t }),
    r !== void 0 && /* @__PURE__ */ n("div", { className: "air-stat__hint", children: r })
  ] });
}
function rt({ label: e, hint: t, error: r, required: a, htmlFor: l, className: i, children: s }) {
  return /* @__PURE__ */ g("div", { className: D("air-field", i), children: [
    e !== void 0 && /* @__PURE__ */ g("label", { className: "air-field__label", htmlFor: l, children: [
      e,
      a && /* @__PURE__ */ n("span", { className: "air-field__req", children: "*" })
    ] }),
    s,
    r ? /* @__PURE__ */ n("span", { className: "air-field__error", role: "alert", children: r }) : t && /* @__PURE__ */ n("span", { className: "air-field__hint", children: t })
  ] });
}
function re({
  size: e = "md",
  invalid: t = !1,
  onClear: r,
  showPasswordToggle: a,
  type: l,
  leftSlot: i,
  rightSlot: s,
  disabled: c,
  className: u,
  containerClassName: h,
  ...p
}) {
  const [d, b] = z(!1), y = l === "password" && a, S = r && !c && !p.readOnly && p.value != null && p.value !== "";
  return /* @__PURE__ */ g(
    "div",
    {
      className: D(
        "air-input-wrap",
        t && "air-input-wrap--invalid",
        c && "air-input-wrap--disabled",
        h
      ),
      children: [
        i && /* @__PURE__ */ n("span", { className: "air-input__addon", children: i }),
        /* @__PURE__ */ n(
          "input",
          {
            type: y && d ? "text" : l,
            disabled: c,
            "aria-invalid": t || void 0,
            className: D("air-input", e === "sm" && "air-input--sm", u),
            ...p
          }
        ),
        S && /* @__PURE__ */ n(
          "button",
          {
            className: "air-inline-action",
            type: "button",
            "aria-label": "清空",
            onMouseDown: (w) => w.preventDefault(),
            onClick: r,
            children: /* @__PURE__ */ n(Q, { size: 14 })
          }
        ),
        y && /* @__PURE__ */ n(
          "button",
          {
            className: "air-inline-action",
            type: "button",
            disabled: c,
            "aria-label": d ? "隐藏密码" : "显示密码",
            onClick: () => b(!d),
            children: d ? /* @__PURE__ */ n(De, { size: 15 }) : /* @__PURE__ */ n(Se, { size: 15 })
          }
        ),
        s && /* @__PURE__ */ n("span", { className: "air-input__addon air-input__addon--right", children: s })
      ]
    }
  );
}
function at({ invalid: e = !1, className: t, ...r }) {
  return /* @__PURE__ */ n(
    "textarea",
    {
      "aria-invalid": e || void 0,
      className: D("air-textarea", e && "air-textarea--invalid", t),
      ...r
    }
  );
}
function it({ checked: e, onChange: t, label: r, disabled: a = !1, className: l }) {
  const i = /* @__PURE__ */ n(
    "button",
    {
      type: "button",
      role: "switch",
      "aria-checked": e,
      disabled: a,
      onClick: () => !a && t(!e),
      className: D("air-switch", e && "air-switch--checked", !r && l),
      children: /* @__PURE__ */ n("span", { className: "air-switch__thumb" })
    }
  );
  return r ? /* @__PURE__ */ g("label", { className: D("air-toggle-label", a && "air-toggle-label--disabled", l), children: [
    i,
    /* @__PURE__ */ n("span", { children: r })
  ] }) : i;
}
function lt({
  indeterminate: e = !1,
  checked: t,
  onChange: r,
  label: a,
  disabled: l = !1,
  className: i
}) {
  return /* @__PURE__ */ g("label", { className: D("air-toggle-label", l && "air-toggle-label--disabled", i), children: [
    /* @__PURE__ */ g("span", { className: D("air-checkbox", (t || e) && "air-checkbox--checked"), children: [
      /* @__PURE__ */ n(
        "input",
        {
          type: "checkbox",
          ref: (s) => {
            s && (s.indeterminate = e);
          },
          checked: t,
          disabled: l,
          onChange: (s) => r(s.target.checked)
        }
      ),
      e ? "−" : t && /* @__PURE__ */ n(ee, { size: 12, strokeWidth: 3 })
    ] }),
    a !== void 0 && /* @__PURE__ */ n("span", { children: a })
  ] });
}
function Fe({
  value: e,
  options: t,
  onChange: r,
  size: a = "md",
  className: l,
  ariaLabel: i
}) {
  return /* @__PURE__ */ n(
    "div",
    {
      role: "group",
      "aria-label": i,
      className: D("air-segmented", a === "sm" && "air-segmented--sm", l),
      children: t.map((s) => {
        const c = s.value === e;
        return /* @__PURE__ */ g(
          "button",
          {
            type: "button",
            "aria-pressed": c,
            disabled: s.disabled,
            onClick: () => r(s.value),
            className: D("air-segmented__item", c && "air-segmented__item--active"),
            children: [
              s.icon,
              /* @__PURE__ */ n("span", { children: s.label })
            ]
          },
          s.value
        );
      })
    }
  );
}
function st({
  value: e,
  items: t,
  onChange: r,
  className: a,
  ariaLabel: l
}) {
  return /* @__PURE__ */ n("div", { role: "tablist", "aria-label": l, className: D("air-tabs", a), children: t.map((i, s) => {
    const c = i.value === e;
    return /* @__PURE__ */ g(
      "button",
      {
        type: "button",
        role: "tab",
        "aria-selected": c,
        tabIndex: c ? 0 : -1,
        onKeyDown: (u) => {
          var d, b;
          const p = {
            Home: 0,
            End: t.length - 1,
            ArrowLeft: (s + t.length - 1) % t.length,
            ArrowRight: (s + 1) % t.length
          }[u.key];
          p !== void 0 && (u.preventDefault(), r(t[p].value), (b = (d = u.currentTarget.parentElement) == null ? void 0 : d.querySelectorAll("button")[p]) == null || b.focus());
        },
        onClick: () => r(i.value),
        className: D("air-tabs__item", c && "air-tabs__item--active"),
        children: [
          i.icon,
          /* @__PURE__ */ n("span", { children: i.label }),
          i.badge
        ]
      },
      i.value
    );
  }) });
}
function J({
  open: e,
  anchor: t,
  id: r,
  activeId: a,
  label: l,
  role: i = "listbox",
  width: s,
  maxHeight: c = 280,
  className: u,
  onDismiss: h,
  children: p
}) {
  var S;
  const d = L(null), b = L(h), y = L(null);
  return V(() => {
    var w;
    b.current = h, e && ((w = y.current) == null || w.call(y));
  }), V(() => {
    const w = t.current, m = d.current;
    if (!e || !w || !m) return;
    const f = window.visualViewport, o = 8, _ = 5;
    function x() {
      if (!w || !m) return;
      const N = w.getBoundingClientRect(), K = (f == null ? void 0 : f.offsetLeft) ?? 0, F = (f == null ? void 0 : f.offsetTop) ?? 0, M = (f == null ? void 0 : f.width) ?? document.documentElement.clientWidth, q = (f == null ? void 0 : f.height) ?? document.documentElement.clientHeight, U = F + q;
      if (!N.width || N.bottom <= F || N.top >= U) {
        b.current();
        return;
      }
      const H = Math.min(
        s ?? Math.max(N.width, 200),
        Math.max(0, M - o * 2)
      );
      m.style.width = `${H}px`, m.style.left = `${Math.max(
        K + o,
        Math.min(N.left, K + M - o - H)
      )}px`;
      const C = Math.max(0, U - o - N.bottom - _), v = Math.max(0, N.top - _ - F - o), E = c, I = C < Math.min(m.scrollHeight + 4, E) && v > C;
      m.style.maxHeight = `${Math.min(E, I ? v : C)}px`, m.style.top = `${I ? N.top - _ - m.offsetHeight : N.bottom + _}px`;
    }
    function A(N) {
      N.target instanceof Node && (m != null && m.contains(N.target)) || x();
    }
    function T(N) {
      const K = N.composedPath();
      w && m && !K.includes(w) && !K.includes(m) && b.current();
    }
    y.current = x, x();
    function $(N) {
      N.key !== "Escape" || N.isComposing || N.defaultPrevented || (N.preventDefault(), N.stopPropagation(), b.current(), i !== "tooltip" && (w == null || w.focus({ preventScroll: !0 })));
    }
    (i === "dialog" || i === "menu") && (m.querySelector("button:not(:disabled), input:not(:disabled), a[href]") ?? m).focus({ preventScroll: !0 }), document.addEventListener("keydown", $);
    const k = new ResizeObserver(x);
    return k.observe(w), k.observe(m), document.addEventListener("pointerdown", T, !0), document.addEventListener("focusin", T, !0), window.addEventListener("scroll", A, !0), window.addEventListener("resize", x), f == null || f.addEventListener("resize", x), f == null || f.addEventListener("scroll", x), () => {
      document.removeEventListener("keydown", $), y.current = null, k.disconnect(), document.removeEventListener("pointerdown", T, !0), document.removeEventListener("focusin", T, !0), window.removeEventListener("scroll", A, !0), window.removeEventListener("resize", x), f == null || f.removeEventListener("resize", x), f == null || f.removeEventListener("scroll", x);
    };
  }, [e, t, i, s, c]), V(() => {
    const w = d.current;
    if (!e || !w || !a) return;
    const m = document.getElementById(a);
    !m || !w.contains(m) || m.scrollIntoView({ block: "nearest" });
  }, [e, a]), e ? we(
    /* @__PURE__ */ n(
      "div",
      {
        ref: d,
        className: D("air-dropdown", u),
        role: i,
        tabIndex: i === "dialog" || i === "menu" ? -1 : void 0,
        id: r,
        "aria-label": l,
        onMouseDown: (w) => {
          i === "listbox" && !(w.target instanceof HTMLInputElement) && w.preventDefault();
        },
        children: p
      }
    ),
    ((S = t.current) == null ? void 0 : S.closest("dialog[open]")) ?? document.body
  ) : null;
}
function ae(e) {
  return e.normalize("NFKC").toLowerCase().trim();
}
function ie(e, t) {
  if (t.length === 0) return !0;
  const r = [e.label, e.hint ?? "", ...e.keywords ?? []].map(ae).join(" ");
  return t.every((a) => r.includes(a));
}
function ye({ itemCount: e, children: t }) {
  const r = L(null), [a, l] = z(!1), [i, s] = z(!1), c = W(() => {
    const u = r.current;
    u && (l(u.scrollTop > 2), s(u.scrollTop + u.clientHeight < u.scrollHeight - 2));
  }, []);
  return B(() => {
    c();
    const u = r.current;
    if (!u) return;
    const h = new ResizeObserver(c);
    return h.observe(u), () => h.disconnect();
  }, [e, c]), /* @__PURE__ */ n(
    "div",
    {
      className: "air-dropdown__list-wrap",
      "data-scroll-top": a ? "true" : void 0,
      "data-scroll-bottom": i ? "true" : void 0,
      children: /* @__PURE__ */ n("div", { ref: r, className: "air-dropdown__list", onScroll: c, children: t })
    }
  );
}
function ot({
  label: e = "选择项",
  value: t,
  options: r,
  onChange: a,
  placeholder: l = "请选择…",
  "aria-describedby": i,
  filterOption: s,
  searchable: c = !1,
  searchPlaceholder: u = "搜索关键词…",
  emptyText: h = "没有匹配的选项",
  disabled: p = !1,
  className: d
}) {
  const b = R(), y = L({ text: "", time: 0 }), S = L(null), [w, m] = z(!1), [f, o] = z(-1), [_, x] = z(""), A = r.findIndex((v) => v.value === t), T = A >= 0 ? r[A] : void 0, $ = p || r.length === 0, k = w && !$, N = X(() => {
    const v = c ? ae(_).split(/\s+/).filter(Boolean) : [];
    return v.length === 0 ? r : r.filter((E) => s ? s(E, _) : ie(E, v));
  }, [r, _, c, s]), K = k && N[f] ? `${b}-${f}` : void 0, F = r.length > 8;
  function M() {
    y.current = { text: "", time: 0 }, m(!1), o(-1), x("");
  }
  function q(v = Math.max(0, A)) {
    $ || (x(""), o(v), m(!0));
  }
  function U(v) {
    var E;
    !v || v.disabled || (M(), (E = S.current) == null || E.focus({ preventScroll: !0 }), v.value !== t && a(v.value));
  }
  function H(v) {
    if ($ || v.nativeEvent.isComposing) return;
    if (v.key === "Escape" && k)
      v.preventDefault(), M();
    else if (v.key === "Enter" || v.key === " ")
      v.preventDefault(), k ? U(N[f]) : q();
    else if (v.key === "ArrowDown" || v.key === "ArrowUp") {
      if (v.preventDefault(), !k)
        q(
          A < 0 && v.key === "ArrowUp" ? r.length - 1 : Math.max(0, A)
        );
      else if (N.length > 0) {
        const O = v.key === "ArrowDown" ? 1 : -1;
        o((Z) => Math.min(N.length - 1, Math.max(0, Z + O)));
      }
    } else if (v.key === "Home" || v.key === "End") {
      v.preventDefault();
      const O = v.key === "Home" ? 0 : N.length - 1;
      k ? o(O) : q(O);
    }
    if (v.defaultPrevented || v.key.length !== 1 || v.altKey || v.ctrlKey || v.metaKey) return;
    const E = performance.now(), I = v.key.normalize("NFKC").toLowerCase(), P = E - y.current.time < 700 ? y.current.text : "", le = P !== "" && [...P].every((O) => O === I), se = le ? I : P + I, ke = (k ? f : A) + (P && !le ? 0 : 1);
    y.current = { text: se, time: E };
    for (let O = 0; O < r.length; O++) {
      const Z = (ke + O + r.length) % r.length;
      if (!r[Z].disabled && r[Z].label.normalize("NFKC").toLowerCase().startsWith(se)) {
        v.preventDefault(), q(Z);
        break;
      }
    }
  }
  function C(v) {
    var E;
    if (!v.nativeEvent.isComposing)
      if (v.key === "Escape")
        v.preventDefault(), M(), (E = S.current) == null || E.focus({ preventScroll: !0 });
      else if (v.key === "ArrowDown" || v.key === "ArrowUp") {
        if (v.preventDefault(), !N.length) return;
        const I = v.key === "ArrowDown" ? 1 : -1;
        o(
          (P) => P < 0 ? 0 : Math.min(N.length - 1, Math.max(0, P + I))
        );
      } else v.key === "Enter" && N.length > 0 && (v.preventDefault(), U(N[f >= 0 ? f : 0]));
  }
  return /* @__PURE__ */ g(j, { children: [
    /* @__PURE__ */ g(
      "button",
      {
        "aria-describedby": i,
        "aria-haspopup": "listbox",
        "data-value": String(t ?? ""),
        ref: S,
        type: "button",
        role: "combobox",
        "aria-label": e,
        "aria-expanded": k,
        "aria-controls": k ? b : void 0,
        "aria-activedescendant": K,
        disabled: $,
        className: D("air-select-trigger", d),
        onClick: () => k ? M() : q(),
        onKeyDown: H,
        children: [
          /* @__PURE__ */ n("span", { className: T ? void 0 : "air-select-trigger__placeholder", children: T ? T.label : l }),
          /* @__PURE__ */ n(ne, { size: 15, className: "air-select-trigger__caret" })
        ]
      }
    ),
    /* @__PURE__ */ g(
      J,
      {
        open: k,
        anchor: S,
        id: b,
        activeId: K,
        label: e,
        onDismiss: M,
        children: [
          c && /* @__PURE__ */ n("div", { className: "air-dropdown__search", children: /* @__PURE__ */ n(
            "input",
            {
              type: "search",
              "aria-label": "筛选" + e,
              autoFocus: !0,
              value: _,
              placeholder: u,
              onChange: (v) => {
                x(v.target.value), o(0);
              },
              onKeyDown: C
            }
          ) }),
          /* @__PURE__ */ n(ye, { itemCount: N.length, children: N.length === 0 ? /* @__PURE__ */ n("div", { className: "air-dropdown__empty", children: h }) : N.map((v, E) => {
            const I = v.value === t;
            return /* @__PURE__ */ g(
              "button",
              {
                id: `${b}-${E}`,
                type: "button",
                role: "option",
                tabIndex: -1,
                "data-value": String(v.value),
                disabled: v.disabled,
                "aria-selected": I,
                "data-active": E === f ? "true" : void 0,
                className: D(
                  "air-dropdown__option",
                  I && "air-dropdown__option--selected"
                ),
                onMouseEnter: () => o(E),
                onMouseDown: (P) => {
                  P.button === 0 && (P.preventDefault(), U(v));
                },
                onClick: (P) => {
                  P.detail === 0 && U(v);
                },
                children: [
                  /* @__PURE__ */ g("span", { className: "air-dropdown__option-main", children: [
                    I && /* @__PURE__ */ n(ee, { size: 14, style: { flex: "none" } }),
                    /* @__PURE__ */ n("span", { className: "air-dropdown__option-label", children: v.label })
                  ] }),
                  v.hint && /* @__PURE__ */ n("span", { className: "air-dropdown__option-hint", children: v.hint })
                ]
              },
              String(v.value)
            );
          }) }),
          F && /* @__PURE__ */ g("div", { className: "air-dropdown__footer", children: [
            /* @__PURE__ */ n("span", { children: _.trim() ? `匹配 ${N.length} / ${r.length} 项` : `共 ${r.length} 项` }),
            /* @__PURE__ */ n("span", { children: "↑↓ 切换 · Enter 确认" })
          ] })
        ]
      }
    )
  ] });
}
function ct({
  label: e = "多选项",
  values: t,
  options: r,
  onChange: a,
  placeholder: l = "搜索并选择多项…",
  searchPlaceholder: i = "输入名称筛选…",
  emptyText: s = "没有匹配的选项",
  max: c,
  maxVisible: u,
  selectedFirst: h,
  renderTag: p,
  disabled: d = !1,
  className: b
}) {
  const y = R(), S = L(null), [w, m] = z(!1), [f, o] = z(""), [_, x] = z(-1), A = X(() => new Map(r.map((C) => [C.value, C])), [r]), T = X(() => new Set(t), [t]), [$, k] = z(/* @__PURE__ */ new Set());
  function N() {
    d || (w || k(T), o(""), x(-1), m(!w));
  }
  const K = c !== void 0 && t.length >= c, F = X(() => {
    const C = ae(f).split(/\s+/).filter(Boolean);
    return C.length ? r.filter((v) => ie(v, C)) : h ? [...r].sort((v, E) => Number($.has(E.value)) - Number($.has(v.value))) : r;
  }, [r, f, h, $]), M = F.slice(0, u), q = w && M[_] ? `${y}-${_}` : void 0, U = r.length > 8 || c !== void 0 || F.length > M.length;
  function H(C) {
    var v;
    d || (v = A.get(C)) != null && v.disabled || (T.has(C) ? a(t.filter((E) => E !== C)) : K || a([...t, C]));
  }
  return /* @__PURE__ */ g(j, { children: [
    /* @__PURE__ */ g(
      "div",
      {
        ref: S,
        role: "combobox",
        tabIndex: d ? -1 : 0,
        "aria-label": e,
        "aria-disabled": d,
        "aria-expanded": w && !d,
        "aria-controls": w ? y : void 0,
        "aria-activedescendant": q,
        className: D("air-select-trigger", b),
        onClick: N,
        onKeyDown: (C) => {
          d || C.target !== C.currentTarget || (C.key === "Enter" || C.key === " " ? (C.preventDefault(), N()) : C.key === "Escape" && m(!1));
        },
        children: [
          /* @__PURE__ */ n("div", { className: "air-multi-tags", children: t.length === 0 ? /* @__PURE__ */ n("span", { className: "air-select-trigger__placeholder", children: l }) : t.map((C) => {
            const v = A.get(C);
            return /* @__PURE__ */ g("span", { className: "air-multi-tag", children: [
              /* @__PURE__ */ n("span", { children: p ? p(C, v) : (v == null ? void 0 : v.label) ?? String(C) }),
              /* @__PURE__ */ n(
                "button",
                {
                  type: "button",
                  className: "air-multi-tag__remove",
                  disabled: d || (v == null ? void 0 : v.disabled),
                  "aria-label": `移除 ${(v == null ? void 0 : v.label) ?? String(C)}`,
                  onClick: (E) => {
                    E.stopPropagation(), H(C);
                  },
                  children: /* @__PURE__ */ n(Q, { size: 12 })
                }
              )
            ] }, String(C));
          }) }),
          t.length > 0 && !d && /* @__PURE__ */ n(
            "button",
            {
              type: "button",
              className: "air-multi-tag__remove",
              "aria-label": "清空全部",
              onClick: (C) => {
                C.stopPropagation(), a(t.filter((v) => {
                  var E;
                  return (E = A.get(v)) == null ? void 0 : E.disabled;
                }));
              },
              children: /* @__PURE__ */ n(Q, { size: 14 })
            }
          ),
          /* @__PURE__ */ n(ne, { size: 15, className: "air-select-trigger__caret" })
        ]
      }
    ),
    /* @__PURE__ */ g(
      J,
      {
        open: w && !d,
        anchor: S,
        id: y,
        activeId: q,
        label: e,
        onDismiss: () => {
          m(!1), o(""), x(-1);
        },
        children: [
          /* @__PURE__ */ n("div", { className: "air-dropdown__search", children: /* @__PURE__ */ n(
            "input",
            {
              autoFocus: !0,
              "aria-label": "筛选" + e,
              value: f,
              placeholder: c !== void 0 ? `${i}（已选 ${t.length}/${c}）` : i,
              onChange: (C) => {
                o(C.target.value), x(0);
              },
              onKeyDown: (C) => {
                var v;
                if (!C.nativeEvent.isComposing) {
                  if (C.key === "Backspace" && !f && t.length) {
                    H(t[t.length - 1]);
                    return;
                  }
                  if (C.key === "Escape")
                    C.preventDefault(), m(!1), (v = S.current) == null || v.focus();
                  else if (C.key === "ArrowDown" || C.key === "ArrowUp") {
                    if (C.preventDefault(), !M.length) return;
                    const E = C.key === "ArrowDown" ? 1 : -1;
                    x(
                      (I) => I < 0 ? 0 : Math.min(M.length - 1, Math.max(0, I + E))
                    );
                  } else if (C.key === "Enter" && M[_]) {
                    C.preventDefault();
                    const E = M[_], I = T.has(E.value);
                    !E.disabled && (I || !K) && H(E.value);
                  }
                }
              }
            }
          ) }),
          /* @__PURE__ */ n(ye, { itemCount: M.length, children: M.length === 0 ? /* @__PURE__ */ n("div", { className: "air-dropdown__empty", children: s }) : M.map((C, v) => {
            const E = T.has(C.value), I = C.disabled || !E && K;
            return /* @__PURE__ */ g(
              "button",
              {
                id: `${y}-${v}`,
                type: "button",
                role: "option",
                tabIndex: -1,
                "data-value": String(C.value),
                disabled: I,
                "aria-selected": E,
                "data-active": v === _ ? "true" : void 0,
                className: D(
                  "air-dropdown__option",
                  E && "air-dropdown__option--selected"
                ),
                onMouseEnter: () => x(v),
                onClick: (P) => {
                  P.detail === 0 && !I && H(C.value);
                },
                onMouseDown: (P) => {
                  P.button !== 0 || I || (P.preventDefault(), H(C.value));
                },
                children: [
                  /* @__PURE__ */ g("span", { className: "air-dropdown__option-main", children: [
                    E && /* @__PURE__ */ n(ee, { size: 14, style: { flex: "none" } }),
                    /* @__PURE__ */ n("span", { className: "air-dropdown__option-label", children: C.label })
                  ] }),
                  C.hint && /* @__PURE__ */ n("span", { className: "air-dropdown__option-hint", children: C.hint })
                ]
              },
              String(C.value)
            );
          }) }),
          U && /* @__PURE__ */ g("div", { className: "air-dropdown__footer", children: [
            /* @__PURE__ */ n("span", { children: F.length > M.length ? `显示前 ${M.length} / ${F.length} 项` : `共 ${F.length} 项` }),
            /* @__PURE__ */ n("span", { children: c !== void 0 ? `已选 ${t.length} / ${c}` : `已选 ${t.length} 项` })
          ] })
        ]
      }
    )
  ] });
}
function de(e) {
  if (e.target !== e.currentTarget) return !1;
  const { left: t, top: r, right: a, bottom: l } = e.currentTarget.getBoundingClientRect();
  return e.clientX < t || e.clientX >= a || e.clientY < r || e.clientY >= l;
}
function te({
  open: e,
  onClose: t,
  title: r,
  description: a,
  footer: l,
  size: i = "md",
  header: s,
  width: c,
  ariaLabel: u,
  initialFocus: h,
  dismissible: p = !0,
  hideCloseButton: d = !1,
  closeOnBackdrop: b = !0,
  className: y,
  children: S
}) {
  const w = R(), m = L(null), f = L(!1);
  return V(() => {
    const o = m.current;
    return () => {
      o != null && o.open && o.close();
    };
  }, []), B(() => {
    var _;
    const o = m.current;
    o && (e ? o.open || (o.showModal(), h && ((_ = o.querySelector(h)) == null || _.focus())) : o.open && o.close());
  }, [e, h]), /* @__PURE__ */ g(
    "dialog",
    {
      ref: m,
      "aria-label": u,
      style: { width: c },
      "aria-labelledby": r && s === void 0 ? w : void 0,
      className: D(
        "air-dialog",
        i === "sm" && "air-dialog--sm",
        i === "lg" && "air-dialog--lg",
        y
      ),
      onCancel: (o) => {
        o.preventDefault(), p && t();
      },
      onPointerDownCapture: (o) => {
        f.current = b && o.button === 0 && de(o);
      },
      onClick: (o) => {
        b && f.current && de(o) && p && t();
      },
      children: [
        (s !== void 0 || r !== void 0 || !d) && /* @__PURE__ */ g("div", { className: "air-dialog__header", children: [
          s ?? /* @__PURE__ */ g("div", { children: [
            r !== void 0 && /* @__PURE__ */ n("h3", { id: w, className: "air-dialog__title", children: r }),
            a !== void 0 && /* @__PURE__ */ n("p", { className: "air-dialog__desc", children: a })
          ] }),
          !d && /* @__PURE__ */ n(
            G,
            {
              disabled: !p,
              label: "关闭弹窗",
              size: "sm",
              variant: "ghost",
              onClick: t,
              children: /* @__PURE__ */ n(Q, { size: 16 })
            }
          )
        ] }),
        /* @__PURE__ */ n("div", { className: "air-dialog__body", children: S }),
        l !== void 0 && /* @__PURE__ */ n("div", { className: "air-dialog__footer", children: l })
      ]
    }
  );
}
function Be({
  open: e,
  title: t,
  message: r,
  details: a,
  confirmLabel: l = "确认继续",
  cancelLabel: i = "取消",
  danger: s = !1,
  loading: c = !1,
  onConfirm: u,
  onCancel: h
}) {
  return /* @__PURE__ */ g(
    te,
    {
      open: e,
      onClose: h,
      initialFocus: "[data-cancel]",
      dismissible: !c,
      title: t,
      size: "sm",
      footer: /* @__PURE__ */ g(j, { children: [
        /* @__PURE__ */ n(Y, { "data-cancel": !0, variant: "secondary", onClick: h, disabled: c, children: i }),
        /* @__PURE__ */ n(Y, { variant: s ? "danger" : "primary", onClick: u, loading: c, children: l })
      ] }),
      children: [
        /* @__PURE__ */ n("div", { style: { fontSize: "var(--air-text-base)", color: "var(--air-muted)", lineHeight: 1.6 }, children: r }),
        a && a.length > 0 && /* @__PURE__ */ n("ul", { className: "air-confirm-details", children: a.map((p, d) => /* @__PURE__ */ n("li", { children: p }, d)) })
      ]
    }
  );
}
const Ne = fe(null), dt = ({ children: e }) => {
  const [t, r] = z(), a = L(void 0), l = W((s) => {
    var c;
    (c = a.current) == null || c.call(a, s), a.current = void 0, r(void 0);
  }, []), i = W(
    (s) => new Promise((c) => {
      var u;
      (u = a.current) == null || u.call(a, !1), a.current = c, r(s);
    }),
    []
  );
  return B(() => {
    const s = () => l(!1);
    return window.addEventListener("popstate", s), () => {
      var c;
      window.removeEventListener("popstate", s), (c = a.current) == null || c.call(a, !1);
    };
  }, [l]), /* @__PURE__ */ g(Ne.Provider, { value: i, children: [
    e,
    t && /* @__PURE__ */ n(
      Be,
      {
        ...t,
        open: !0,
        onCancel: () => l(!1),
        onConfirm: () => l(!0)
      }
    )
  ] });
}, ut = () => {
  const e = he(Ne);
  if (!e) throw new Error("useConfirm requires ConfirmProvider");
  return e;
};
function ht({
  open: e,
  commands: t = [],
  getResults: r,
  placeholder: a = "搜索页面、命令或切换主题…",
  className: l,
  searchLabel: i = a,
  emptyText: s = "没有匹配的命令",
  footer: c,
  onClose: u
}) {
  const h = R(), p = L(null), [d, b] = z(""), [y, S] = z(0), w = X(() => {
    if (!e) return [];
    if (r) return r(d, t);
    const o = d.trim().toLowerCase();
    return o ? t.filter(
      (_) => [_.label, _.group, _.hint, ..._.keywords ?? []].join(" ").toLowerCase().includes(o)
    ) : t;
  }, [e, t, d, r]), m = w[y] && !w[y].disabled ? y : w.findIndex((o) => !o.disabled);
  B(() => {
    e || (b(""), S(0));
  }, [e]), B(() => {
    var o, _;
    (_ = (o = p.current) == null ? void 0 : o.querySelector('[data-active="true"]')) == null || _.scrollIntoView({ block: "nearest" });
  }, [m, w.length]);
  const f = (o) => {
    !o || o.disabled || (u(), o.action());
  };
  return /* @__PURE__ */ g(
    te,
    {
      open: e,
      ariaLabel: "快速命令面板",
      initialFocus: "input",
      onClose: u,
      hideCloseButton: !0,
      className: D("air-cmd-dialog", l),
      footer: c,
      children: [
        /* @__PURE__ */ g("div", { className: "air-cmd__bar", children: [
          /* @__PURE__ */ n(me, { size: 16, style: { color: "var(--air-subtle)", flex: "none" } }),
          /* @__PURE__ */ n(
            "input",
            {
              type: "search",
              "aria-label": i,
              "aria-controls": h,
              "aria-activedescendant": m < 0 ? void 0 : h + "-" + m,
              className: "air-cmd__input",
              placeholder: a,
              value: d,
              onChange: (o) => {
                b(o.target.value), S(0);
              },
              onKeyDown: (o) => {
                if (!(o.nativeEvent.isComposing || m < 0)) {
                  if (o.key === "Enter")
                    o.preventDefault(), f(w[m]);
                  else if (o.key === "ArrowDown" || o.key === "ArrowUp") {
                    o.preventDefault();
                    const _ = o.key === "ArrowDown" ? 1 : -1;
                    let x = m;
                    do
                      x = (x + _ + w.length) % w.length;
                    while (w[x].disabled);
                    S(x);
                  }
                }
              }
            }
          ),
          /* @__PURE__ */ n("kbd", { className: "air-kbd", children: "Esc" })
        ] }),
        /* @__PURE__ */ g(
          "div",
          {
            className: "air-cmd__list",
            id: h,
            ref: p,
            role: "listbox",
            "aria-label": "快捷指令列表",
            children: [
              !w.length && /* @__PURE__ */ n("div", { className: "air-dropdown__empty", children: s }),
              w.map((o, _) => {
                var x;
                return /* @__PURE__ */ g(Ce, { children: [
                  o.group && o.group !== ((x = w[_ - 1]) == null ? void 0 : x.group) && /* @__PURE__ */ n("div", { className: "air-cmd__group", children: o.group }),
                  /* @__PURE__ */ g(
                    "button",
                    {
                      type: "button",
                      id: h + "-" + _,
                      role: "option",
                      tabIndex: -1,
                      disabled: o.disabled,
                      "aria-selected": _ === m,
                      "data-active": _ === m,
                      className: "air-cmd__item",
                      onMouseEnter: () => {
                        o.disabled || S(_);
                      },
                      onClick: () => f(o),
                      children: [
                        /* @__PURE__ */ g("span", { className: "air-cmd__item-left", children: [
                          o.icon,
                          /* @__PURE__ */ n("span", { children: o.label })
                        ] }),
                        o.hint && /* @__PURE__ */ n("span", { className: "air-cmd__hint", children: o.hint })
                      ]
                    }
                  )
                ] }, o.id);
              })
            ]
          }
        )
      ]
    }
  );
}
const _e = fe(null), qe = {
  info: { icon: /* @__PURE__ */ n(be, { size: 16 }), color: "var(--air-accent)" },
  success: { icon: /* @__PURE__ */ n(ge, { size: 16 }), color: "var(--air-success)" },
  warning: { icon: /* @__PURE__ */ n(pe, { size: 16 }), color: "var(--air-warning)" },
  danger: { icon: /* @__PURE__ */ n(ve, { size: 16 }), color: "var(--air-danger)" }
};
let He = 1;
function ft({
  children: e,
  position: t = "top-center"
}) {
  const [r, a] = z([]), [l, i] = z(null), s = r.length > 0;
  V(() => {
    if (!s) return;
    const h = () => {
      var d;
      return i(
        ((d = document.activeElement) == null ? void 0 : d.closest("dialog[open]")) ?? Array.from(document.querySelectorAll("dialog[open]")).at(-1) ?? document.body
      );
    };
    h();
    const p = new MutationObserver(h);
    return p.observe(document.body, {
      subtree: !0,
      childList: !0,
      attributes: !0,
      attributeFilter: ["open"]
    }), () => p.disconnect();
  }, [s]);
  const c = W((h) => {
    a((p) => p.filter((d) => d.id !== h));
  }, []), u = W(
    (h) => {
      const p = He++, d = h.tone ?? "info", b = h.durationMs ?? 3200;
      a((y) => [...y.slice(-4), { ...h, id: p, tone: d }]), b > 0 && window.setTimeout(() => c(p), b);
    },
    [c]
  );
  return /* @__PURE__ */ g(_e.Provider, { value: { push: u, dismiss: c }, children: [
    e,
    s && l && we(
      /* @__PURE__ */ n(
        "div",
        {
          className: `air-toast-viewport air-toast-viewport--${t}`,
          "aria-live": "polite",
          "aria-atomic": "true",
          children: r.map((h) => {
            const p = qe[h.tone];
            return /* @__PURE__ */ g("div", { className: "air-toast", role: "status", children: [
              /* @__PURE__ */ n("span", { style: { color: p.color, marginTop: 2, flex: "none" }, children: p.icon }),
              /* @__PURE__ */ g("div", { style: { flex: 1, minWidth: 0 }, children: [
                /* @__PURE__ */ n("div", { className: "air-toast__title", children: h.title }),
                h.description && /* @__PURE__ */ n("div", { className: "air-toast__desc", children: h.description })
              ] }),
              /* @__PURE__ */ n(
                G,
                {
                  label: "关闭通知",
                  size: "sm",
                  variant: "ghost",
                  onClick: () => c(h.id),
                  children: /* @__PURE__ */ n(Q, { size: 14 })
                }
              )
            ] }, h.id);
          })
        }
      ),
      l
    )
  ] });
}
function mt() {
  const e = he(_e);
  if (!e)
    throw new Error("useToast must be used inside <ToastProvider>");
  return e;
}
const Oe = {
  info: /* @__PURE__ */ n(be, { size: 16 }),
  success: /* @__PURE__ */ n(ge, { size: 16 }),
  warning: /* @__PURE__ */ n(pe, { size: 16 }),
  danger: /* @__PURE__ */ n(ve, { size: 16 })
};
function vt({
  tone: e = "info",
  title: t,
  children: r,
  action: a,
  onDismiss: l,
  className: i
}) {
  return /* @__PURE__ */ g("div", { className: D("air-banner", `air-banner--${e}`, i), role: "status", children: [
    /* @__PURE__ */ g("div", { className: "air-banner__main", children: [
      /* @__PURE__ */ n("span", { className: "air-banner__icon", "aria-hidden": "true", children: Oe[e] }),
      /* @__PURE__ */ g("div", { children: [
        t !== void 0 && /* @__PURE__ */ n("div", { className: "air-banner__title", children: t }),
        /* @__PURE__ */ n("div", { children: r })
      ] })
    ] }),
    /* @__PURE__ */ g("div", { style: { display: "flex", alignItems: "center", gap: 6, flex: "none" }, children: [
      a,
      l && /* @__PURE__ */ n(G, { label: "关闭提示", size: "sm", variant: "ghost", onClick: l, children: /* @__PURE__ */ n(Q, { size: 14 }) })
    ] })
  ] });
}
function Ue({
  items: e,
  openIds: t,
  onOpenChange: r,
  keepMounted: a,
  defaultOpenIds: l = [],
  multiple: i = !0,
  className: s
}) {
  const [c, u] = z(l), h = t ?? c, p = (d) => {
    const b = h.includes(d) ? h.filter((y) => y !== d) : i ? [...h, d] : [d];
    t === void 0 && u(b), r == null || r(b);
  };
  return /* @__PURE__ */ n("div", { className: D("air-accordion", s), children: e.map((d) => {
    const b = h.includes(d.id);
    return /* @__PURE__ */ g(
      "div",
      {
        className: D("air-accordion__item", b && "air-accordion__item--open"),
        children: [
          /* @__PURE__ */ g(
            "button",
            {
              type: "button",
              className: "air-accordion__trigger",
              "aria-expanded": b,
              onClick: () => p(d.id),
              children: [
                /* @__PURE__ */ n("span", { children: d.title }),
                /* @__PURE__ */ n(ne, { size: 16, className: "air-accordion__chevron" })
              ]
            }
          ),
          (a || b) && /* @__PURE__ */ n("div", { hidden: !b, className: "air-accordion__content", children: d.content })
        ]
      },
      d.id
    );
  }) });
}
function pt({ icon: e, title: t, description: r, action: a, className: l }) {
  return /* @__PURE__ */ g("div", { className: D("air-empty", l), children: [
    e && /* @__PURE__ */ n("div", { className: "air-empty__icon", children: e }),
    /* @__PURE__ */ n("h4", { className: "air-empty__title", children: t }),
    r && /* @__PURE__ */ n("p", { className: "air-empty__desc", children: r }),
    a && /* @__PURE__ */ n("div", { style: { marginTop: 8 }, children: a })
  ] });
}
function gt({ mode: e, onChange: t, size: r = "sm" }) {
  return /* @__PURE__ */ n(
    Fe,
    {
      ariaLabel: "外观模式",
      size: r,
      value: e,
      onChange: t,
      options: [
        { value: "light", label: "浅色", icon: /* @__PURE__ */ n(xe, { size: 13 }) },
        { value: "dark", label: "深色", icon: /* @__PURE__ */ n(Ee, { size: 13 }) },
        { value: "system", label: "系统", icon: /* @__PURE__ */ n(ze, { size: 13 }) }
      ]
    }
  );
}
const bt = ({ shortcut: e, ...t }) => {
  const r = L(null);
  B(() => {
    if (!e) return;
    function l(i) {
      var c;
      if (i.key !== e || i.isComposing || i.defaultPrevented || i.metaKey || i.ctrlKey || i.altKey || i.target instanceof Element && i.target.closest("input,textarea,select,[contenteditable=true]"))
        return;
      const s = (c = r.current) == null ? void 0 : c.querySelector("input");
      !s || s.disabled || !s.getClientRects().length || document.querySelector("dialog[open]") && !s.closest("dialog[open]") || (i.preventDefault(), s.focus());
    }
    return document.addEventListener("keydown", l), () => document.removeEventListener("keydown", l);
  }, [e]);
  const a = /* @__PURE__ */ n(
    re,
    {
      type: "search",
      leftSlot: /* @__PURE__ */ n(me, { size: 15 }),
      rightSlot: e && /* @__PURE__ */ n("kbd", { className: "air-kbd", children: e }),
      ...t
    }
  );
  return e ? /* @__PURE__ */ n("div", { ref: r, children: a }) : a;
}, wt = ({
  value: e,
  options: t,
  onChange: r,
  selectionOnly: a,
  maxVisible: l = 80,
  emptyText: i = "没有匹配的选项",
  filterOption: s,
  disabled: c,
  readOnly: u,
  ...h
}) => {
  const p = R(), d = L(null), [b, y] = z(null), [S, w] = z(-1), m = b !== null && !c && !u, f = t.find((k) => k.value === e), o = (b ?? "").normalize("NFKC").trim().toLowerCase().split(/\s+/).filter(Boolean), _ = m ? t.filter((k) => !b || (s ? s(k, b) : ie(k, o))).slice(0, l) : [], x = _[S] ? p + "-" + S : void 0;
  function A() {
    m || c || u || (y(a && f ? "" : e), w(-1));
  }
  function T() {
    y(null), w(-1);
  }
  function $(k) {
    !k || k.disabled || (r(k.value), T());
  }
  return /* @__PURE__ */ g(j, { children: [
    /* @__PURE__ */ n(
      re,
      {
        ...h,
        ref: d,
        role: "combobox",
        autoComplete: "off",
        "aria-autocomplete": "list",
        disabled: c,
        readOnly: u,
        "aria-expanded": m,
        "aria-controls": m ? p : void 0,
        "aria-activedescendant": x,
        value: m ? b : (f == null ? void 0 : f.label) ?? e,
        placeholder: m && f ? f.label : h.placeholder,
        onFocus: (k) => {
          var N;
          (N = h.onFocus) == null || N.call(h, k), A();
        },
        onClick: (k) => {
          var N;
          (N = h.onClick) == null || N.call(h, k), A();
        },
        onClear: () => {
          var k, N;
          (k = h.onClear) == null || k.call(h), r(""), y(""), w(-1), (N = d.current) == null || N.focus();
        },
        onChange: (k) => {
          const N = k.target.value;
          y(N), w(0), a || r(N);
        },
        onKeyDown: (k) => {
          var N, K;
          if ((N = h.onKeyDown) == null || N.call(h, k), !(k.defaultPrevented || k.nativeEvent.isComposing) && (k.key === "Escape" && m && (k.preventDefault(), k.stopPropagation(), T()), k.key === "Enter" && m && (k.preventDefault(), $(_[Math.max(0, S)])), k.key === "ArrowDown" || k.key === "ArrowUp")) {
            k.preventDefault(), A();
            const F = k.key === "ArrowDown" ? 1 : -1;
            let M = S === -1 && F < 0 ? _.length : S;
            do
              M += F;
            while ((K = _[M]) != null && K.disabled);
            (_[M] || !m) && w(m ? M : 0);
          }
        }
      }
    ),
    /* @__PURE__ */ n(
      J,
      {
        open: m,
        anchor: d,
        id: p,
        activeId: x,
        label: h["aria-label"] ?? h.placeholder ?? "建议",
        onDismiss: T,
        children: /* @__PURE__ */ g("div", { className: "air-dropdown__list", children: [
          _.map((k, N) => /* @__PURE__ */ g(
            "button",
            {
              type: "button",
              className: "air-dropdown__option",
              role: "option",
              "aria-selected": e === k.value,
              id: p + "-" + N,
              disabled: k.disabled,
              tabIndex: -1,
              "data-active": N === S,
              onMouseEnter: () => w(N),
              onClick: () => $(k),
              children: [
                k.label,
                k.hint && /* @__PURE__ */ n("small", { children: k.hint })
              ]
            },
            k.value
          )),
          !_.length && /* @__PURE__ */ n("div", { className: "air-dropdown__empty", children: i })
        ] })
      }
    )
  ] });
}, yt = ({
  value: e,
  onChange: t,
  min: r,
  max: a,
  step: l = 1,
  precision: i,
  allowEmpty: s = !1,
  controls: c = !0,
  disabled: u,
  readOnly: h,
  ...p
}) => {
  const [d, b] = z(null), y = (m) => {
    const f = Math.max(0, Math.min(100, i ?? 12));
    return Math.max(r ?? -1 / 0, Math.min(a ?? 1 / 0, Number(m.toFixed(f))));
  };
  function S(m) {
    if (u || h) return;
    const f = d && Number.isFinite(Number(d)) ? Number(d) : e ?? 0;
    b(null), t(y(f + m * l));
  }
  const w = (m, f) => /* @__PURE__ */ n(
    "button",
    {
      className: "air-inline-action",
      type: "button",
      disabled: u || h || f !== void 0 && e === f && d === null,
      "aria-label": m > 0 ? "增加" : "减少",
      onMouseDown: (o) => o.preventDefault(),
      onClick: () => S(m),
      children: m > 0 ? "+" : "−"
    }
  );
  return /* @__PURE__ */ n(
    re,
    {
      ...p,
      type: "number",
      value: d ?? e ?? "",
      min: r,
      max: a,
      step: l,
      disabled: u,
      readOnly: h,
      leftSlot: c ? w(-1, r) : p.leftSlot,
      rightSlot: c ? w(1, a) : p.rightSlot,
      onChange: (m) => {
        const f = m.target.valueAsNumber;
        b(m.target.value), Number.isFinite(f) && y(f) === f && t(f);
      },
      onBlur: (m) => {
        var f;
        if (d !== null && !u && !h) {
          const o = d === "" ? s ? null : e : y(Number(d));
          o !== e && (o === null || Number.isFinite(o)) && t(o);
        }
        b(null), (f = p.onBlur) == null || f.call(p, m);
      },
      onKeyDown: (m) => {
        var f;
        (f = p.onKeyDown) == null || f.call(p, m), !(m.defaultPrevented || m.nativeEvent.isComposing) && (m.key === "Enter" && (m.preventDefault(), m.currentTarget.blur()), (m.key === "ArrowUp" || m.key === "ArrowDown") && (m.preventDefault(), S(m.key === "ArrowUp" ? 1 : -1)));
      }
    }
  );
}, Nt = ({
  className: e,
  ...t
}) => /* @__PURE__ */ n("input", { ...t, className: D("air-slider", e), type: "range" }), Re = ({ label: e, card: t, className: r, ...a }) => /* @__PURE__ */ g("label", { className: D("air-radio", t && "air-radio--card", r), children: [
  /* @__PURE__ */ n("input", { ...a, type: "radio" }),
  e
] });
function _t({
  label: e,
  name: t,
  value: r,
  options: a,
  onChange: l,
  disabled: i,
  card: s
}) {
  const c = R();
  return /* @__PURE__ */ n("div", { className: "air-space", role: "radiogroup", "aria-label": e, children: a.map((u) => /* @__PURE__ */ n(
    Re,
    {
      name: t ?? c,
      card: s,
      label: u.label,
      value: u.value,
      checked: u.value === r,
      disabled: i || u.disabled,
      onChange: () => l(u.value)
    },
    u.value
  )) });
}
const kt = ({ id: e, className: t, width: r = 320, ...a }) => {
  const l = R();
  return /* @__PURE__ */ n(
    J,
    {
      role: "dialog",
      width: r,
      id: e ?? l,
      className: D("air-popover", t),
      ...a
    }
  );
}, Ct = ({ content: e, children: t }) => {
  const r = R(), a = L(null), [l, i] = z(!1);
  return /* @__PURE__ */ g(
    "span",
    {
      ref: a,
      className: "air-tooltip-trigger",
      "aria-describedby": l ? r : void 0,
      onMouseEnter: () => i(!0),
      onMouseLeave: () => i(!1),
      onFocus: () => i(!0),
      onBlur: () => i(!1),
      children: [
        t,
        /* @__PURE__ */ n(
          J,
          {
            open: l,
            anchor: a,
            id: r,
            role: "tooltip",
            width: 200,
            className: "air-tooltip",
            label: typeof e == "string" ? e : "说明",
            onDismiss: () => i(!1),
            children: e
          }
        )
      ]
    }
  );
}, Dt = ({
  items: e,
  children: t,
  label: r,
  ...a
}) => {
  const l = R(), i = L(null), [s, c] = z(!1);
  return /* @__PURE__ */ g(j, { children: [
    /* @__PURE__ */ n(
      Y,
      {
        ...a,
        ref: i,
        "aria-haspopup": "menu",
        "aria-expanded": s,
        "aria-controls": s ? l : void 0,
        onClick: () => c(!s),
        onKeyDown: (u) => {
          u.key === "ArrowDown" && (u.preventDefault(), c(!0));
        },
        children: t
      }
    ),
    /* @__PURE__ */ n(
      J,
      {
        open: s && !a.disabled,
        anchor: i,
        id: l,
        role: "menu",
        label: r,
        className: "air-menu",
        onDismiss: () => c(!1),
        children: /* @__PURE__ */ n(
          "div",
          {
            onKeyDown: (u) => {
              var b;
              const h = [
                ...u.currentTarget.querySelectorAll("button:enabled")
              ], p = h.indexOf(u.target);
              if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(u.key)) return;
              u.preventDefault();
              const d = u.key === "Home" ? 0 : u.key === "End" ? h.length - 1 : (p + (u.key === "ArrowDown" ? 1 : -1) + h.length) % h.length;
              (b = h[d]) == null || b.focus();
            },
            children: e.map((u, h) => {
              var p;
              return /* @__PURE__ */ g("div", { children: [
                u.group && u.group !== ((p = e[h - 1]) == null ? void 0 : p.group) && /* @__PURE__ */ n("small", { children: u.group }),
                /* @__PURE__ */ n(
                  "button",
                  {
                    role: "menuitem",
                    tabIndex: -1,
                    type: "button",
                    disabled: u.disabled,
                    "data-danger": u.danger,
                    className: "air-dropdown__option",
                    onClick: () => {
                      var d;
                      c(!1), (d = i.current) == null || d.focus(), u.onSelect();
                    },
                    children: u.label
                  }
                )
              ] }, u.id);
            })
          }
        )
      }
    )
  ] });
}, St = ({
  className: e,
  side: t = "right",
  ...r
}) => /* @__PURE__ */ n(te, { ...r, className: D("air-drawer", "air-drawer--" + t, e) }), xt = ({ label: e = "加载中", size: t = 16 }) => /* @__PURE__ */ n(
  "span",
  {
    role: "status",
    "aria-label": e,
    className: "air-spinner",
    style: { width: t, height: t }
  }
), Et = ({
  className: e,
  label: t,
  ...r
}) => {
  const a = /* @__PURE__ */ n("progress", { ...r, className: D("air-progress", e) });
  return t ? /* @__PURE__ */ g("label", { className: "air-progress-label", children: [
    t,
    a
  ] }) : a;
}, zt = ({
  compact: e,
  sticky: t,
  className: r,
  ...a
}) => /* @__PURE__ */ n("div", { className: "air-table-wrap", children: /* @__PURE__ */ n(
  "table",
  {
    ...a,
    className: D(
      "air-table",
      e && "air-table--compact",
      t && "air-table--sticky",
      r
    )
  }
) }), Mt = ({
  children: e,
  selected: t,
  onSelect: r,
  onRemove: a,
  disabled: l,
  removeLabel: i
}) => /* @__PURE__ */ g("span", { className: D("air-tag", t && "air-tag--selected"), children: [
  r ? /* @__PURE__ */ n("button", { type: "button", disabled: l, "aria-pressed": !!t, onClick: r, children: e }) : e,
  a && /* @__PURE__ */ n(
    "button",
    {
      type: "button",
      "aria-label": i ?? (typeof e == "string" ? "移除 " + e : "移除"),
      disabled: l,
      onClick: a,
      children: /* @__PURE__ */ n(Q, { size: 12 })
    }
  )
] }), At = ({
  items: e,
  columns: t = 1
}) => /* @__PURE__ */ n(
  "dl",
  {
    className: "air-descriptions",
    style: { gridTemplateColumns: "repeat(" + t + ", minmax(0,1fr))" },
    children: e.map((r, a) => /* @__PURE__ */ g("div", { children: [
      /* @__PURE__ */ n("dt", { children: r.label }),
      /* @__PURE__ */ n("dd", { children: r.value })
    ] }, a))
  }
), Tt = ({
  title: e,
  children: t,
  open: r,
  defaultOpen: a = !1,
  onOpenChange: l,
  keepMounted: i = !0
}) => {
  const [s, c] = z(a);
  return /* @__PURE__ */ n(
    Ue,
    {
      keepMounted: i,
      items: [{ id: "panel", title: e, content: t }],
      openIds: r ?? s ? ["panel"] : [],
      onOpenChange: (u) => {
        c(!!u.length), l == null || l(!!u.length);
      }
    }
  );
}, It = ({ children: e, className: t, ...r }) => /* @__PURE__ */ n("kbd", { ...r, className: D("air-kbd", t), children: e }), Lt = ({ className: e, ...t }) => /* @__PURE__ */ n("div", { "aria-hidden": "true", ...t, className: D("air-skeleton", e) }), $t = ({ items: e, current: t }) => /* @__PURE__ */ n("ol", { className: "air-steps", children: e.map((r, a) => /* @__PURE__ */ n("li", { "aria-current": a === t ? "step" : void 0, "data-done": a < t, children: r }, a)) }), We = () => {
  const [e, t] = z(!1), r = L(void 0);
  return B(() => () => window.clearTimeout(r.current), []), { copied: e, copy: async (l) => {
    try {
      return await navigator.clipboard.writeText(l), t(!0), window.clearTimeout(r.current), r.current = window.setTimeout(() => t(!1), 2e3), !0;
    } catch {
      return t(!1), !1;
    }
  } };
}, Pt = ({
  text: e,
  onResult: t,
  children: r = "复制",
  ...a
}) => {
  const { copied: l, copy: i } = We(), [s, c] = z(!1);
  return /* @__PURE__ */ n(
    Y,
    {
      ...a,
      leftIcon: l ? /* @__PURE__ */ n(ee, { size: 14 }) : /* @__PURE__ */ n(Me, { size: 14 }),
      onClick: async () => {
        const u = await i(e);
        c(!u), t == null || t(u);
      },
      children: l ? "已复制" : s ? "复制失败，请重试" : r
    }
  );
}, Kt = ({
  accept: e,
  multiple: t,
  disabled: r,
  children: a,
  onFiles: l,
  onReject: i,
  drop: s
}) => {
  const c = L(null), [u, h] = z(!1), [p, d] = z(!1);
  function b(y) {
    if (!(y != null && y.length) || r) return;
    const S = Array.from(y), w = e == null ? void 0 : e.toLowerCase().split(",").map((o) => o.trim()).filter(Boolean), m = w != null && w.length ? S.filter(
      (o) => !w.some(
        (_) => _.startsWith(".") ? o.name.toLowerCase().endsWith(_) : _.endsWith("/*") ? o.type.startsWith(_.slice(0, -1)) : o.type === _
      )
    ) : [], f = !t && S.length > 1;
    if (d(!!m.length || f), m.length || f) {
      i == null || i(f ? S : m);
      return;
    }
    l(S);
  }
  return /* @__PURE__ */ g(
    "span",
    {
      className: D("air-file", s && "air-file--drop", u && "air-file--over"),
      onDragOver: (y) => {
        s && (y.preventDefault(), h(!r));
      },
      onDragLeave: () => h(!1),
      onDrop: (y) => {
        s && (y.preventDefault(), h(!1), b(y.dataTransfer.files));
      },
      children: [
        /* @__PURE__ */ n(
          "input",
          {
            ref: c,
            type: "file",
            hidden: !0,
            accept: e,
            disabled: r,
            multiple: t,
            onChange: (y) => {
              const S = y.target.files;
              b(S), y.target.value = "";
            }
          }
        ),
        /* @__PURE__ */ n(Y, { size: "sm", disabled: r, onClick: () => {
          var y;
          return (y = c.current) == null ? void 0 : y.click();
        }, children: a }),
        p && !i && /* @__PURE__ */ n("small", { role: "alert", children: "请检查文件类型和数量" })
      ]
    }
  );
}, Ve = ({
  fallback: e = "图片加载失败",
  placeholder: t,
  src: r,
  onLoad: a,
  onError: l,
  ...i
}) => {
  const [s, c] = z();
  return s && s.src === r && s.failed ? /* @__PURE__ */ n("span", { role: "status", children: e }) : /* @__PURE__ */ g(j, { children: [
    (!s || s.src !== r) && t,
    /* @__PURE__ */ n(
      "img",
      {
        ...i,
        src: r,
        onLoad: (u) => {
          c({ src: r, failed: !1 }), a == null || a(u);
        },
        onError: (u) => {
          c({ src: r, failed: !0 }), l == null || l(u);
        }
      }
    )
  ] });
}, Ft = ({
  images: e,
  index: t,
  onChange: r,
  onClose: a,
  alt: l = "图片预览"
}) => {
  const i = (s) => r((t + s + e.length) % e.length);
  return e[t] ? /* @__PURE__ */ n(
    te,
    {
      open: !0,
      onClose: a,
      title: l,
      width: "min(92vw, 1100px)",
      className: "air-preview",
      initialFocus: ".air-preview-content",
      children: /* @__PURE__ */ g(
        "div",
        {
          tabIndex: 0,
          className: "air-preview-content",
          onKeyDown: (s) => {
            s.key === "ArrowLeft" && i(-1), s.key === "ArrowRight" && i(1);
          },
          children: [
            e.length > 1 && /* @__PURE__ */ n(G, { label: "上一张", onClick: () => i(-1), children: /* @__PURE__ */ n(Ae, {}) }),
            /* @__PURE__ */ n(Ve, { src: e[t], alt: l + " " + (t + 1) }, e[t]),
            e.length > 1 && /* @__PURE__ */ n(G, { label: "下一张", onClick: () => i(1), children: /* @__PURE__ */ n(Te, {}) })
          ]
        }
      )
    }
  ) : null;
}, Bt = ({
  variant: e = "secondary",
  size: t = "md",
  className: r,
  ...a
}) => /* @__PURE__ */ n("a", { ...a, className: D("air-btn", "air-btn--" + t, "air-btn--" + e, r) }), Ge = ({ className: e, ...t }) => /* @__PURE__ */ n("div", { role: "group", ...t, className: D("air-button-group", e) });
function qt({
  label: e,
  options: t,
  values: r,
  multiple: a,
  onChange: l
}) {
  return /* @__PURE__ */ n(Ge, { "aria-label": e, children: t.map((i) => {
    const s = r.includes(i.value);
    return /* @__PURE__ */ n(
      "button",
      {
        type: "button",
        disabled: i.disabled,
        "aria-pressed": s,
        className: "air-btn air-btn--sm air-btn--secondary",
        onClick: () => l(
          a ? s ? r.filter((c) => c !== i.value) : [...r, i.value] : [i.value]
        ),
        children: i.label
      },
      i.value
    );
  }) });
}
const Ht = ({ className: e, ...t }) => /* @__PURE__ */ n("div", { ...t, className: D("air-shell", e) }), Ot = ({ className: e, ...t }) => /* @__PURE__ */ n("aside", { ...t, className: D("air-sidebar", e) }), Ut = ({ className: e, ...t }) => /* @__PURE__ */ n("header", { ...t, className: D("air-sidebar-header", e) }), Rt = ({ className: e, ...t }) => /* @__PURE__ */ n("footer", { ...t, className: D("air-sidebar-footer", e) }), Wt = ({
  className: e,
  label: t,
  children: r,
  ...a
}) => /* @__PURE__ */ g("nav", { ...a, className: D("air-nav", e), "aria-label": t, children: [
  /* @__PURE__ */ n("small", { children: t }),
  r
] }), Vt = ({
  active: e,
  icon: t,
  badge: r,
  children: a,
  className: l,
  ...i
}) => /* @__PURE__ */ g(
  "button",
  {
    type: "button",
    ...i,
    className: D("air-nav-item", l),
    "aria-current": e ? "page" : void 0,
    children: [
      t,
      a,
      r != null && /* @__PURE__ */ n("span", { children: r })
    ]
  }
), Gt = ({ className: e, ...t }) => /* @__PURE__ */ n("main", { ...t, className: D("air-main", e) }), Qe = ({ className: e, ...t }) => /* @__PURE__ */ n("header", { ...t, className: D("air-page-header", e) }), Qt = ({ className: e, ...t }) => /* @__PURE__ */ n("div", { ...t, className: D("air-page-content", e) }), Xt = ({ className: e, ...t }) => /* @__PURE__ */ n("div", { ...t, className: D("air-space", e) }), jt = ({ className: e, ...t }) => /* @__PURE__ */ n("div", { ...t, className: D("air-stack", e) }), Yt = ({ className: e, ...t }) => /* @__PURE__ */ n("div", { role: "group", ...t, className: D("air-toolbar", e) }), Jt = ({
  className: e,
  heading: t,
  actions: r,
  children: a,
  ...l
}) => /* @__PURE__ */ g("section", { ...l, className: D("air-section", e), children: [
  (t || r) && /* @__PURE__ */ g(Qe, { children: [
    /* @__PURE__ */ n("strong", { children: t }),
    r
  ] }),
  a
] }), Zt = ({ children: e }) => /* @__PURE__ */ n("div", { role: "separator", className: "air-divider", children: e });
function en({
  items: e,
  itemKey: t,
  renderItem: r,
  onChange: a,
  label: l,
  disabled: i,
  removable: s
}) {
  const [c, u] = z();
  function h(p, d) {
    if (i || p === d || d < 0 || d >= e.length) return;
    const b = [...e];
    b.splice(d, 0, ...b.splice(p, 1)), a(b);
  }
  return /* @__PURE__ */ n("ol", { className: "air-reorder", "aria-label": l, children: e.map((p, d) => /* @__PURE__ */ g(
    "li",
    {
      "data-drag": c === d,
      onDragOver: (b) => {
        c !== void 0 && b.preventDefault();
      },
      onDrop: (b) => {
        c !== void 0 && (b.preventDefault(), h(c, d), u(void 0));
      },
      children: [
        /* @__PURE__ */ n(
          "span",
          {
            draggable: !i && e.length > 1,
            className: "air-grip",
            "aria-hidden": "true",
            onDragStart: (b) => {
              b.dataTransfer.setData("text/plain", String(d)), u(d);
            },
            onDragEnd: () => u(void 0),
            children: /* @__PURE__ */ n(Ie, { size: 15 })
          }
        ),
        /* @__PURE__ */ n("div", { children: r(p, d) }),
        /* @__PURE__ */ n(
          G,
          {
            size: "sm",
            label: "上移第" + (d + 1) + "项",
            disabled: i || !d,
            onClick: () => h(d, d - 1),
            children: /* @__PURE__ */ n(Le, { size: 14 })
          }
        ),
        /* @__PURE__ */ n(
          G,
          {
            size: "sm",
            label: "下移第" + (d + 1) + "项",
            disabled: i || d === e.length - 1,
            onClick: () => h(d, d + 1),
            children: /* @__PURE__ */ n($e, { size: 14 })
          }
        ),
        s && /* @__PURE__ */ n(
          G,
          {
            size: "sm",
            label: "移除第" + (d + 1) + "项",
            disabled: i,
            onClick: () => a(e.filter((b, y) => y !== d)),
            children: /* @__PURE__ */ n(Q, { size: 14 })
          }
        )
      ]
    },
    t(p)
  )) });
}
const tn = ({
  root: e,
  hasMore: t,
  loading: r,
  onLoadMore: a,
  count: l,
  children: i,
  label: s = "显示更多",
  rootMargin: c = "160px"
}) => {
  const u = L(null), h = L(a);
  return V(() => {
    h.current = a;
  }), B(() => {
    if (!t || r || !u.current || typeof IntersectionObserver > "u")
      return;
    const p = new IntersectionObserver(
      (d) => {
        d.some((b) => b.isIntersecting) && (p.disconnect(), h.current());
      },
      { root: e == null ? void 0 : e.current, rootMargin: c }
    );
    return p.observe(u.current), () => p.disconnect();
  }, [e, c, t, r, l]), /* @__PURE__ */ g(j, { children: [
    i,
    t && /* @__PURE__ */ n("div", { ref: u, className: "air-more", children: /* @__PURE__ */ n(Y, { size: "sm", loading: r, onClick: a, children: s }) })
  ] });
};
function ue(e, t) {
  let r = 0, a = e.length - 1;
  for (; r < a; ) {
    const l = r + a + 1 >>> 1;
    e[l] <= t ? r = l : a = l - 1;
  }
  return r;
}
function nn({
  items: e,
  itemKey: t,
  renderItem: r,
  height: a,
  estimate: l = 44,
  overscan: i = 3,
  scrollToIndex: s,
  label: c
}) {
  const u = L(null), [h, p] = z(0), [d, b] = z(/* @__PURE__ */ new Map()), y = X(() => e.map(t), [e, t]), S = X(() => {
    const o = [0];
    for (const _ of y)
      o.push(o[o.length - 1] + (d.get(_) ?? l));
    return o;
  }, [y, d, l]), w = Math.max(0, ue(S, h) - i), m = Math.min(e.length, ue(S, h + a) + 1 + i), f = s === void 0 ? void 0 : S[s];
  return V(() => {
    const o = u.current;
    o && (f !== void 0 && (o.scrollTop = f), p(o.scrollTop));
  }, [f, e.length]), V(() => {
    const o = u.current;
    if (!o) return;
    const _ = new ResizeObserver((x) => {
      b((A) => {
        let T = A;
        for (const $ of x) {
          const k = y[Number($.target.dataset.index)], N = $.target.getBoundingClientRect().height;
          N > 0 && N !== A.get(k) && (T === A && (T = new Map(A)), T.set(k, N));
        }
        return T;
      });
    });
    return o.querySelectorAll(":scope > div > [data-index]").forEach((x) => _.observe(x)), () => _.disconnect();
  }, [y, w, m]), /* @__PURE__ */ n(
    "div",
    {
      role: "list",
      "aria-label": c,
      ref: u,
      style: { height: a, overflow: "auto" },
      onScroll: (o) => p(o.currentTarget.scrollTop),
      children: /* @__PURE__ */ n("div", { style: { height: S[e.length], position: "relative" }, children: e.slice(w, m).map((o, _) => {
        const x = w + _;
        return /* @__PURE__ */ n(
          "div",
          {
            role: "listitem",
            "aria-posinset": x + 1,
            "aria-setsize": e.length,
            "data-index": x,
            style: {
              position: "absolute",
              top: S[x],
              width: "100%",
              display: "flow-root"
            },
            children: r(o, x)
          },
          y[x]
        );
      }) })
    }
  );
}
export {
  Ue as Accordion,
  Ht as AppShell,
  wt as AutoComplete,
  et as Badge,
  Y as Button,
  Ge as ButtonGroup,
  tt as Card,
  lt as Checkbox,
  Tt as Collapse,
  ht as CommandPalette,
  Be as ConfirmDialog,
  dt as ConfirmProvider,
  Pt as CopyButton,
  At as Descriptions,
  te as Dialog,
  Zt as Divider,
  St as Drawer,
  Dt as DropdownMenu,
  J as DropdownPopup,
  pt as EmptyState,
  rt as Field,
  Kt as FilePicker,
  G as IconButton,
  Ve as Image,
  Ft as ImagePreview,
  tn as InfiniteScroll,
  re as Input,
  yt as InputNumber,
  It as Kbd,
  Bt as LinkButton,
  Gt as Main,
  ct as MultiSelect,
  Wt as NavGroup,
  Vt as NavItem,
  vt as NoticeBanner,
  Qt as PageContent,
  Qe as PageHeader,
  kt as Popover,
  Et as Progress,
  Re as Radio,
  _t as RadioGroup,
  en as ReorderList,
  bt as SearchInput,
  Jt as Section,
  Fe as SegmentedControl,
  ot as Select,
  Ot as Sidebar,
  Rt as SidebarFooter,
  Ut as SidebarHeader,
  Lt as Skeleton,
  Nt as Slider,
  Xt as Space,
  xt as Spinner,
  jt as Stack,
  nt as StatCard,
  $t as Steps,
  it as Switch,
  zt as Table,
  st as Tabs,
  Mt as Tag,
  at as Textarea,
  gt as ThemeToggle,
  ft as ToastProvider,
  qt as ToggleGroup,
  Yt as Toolbar,
  Ct as Tooltip,
  nn as VirtualList,
  D as cn,
  We as useClipboard,
  ut as useConfirm,
  Ze as useTheme,
  mt as useToast
};
