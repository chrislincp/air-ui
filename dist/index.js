import { jsx as n, jsxs as y, Fragment as ae } from "react/jsx-runtime";
import { createLucideIcon as nt, Rocket as rt, Zap as at, Sparkles as it, MoonStar as ot, Moon as st, Sun as lt, Palette as ct, VolumeX as dt, Volume2 as ut, Pause as ft, Play as ht, Music as mt, Video as vt, Camera as gt, ImagePlus as pt, Image as bt, Newspaper as wt, BookOpen as yt, Bookmark as kt, Tag as Nt, MapPin as _t, Phone as Ct, AtSign as Dt, Mail as St, MessageSquare as xt, Users as At, User as Et, QrCode as Mt, Laptop as zt, Tablet as Tt, Smartphone as Lt, Monitor as Pt, Boxes as It, Layers as Ft, Trophy as Ut, Gamepad2 as Ht, Swords as $t, Wrench as Ot, Puzzle as Kt, Compass as Bt, Globe as Rt, Terminal as qt, Code2 as Gt, GitPullRequest as Wt, GitBranch as Xt, Archive as Vt, Package as jt, FileCode as Qt, FileArchive as Yt, FileText as Zt, File as Jt, FolderGit2 as en, FolderKanban as tn, FolderOpen as nn, Folder as rn, Database as an, Server as on, HardDrive as sn, HardDriveDownload as ln, CloudUpload as cn, CloudDownload as dn, Cloud as un, Upload as fn, Download as hn, LoaderCircle as mn, ShieldAlert as vn, Shield as gn, ShieldCheck as pn, KeyRound as bn, LockOpen as wn, Lock as yn, Calendar as kn, History as Nn, TrendingUp as _n, Clock as Cn, Bell as Dn, CircleHelp as Sn, Square as xn, CircleX as An, CheckCircle2 as En, AlertTriangle as Mn, AlertCircle as zn, Activity as Tn, Info as Ln, Send as Pn, LogOut as In, LogIn as Fn, RefreshCw as Un, Undo2 as Hn, RotateCcw as $n, EyeOff as On, Eye as Kn, ExternalLink as Bn, Link2 as Rn, Share2 as qn, Heart as Gn, Star as Wn, PinOff as Xn, Pin as Vn, Save as jn, Clipboard as Qn, Copy as Yn, Trash2 as Zn, Brush as Jn, Pencil as er, Settings as tr, SlidersHorizontal as nr, ListFilter as rr, Filter as ar, Search as ir, Check as or, X as sr, Minus as lr, Plus as cr, Ellipsis as dr, List as ur, Columns2 as fr, LayoutGrid as hr, House as mr, Minimize as vr, Expand as gr, PanelRight as pr, PanelLeft as br, Menu as wr, GripVertical as yr, ChevronsUpDown as kr, ChevronDown as Nr, ChevronUp as _r, ChevronRight as Ge, ChevronLeft as We, ArrowUpRight as Cr, ArrowRightLeft as Dr, ArrowUpDown as Sr, ArrowRight as xr, ArrowLeft as Ar, ArrowDown as Er, ArrowUp as Mr, ChevronsLeft as zr, ChevronsRight as Tr } from "lucide-react";
import { useState as z, useEffect as te, useCallback as he, useRef as P, useImperativeHandle as ze, useLayoutEffect as j, useId as ue, useContext as Xe, createContext as Ve, useMemo as me, Fragment as Lr } from "react";
import { createPortal as je } from "react-dom";
function M(...e) {
  return e.filter(Boolean).join(" ");
}
function $e() {
  return typeof window > "u" || !window.matchMedia ? "light" : window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}
function Oe(e, t, a) {
  if (typeof window > "u") return a;
  try {
    const r = window.localStorage.getItem(e);
    if (r && t.includes(r)) return r;
  } catch {
  }
  return a;
}
const Pr = ["light", "dark", "system"], Ir = ["blue", "indigo", "emerald", "amber", "rose"];
function da(e = {}) {
  var S;
  const {
    storageKey: t = "air_ui_theme",
    accentStorageKey: a = "air_ui_accent",
    defaultMode: r = "system",
    defaultAccent: i = "blue"
  } = e, [l, s] = z(
    () => Oe(t, Pr, r)
  ), [o, c] = z(
    () => Oe(a, Ir, i)
  ), [d, m] = z($e), u = l === "system" ? d : l;
  te(() => {
    if (typeof window > "u" || !window.matchMedia) return;
    const f = window.matchMedia("(prefers-color-scheme: dark)"), v = (p) => m(p.matches ? "dark" : "light");
    return m(f.matches ? "dark" : "light"), f.addEventListener("change", v), () => f.removeEventListener("change", v);
  }, []);
  const h = (S = e.themeColor) == null ? void 0 : S[u];
  te(() => {
    const f = document.documentElement;
    f.setAttribute("data-theme", u), f.style.colorScheme = u;
    const v = document.querySelector('meta[name="theme-color"]');
    v && h && (v.content = h);
    try {
      window.localStorage.setItem(t, l);
    } catch {
    }
  }, [l, u, t, h]), te(() => {
    const f = document.documentElement;
    o === "blue" ? f.removeAttribute("data-accent") : f.setAttribute("data-accent", o);
    try {
      window.localStorage.setItem(a, o);
    } catch {
    }
  }, [o, a]);
  const g = he((f) => s(f), []), k = he((f) => c(f), []), x = he(() => {
    s((f) => (f === "system" ? $e() : f) === "dark" ? "light" : "dark");
  }, []);
  return {
    mode: l,
    resolvedTheme: u,
    accent: o,
    setMode: g,
    setAccent: k,
    toggleTheme: x
  };
}
/*! Github icon from lucide-react 0.511.0 (ISC), see LICENSE. */
const Fr = nt("github", [
  ["path", { d: "M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4", key: "body" }],
  ["path", { d: "M9 18c-4.51 2-5-2-7-2", key: "tail" }]
]);
const pe = {
  ArrowUp: [Mr, "上移", "导航"],
  ArrowDown: [Er, "下移", "导航"],
  ArrowLeft: [Ar, "向左", "导航"],
  ArrowRight: [xr, "向右", "导航"],
  ArrowUpDown: [Sr, "上下排序", "导航"],
  ArrowRightLeft: [Dr, "双向切换", "导航", "交换 互换 转移"],
  ArrowUpRight: [Cr, "打开链接", "导航"],
  ChevronLeft: [We, "上一页", "导航"],
  ChevronRight: [Ge, "下一页", "导航"],
  ChevronUp: [_r, "收起", "导航"],
  ChevronDown: [Nr, "展开", "导航"],
  ChevronsUpDown: [kr, "切换排序", "导航"],
  GripVertical: [yr, "拖拽排序", "导航"],
  Menu: [wr, "菜单", "导航"],
  PanelLeft: [br, "左侧栏", "导航"],
  PanelRight: [pr, "右侧栏", "导航"],
  Expand: [gr, "展开全屏", "导航"],
  Minimize: [vr, "最小化", "导航"],
  House: [mr, "首页", "导航", "Home"],
  LayoutGrid: [hr, "网格", "导航"],
  Columns2: [fr, "双栏", "导航", "对比 分栏"],
  List: [ur, "列表", "导航"],
  Ellipsis: [dr, "更多", "导航"],
  Plus: [cr, "添加", "操作", "新增"],
  Minus: [lr, "减少", "操作"],
  X: [sr, "关闭", "操作", "取消"],
  Check: [or, "确认", "操作", "勾选"],
  Search: [ir, "搜索", "操作"],
  Filter: [ar, "筛选", "操作"],
  ListFilter: [rr, "列表筛选", "操作", "过滤"],
  SlidersHorizontal: [nr, "调节", "操作"],
  Settings: [tr, "设置", "操作"],
  Pencil: [er, "编辑", "操作", "修改"],
  Brush: [Jn, "画笔", "操作", "刷子 绘制"],
  Trash2: [Zn, "删除", "操作"],
  Copy: [Yn, "复制", "操作"],
  Clipboard: [Qn, "剪贴板", "操作"],
  Save: [jn, "保存", "操作"],
  Pin: [Vn, "置顶", "操作"],
  PinOff: [Xn, "取消置顶", "操作", "取消固定"],
  Star: [Wn, "收藏", "操作"],
  Heart: [Gn, "喜欢", "操作"],
  Share2: [qn, "分享", "操作"],
  Link2: [Rn, "链接", "操作"],
  ExternalLink: [Bn, "外部链接", "操作"],
  Eye: [Kn, "查看", "操作", "显示"],
  EyeOff: [On, "隐藏", "操作"],
  RotateCcw: [$n, "重置", "操作", "撤销"],
  Undo2: [Hn, "撤销", "操作", "回退 撤回"],
  RefreshCw: [Un, "刷新", "操作", "同步"],
  LogIn: [Fn, "登录", "操作"],
  LogOut: [In, "退出登录", "操作"],
  Send: [Pn, "发送", "操作"],
  Info: [Ln, "信息提示", "状态"],
  Activity: [Tn, "活动", "状态", "监测 心跳"],
  AlertCircle: [zn, "错误提示", "状态"],
  AlertTriangle: [Mn, "警告", "状态", "提醒 TriangleAlert"],
  CheckCircle2: [En, "成功", "状态", "完成"],
  CircleX: [An, "失败", "状态"],
  Square: [xn, "方形", "状态", "停止"],
  CircleHelp: [Sn, "帮助", "状态"],
  Bell: [Dn, "通知", "状态"],
  Clock: [Cn, "时间", "状态"],
  TrendingUp: [_n, "上升趋势", "状态", "增长 提升"],
  History: [Nn, "历史记录", "状态"],
  Calendar: [kn, "日期", "状态", "日历"],
  Lock: [yn, "锁定", "状态"],
  LockOpen: [wn, "解锁", "状态", "Unlock"],
  KeyRound: [bn, "密钥", "状态"],
  ShieldCheck: [pn, "安全验证", "状态"],
  Shield: [gn, "保护", "状态", "盾牌"],
  ShieldAlert: [vn, "防护警告", "状态", "风险"],
  LoaderCircle: [mn, "加载中", "状态", "Loader2"],
  Download: [hn, "下载", "文件"],
  Upload: [fn, "上传", "文件"],
  Cloud: [un, "云盘", "文件", "网盘 夸克 百度 Quark Baidu"],
  CloudDownload: [dn, "网盘下载", "文件"],
  CloudUpload: [cn, "网盘上传", "文件"],
  HardDriveDownload: [ln, "直链下载", "文件", "本地"],
  HardDrive: [sn, "硬盘", "文件"],
  Server: [on, "服务器", "文件"],
  Database: [an, "数据库", "文件"],
  Folder: [rn, "文件夹", "文件"],
  FolderOpen: [nn, "打开目录", "文件"],
  FolderKanban: [tn, "项目管理", "文件"],
  FolderGit2: [en, "代码仓库", "文件"],
  File: [Jt, "文件", "文件"],
  FileText: [Zt, "文档", "文件"],
  FileArchive: [Yt, "压缩包", "文件"],
  FileCode: [Qt, "代码文件", "文件"],
  Package: [jt, "软件包", "文件"],
  Archive: [Vt, "归档", "文件"],
  Github: [Fr, "GitHub", "平台", "代码托管"],
  GitBranch: [Xt, "分支", "平台"],
  GitPullRequest: [Wt, "合并请求", "平台"],
  Code2: [Gt, "代码", "平台"],
  Terminal: [qt, "终端", "平台", "命令"],
  Globe: [Rt, "网站", "平台", "全球"],
  Compass: [Bt, "浏览器", "平台"],
  Puzzle: [Kt, "模组", "平台", "插件 Nexus Mods"],
  Wrench: [Ot, "工具", "平台", "扳手"],
  Swords: [$t, "武器", "平台", "装备"],
  Gamepad2: [Ht, "游戏手柄", "平台"],
  Trophy: [Ut, "奖杯成就", "平台"],
  Layers: [Ft, "分类图层", "平台"],
  Boxes: [It, "组件", "平台"],
  Monitor: [Pt, "电脑桌面", "平台"],
  Smartphone: [Lt, "手机", "平台"],
  Tablet: [Tt, "平板", "平台"],
  Laptop: [zt, "笔记本电脑", "平台"],
  QrCode: [Mt, "二维码", "平台"],
  User: [Et, "用户", "内容", "个人"],
  Users: [At, "群组", "内容", "团队"],
  MessageSquare: [xt, "消息", "内容", "聊天 反馈"],
  Mail: [St, "邮箱", "内容"],
  AtSign: [Dt, "提及联系", "内容"],
  Phone: [Ct, "电话", "内容"],
  MapPin: [_t, "位置", "内容"],
  Tag: [Nt, "标签", "内容"],
  Bookmark: [kt, "书签", "内容"],
  BookOpen: [yt, "阅读文档", "内容"],
  Newspaper: [wt, "新闻公告", "内容"],
  Image: [bt, "图片", "内容"],
  ImagePlus: [pt, "添加图片", "内容"],
  Camera: [gt, "相机截图", "内容"],
  Video: [vt, "视频", "内容"],
  Music: [mt, "音乐", "内容"],
  Play: [ht, "播放", "内容"],
  Pause: [ft, "暂停", "内容"],
  Volume2: [ut, "音量", "内容"],
  VolumeX: [dt, "静音", "内容"],
  Palette: [ct, "主题", "内容", "配色"],
  Sun: [lt, "浅色", "内容"],
  Moon: [st, "深色", "内容"],
  MoonStar: [ot, "夜间", "内容"],
  Sparkles: [it, "新功能", "内容"],
  Zap: [at, "闪电", "内容", "快速"],
  Rocket: [rt, "发版", "内容", "上线"]
}, Te = {
  ...pe,
  Home: pe.House,
  Loader2: pe.LoaderCircle,
  TriangleAlert: pe.AlertTriangle,
  Unlock: pe.LockOpen
}, ua = Object.freeze(
  Object.keys(pe).map((e) => {
    const [, t, a, r = ""] = Te[e];
    return { name: e, label: t, category: a, keywords: r };
  })
);
function Ur(e) {
  return typeof e == "string" && Object.prototype.hasOwnProperty.call(Te, e);
}
function T({ name: e, label: t, ...a }) {
  if (!Ur(e)) return null;
  const [r] = Te[e], i = t || a["aria-label"] || a["aria-labelledby"];
  return /* @__PURE__ */ n(
    r,
    {
      role: i ? "img" : void 0,
      "aria-hidden": i ? void 0 : !0,
      "aria-label": t,
      ...a
    }
  );
}
const ve = ({ label: e = "加载中", size: t = 16 }) => /* @__PURE__ */ n(
  "span",
  {
    role: e ? "status" : void 0,
    "aria-label": e || void 0,
    "aria-hidden": !e || void 0,
    className: "air-spinner",
    style: { width: t, height: t }
  }
);
function se({
  variant: e = "secondary",
  size: t = "md",
  loading: a = !1,
  iconOnly: r = !1,
  leftIcon: i,
  rightIcon: l,
  disabled: s,
  className: o,
  children: c,
  ...d
}) {
  const m = s || a || "href" in d && d.href == null, u = M(
    "air-btn",
    `air-btn--${e}`,
    `air-btn--${t}`,
    r && "air-btn--icon",
    o
  ), h = /* @__PURE__ */ y(ae, { children: [
    a ? /* @__PURE__ */ n(ve, { size: 14, label: "" }) : i,
    !(r && a) && c,
    !a && l
  ] });
  return "href" in d ? /* @__PURE__ */ n(
    "a",
    {
      ...d,
      className: u,
      href: m ? void 0 : d.href,
      role: m ? "link" : d.role,
      "aria-disabled": m || d["aria-disabled"],
      "aria-busy": a || d["aria-busy"],
      tabIndex: m ? -1 : d.tabIndex,
      onClick: m ? (g) => {
        g.preventDefault(), g.stopPropagation();
      } : d.onClick,
      children: h
    }
  ) : /* @__PURE__ */ n(
    "button",
    {
      ...d,
      type: d.type ?? "button",
      disabled: m,
      "aria-busy": a || d["aria-busy"],
      className: u,
      children: h
    }
  );
}
function le({ label: e, variant: t = "ghost", title: a, ...r }) {
  return /* @__PURE__ */ n(
    se,
    {
      ...r,
      variant: t,
      iconOnly: !0,
      "aria-label": r["aria-label"] ?? e,
      title: a ?? e
    }
  );
}
function fa(e) {
  return /* @__PURE__ */ n(se, { ...e, href: e.href });
}
function ha({
  tone: e = "neutral",
  size: t = "sm",
  dot: a = !1,
  className: r,
  children: i,
  ...l
}) {
  return /* @__PURE__ */ y(
    "span",
    {
      className: M(
        "air-badge",
        `air-badge--${e}`,
        t === "md" && "air-badge--md",
        r
      ),
      ...l,
      children: [
        a && /* @__PURE__ */ n("span", { className: "air-badge__dot", "aria-hidden": "true" }),
        i
      ]
    }
  );
}
function ma({
  variant: e = "default",
  title: t,
  description: a,
  extra: r,
  footer: i,
  noPadding: l = !1,
  className: s,
  children: o,
  ...c
}) {
  const d = e === "interactive" && !!c.onClick, m = t !== void 0 || a !== void 0 || r !== void 0;
  return /* @__PURE__ */ y(
    "div",
    {
      className: M(
        "air-card",
        e === "recessed" && "air-card--recessed",
        e === "interactive" && "air-card--interactive",
        s
      ),
      ...c,
      role: c.role ?? (d ? "button" : void 0),
      tabIndex: c.tabIndex ?? (d ? 0 : void 0),
      onKeyDown: (u) => {
        var h;
        (h = c.onKeyDown) == null || h.call(c, u), !(!d || u.defaultPrevented || u.target !== u.currentTarget) && (u.key === "Enter" || u.key === " ") && (u.preventDefault(), u.repeat || u.currentTarget.click());
      },
      children: [
        m && /* @__PURE__ */ y("div", { className: "air-card__header", children: [
          /* @__PURE__ */ y("div", { children: [
            t !== void 0 && /* @__PURE__ */ n("h3", { className: "air-card__title", children: t }),
            a !== void 0 && /* @__PURE__ */ n("p", { className: "air-card__desc", children: a })
          ] }),
          r
        ] }),
        /* @__PURE__ */ n("div", { className: l ? void 0 : "air-card__body", children: o }),
        i !== void 0 && /* @__PURE__ */ n("div", { className: "air-card__footer", children: i })
      ]
    }
  );
}
function va({ label: e, value: t, hint: a, extra: r, className: i }) {
  return /* @__PURE__ */ y("div", { className: M("air-stat", i), children: [
    /* @__PURE__ */ y("div", { className: "air-stat__top", children: [
      /* @__PURE__ */ n("span", { children: e }),
      r
    ] }),
    /* @__PURE__ */ n("div", { className: "air-stat__value", children: t }),
    a !== void 0 && /* @__PURE__ */ n("div", { className: "air-stat__hint", children: a })
  ] });
}
function ga({ label: e, hint: t, error: a, required: r, htmlFor: i, className: l, children: s }) {
  return /* @__PURE__ */ y("div", { className: M("air-field", l), children: [
    e !== void 0 && /* @__PURE__ */ y("label", { className: "air-field__label", htmlFor: i, children: [
      e,
      r && /* @__PURE__ */ n("span", { className: "air-field__req", children: "*" })
    ] }),
    s,
    a ? /* @__PURE__ */ n("span", { className: "air-field__error", role: "alert", children: a }) : t && /* @__PURE__ */ n("span", { className: "air-field__hint", children: t })
  ] });
}
function Le({
  ref: e,
  size: t = "md",
  invalid: a = !1,
  onClear: r,
  showPasswordToggle: i,
  type: l,
  leftSlot: s,
  rightSlot: o,
  disabled: c,
  className: d,
  containerClassName: m,
  ...u
}) {
  const h = P(null);
  ze(e, () => h.current, []);
  const [g, k] = z(!1), x = l === "password" && i, S = r && !c && !u.readOnly && u.value != null && u.value !== "";
  return /* @__PURE__ */ y(
    "div",
    {
      className: M(
        "air-input-wrap",
        a && "air-input-wrap--invalid",
        c && "air-input-wrap--disabled",
        m
      ),
      children: [
        s && /* @__PURE__ */ n("span", { className: "air-input__addon", children: s }),
        /* @__PURE__ */ n(
          "input",
          {
            ref: h,
            type: x && g ? "text" : l,
            disabled: c,
            "aria-invalid": a || void 0,
            className: M(
              "air-input",
              t === "sm" && "air-input--sm",
              S && "air-input--clearable",
              d
            ),
            ...u
          }
        ),
        S && /* @__PURE__ */ n(
          "button",
          {
            className: "air-inline-action",
            type: "button",
            "aria-label": "清空",
            onMouseDown: (f) => f.preventDefault(),
            onClick: () => {
              var f;
              (f = h.current) == null || f.focus(), r();
            },
            children: /* @__PURE__ */ n(T, { name: "X", size: 14 })
          }
        ),
        x && /* @__PURE__ */ n(
          "button",
          {
            className: "air-inline-action",
            type: "button",
            disabled: c,
            "aria-label": g ? "隐藏密码" : "显示密码",
            onClick: () => k(!g),
            children: g ? /* @__PURE__ */ n(T, { name: "EyeOff", size: 15 }) : /* @__PURE__ */ n(T, { name: "Eye", size: 15 })
          }
        ),
        o && /* @__PURE__ */ n("span", { className: "air-input__addon air-input__addon--right", children: o })
      ]
    }
  );
}
function pa({ invalid: e = !1, className: t, ...a }) {
  return /* @__PURE__ */ n(
    "textarea",
    {
      "aria-invalid": e || void 0,
      className: M("air-textarea", e && "air-textarea--invalid", t),
      ...a
    }
  );
}
function Qe({
  kind: e,
  label: t,
  ref: a,
  onChange: r,
  className: i,
  disabled: l,
  size: s,
  indeterminate: o = !1,
  ...c
}) {
  const d = P(null);
  ze(a, () => d.current, []), j(() => {
    d.current && (d.current.indeterminate = o);
  });
  const m = e === "switch";
  return /* @__PURE__ */ y(
    "label",
    {
      className: M(
        "air-toggle-label",
        s === "sm" && "air-toggle-label--sm",
        l && "air-toggle-label--disabled",
        (!m || t !== void 0) && i
      ),
      children: [
        /* @__PURE__ */ y(
          "span",
          {
            className: M(
              m ? "air-switch" : "air-checkbox",
              m && t === void 0 && i
            ),
            children: [
              /* @__PURE__ */ n(
                "input",
                {
                  ...c,
                  type: "checkbox",
                  "aria-readonly": c.readOnly || c["aria-readonly"],
                  role: m ? "switch" : c.role,
                  onClick: (u) => {
                    var h;
                    c.readOnly ? u.preventDefault() : (h = c.onClick) == null || h.call(c, u);
                  },
                  ref: d,
                  disabled: l,
                  onChange: (u) => {
                    c.readOnly || r == null || r(u.currentTarget.checked), o && (u.currentTarget.indeterminate = !0);
                  }
                }
              ),
              m ? /* @__PURE__ */ n("span", { className: "air-switch__thumb" }) : o ? /* @__PURE__ */ n("span", { "aria-hidden": "true", children: "−" }) : /* @__PURE__ */ n(T, { name: "Check", size: 12, strokeWidth: 3, "aria-hidden": "true" })
            ]
          }
        ),
        t !== void 0 && /* @__PURE__ */ n("span", { children: t })
      ]
    }
  );
}
function ba(e) {
  return /* @__PURE__ */ n(Qe, { ...e, kind: "switch" });
}
function Ke({ indeterminate: e = !1, ...t }) {
  return /* @__PURE__ */ n(Qe, { ...t, indeterminate: e, kind: "checkbox" });
}
function Pe(e, t, a) {
  const [r, i] = z(e), l = P(a), s = r && !e;
  return j(() => {
    s || (l.current = a);
  }), j(() => {
    var d, m;
    if (e) {
      i(!0);
      return;
    }
    if (!r) return;
    const o = ((m = (d = t.current) == null ? void 0 : d.getAnimations) == null ? void 0 : m.call(d).filter(
      (u) => "transitionProperty" in u && ["opacity", "transform", "grid-template-rows"].includes(String(u.transitionProperty))
    )) ?? [];
    if (!o.length) {
      i(!1);
      return;
    }
    let c = !1;
    return Promise.allSettled(o.map((u) => u.finished)).then(() => {
      c || i(!1);
    }), () => {
      c = !0;
    };
  }, [e, r, t]), { present: e || r, leaving: s, content: s ? l.current : a };
}
function Ie(e, t = "base") {
  const a = getComputedStyle(e).getPropertyValue("--air-duration-" + t).trim();
  return a.endsWith("ms") ? parseFloat(a) : parseFloat(a) * 1e3 || 0;
}
function Fe(e, t = !1) {
  const a = P(null), r = P(null);
  return j(() => {
    const i = a.current, l = i == null ? void 0 : i.parentElement;
    if (!i || !l) return;
    const s = l.querySelector(e);
    function o(d = !1) {
      if (!i || !l) return;
      if (!s || !s.offsetWidth) {
        l.removeAttribute("data-air-indicator"), r.current = null;
        return;
      }
      const m = s.offsetLeft + (t ? 8 : 0), u = s.offsetTop + (t ? s.offsetHeight - 1 : 0), h = [t, m, u, s.offsetWidth, s.offsetHeight].join(",");
      if (r.current && i.dataset.target === h) {
        r.current = s;
        return;
      }
      i.dataset.target = h, i.style.transitionProperty = d ? "transform, width, height" : "none", i.style.transform = "translate(" + m + "px," + u + "px)", i.style.width = (t ? Math.max(0, s.offsetWidth - 16) : s.offsetWidth) + "px", i.style.height = (t ? 2 : s.offsetHeight) + "px", l.setAttribute("data-air-indicator", ""), r.current = s;
    }
    o(!!r.current && r.current !== s);
    const c = new ResizeObserver(() => o());
    c.observe(l);
    for (const d of l.children) d !== i && c.observe(d);
    return () => c.disconnect();
  }), a;
}
function Ye(e = !1) {
  const t = P(null), a = P(/* @__PURE__ */ new Map());
  return j(() => {
    const r = t.current, i = /* @__PURE__ */ new Map(), l = a.current;
    if (a.current = i, !r) return;
    const s = e ? r.offsetHeight : 0, o = Ie(r), c = getComputedStyle(r).getPropertyValue("--air-ease").trim() || "ease";
    for (const d of r.children)
      d instanceof HTMLElement && i.set(d, d.offsetTop - s);
    for (const [d, m] of i) {
      const u = l.get(d);
      if (!o || u === void 0 || u === m) continue;
      const h = d.getAnimations().find((k) => k.id === "air-move"), g = h && parseFloat(getComputedStyle(d).translate.split(" ")[1]) || 0;
      h == null || h.cancel(), d.animate([{ translate: "0 " + (u - m + g) + "px" }, { translate: "0 0" }], {
        id: "air-move",
        duration: o,
        easing: c
      });
    }
  }), t;
}
function Ne(e) {
  if (e)
    return () => {
      const t = e.parentElement;
      if (!t || !e.isConnected) return;
      const a = e.classList.contains("air-toast"), r = Ie(e, a ? "exit" : "fast");
      if (!r) return;
      const { left: i, top: l, width: s, height: o } = e.getBoundingClientRect();
      if (!s || !o) return;
      const c = e.closest("dialog[open]") ?? document.body, d = t.classList.contains("air-toast-viewport--bottom-right");
      queueMicrotask(() => {
        if (e.isConnected || !c.isConnected || !a && !t.isConnected) return;
        const m = e.cloneNode(!0);
        m.inert = !0, m.setAttribute("aria-hidden", "true"), m.removeAttribute("id"), m.querySelectorAll("[id]").forEach((k) => k.removeAttribute("id")), Object.assign(m.style, {
          animation: "none",
          pointerEvents: "none",
          position: "fixed",
          left: i + "px",
          top: l + "px",
          width: s + "px",
          height: o + "px",
          margin: 0,
          zIndex: "var(--air-z-toast)"
        }), c.appendChild(m);
        const u = a ? "translateY(" + (d ? 8 : -8) + "px)" : "scale(.88)", h = m.animate(
          [
            { opacity: 1, transform: "none" },
            { opacity: 0, transform: u }
          ],
          { duration: r, easing: "ease-in" }
        ), g = () => m.remove();
        h.finished.then(g, g);
      });
    };
}
function Hr({
  value: e,
  options: t,
  onChange: a,
  size: r = "md",
  className: i,
  ariaLabel: l
}) {
  const s = Fe(".air-segmented__item--active");
  return /* @__PURE__ */ y(
    "div",
    {
      role: "group",
      "aria-label": l,
      className: M("air-segmented", r === "sm" && "air-segmented--sm", i),
      children: [
        /* @__PURE__ */ n("span", { className: "air-indicator", ref: s, "aria-hidden": "true" }),
        t.map((o) => {
          const c = o.value === e;
          return /* @__PURE__ */ y(
            "button",
            {
              type: "button",
              "aria-pressed": c,
              disabled: o.disabled,
              onClick: () => a(o.value),
              className: M("air-segmented__item", c && "air-segmented__item--active"),
              children: [
                o.icon,
                /* @__PURE__ */ n("span", { children: o.label })
              ]
            },
            o.value
          );
        })
      ]
    }
  );
}
function wa({
  value: e,
  items: t,
  onChange: a,
  onClose: r,
  size: i,
  variant: l,
  className: s,
  ariaLabel: o
}) {
  const c = ue(), d = P(null), m = l === "segmented", u = Fe(".air-tabs__item--active", !m), h = t.filter((f) => !f.disabled), g = h.find((f) => f.value === e) ?? h[0], k = t.some((f) => f.content !== void 0);
  function x(f) {
    var v, p;
    (p = (v = d.current) == null ? void 0 : v.querySelectorAll('[role="tab"]')[t.indexOf(f)]) == null || p.focus();
  }
  function S(f) {
    if (!r || !f.closable || f.disabled) return;
    const v = h.indexOf(f), p = f === g ? h[v + 1] ?? h[v - 1] : g;
    p && (x(p), f === g && a(p.value)), r(f.value);
  }
  return /* @__PURE__ */ y(ae, { children: [
    /* @__PURE__ */ y(
      "div",
      {
        ref: d,
        role: "tablist",
        "aria-label": o,
        className: M("air-tabs", i === "sm" && "air-tabs--sm", m && "air-tabs--segmented", s),
        children: [
          /* @__PURE__ */ n("span", { className: "air-indicator", ref: u, "aria-hidden": "true" }),
          t.map((f, v) => {
            const p = f === g, _ = f.closable && r;
            return /* @__PURE__ */ y("div", { role: "presentation", className: "air-tabs__entry", children: [
              /* @__PURE__ */ y(
                "button",
                {
                  type: "button",
                  role: "tab",
                  disabled: f.disabled,
                  id: c + "-" + v,
                  "aria-controls": k ? c + "-panel" : void 0,
                  "aria-selected": p,
                  tabIndex: p ? 0 : -1,
                  onKeyDown: (w) => {
                    if (w.key === "Delete" && _) {
                      w.preventDefault(), S(f);
                      return;
                    }
                    const N = h.indexOf(f), H = {
                      Home: 0,
                      End: h.length - 1,
                      ArrowLeft: (N + h.length - 1) % h.length,
                      ArrowRight: (N + 1) % h.length
                    }, b = h[H[w.key]];
                    b && (w.preventDefault(), a(b.value), x(b));
                  },
                  onClick: () => a(f.value),
                  className: M("air-tabs__item", p && "air-tabs__item--active"),
                  children: [
                    f.icon,
                    /* @__PURE__ */ n("span", { children: f.label }),
                    f.badge
                  ]
                }
              ),
              _ && /* @__PURE__ */ n(
                "button",
                {
                  type: "button",
                  className: "air-inline-action",
                  disabled: f.disabled,
                  "aria-label": "关闭" + (typeof f.label == "string" ? f.label : f.value),
                  onClick: () => S(f),
                  children: /* @__PURE__ */ n(T, { name: "X", size: 13 })
                }
              )
            ] }, f.value);
          })
        ]
      }
    ),
    k && g && /* @__PURE__ */ n(
      "div",
      {
        role: "tabpanel",
        id: c + "-panel",
        "aria-labelledby": c + "-" + t.indexOf(g),
        tabIndex: 0,
        className: "air-tabs__panel",
        children: g.content
      },
      g.value
    )
  ] });
}
const _e = /* @__PURE__ */ new WeakMap();
function $r(e) {
  const { documentElement: t, body: a, defaultView: r } = e.ownerDocument, i = !!r && r.innerWidth > t.clientWidth, l = a.clientWidth;
  if (e.toggleAttribute("data-air-gutter", i), e.showModal(), !i || _e.has(t)) return;
  const s = a.clientWidth - l;
  if (s > 0) {
    _e.set(t, t.style.paddingInlineEnd);
    const o = parseFloat(r.getComputedStyle(t).paddingInlineEnd);
    t.style.paddingInlineEnd = `${o + s}px`;
  }
}
function Se(e) {
  const t = e.ownerDocument.documentElement, a = _e.get(t);
  a === void 0 || t.querySelector(".air-dialog:modal") || (t.style.paddingInlineEnd = a, _e.delete(t));
}
function Be(e) {
  if (e.target !== e.currentTarget) return !1;
  const { left: t, top: a, right: r, bottom: i } = e.currentTarget.getBoundingClientRect();
  return e.clientX < t || e.clientX >= r || e.clientY < a || e.clientY >= i;
}
function De({
  open: e,
  onClose: t,
  title: a,
  description: r,
  footer: i,
  size: l = "md",
  header: s,
  width: o,
  ariaLabel: c,
  initialFocus: d,
  dismissible: m = !0,
  hideCloseButton: u = !1,
  closeOnBackdrop: h = !0,
  keepMounted: g = !0,
  className: k,
  children: x
}) {
  const S = ue(), f = P(null), v = P(!1), { present: p, leaving: _, content: w } = Pe(
    e,
    f,
    /* @__PURE__ */ y(ae, { children: [
      (s !== void 0 || a !== void 0 || !u) && /* @__PURE__ */ y("div", { className: "air-dialog__header", children: [
        s ?? /* @__PURE__ */ y("div", { children: [
          a !== void 0 && /* @__PURE__ */ n("h3", { id: S, className: "air-dialog__title", children: a }),
          r !== void 0 && /* @__PURE__ */ n("p", { className: "air-dialog__desc", children: r })
        ] }),
        !u && /* @__PURE__ */ n(
          le,
          {
            disabled: !m,
            label: "关闭弹窗",
            size: "sm",
            variant: "ghost",
            onClick: t,
            children: /* @__PURE__ */ n(T, { name: "X", size: 16 })
          }
        )
      ] }),
      /* @__PURE__ */ n("div", { className: "air-dialog__body", children: x }),
      i !== void 0 && /* @__PURE__ */ n("div", { className: "air-dialog__footer", children: i })
    ] })
  );
  return j(() => {
    const N = f.current;
    return () => {
      N && (N.open && N.close(), Se(N));
    };
  }, []), j(() => {
    var H;
    const N = f.current;
    N && (e ? N.open || ($r(N), d && ((H = N.querySelector(d)) == null || H.focus())) : N.open && (N.close(), Se(N)));
  }, [e, d]), /* @__PURE__ */ n(
    "dialog",
    {
      ref: f,
      "aria-hidden": _ || void 0,
      "data-air-leaving": _ || void 0,
      inert: _ || void 0,
      "aria-label": c,
      style: { width: o },
      "aria-labelledby": a && s === void 0 ? S : void 0,
      className: M(
        "air-dialog",
        l === "sm" && "air-dialog--sm",
        l === "lg" && "air-dialog--lg",
        k
      ),
      onClose: (N) => Se(N.currentTarget),
      onCancel: (N) => {
        N.target === N.currentTarget && (N.preventDefault(), e && m && t());
      },
      onPointerDownCapture: (N) => {
        v.current = h && N.button === 0 && Be(N);
      },
      onClick: (N) => {
        h && v.current && Be(N) && e && m && t();
      },
      children: (p || g) && w
    }
  );
}
function Or({
  open: e,
  title: t,
  message: a,
  details: r,
  confirmLabel: i = "确认继续",
  cancelLabel: l = "取消",
  danger: s = !1,
  loading: o = !1,
  onConfirm: c,
  onCancel: d
}) {
  return /* @__PURE__ */ y(
    De,
    {
      open: e,
      onClose: d,
      initialFocus: "[data-cancel]",
      dismissible: !o,
      title: t,
      size: "sm",
      footer: /* @__PURE__ */ y(ae, { children: [
        /* @__PURE__ */ n(se, { "data-cancel": !0, variant: "secondary", onClick: d, disabled: o, children: l }),
        /* @__PURE__ */ n(se, { variant: s ? "danger" : "primary", onClick: c, loading: o, children: i })
      ] }),
      children: [
        /* @__PURE__ */ n("div", { style: { fontSize: "var(--air-text-base)", color: "var(--air-muted)", lineHeight: 1.6 }, children: a }),
        r && r.length > 0 && /* @__PURE__ */ n("ul", { className: "air-confirm-details", children: r.map((m, u) => /* @__PURE__ */ n("li", { children: m }, u)) })
      ]
    }
  );
}
const Ze = Ve(null), ya = ({ children: e }) => {
  const [t, a] = z(), r = P(void 0), i = he((s) => {
    var o;
    (o = r.current) == null || o.call(r, s), r.current = void 0, a(void 0);
  }, []), l = he(
    (s) => new Promise((o) => {
      var c;
      (c = r.current) == null || c.call(r, !1), r.current = o, a(s);
    }),
    []
  );
  return te(() => {
    const s = () => i(!1);
    return window.addEventListener("popstate", s), () => {
      var o;
      window.removeEventListener("popstate", s), (o = r.current) == null || o.call(r, !1);
    };
  }, [i]), /* @__PURE__ */ y(Ze.Provider, { value: l, children: [
    e,
    /* @__PURE__ */ n(
      Or,
      {
        ...t ?? { title: null, message: null },
        open: !!t,
        onCancel: () => i(!1),
        onConfirm: () => i(!0)
      }
    )
  ] });
}, ka = () => {
  const e = Xe(Ze);
  if (!e) throw new Error("useConfirm requires ConfirmProvider");
  return e;
};
function be({
  open: e,
  anchor: t,
  id: a,
  activeId: r,
  multiple: i,
  label: l,
  role: s = "listbox",
  width: o,
  maxHeight: c = 280,
  className: d,
  onDismiss: m,
  children: u
}) {
  var v;
  const h = P(null), { present: g, leaving: k, content: x } = Pe(e, h, u), S = P(m), f = P(null);
  return j(() => {
    var p;
    S.current = m, e && ((p = f.current) == null || p.call(f));
  }), j(() => {
    var Y, W;
    const p = t.current, _ = h.current;
    if (!e || !p || !_) return;
    for (const L of ((Y = _.closest("dialog[open]")) == null ? void 0 : Y.getAnimations()) ?? [])
      "transitionProperty" in L && L.transitionProperty === "transform" && L.finish();
    const w = window.visualViewport, N = 8, H = 5;
    function b() {
      if (!p || !_) return;
      const L = p.getBoundingClientRect(), K = (w == null ? void 0 : w.offsetLeft) ?? 0, Z = (w == null ? void 0 : w.offsetTop) ?? 0, F = (w == null ? void 0 : w.width) ?? document.documentElement.clientWidth, B = (w == null ? void 0 : w.height) ?? document.documentElement.clientHeight, V = Z + B;
      if (!L.width || L.bottom <= Z || L.top >= V) {
        S.current();
        return;
      }
      const ce = Math.min(
        o ?? Math.max(L.width, 200),
        Math.max(0, F - N * 2)
      );
      _.style.width = `${ce}px`, _.style.left = `${Math.max(
        K + N,
        Math.min(L.left, K + F - N - ce)
      )}px`;
      const ne = Math.max(0, V - N - L.bottom - H), Q = Math.max(0, L.top - H - Z - N), de = c, D = ne < Math.min(_.scrollHeight + 4, de) && Q > ne;
      _.style.maxHeight = `${Math.min(de, D ? Q : ne)}px`, _.dataset.side = D ? "top" : "bottom", _.style.top = `${D ? L.top - H - _.offsetHeight : L.bottom + H}px`;
    }
    function E(L) {
      L.target instanceof Node && (_ != null && _.contains(L.target)) || b();
    }
    function I(L) {
      const K = L.composedPath();
      p && _ && !K.includes(p) && !K.includes(_) && S.current();
    }
    f.current = b, b();
    function $(L) {
      L.key !== "Escape" || L.isComposing || L.defaultPrevented || (L.preventDefault(), L.stopPropagation(), S.current(), s !== "tooltip" && (p == null || p.focus({ preventScroll: !0 })));
    }
    s === "listbox" ? (W = _.querySelector(".air-dropdown__search input")) == null || W.focus({ preventScroll: !0 }) : (s === "dialog" || s === "menu") && (_.querySelector("button:not(:disabled), input:not(:disabled), a[href]") ?? _).focus({ preventScroll: !0 }), document.addEventListener("keydown", $);
    const O = new ResizeObserver(b);
    return O.observe(p), O.observe(_), document.addEventListener("pointerdown", I, !0), document.addEventListener("focusin", I, !0), window.addEventListener("scroll", E, !0), window.addEventListener("resize", b), w == null || w.addEventListener("resize", b), w == null || w.addEventListener("scroll", b), () => {
      document.removeEventListener("keydown", $), f.current = null, O.disconnect(), document.removeEventListener("pointerdown", I, !0), document.removeEventListener("focusin", I, !0), window.removeEventListener("scroll", E, !0), window.removeEventListener("resize", b), w == null || w.removeEventListener("resize", b), w == null || w.removeEventListener("scroll", b);
    };
  }, [e, t, s, o, c]), j(() => {
    const p = h.current;
    if (!e || !p || !r) return;
    const _ = document.getElementById(r);
    !_ || !p.contains(_) || _.scrollIntoView({ block: "nearest" });
  }, [e, r]), g ? je(
    /* @__PURE__ */ n(
      "div",
      {
        ref: h,
        "aria-hidden": k || void 0,
        "data-air-leaving": k || void 0,
        inert: k,
        className: M("air-dropdown", d),
        role: s,
        "aria-multiselectable": s === "listbox" ? i : void 0,
        tabIndex: s === "dialog" || s === "menu" ? -1 : void 0,
        id: a,
        "aria-label": l,
        onMouseDown: (p) => {
          s === "listbox" && !(p.target instanceof HTMLInputElement) && p.preventDefault();
        },
        children: x
      }
    ),
    ((v = t.current) == null ? void 0 : v.closest("dialog[open]")) ?? document.body
  ) : null;
}
const Kr = ({ id: e, className: t, width: a = 320, ...r }) => {
  const i = ue();
  return /* @__PURE__ */ n(
    be,
    {
      role: "dialog",
      width: a,
      id: e ?? i,
      className: M("air-popover", t),
      ...r
    }
  );
}, Na = ({ content: e, children: t }) => {
  const a = ue(), r = P(null), [i, l] = z(!1), [s, o] = z(null), c = i || !!s;
  return j(() => {
    if (!s) return;
    const d = s.getAttribute("aria-describedby");
    return s.setAttribute("aria-describedby", [d, a].filter(Boolean).join(" ")), () => {
      var u;
      const m = (u = s.getAttribute("aria-describedby")) == null ? void 0 : u.split(/\s+/).filter((h) => h !== a).join(" ");
      m ? s.setAttribute("aria-describedby", m) : s.removeAttribute("aria-describedby");
    };
  }, [a, s]), /* @__PURE__ */ y(
    "span",
    {
      ref: r,
      className: "air-tooltip-trigger",
      onMouseEnter: () => l(!0),
      onMouseLeave: () => l(!1),
      onFocus: (d) => o(d.target),
      onBlur: () => o(null),
      children: [
        t,
        /* @__PURE__ */ n(
          be,
          {
            open: c,
            anchor: r,
            id: a,
            role: "tooltip",
            width: 200,
            className: "air-tooltip",
            label: typeof e == "string" ? e : "说明",
            onDismiss: () => {
              l(!1), o(null);
            },
            children: e
          }
        )
      ]
    }
  );
}, _a = ({
  items: e,
  children: t,
  label: a,
  ...r
}) => {
  const i = ue(), l = P(null), [s, o] = z(!1), c = r.disabled || r.loading, d = s && !c;
  return ze(r.ref, () => l.current, []), te(() => {
    c && o(!1);
  }, [c]), /* @__PURE__ */ y(ae, { children: [
    /* @__PURE__ */ n(
      se,
      {
        ...r,
        ref: l,
        "aria-haspopup": "menu",
        "aria-expanded": d,
        "aria-controls": d ? i : void 0,
        onClick: (m) => {
          var u;
          (u = r.onClick) == null || u.call(r, m), m.defaultPrevented || o(!s);
        },
        onKeyDown: (m) => {
          var u;
          (u = r.onKeyDown) == null || u.call(r, m), !m.defaultPrevented && m.key === "ArrowDown" && (m.preventDefault(), o(!0));
        },
        children: t
      }
    ),
    /* @__PURE__ */ n(
      be,
      {
        open: d,
        anchor: l,
        id: i,
        role: "menu",
        label: a,
        className: "air-menu",
        onDismiss: () => o(!1),
        children: /* @__PURE__ */ n(
          "div",
          {
            onKeyDown: (m) => {
              var k;
              const u = [
                ...m.currentTarget.querySelectorAll("button:enabled")
              ], h = u.indexOf(m.target);
              if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(m.key)) return;
              m.preventDefault();
              const g = m.key === "Home" ? 0 : m.key === "End" ? u.length - 1 : (h + (m.key === "ArrowDown" ? 1 : -1) + u.length) % u.length;
              (k = u[g]) == null || k.focus();
            },
            children: e.map((m, u) => {
              var h;
              return /* @__PURE__ */ y("div", { children: [
                m.group && m.group !== ((h = e[u - 1]) == null ? void 0 : h.group) && /* @__PURE__ */ n("small", { children: m.group }),
                /* @__PURE__ */ n(
                  "button",
                  {
                    role: "menuitem",
                    tabIndex: -1,
                    type: "button",
                    disabled: m.disabled,
                    "data-danger": m.danger,
                    className: "air-dropdown__option",
                    onClick: () => {
                      var g;
                      o(!1), (g = l.current) == null || g.focus(), m.onSelect();
                    },
                    children: m.label
                  }
                )
              ] }, m.id);
            })
          }
        )
      }
    )
  ] });
}, Ca = ({
  className: e,
  side: t = "right",
  ...a
}) => /* @__PURE__ */ n(De, { ...a, className: M("air-drawer", "air-drawer--" + t, e) }), Ce = (e) => String(e).padStart(2, "0");
function Br() {
  const e = /* @__PURE__ */ new Date();
  return `${e.getFullYear()}-${Ce(e.getMonth() + 1)}-${Ce(e.getDate())}`;
}
const ee = (e) => Number(e.slice(0, 4)) * 12 + Number(e.slice(5, 7)) - 1, we = (e, t) => `${String(Math.floor(e / 12)).padStart(4, "0")}-${Ce(e % 12 + 1)}-${Ce(t)}`, Ee = (e) => {
  const t = new Date(we(e, 1));
  return t.setUTCMonth(t.getUTCMonth() + 1, 0), t.getUTCDate();
}, Me = (e) => (new Date(e).getUTCDay() + 6) % 7, Rr = (e, t) => (Date.parse(t) - Date.parse(e)) / 864e5 + 1, ye = (e) => {
  if (!/^\d{4}-\d\d-\d\d$/.test(e) || e < "0001-01-01") return !1;
  const t = Date.parse(e);
  return Number.isFinite(t) && new Date(t).toISOString().slice(0, 10) === e;
}, ke = (e, t, a) => e < t ? t : e > a ? a : e, qr = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 };
function Gr(e, t, a, r, i) {
  if (t === "PageUp" || t === "PageDown") {
    const o = ee(e) + (t === "PageUp" ? -1 : 1) * (a ? 12 : 1);
    return o < ee(r) ? r : o > ee(i) ? i : ke(we(o, Math.min(Number(e.slice(8)), Ee(o))), r, i);
  }
  const l = t === "Home" ? -Me(e) : t === "End" ? 6 - Me(e) : qr[t];
  if (l === void 0) return;
  const s = Date.parse(e) + l * 864e5;
  return s <= Date.parse(r) ? r : s >= Date.parse(i) ? i : new Date(s).toISOString().slice(0, 10);
}
const Wr = ["一", "二", "三", "四", "五", "六", "日"], Re = (e, t) => e <= t ? { start: e, end: t } : { start: t, end: e }, xe = ({ start: e, end: t }) => e === t ? e : e + " 至 " + t, qe = (e) => Math.floor(e / 12) + " 年 " + (e % 12 + 1) + " 月";
function Da({
  value: e,
  onChange: t,
  presets: a = [],
  min: r = "0001-01-01",
  max: i = "9999-12-31",
  today: l = Br(),
  label: s = "日期范围",
  disabled: o,
  size: c,
  className: d
}) {
  const m = P(null), u = P(null), h = ue(), [g, k] = z(!1), [x, S] = z(!1), [f, v] = z(null), [p, _] = z(""), [w, N] = z(""), [H, b] = z(l), [E, I] = z(ee(l)), $ = P(!1), O = o || !ye(r) || !ye(i) || r > i, Y = (A) => !!A && ye(A.start) && ye(A.end) && A.start >= r && A.end <= i && A.start <= A.end, W = ee(r), L = ee(i), K = x || W === L ? 1 : 2, Z = Math.max(W, Math.min(E, L - K + 1)), F = Z + K - 1, B = p ? Re(p, w || p) : f, V = ke(H, r, i), ce = !p && Y(f);
  function ne(A, q) {
    const R = Y(A) ? A : null, re = (R == null ? void 0 : R.end) ?? ke(l, r, i);
    v(R), _(""), N(""), b(re), I(ee(re) - (q ? 0 : 1));
  }
  function Q() {
    if (!g) {
      const A = window.matchMedia("(max-width: 607px)").matches;
      S(A), ne(e, A), $.current = !0;
    }
    k(!g);
  }
  function de() {
    var A;
    k(!1), (A = m.current) == null || A.focus({ preventScroll: !0 });
  }
  te(() => {
    if (!g) return;
    if (O) {
      k(!1);
      return;
    }
    const A = window.matchMedia("(max-width: 607px)"), q = () => S(A.matches);
    return A.addEventListener("change", q), () => A.removeEventListener("change", q);
  }, [g, O]), j(() => {
    var A, q;
    if (g) {
      if (ee(V) < Z || ee(V) > F) {
        I(ee(V) - K + 1);
        return;
      }
      $.current && ((q = (A = u.current) == null ? void 0 : A.querySelector('[tabindex="0"]')) == null || q.focus({ preventScroll: !0 }), $.current = !1);
    }
  }, [g, V, Z, F, K]);
  function D(A) {
    N(""), b(A), p && p >= r && p <= i ? (v(Re(p, A)), _("")) : (_(A), v(null));
  }
  function G(A, q) {
    if (A.altKey || A.metaKey || A.ctrlKey) return;
    const R = Gr(q, A.key, A.shiftKey, r, i);
    R && (A.preventDefault(), R !== q && ($.current = !0, b(R), p && N(R), ee(R) < Z && I(ee(R)), ee(R) > F && I(ee(R) - K + 1)));
  }
  function X(A) {
    const q = Math.max(W, Math.min(Z + A, L - K + 1)), R = Math.max(q, Math.min(ee(V) + A, q + K - 1));
    I(q), N(""), b(ke(we(R, Math.min(Number(V.slice(8)), Ee(R))), r, i));
  }
  function J(A) {
    const q = Me(we(A, 1)), R = Ee(A);
    return /* @__PURE__ */ y("div", { className: "air-range__month", role: "group", "aria-label": qe(A), children: [
      /* @__PURE__ */ n("div", { className: "air-range__heading", children: qe(A) }),
      /* @__PURE__ */ n("div", { className: "air-range__week", "aria-hidden": "true", children: Wr.map((re) => /* @__PURE__ */ n("span", { children: re }, re)) }),
      /* @__PURE__ */ n("div", { className: "air-range__grid", children: Array.from({ length: R }, (re, ie) => {
        const C = we(A, ie + 1), U = (B == null ? void 0 : B.start) === C, oe = (B == null ? void 0 : B.end) === C, ge = B && C >= B.start && C <= B.end;
        return /* @__PURE__ */ n(
          "button",
          {
            type: "button",
            tabIndex: C === V ? 0 : -1,
            "aria-label": C,
            "aria-current": C === l ? "date" : void 0,
            "aria-pressed": !!f && C >= f.start && C <= f.end || C === p,
            className: M(
              "air-range__day",
              ge && "is-in-range",
              U && "is-start",
              oe && "is-end"
            ),
            style: ie === 0 ? { gridColumnStart: q + 1 } : void 0,
            disabled: C < r || C > i,
            onPointerEnter: (fe) => {
              p && fe.pointerType !== "touch" && !fe.currentTarget.disabled && N(C);
            },
            onKeyDown: (fe) => G(fe, C),
            onClick: () => D(C),
            children: /* @__PURE__ */ n("span", { children: ie + 1 })
          },
          C
        );
      }) })
    ] }, A);
  }
  return /* @__PURE__ */ y(ae, { children: [
    /* @__PURE__ */ n(
      se,
      {
        ref: m,
        className: M("air-range-trigger", d),
        size: c,
        disabled: O,
        "aria-haspopup": "dialog",
        "aria-expanded": g,
        "aria-controls": g ? h : void 0,
        "aria-label": e ? s + "，" + xe(e) : s,
        leftIcon: /* @__PURE__ */ n(T, { name: "Calendar", size: 15 }),
        onClick: Q,
        children: e ? xe(e) : s
      }
    ),
    /* @__PURE__ */ y(
      Kr,
      {
        id: h,
        anchor: m,
        className: "air-range",
        label: s,
        open: g,
        width: K === 1 ? 316 : 578,
        maxHeight: 520,
        onDismiss: () => k(!1),
        children: [
          a.length > 0 && /* @__PURE__ */ n("div", { className: "air-range__presets", children: a.map((A) => /* @__PURE__ */ n(
            se,
            {
              size: "sm",
              variant: "ghost",
              "aria-pressed": (f == null ? void 0 : f.start) === A.value.start && f.end === A.value.end,
              disabled: !Y(A.value),
              onClick: () => ne(A.value, x),
              children: A.label
            },
            A.label
          )) }),
          /* @__PURE__ */ y("div", { className: "air-range__calendars", ref: u, onPointerLeave: () => N(""), children: [
            /* @__PURE__ */ y("div", { className: "air-range__previous", children: [
              /* @__PURE__ */ n(
                le,
                {
                  size: "xs",
                  label: "上一年",
                  disabled: Z === W,
                  onClick: () => X(-12),
                  children: /* @__PURE__ */ n(zr, { size: 15 })
                }
              ),
              /* @__PURE__ */ n(
                le,
                {
                  size: "xs",
                  label: "上个月",
                  disabled: Z === W,
                  onClick: () => X(-1),
                  children: /* @__PURE__ */ n(We, { size: 15 })
                }
              )
            ] }),
            J(Z),
            K === 2 && J(F),
            /* @__PURE__ */ y("div", { className: "air-range__next", children: [
              /* @__PURE__ */ n(
                le,
                {
                  size: "xs",
                  label: "下个月",
                  disabled: F === L,
                  onClick: () => X(1),
                  children: /* @__PURE__ */ n(Ge, { size: 15 })
                }
              ),
              /* @__PURE__ */ n(
                le,
                {
                  size: "xs",
                  label: "下一年",
                  disabled: F === L,
                  onClick: () => X(12),
                  children: /* @__PURE__ */ n(Tr, { size: 15 })
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ y("div", { className: "air-range__footer", children: [
            /* @__PURE__ */ n("div", { className: "air-range__summary", role: "status", children: p ? p + "　请选择结束日期" : f ? /* @__PURE__ */ y(ae, { children: [
              xe(f),
              " ",
              /* @__PURE__ */ y("strong", { children: [
                "共 ",
                Rr(f.start, f.end),
                " 天"
              ] })
            ] }) : "请选择开始日期" }),
            /* @__PURE__ */ n(se, { size: "sm", variant: "ghost", onClick: de, children: "取消" }),
            /* @__PURE__ */ n(
              se,
              {
                size: "sm",
                variant: "primary",
                disabled: !ce,
                onClick: () => {
                  ce && (t(f), de());
                },
                children: "应用"
              }
            )
          ] })
        ]
      }
    )
  ] });
}
function Je(e) {
  return e.normalize("NFKC").toLowerCase().trim();
}
function Xr(e, t) {
  if (t.length === 0) return !0;
  const a = [e.label, e.hint ?? "", ...e.keywords ?? []].map(Je).join(" ");
  return t.every((r) => a.includes(r));
}
function et({ itemCount: e, children: t }) {
  const a = P(null), [r, i] = z(!1), [l, s] = z(!1), o = he(() => {
    const c = a.current;
    c && (i(c.scrollTop > 2), s(c.scrollTop + c.clientHeight < c.scrollHeight - 2));
  }, []);
  return te(() => {
    o();
    const c = a.current;
    if (!c) return;
    const d = new ResizeObserver(o);
    return d.observe(c), () => d.disconnect();
  }, [e, o]), /* @__PURE__ */ n(
    "div",
    {
      className: "air-dropdown__list-wrap",
      "data-scroll-top": r ? "true" : void 0,
      "data-scroll-bottom": l ? "true" : void 0,
      children: /* @__PURE__ */ n("div", { ref: a, className: "air-dropdown__list", onScroll: o, children: t })
    }
  );
}
function Ue(e, t) {
  const [a, r] = z(-1), i = a < 0 || e[a] && !t(e[a]) ? a : e.findIndex((s) => !t(s));
  function l(s) {
    const o = s === "ArrowUp" || s === "End" ? -1 : 1, c = o === 1 ? 0 : e.length - 1, d = i < 0 || s === "Home" || s === "End" ? c : i + o;
    for (let m = d; m >= 0 && m < e.length; m += o)
      if (!t(e[m])) {
        r(m);
        break;
      }
  }
  return { active: i, setActive: r, move: l };
}
function He(e, t, a) {
  const r = Je(t).split(/\s+/).filter(Boolean);
  return r.length ? e.filter((i) => a ? a(i, t) : Xr(i, r)) : e;
}
function Sa({
  label: e = "选择项",
  id: t,
  onClear: a,
  loading: r = !1,
  invalid: i = !1,
  size: l = "md",
  value: s,
  options: o,
  onChange: c,
  placeholder: d = "请选择…",
  "aria-describedby": m,
  filterOption: u,
  searchable: h = !1,
  searchPlaceholder: g = "搜索关键词…",
  emptyText: k = "没有匹配的选项",
  disabled: x = !1,
  className: S
}) {
  const f = ue(), v = P({ text: "", time: 0 }), p = P(null), [_, w] = z(!1), [N, H] = z(""), b = o.findIndex((D) => D.value === s), E = b >= 0 ? o[b] : void 0, I = x || r || o.length === 0, $ = _ && !I;
  te(() => {
    I && F();
  }, [I]);
  const O = me(
    () => He(o, h ? N : "", u),
    [o, N, h, u]
  ), { active: Y, setActive: W, move: L } = Ue(
    O,
    (D) => !!D.disabled
  ), K = $ && O[Y] ? `${f}-${Y}` : void 0, Z = o.length > 8;
  function F() {
    v.current = { text: "", time: 0 }, w(!1), W(-1), H("");
  }
  function B(D = Math.max(0, b), G = !1) {
    if (!I) {
      if (H(""), G) {
        let X = o.length - 1;
        for (; X >= 0 && o[X].disabled; ) X--;
        W(X);
      } else W(D);
      w(!0);
    }
  }
  function V(D) {
    var G;
    !D || D.disabled || (F(), (G = p.current) == null || G.focus({ preventScroll: !0 }), D.value !== s && c(D.value));
  }
  function ce(D) {
    if (I || D.nativeEvent.isComposing || (D.key === "Escape" && $ ? (D.preventDefault(), F()) : D.key === "Enter" || D.key === " " ? (D.preventDefault(), $ ? V(O[Y]) : B()) : D.key === "ArrowDown" || D.key === "ArrowUp" ? (D.preventDefault(), $ ? L(D.key) : B(Math.max(0, b), b < 0 && D.key === "ArrowUp")) : (D.key === "Home" || D.key === "End") && (D.preventDefault(), $ ? L(D.key) : B(0, D.key === "End")), D.defaultPrevented) || D.key.length !== 1 || D.altKey || D.ctrlKey || D.metaKey) return;
    const G = performance.now(), X = D.key.normalize("NFKC").toLowerCase(), J = G - v.current.time < 700 ? v.current.text : "", A = J !== "" && [...J].every((re) => re === X), q = A ? X : J + X, R = ($ ? Y : b) + (J && !A ? 0 : 1);
    v.current = { text: q, time: G };
    for (let re = 0; re < o.length; re++) {
      const ie = (R + re + o.length) % o.length;
      if (!o[ie].disabled && o[ie].label.normalize("NFKC").toLowerCase().startsWith(q)) {
        D.preventDefault(), B(ie);
        break;
      }
    }
  }
  function ne(D) {
    var G;
    D.nativeEvent.isComposing || (D.key === "Escape" ? (D.preventDefault(), F(), (G = p.current) == null || G.focus({ preventScroll: !0 })) : D.key === "ArrowDown" || D.key === "ArrowUp" ? (D.preventDefault(), L(D.key)) : D.key === "Enter" && O.length > 0 && (D.preventDefault(), V(O[Y])));
  }
  const Q = s != null && (s !== "" || !!E) && !x && !r, de = /* @__PURE__ */ y(
    "button",
    {
      "aria-invalid": i || void 0,
      "aria-busy": r || void 0,
      "aria-describedby": m,
      "aria-haspopup": "listbox",
      "data-value": String(s ?? ""),
      id: t,
      ref: p,
      type: "button",
      role: "combobox",
      "aria-label": e,
      "aria-expanded": $,
      "aria-controls": $ ? f : void 0,
      "aria-activedescendant": K,
      disabled: I,
      className: M(
        "air-select-trigger",
        l === "sm" && "air-select-trigger--sm",
        !a && S
      ),
      onClick: () => $ ? F() : B(),
      onKeyDown: ce,
      children: [
        /* @__PURE__ */ y("span", { className: E ? void 0 : "air-select-trigger__placeholder", children: [
          (E == null ? void 0 : E.icon) && /* @__PURE__ */ n("span", { className: "air-select-icon", children: E.icon }),
          E ? E.label : d
        ] }),
        r ? /* @__PURE__ */ n(ve, { size: 14, label: "" }) : /* @__PURE__ */ n(T, { name: "ChevronDown", size: 15, className: "air-select-trigger__caret" })
      ]
    }
  );
  return /* @__PURE__ */ y(ae, { children: [
    a ? /* @__PURE__ */ y("div", { className: M("air-select-clearable", S), children: [
      de,
      Q && /* @__PURE__ */ n(
        "button",
        {
          type: "button",
          "aria-label": "清空" + e,
          className: "air-inline-action",
          onClick: () => {
            var D;
            F(), (D = p.current) == null || D.focus(), a();
          },
          children: /* @__PURE__ */ n(T, { name: "X", size: 14 })
        }
      )
    ] }) : de,
    /* @__PURE__ */ y(
      be,
      {
        open: $,
        anchor: p,
        id: f,
        activeId: K,
        label: e,
        onDismiss: F,
        children: [
          h && /* @__PURE__ */ n("div", { className: "air-dropdown__search", children: /* @__PURE__ */ n(
            "input",
            {
              type: "search",
              "aria-label": "筛选" + e,
              "aria-controls": f,
              "aria-activedescendant": K,
              value: N,
              placeholder: g,
              onChange: (D) => {
                H(D.target.value), W(0);
              },
              onKeyDown: ne
            }
          ) }),
          /* @__PURE__ */ n(et, { itemCount: O.length, children: O.length === 0 ? /* @__PURE__ */ n("div", { className: "air-dropdown__empty", children: k }) : O.map((D, G) => {
            const X = D.value === s;
            return /* @__PURE__ */ y(
              "button",
              {
                id: `${f}-${G}`,
                type: "button",
                role: "option",
                tabIndex: -1,
                "data-value": String(D.value),
                disabled: D.disabled,
                "aria-selected": X,
                "data-active": G === Y ? "true" : void 0,
                className: M(
                  "air-dropdown__option",
                  X && "air-dropdown__option--selected"
                ),
                onMouseEnter: () => !D.disabled && W(G),
                onMouseDown: (J) => {
                  J.button === 0 && (J.preventDefault(), V(D));
                },
                onClick: (J) => {
                  J.detail === 0 && V(D);
                },
                children: [
                  /* @__PURE__ */ y("span", { className: "air-dropdown__option-main", children: [
                    X && /* @__PURE__ */ n(T, { name: "Check", size: 14 }),
                    D.icon,
                    /* @__PURE__ */ n("span", { className: "air-dropdown__option-label", children: D.label })
                  ] }),
                  D.hint && /* @__PURE__ */ n("span", { className: "air-dropdown__option-hint", children: D.hint })
                ]
              },
              String(D.value)
            );
          }) }),
          Z && /* @__PURE__ */ y("div", { className: "air-dropdown__footer", children: [
            /* @__PURE__ */ n("span", { children: N.trim() ? `匹配 ${O.length} / ${o.length} 项` : `共 ${o.length} 项` }),
            /* @__PURE__ */ n("span", { children: "↑↓ 切换 · Enter 确认" })
          ] })
        ]
      }
    )
  ] });
}
function xa({
  label: e = "多选项",
  id: t,
  "aria-describedby": a,
  searchable: r = !0,
  filterOption: i,
  loading: l = !1,
  invalid: s = !1,
  size: o = "md",
  maxTagCount: c,
  removable: d = !0,
  clearable: m = !0,
  values: u,
  options: h,
  onChange: g,
  placeholder: k = "搜索并选择多项…",
  searchPlaceholder: x = "输入名称筛选…",
  emptyText: S = "没有匹配的选项",
  max: f,
  maxVisible: v,
  selectedFirst: p,
  hintPosition: _,
  renderTag: w,
  disabled: N = !1,
  className: H
}) {
  const b = ue(), E = P(null), [I, $] = z(!1), [O, Y] = z(""), W = me(() => new Map(h.map((C) => [C.value, C])), [h]), L = me(() => new Set(u), [u]), [K, Z] = z(/* @__PURE__ */ new Set()), F = N || l, B = I && !F, V = f !== void 0 && u.length >= f, ce = u.slice(0, c === void 0 ? void 0 : Math.max(0, c)), ne = me(() => r && O.trim() ? He(h, O, i) : p ? [...h].sort((C, U) => Number(K.has(U.value)) - Number(K.has(C.value))) : h, [h, O, r, i, p, K]), Q = ne.slice(0, v), de = (C) => !!C.disabled || V && !L.has(C.value), { active: D, setActive: G, move: X } = Ue(Q, de), J = B && Q[D] ? `${b}-${D}` : void 0;
  function A() {
    $(!1), Y(""), G(-1);
  }
  te(() => {
    F && A();
  }, [F]);
  function q() {
    if (!F) {
      if (I) return A();
      Z(L), $(!0), G(r ? -1 : 0);
    }
  }
  function R(C) {
    var U;
    C.nativeEvent.isComposing || F || (C.key === "Escape" ? (C.preventDefault(), A(), (U = E.current) == null || U.focus()) : C.key === "ArrowUp" || C.key === "ArrowDown" || !r && (C.key === "Home" || C.key === "End") ? (C.preventDefault(), X(C.key)) : C.key === "Enter" || !r && C.key === " " ? (C.preventDefault(), Q[D] && ie(Q[D].value)) : C.key === "Backspace" && d && !O && u.length && (C.preventDefault(), ie(u[u.length - 1])));
  }
  const re = h.length > 8 || f !== void 0 || ne.length > Q.length;
  function ie(C) {
    var U;
    F || (U = W.get(C)) != null && U.disabled || (L.has(C) ? g(u.filter((oe) => oe !== C)) : V || g([...u, C]));
  }
  return /* @__PURE__ */ y(ae, { children: [
    /* @__PURE__ */ y(
      "div",
      {
        id: t,
        ref: E,
        role: "combobox",
        tabIndex: F ? -1 : 0,
        "aria-busy": l || void 0,
        "aria-invalid": s || void 0,
        "aria-describedby": a,
        "aria-label": e,
        "aria-disabled": F,
        "aria-expanded": B,
        "aria-controls": B ? b : void 0,
        "aria-activedescendant": J,
        className: M("air-select-trigger", o === "sm" && "air-select-trigger--sm", H),
        onClick: q,
        onKeyDown: (C) => {
          if (!(F || C.target !== C.currentTarget || C.nativeEvent.isComposing)) {
            if (B) return R(C);
            ["Enter", " ", "ArrowDown", "ArrowUp"].includes(C.key) && (C.preventDefault(), q());
          }
        },
        children: [
          /* @__PURE__ */ y("div", { className: "air-multi-tags", children: [
            u.length === 0 ? /* @__PURE__ */ n("span", { className: "air-select-trigger__placeholder", children: k }) : ce.map((C) => {
              const U = W.get(C);
              return /* @__PURE__ */ y("span", { ref: Ne, className: "air-multi-tag", children: [
                /* @__PURE__ */ n("span", { children: w ? w(C, U) : (U == null ? void 0 : U.label) ?? String(C) }),
                d && /* @__PURE__ */ n(
                  "button",
                  {
                    type: "button",
                    className: "air-multi-tag__remove",
                    disabled: F || (U == null ? void 0 : U.disabled),
                    "aria-label": `移除 ${(U == null ? void 0 : U.label) ?? String(C)}`,
                    onClick: (oe) => {
                      oe.stopPropagation(), ie(C);
                    },
                    children: /* @__PURE__ */ n(T, { name: "X", size: 12 })
                  }
                )
              ] }, String(C));
            }),
            ce.length < u.length && /* @__PURE__ */ y("span", { ref: Ne, className: "air-multi-tag", children: [
              "+",
              u.length - ce.length
            ] })
          ] }),
          m && !F && u.some((C) => {
            var U;
            return !((U = W.get(C)) != null && U.disabled);
          }) && /* @__PURE__ */ n(
            "button",
            {
              type: "button",
              className: "air-multi-tag__remove",
              "aria-label": "清空全部",
              onClick: (C) => {
                C.stopPropagation(), g(u.filter((U) => {
                  var oe;
                  return (oe = W.get(U)) == null ? void 0 : oe.disabled;
                }));
              },
              children: /* @__PURE__ */ n(T, { name: "X", size: 14 })
            }
          ),
          l ? /* @__PURE__ */ n(ve, { size: 14, label: "" }) : /* @__PURE__ */ n(T, { name: "ChevronDown", size: 15, className: "air-select-trigger__caret" })
        ]
      }
    ),
    /* @__PURE__ */ y(
      be,
      {
        open: B,
        anchor: E,
        id: b,
        activeId: J,
        label: e,
        multiple: !0,
        onDismiss: A,
        children: [
          r && /* @__PURE__ */ n("div", { className: "air-dropdown__search", children: /* @__PURE__ */ n(
            "input",
            {
              "aria-controls": b,
              "aria-activedescendant": J,
              "aria-label": "筛选" + e,
              value: O,
              placeholder: f !== void 0 ? `${x}（已选 ${u.length}/${f}）` : x,
              onChange: (C) => {
                Y(C.target.value), G(0);
              },
              onKeyDown: R
            }
          ) }),
          /* @__PURE__ */ n(et, { itemCount: Q.length, children: Q.length === 0 ? /* @__PURE__ */ n("div", { className: "air-dropdown__empty", children: S }) : Q.map((C, U) => {
            const oe = L.has(C.value), ge = de(C);
            return /* @__PURE__ */ y(
              "button",
              {
                id: `${b}-${U}`,
                type: "button",
                role: "option",
                tabIndex: -1,
                "data-value": String(C.value),
                disabled: ge,
                "aria-selected": oe,
                "data-active": U === D ? "true" : void 0,
                className: M(
                  "air-dropdown__option",
                  _ === "below" && "air-dropdown__option--stacked",
                  oe && "air-dropdown__option--selected"
                ),
                onMouseEnter: () => !ge && G(U),
                onClick: (fe) => {
                  fe.detail === 0 && !ge && ie(C.value);
                },
                onMouseDown: (fe) => {
                  fe.button !== 0 || ge || (fe.preventDefault(), ie(C.value));
                },
                children: [
                  /* @__PURE__ */ y("span", { className: "air-dropdown__option-main", children: [
                    oe && /* @__PURE__ */ n(T, { name: "Check", size: 14 }),
                    C.icon,
                    /* @__PURE__ */ n("span", { className: "air-dropdown__option-label", children: C.label })
                  ] }),
                  C.hint && /* @__PURE__ */ n("span", { className: "air-dropdown__option-hint", children: C.hint })
                ]
              },
              String(C.value)
            );
          }) }),
          re && /* @__PURE__ */ y("div", { className: "air-dropdown__footer", children: [
            /* @__PURE__ */ n("span", { children: ne.length > Q.length ? `显示前 ${Q.length} / ${ne.length} 项` : `共 ${ne.length} 项` }),
            /* @__PURE__ */ n("span", { children: f !== void 0 ? `已选 ${u.length} / ${f}` : `已选 ${u.length} 项` })
          ] })
        ]
      }
    )
  ] });
}
function Aa({
  open: e,
  commands: t = [],
  getResults: a,
  placeholder: r = "搜索页面、命令或切换主题…",
  className: i,
  searchLabel: l = r,
  emptyText: s = "没有匹配的命令",
  footer: o,
  onClose: c
}) {
  const d = ue(), m = P(null), [u, h] = z(""), [g, k] = z(0), x = me(() => {
    if (!e) return [];
    if (a) return a(u, t);
    const v = u.trim().toLowerCase();
    return v ? t.filter(
      (p) => [p.label, p.group, p.hint, ...p.keywords ?? []].join(" ").toLowerCase().includes(v)
    ) : t;
  }, [e, t, u, a]), S = x[g] && !x[g].disabled ? g : x.findIndex((v) => !v.disabled);
  te(() => {
    e || (h(""), k(0));
  }, [e]), te(() => {
    var v, p;
    (p = (v = m.current) == null ? void 0 : v.querySelector('[data-active="true"]')) == null || p.scrollIntoView({ block: "nearest" });
  }, [S, x.length]);
  const f = (v) => {
    !v || v.disabled || (c(), v.action());
  };
  return /* @__PURE__ */ y(
    De,
    {
      open: e,
      ariaLabel: "快速命令面板",
      initialFocus: "input",
      onClose: c,
      hideCloseButton: !0,
      className: M("air-cmd-dialog", i),
      footer: o,
      children: [
        /* @__PURE__ */ y("div", { className: "air-cmd__bar", children: [
          /* @__PURE__ */ n(T, { name: "Search", size: 16, style: { color: "var(--air-subtle)", flex: "none" } }),
          /* @__PURE__ */ n(
            "input",
            {
              type: "search",
              "aria-label": l,
              "aria-controls": d,
              "aria-activedescendant": S < 0 ? void 0 : d + "-" + S,
              className: "air-cmd__input",
              placeholder: r,
              value: u,
              onChange: (v) => {
                h(v.target.value), k(0);
              },
              onKeyDown: (v) => {
                if (!(v.nativeEvent.isComposing || S < 0)) {
                  if (v.key === "Enter")
                    v.preventDefault(), f(x[S]);
                  else if (v.key === "ArrowDown" || v.key === "ArrowUp") {
                    v.preventDefault();
                    const p = v.key === "ArrowDown" ? 1 : -1;
                    let _ = S;
                    do
                      _ = (_ + p + x.length) % x.length;
                    while (x[_].disabled);
                    k(_);
                  }
                }
              }
            }
          ),
          /* @__PURE__ */ n("kbd", { className: "air-kbd", children: "Esc" })
        ] }),
        /* @__PURE__ */ y(
          "div",
          {
            className: "air-cmd__list",
            id: d,
            ref: m,
            role: "listbox",
            "aria-label": "快捷指令列表",
            children: [
              !x.length && /* @__PURE__ */ n("div", { className: "air-dropdown__empty", children: s }),
              x.map((v, p) => {
                var _;
                return /* @__PURE__ */ y(Lr, { children: [
                  v.group && v.group !== ((_ = x[p - 1]) == null ? void 0 : _.group) && /* @__PURE__ */ n("div", { className: "air-cmd__group", children: v.group }),
                  /* @__PURE__ */ y(
                    "button",
                    {
                      type: "button",
                      id: d + "-" + p,
                      role: "option",
                      tabIndex: -1,
                      disabled: v.disabled,
                      "aria-selected": p === S,
                      "data-active": p === S,
                      className: "air-cmd__item",
                      onMouseEnter: () => {
                        v.disabled || k(p);
                      },
                      onClick: () => f(v),
                      children: [
                        /* @__PURE__ */ y("span", { className: "air-cmd__item-left", children: [
                          v.icon,
                          /* @__PURE__ */ n("span", { children: v.label })
                        ] }),
                        v.hint && /* @__PURE__ */ n("span", { className: "air-cmd__hint", children: v.hint })
                      ]
                    }
                  )
                ] }, v.id);
              })
            ]
          }
        )
      ]
    }
  );
}
const tt = Ve(null), Vr = {
  info: { icon: /* @__PURE__ */ n(T, { name: "Info", size: 16 }), color: "var(--air-accent)" },
  success: { icon: /* @__PURE__ */ n(T, { name: "CheckCircle2", size: 16 }), color: "var(--air-success)" },
  warning: { icon: /* @__PURE__ */ n(T, { name: "AlertTriangle", size: 16 }), color: "var(--air-warning)" },
  danger: { icon: /* @__PURE__ */ n(T, { name: "AlertCircle", size: 16 }), color: "var(--air-danger)" }
};
let jr = 1;
function Ea({
  children: e,
  position: t = "top-center"
}) {
  const a = Ye(t === "bottom-right"), [r, i] = z([]), [l, s] = z(null), o = r.length > 0;
  j(() => {
    if (!o) return;
    const h = () => {
      var k;
      return s(
        ((k = document.activeElement) == null ? void 0 : k.closest("dialog[open]")) ?? Array.from(document.querySelectorAll("dialog[open]")).at(-1) ?? document.body
      );
    };
    h();
    const g = new MutationObserver(h);
    return g.observe(document.body, {
      subtree: !0,
      childList: !0,
      attributes: !0,
      attributeFilter: ["open"]
    }), () => g.disconnect();
  }, [o]);
  const c = P(/* @__PURE__ */ new Map()), d = he((h) => {
    window.clearTimeout(c.current.get(h)), c.current.delete(h), i((g) => g.filter((k) => k.id !== h));
  }, []);
  j(() => {
    const h = c.current;
    return () => {
      h.forEach((g) => window.clearTimeout(g)), h.clear();
    };
  }, []), j(() => {
    for (const [h, g] of c.current)
      r.some((k) => k.id === h) || (window.clearTimeout(g), c.current.delete(h));
    for (const h of r) {
      if (c.current.has(h.id)) continue;
      const g = h.durationMs ?? (h.loading ? 0 : 3200);
      g > 0 && c.current.set(
        h.id,
        window.setTimeout(() => d(h.id), g)
      );
    }
  }, [r, d]);
  const m = he((h) => {
    const g = jr++, k = h.tone ?? "info";
    return i((x) => [...x.slice(-4), { ...h, id: g, tone: k }]), g;
  }, []), u = he((h, g) => {
    (g.durationMs !== void 0 || g.loading !== void 0) && (window.clearTimeout(c.current.get(h)), c.current.delete(h)), i(
      (k) => k.map(
        (x) => x.id === h ? {
          ...x,
          ...g,
          id: h,
          title: g.title ?? x.title,
          tone: g.tone ?? x.tone
        } : x
      )
    );
  }, []);
  return /* @__PURE__ */ y(tt.Provider, { value: { push: m, update: u, dismiss: d }, children: [
    e,
    o && l && je(
      /* @__PURE__ */ n(
        "div",
        {
          ref: a,
          className: `air-toast-viewport air-toast-viewport--${t}`,
          "aria-live": "polite",
          "aria-atomic": "true",
          children: r.map((h) => {
            const g = Vr[h.tone];
            return /* @__PURE__ */ y("div", { ref: Ne, className: "air-toast", role: "status", children: [
              /* @__PURE__ */ n("span", { style: { color: g.color, marginTop: 2, flex: "none" }, children: h.loading ? /* @__PURE__ */ n(ve, { size: 14, label: "" }) : g.icon }),
              /* @__PURE__ */ y("div", { style: { flex: 1, minWidth: 0 }, children: [
                /* @__PURE__ */ n("div", { className: "air-toast__title", children: h.title }),
                h.description && /* @__PURE__ */ n("div", { className: "air-toast__desc", children: h.description })
              ] }),
              /* @__PURE__ */ n(
                le,
                {
                  label: "关闭通知",
                  size: "sm",
                  variant: "ghost",
                  onClick: () => d(h.id),
                  children: /* @__PURE__ */ n(T, { name: "X", size: 14 })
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
function Ma() {
  const e = Xe(tt);
  if (!e)
    throw new Error("useToast must be used inside <ToastProvider>");
  return e;
}
const Qr = {
  info: /* @__PURE__ */ n(T, { name: "Info", size: 16 }),
  success: /* @__PURE__ */ n(T, { name: "CheckCircle2", size: 16 }),
  warning: /* @__PURE__ */ n(T, { name: "AlertTriangle", size: 16 }),
  danger: /* @__PURE__ */ n(T, { name: "AlertCircle", size: 16 })
};
function za({
  tone: e = "info",
  title: t,
  children: a,
  action: r,
  onDismiss: i,
  className: l
}) {
  return /* @__PURE__ */ y("div", { className: M("air-banner", `air-banner--${e}`, l), role: "status", children: [
    /* @__PURE__ */ y("div", { className: "air-banner__main", children: [
      /* @__PURE__ */ n("span", { className: "air-banner__icon", "aria-hidden": "true", children: Qr[e] }),
      /* @__PURE__ */ y("div", { children: [
        t !== void 0 && /* @__PURE__ */ n("div", { className: "air-banner__title", children: t }),
        /* @__PURE__ */ n("div", { children: a })
      ] })
    ] }),
    /* @__PURE__ */ y("div", { style: { display: "flex", alignItems: "center", gap: 6, flex: "none" }, children: [
      r,
      i && /* @__PURE__ */ n(le, { label: "关闭提示", size: "sm", variant: "ghost", onClick: i, children: /* @__PURE__ */ n(T, { name: "X", size: 14 }) })
    ] })
  ] });
}
function Yr({
  open: e,
  keepMounted: t,
  children: a
}) {
  const r = P(null), { present: i, content: l } = Pe(e, r, a);
  return !t && !i ? null : /* @__PURE__ */ n("div", { ref: r, className: "air-fold", "data-open": e, hidden: !i, inert: !e, children: /* @__PURE__ */ n("div", { children: /* @__PURE__ */ n("div", { className: "air-accordion__content", children: l }) }) });
}
function Zr({
  items: e,
  openIds: t,
  onOpenChange: a,
  keepMounted: r,
  defaultOpenIds: i = [],
  multiple: l = !0,
  className: s
}) {
  const [o, c] = z(i), d = t ?? o, m = (u) => {
    const h = d.includes(u) ? d.filter((g) => g !== u) : l ? [...d, u] : [u];
    t === void 0 && c(h), a == null || a(h);
  };
  return /* @__PURE__ */ n("div", { className: M("air-accordion", s), children: e.map((u) => {
    const h = d.includes(u.id);
    return /* @__PURE__ */ y(
      "div",
      {
        className: M("air-accordion__item", h && "air-accordion__item--open"),
        children: [
          /* @__PURE__ */ y(
            "button",
            {
              type: "button",
              className: "air-accordion__trigger",
              "aria-expanded": h,
              onClick: () => m(u.id),
              children: [
                /* @__PURE__ */ n("span", { children: u.title }),
                /* @__PURE__ */ n(T, { name: "ChevronDown", size: 16, className: "air-accordion__chevron" })
              ]
            }
          ),
          /* @__PURE__ */ n(Yr, { open: h, keepMounted: r, children: u.content })
        ]
      },
      u.id
    );
  }) });
}
function Ta({ icon: e, title: t, description: a, action: r, className: i }) {
  return /* @__PURE__ */ y("div", { className: M("air-empty", i), children: [
    e && /* @__PURE__ */ n("div", { className: "air-empty__icon", children: e }),
    /* @__PURE__ */ n("h4", { className: "air-empty__title", children: t }),
    a && /* @__PURE__ */ n("p", { className: "air-empty__desc", children: a }),
    r && /* @__PURE__ */ n("div", { style: { marginTop: 8 }, children: r })
  ] });
}
function La({ mode: e, onChange: t, systemLabel: a = "系统", size: r = "sm" }) {
  return /* @__PURE__ */ n(
    Hr,
    {
      ariaLabel: "外观模式",
      size: r,
      value: e,
      onChange: t,
      options: [
        { value: "light", label: "浅色", icon: /* @__PURE__ */ n(T, { name: "Sun", size: 13 }) },
        { value: "dark", label: "深色", icon: /* @__PURE__ */ n(T, { name: "Moon", size: 13 }) },
        { value: "system", label: a, icon: /* @__PURE__ */ n(T, { name: "Monitor", size: 13 }) }
      ]
    }
  );
}
const Pa = ({ shortcut: e, ...t }) => {
  const a = P(null);
  te(() => {
    if (!e) return;
    function i(l) {
      var c;
      if (l.key !== e || l.isComposing || l.defaultPrevented || l.metaKey || l.ctrlKey || l.altKey || l.target instanceof Element && l.target.closest("input,textarea,select,[contenteditable=true]"))
        return;
      const s = (c = a.current) == null ? void 0 : c.querySelector("input");
      if (!s || s.disabled || !s.getClientRects().length) return;
      const o = 'dialog[open], [role="dialog"]:not([aria-hidden="true"])';
      document.querySelector(o) && !s.closest(o) || (l.preventDefault(), s.focus());
    }
    return document.addEventListener("keydown", i), () => document.removeEventListener("keydown", i);
  }, [e]);
  const r = /* @__PURE__ */ n(
    Le,
    {
      type: "search",
      leftSlot: /* @__PURE__ */ n(T, { name: "Search", size: 15 }),
      rightSlot: e && /* @__PURE__ */ n("kbd", { className: "air-kbd", children: e }),
      ...t
    }
  );
  return e ? /* @__PURE__ */ n("div", { ref: a, children: r }) : r;
}, Ia = ({
  value: e,
  options: t,
  onChange: a,
  selectionOnly: r,
  maxVisible: i = 80,
  emptyText: l = "没有匹配的选项",
  filterOption: s,
  disabled: o,
  readOnly: c,
  ...d
}) => {
  const m = ue(), u = P(null), [h, g] = z(null), k = h !== null && !o && !c;
  te(() => {
    (o || c) && N();
  }, [o, c]);
  const x = t.find((b) => b.value === e), S = k ? He(t, h, s).slice(0, i) : [], { active: f, setActive: v, move: p } = Ue(S, (b) => !!b.disabled), _ = S[f] ? m + "-" + f : void 0;
  function w() {
    k || o || c || (g(r && x ? "" : e), v(-1));
  }
  function N() {
    g(null), v(-1);
  }
  function H(b) {
    !b || b.disabled || (a(b.value), N());
  }
  return /* @__PURE__ */ y(ae, { children: [
    /* @__PURE__ */ n(
      Le,
      {
        ...d,
        ref: u,
        role: "combobox",
        autoComplete: "off",
        "aria-autocomplete": "list",
        disabled: o,
        readOnly: c,
        "aria-expanded": k,
        "aria-controls": k ? m : void 0,
        "aria-activedescendant": _,
        value: k ? h : (x == null ? void 0 : x.label) ?? e,
        placeholder: k && x ? x.label : d.placeholder,
        onFocus: (b) => {
          var E;
          (E = d.onFocus) == null || E.call(d, b), w();
        },
        onClick: (b) => {
          var E;
          (E = d.onClick) == null || E.call(d, b), w();
        },
        onClear: () => {
          var b, E;
          (b = d.onClear) == null || b.call(d), a(""), g(""), v(-1), (E = u.current) == null || E.focus();
        },
        onChange: (b) => {
          const E = b.target.value;
          g(E), v(0), r || a(E);
        },
        onKeyDown: (b) => {
          var E;
          (E = d.onKeyDown) == null || E.call(d, b), !(b.defaultPrevented || b.nativeEvent.isComposing) && (b.key === "Escape" && k && (b.preventDefault(), b.stopPropagation(), N()), b.key === "Enter" && k && (b.preventDefault(), H(f < 0 ? S.find((I) => !I.disabled) : S[f])), (b.key === "ArrowDown" || b.key === "ArrowUp") && (b.preventDefault(), w(), k ? p(b.key) : v(0)));
        }
      }
    ),
    /* @__PURE__ */ n(
      be,
      {
        open: k,
        anchor: u,
        id: m,
        activeId: _,
        label: d["aria-label"] ?? d.placeholder ?? "建议",
        onDismiss: N,
        children: /* @__PURE__ */ y("div", { className: "air-dropdown__list", children: [
          S.map((b, E) => /* @__PURE__ */ y(
            "button",
            {
              type: "button",
              className: "air-dropdown__option",
              role: "option",
              "aria-selected": e === b.value,
              id: m + "-" + E,
              disabled: b.disabled,
              tabIndex: -1,
              "data-active": E === f,
              onMouseEnter: () => !b.disabled && v(E),
              onClick: () => H(b),
              children: [
                b.label,
                b.hint && /* @__PURE__ */ n("small", { children: b.hint })
              ]
            },
            b.value
          )),
          !S.length && /* @__PURE__ */ n("div", { className: "air-dropdown__empty", children: l })
        ] })
      }
    )
  ] });
}, Fa = ({
  value: e,
  onChange: t,
  min: a,
  max: r,
  step: i = 1,
  precision: l,
  allowEmpty: s = !1,
  controls: o = !0,
  onClear: c,
  disabled: d,
  readOnly: m,
  ...u
}) => {
  const [h, g] = z(null), k = (f) => {
    const v = Math.max(0, Math.min(100, l ?? 12));
    return Math.max(a ?? -1 / 0, Math.min(r ?? 1 / 0, Number(f.toFixed(v))));
  };
  function x(f) {
    if (d || m) return;
    const v = h && Number.isFinite(Number(h)) ? Number(h) : e ?? 0;
    g(null), t(k(v + f * i));
  }
  const S = (f, v) => /* @__PURE__ */ n(
    "button",
    {
      className: "air-inline-action",
      type: "button",
      disabled: d || m || v !== void 0 && e === v && h === null,
      "aria-label": f > 0 ? "增加" : "减少",
      onMouseDown: (p) => p.preventDefault(),
      onClick: () => x(f),
      children: f > 0 ? "+" : "−"
    }
  );
  return /* @__PURE__ */ n(
    Le,
    {
      ...u,
      type: "number",
      value: h ?? e ?? "",
      onClear: c && (() => {
        g(null), c();
      }),
      min: a,
      max: r,
      step: i,
      disabled: d,
      readOnly: m,
      leftSlot: o ? S(-1, a) : u.leftSlot,
      rightSlot: o ? S(1, r) : u.rightSlot,
      onChange: (f) => {
        const v = f.target.valueAsNumber;
        g(f.target.value), Number.isFinite(v) && k(v) === v && t(v);
      },
      onBlur: (f) => {
        var v;
        if (h !== null && !d && !m) {
          const p = h === "" ? s ? null : e : k(Number(h));
          p !== e && (p === null || Number.isFinite(p)) && t(p);
        }
        g(null), (v = u.onBlur) == null || v.call(u, f);
      },
      onKeyDown: (f) => {
        var v;
        (v = u.onKeyDown) == null || v.call(u, f), !(f.defaultPrevented || f.nativeEvent.isComposing) && (f.key === "Enter" && (f.preventDefault(), f.currentTarget.blur()), (f.key === "ArrowUp" || f.key === "ArrowDown") && (f.preventDefault(), x(f.key === "ArrowUp" ? 1 : -1)));
      }
    }
  );
}, Ua = ({
  className: e,
  ...t
}) => /* @__PURE__ */ n("input", { ...t, className: M("air-slider", e), type: "range" }), Jr = ({ label: e, card: t, size: a, className: r, ...i }) => /* @__PURE__ */ y("label", { className: M("air-radio", a === "sm" && "air-radio--sm", t && "air-radio--card", r), children: [
  /* @__PURE__ */ n("input", { ...i, type: "radio", size: typeof a == "number" ? a : void 0 }),
  e
] });
function Ha({
  label: e,
  name: t,
  value: a,
  options: r,
  onChange: i,
  disabled: l,
  card: s,
  size: o
}) {
  const c = ue();
  return /* @__PURE__ */ n("div", { className: "air-space", role: "radiogroup", "aria-label": e, children: r.map((d) => /* @__PURE__ */ n(
    Jr,
    {
      name: t ?? c,
      card: s,
      size: o,
      label: d.label,
      value: d.value,
      checked: d.value === a,
      disabled: l || d.disabled,
      onChange: () => i(d.value)
    },
    d.value
  )) });
}
const $a = ({
  className: e,
  label: t,
  ...a
}) => {
  const r = Number(a.max) > 0 ? Number(a.max) : 1, i = Math.min(1, Math.max(0, Number(a.value) / r || 0)), l = /* @__PURE__ */ n(
    "progress",
    {
      ...a,
      className: M("air-progress", e),
      style: { "--air-progress-value": i * 100 + "%", ...a.style }
    }
  );
  return t ? /* @__PURE__ */ y("label", { className: "air-progress-label", children: [
    t,
    l
  ] }) : l;
}, Oa = ({
  children: e,
  selected: t,
  onSelect: a,
  onRemove: r,
  disabled: i,
  removeLabel: l
}) => /* @__PURE__ */ y(
  "span",
  {
    ref: r ? Ne : void 0,
    className: M(
      "air-tag",
      t && "air-tag--selected",
      a && "air-tag--selectable",
      i && "air-tag--disabled"
    ),
    children: [
      a ? /* @__PURE__ */ n("button", { type: "button", disabled: i, "aria-pressed": !!t, onClick: a, children: e }) : e,
      r && /* @__PURE__ */ n(
        "button",
        {
          type: "button",
          "aria-label": l ?? (typeof e == "string" ? "移除 " + e : "移除"),
          disabled: i,
          onClick: r,
          children: /* @__PURE__ */ n(T, { name: "X", size: 12 })
        }
      )
    ]
  }
), Ka = ({
  items: e,
  columns: t = 1
}) => /* @__PURE__ */ n(
  "dl",
  {
    className: "air-descriptions",
    style: { gridTemplateColumns: "repeat(" + t + ", minmax(0,1fr))" },
    children: e.map((a, r) => /* @__PURE__ */ y("div", { children: [
      /* @__PURE__ */ n("dt", { children: a.label }),
      /* @__PURE__ */ n("dd", { children: a.value })
    ] }, r))
  }
), Ba = ({
  title: e,
  children: t,
  open: a,
  defaultOpen: r = !1,
  onOpenChange: i,
  keepMounted: l = !0
}) => {
  const [s, o] = z(r);
  return /* @__PURE__ */ n(
    Zr,
    {
      keepMounted: l,
      items: [{ id: "panel", title: e, content: t }],
      openIds: a ?? s ? ["panel"] : [],
      onOpenChange: (c) => {
        o(!!c.length), i == null || i(!!c.length);
      }
    }
  );
}, Ra = ({ children: e, className: t, ...a }) => /* @__PURE__ */ n("kbd", { ...a, className: M("air-kbd", t), children: e }), qa = ({
  className: e,
  loading: t = !0,
  children: a,
  ...r
}) => t ? /* @__PURE__ */ n("div", { "aria-hidden": "true", ...r, className: M("air-skeleton", e) }) : /* @__PURE__ */ n("div", { className: "air-reveal", children: a }), Ga = ({ items: e, current: t }) => /* @__PURE__ */ n("ol", { className: "air-steps", children: e.map((a, r) => /* @__PURE__ */ n("li", { "aria-current": r === t ? "step" : void 0, "data-done": r < t, children: a }, r)) });
function Wa({
  compact: e,
  sticky: t,
  loading: a,
  className: r,
  children: i,
  ...l
}) {
  const s = M(
    "air-table",
    e && "air-table--compact",
    t && "air-table--sticky",
    r
  );
  return l.rows === void 0 ? /* @__PURE__ */ y("div", { className: "air-table-wrap", "aria-busy": a, children: [
    a && /* @__PURE__ */ n("div", { className: "air-table-state", children: /* @__PURE__ */ n(ve, { size: 20 }) }),
    /* @__PURE__ */ n("table", { ...l, className: s, children: i })
  ] }) : /* @__PURE__ */ n(ea, { ...l, loading: a, className: s });
}
function ea({
  rows: e,
  columns: t,
  rowKey: a,
  sort: r,
  onSortChange: i,
  selectedKeys: l,
  onSelectionChange: s,
  loading: o,
  emptyText: c = "暂无数据",
  ...d
}) {
  var H;
  const [m, u] = z(null), [h, g] = z([]), k = r === void 0 ? m : r, x = (H = t.find((b) => b.key === (k == null ? void 0 : k.key))) == null ? void 0 : H.compare, S = k && x ? [...e].sort((b, E) => x(b, E) * (k.direction === "asc" ? 1 : -1)) : e, f = new Set(l ?? h), v = S.map(a), p = v.filter((b) => f.has(b)), _ = v.length > 0 && v.length === p.length;
  function w(b) {
    const E = (k == null ? void 0 : k.key) !== b ? { key: b, direction: "asc" } : k.direction === "asc" ? { key: b, direction: "desc" } : null;
    r === void 0 && u(E), i == null || i(E);
  }
  function N(b) {
    l === void 0 && g(b), s == null || s(b);
  }
  return /* @__PURE__ */ n("div", { className: "air-table-wrap", children: /* @__PURE__ */ y("table", { ...d, "aria-busy": o, children: [
    /* @__PURE__ */ n("thead", { children: /* @__PURE__ */ y("tr", { children: [
      s && /* @__PURE__ */ n("th", { scope: "col", children: /* @__PURE__ */ n(
        Ke,
        {
          "aria-label": "全选当前行",
          checked: _,
          indeterminate: !_ && p.length > 0,
          disabled: o || !v.length,
          onChange: (b) => N(b ? v : [])
        }
      ) }),
      t.map((b) => {
        const E = (k == null ? void 0 : k.key) === b.key ? k.direction : void 0, I = E === "asc" ? "ArrowUp" : E === "desc" ? "ArrowDown" : "ArrowUpDown";
        return /* @__PURE__ */ n(
          "th",
          {
            scope: "col",
            "aria-sort": E === "asc" ? "ascending" : E === "desc" ? "descending" : void 0,
            children: b.compare ? /* @__PURE__ */ y(
              "button",
              {
                type: "button",
                className: "air-table-sort",
                disabled: o,
                onClick: () => w(b.key),
                children: [
                  b.title,
                  /* @__PURE__ */ n(T, { name: I, size: 14 })
                ]
              }
            ) : b.title
          },
          b.key
        );
      })
    ] }) }),
    /* @__PURE__ */ n("tbody", { children: o || !S.length ? /* @__PURE__ */ n("tr", { children: /* @__PURE__ */ n(
      "td",
      {
        className: "air-table-state",
        colSpan: t.length + +!!s,
        children: o ? /* @__PURE__ */ n(ve, { size: 20 }) : /* @__PURE__ */ n("span", { role: "status", children: c })
      }
    ) }) : S.map((b, E) => /* @__PURE__ */ y("tr", { "data-selected": f.has(v[E]) || void 0, children: [
      s && /* @__PURE__ */ n("td", { children: /* @__PURE__ */ n(
        Ke,
        {
          "aria-label": "选择第" + (E + 1) + "行",
          checked: f.has(v[E]),
          onChange: (I) => N(I ? [...p, v[E]] : p.filter(($) => $ !== v[E]))
        }
      ) }),
      t.map((I) => /* @__PURE__ */ n("td", { children: I.render(b) }, I.key))
    ] }, v[E])) })
  ] }) });
}
const ta = () => {
  const [e, t] = z(!1), a = P(void 0);
  return te(() => () => window.clearTimeout(a.current), []), { copied: e, copy: async (i) => {
    try {
      return await navigator.clipboard.writeText(i), t(!0), window.clearTimeout(a.current), a.current = window.setTimeout(() => t(!1), 2e3), !0;
    } catch {
      return t(!1), !1;
    }
  } };
}, Xa = ({
  text: e,
  onResult: t,
  children: a = "复制",
  onClick: r,
  leftIcon: i = /* @__PURE__ */ n(T, { name: "Copy", size: 14 }),
  ...l
}) => {
  const { copied: s, copy: o } = ta(), [c, d] = z(!1);
  return /* @__PURE__ */ n(
    se,
    {
      ...l,
      leftIcon: s ? /* @__PURE__ */ n(T, { name: "Check", size: 14 }) : i,
      onClick: async (m) => {
        if (r == null || r(m), m.defaultPrevented) return;
        const u = await o(e);
        d(!u), t == null || t(u);
      },
      children: s ? "已复制" : c ? "复制失败，请重试" : a
    }
  );
}, Va = ({
  accept: e,
  maxFiles: t,
  maxSize: a,
  multiple: r,
  disabled: i,
  children: l,
  onFiles: s,
  onReject: o,
  drop: c
}) => {
  const d = P(null), [m, u] = z(!1), [h, g] = z(""), k = {
    type: "文件类型不符合要求",
    size: "文件超过大小限制",
    count: "文件数量超过限制"
  };
  function x(S) {
    if (!(S != null && S.length) || i) return;
    const f = Array.from(S), v = e == null ? void 0 : e.toLowerCase().split(",").map((w) => w.trim()).filter(Boolean), p = r ? t : 1, _ = [];
    for (const w of f)
      p !== void 0 && f.length > p ? _.push({ file: w, reason: "count" }) : a !== void 0 && w.size > a ? _.push({ file: w, reason: "size" }) : v != null && v.length && !v.some(
        (N) => N.startsWith(".") ? w.name.toLowerCase().endsWith(N) : N.endsWith("/*") ? w.type.toLowerCase().startsWith(N.slice(0, -1)) : w.type.toLowerCase() === N
      ) && _.push({ file: w, reason: "type" });
    if (_.length) {
      g(k[_[0].reason]), o == null || o(
        _.map(({ file: w }) => w),
        _
      );
      return;
    }
    g(""), s(f);
  }
  return /* @__PURE__ */ y(
    "span",
    {
      className: M("air-file", c && "air-file--drop", m && "air-file--over"),
      onDragOver: (S) => {
        c && (S.preventDefault(), u(!i));
      },
      onDragLeave: () => u(!1),
      onDrop: (S) => {
        c && (S.preventDefault(), u(!1), x(S.dataTransfer.files));
      },
      children: [
        /* @__PURE__ */ n(
          "input",
          {
            ref: d,
            type: "file",
            hidden: !0,
            accept: e,
            disabled: i,
            multiple: r,
            onChange: (S) => {
              const f = S.target.files;
              x(f), S.target.value = "";
            }
          }
        ),
        /* @__PURE__ */ n(se, { size: "sm", disabled: i, onClick: () => {
          var S;
          return (S = d.current) == null ? void 0 : S.click();
        }, children: l }),
        h && !o && /* @__PURE__ */ n("small", { role: "alert", children: h })
      ]
    }
  );
}, na = ({
  fallback: e = "图片加载失败",
  placeholder: t,
  className: a,
  src: r,
  onLoad: i,
  onError: l,
  ...s
}) => {
  const [o, c] = z();
  return o && o.src === r && o.failed ? /* @__PURE__ */ n("span", { role: "status", children: e }) : /* @__PURE__ */ y(ae, { children: [
    (!o || o.src !== r) && t,
    /* @__PURE__ */ n(
      "img",
      {
        ...s,
        src: r,
        className: M(o && o.src === r && "air-image-ready", a),
        onLoad: (d) => {
          c({ src: r, failed: !1 }), i == null || i(d);
        },
        onError: (d) => {
          c({ src: r, failed: !0 }), l == null || l(d);
        }
      }
    )
  ] });
};
function ra({ src: e, alt: t, direction: a }) {
  const [r, i] = z({}), l = r.current !== e, s = l ? r.current : r.previous;
  return /* @__PURE__ */ y(
    "div",
    {
      className: "air-preview-frame",
      style: { "--air-shift": a * 16 + "px" },
      children: [
        s && /* @__PURE__ */ n(
          "img",
          {
            src: s,
            alt: "",
            "aria-hidden": "true",
            className: l ? void 0 : "air-image-old",
            onAnimationEnd: () => i(
              (o) => o.previous === s ? { current: o.current } : o
            )
          },
          "previous-" + s
        ),
        /* @__PURE__ */ n(
          na,
          {
            src: e,
            alt: t,
            placeholder: /* @__PURE__ */ n("span", { className: "air-preview-loading", children: /* @__PURE__ */ n(ve, { label: "图片加载中", size: 20 }) }),
            onLoad: (o) => {
              const c = Ie(o.currentTarget) > 0;
              i((d) => ({
                current: e,
                previous: c && d.current !== e ? d.current : void 0
              }));
            },
            onError: () => i({})
          },
          e
        )
      ]
    }
  );
}
const ja = ({
  images: e,
  index: t,
  onChange: a,
  onClose: r,
  alt: i = "图片预览"
}) => {
  const [l, s] = z(1);
  function o(c) {
    s(c), a((t + c + e.length) % e.length);
  }
  return /* @__PURE__ */ n(
    De,
    {
      open: !!e[t],
      keepMounted: !1,
      onClose: r,
      title: i,
      width: "min(92vw, 1100px)",
      className: "air-preview",
      initialFocus: ".air-preview-content",
      children: /* @__PURE__ */ y(
        "div",
        {
          tabIndex: 0,
          className: "air-preview-content",
          onKeyDown: (c) => {
            c.key === "ArrowLeft" && o(-1), c.key === "ArrowRight" && o(1);
          },
          children: [
            e.length > 1 && /* @__PURE__ */ n(le, { label: "上一张", onClick: () => o(-1), children: /* @__PURE__ */ n(T, { name: "ChevronLeft" }) }),
            /* @__PURE__ */ n(ra, { src: e[t], direction: l, alt: i + " " + (t + 1) }),
            e.length > 1 && /* @__PURE__ */ n(le, { label: "下一张", onClick: () => o(1), children: /* @__PURE__ */ n(T, { name: "ChevronRight" }) })
          ]
        }
      )
    }
  );
}, aa = ({ className: e, ...t }) => /* @__PURE__ */ n("div", { role: "group", ...t, className: M("air-button-group", e) });
function Qa({
  label: e,
  options: t,
  values: a,
  multiple: r,
  onChange: i
}) {
  return /* @__PURE__ */ n(aa, { "aria-label": e, children: t.map((l) => {
    const s = a.includes(l.value);
    return /* @__PURE__ */ n(
      "button",
      {
        type: "button",
        disabled: l.disabled,
        "aria-pressed": s,
        className: "air-btn air-btn--sm air-btn--secondary",
        onClick: () => i(
          r ? s ? a.filter((o) => o !== l.value) : [...a, l.value] : [l.value]
        ),
        children: l.label
      },
      l.value
    );
  }) });
}
const Ya = ({ className: e, ...t }) => /* @__PURE__ */ n("div", { ...t, className: M("air-shell", e) }), Za = ({ className: e, size: t, ...a }) => /* @__PURE__ */ n("aside", { ...a, className: M("air-sidebar", t === "sm" && "air-sidebar--sm", e) }), Ja = ({ className: e, ...t }) => /* @__PURE__ */ n("header", { ...t, className: M("air-sidebar-header", e) }), ei = ({ className: e, ...t }) => /* @__PURE__ */ n("footer", { ...t, className: M("air-sidebar-footer", e) }), ti = ({
  className: e,
  label: t,
  children: a,
  ...r
}) => {
  const i = Fe(".air-nav-item[aria-current]");
  return /* @__PURE__ */ y("nav", { ...r, className: M("air-nav", e), "aria-label": t, children: [
    /* @__PURE__ */ n("span", { className: "air-indicator", ref: i, "aria-hidden": "true" }),
    /* @__PURE__ */ n("small", { children: t }),
    a
  ] });
}, ni = ({
  active: e,
  icon: t,
  badge: a,
  children: r,
  className: i,
  ...l
}) => /* @__PURE__ */ y(
  "button",
  {
    type: "button",
    ...l,
    className: M("air-nav-item", i),
    "aria-current": e ? "page" : void 0,
    children: [
      t,
      r,
      a != null && /* @__PURE__ */ n("span", { className: "air-nav-item__badge", children: a })
    ]
  }
), ri = ({ className: e, ...t }) => /* @__PURE__ */ n("main", { ...t, className: M("air-main", e) }), ia = ({ className: e, ...t }) => /* @__PURE__ */ n("header", { ...t, className: M("air-page-header", e) }), ai = ({ className: e, ...t }) => /* @__PURE__ */ n("div", { ...t, className: M("air-page-content", e) }), ii = ({ className: e, ...t }) => /* @__PURE__ */ n("div", { ...t, className: M("air-space", e) }), oi = ({ className: e, ...t }) => /* @__PURE__ */ n("div", { ...t, className: M("air-stack", e) }), si = ({ className: e, ...t }) => /* @__PURE__ */ n("div", { role: "group", ...t, className: M("air-toolbar", e) }), li = ({
  className: e,
  heading: t,
  actions: a,
  children: r,
  ...i
}) => /* @__PURE__ */ y("section", { ...i, className: M("air-section", e), children: [
  (t || a) && /* @__PURE__ */ y(ia, { children: [
    /* @__PURE__ */ n("strong", { children: t }),
    a
  ] }),
  r
] }), ci = ({ children: e }) => /* @__PURE__ */ n("div", { role: "separator", className: "air-divider", children: e });
function di({
  items: e,
  itemKey: t,
  renderItem: a,
  onChange: r,
  label: i,
  disabled: l,
  removable: s,
  showMoveButtons: o = !0,
  size: c
}) {
  const d = Ye(), [m, u] = z(), [h, g] = z(), k = !l && e.length > 1, x = !o && k, S = c === "sm", f = S ? "xs" : "sm";
  function v() {
    g(void 0), u(void 0);
  }
  function p(_, w) {
    if (l || _ === w || w < 0 || w >= e.length) return;
    const N = [...e];
    N.splice(w, 0, ...N.splice(_, 1)), r(N);
  }
  return /* @__PURE__ */ n("ol", { ref: d, className: S ? "air-reorder air-reorder--sm" : "air-reorder", "aria-label": i, children: e.map((_, w) => /* @__PURE__ */ y(
    "li",
    {
      "data-drag": m === w,
      "data-drop": m !== void 0 && h === w && m !== w ? m < w ? "after" : "before" : void 0,
      onDragOver: (N) => {
        m === void 0 || l || (N.preventDefault(), g(w));
      },
      onDragLeave: (N) => {
        !N.currentTarget.contains(N.relatedTarget) && h === w && g(void 0);
      },
      onDrop: (N) => {
        m !== void 0 && (N.preventDefault(), p(m, w), v());
      },
      children: [
        /* @__PURE__ */ n(
          "span",
          {
            draggable: k,
            className: "air-grip",
            "aria-hidden": !x,
            role: x ? "group" : void 0,
            tabIndex: x ? 0 : void 0,
            "aria-label": x ? `第${w + 1}项，按上下方向键排序` : void 0,
            onKeyDown: (N) => {
              !x || N.key !== "ArrowUp" && N.key !== "ArrowDown" || (N.preventDefault(), p(w, w + (N.key === "ArrowUp" ? -1 : 1)));
            },
            onDragStart: (N) => {
              N.dataTransfer.setData("text/plain", String(w)), u(w);
            },
            onDragEnd: v,
            children: /* @__PURE__ */ n(T, { name: "GripVertical", size: 15 })
          }
        ),
        /* @__PURE__ */ n("div", { children: a(_, w) }),
        o && /* @__PURE__ */ y(ae, { children: [
          /* @__PURE__ */ n(
            le,
            {
              size: f,
              label: "上移第" + (w + 1) + "项",
              disabled: l || !w,
              onClick: () => p(w, w - 1),
              children: /* @__PURE__ */ n(T, { name: "ArrowUp", size: 14 })
            }
          ),
          /* @__PURE__ */ n(
            le,
            {
              size: f,
              label: "下移第" + (w + 1) + "项",
              disabled: l || w === e.length - 1,
              onClick: () => p(w, w + 1),
              children: /* @__PURE__ */ n(T, { name: "ArrowDown", size: 14 })
            }
          )
        ] }),
        s && /* @__PURE__ */ n(
          le,
          {
            size: f,
            variant: S ? "danger-ghost" : "ghost",
            label: "移除第" + (w + 1) + "项",
            disabled: l,
            onClick: () => r(e.filter((N, H) => H !== w)),
            children: /* @__PURE__ */ n(T, { name: "X", size: 14 })
          }
        )
      ]
    },
    t(_)
  )) });
}
const ui = ({
  root: e,
  hasMore: t,
  loading: a,
  onLoadMore: r,
  count: i,
  children: l,
  label: s = "显示更多",
  rootMargin: o = "160px"
}) => {
  const c = P(null), d = P(r);
  return j(() => {
    d.current = r;
  }), te(() => {
    if (!t || a || !c.current || typeof IntersectionObserver > "u")
      return;
    const m = new IntersectionObserver(
      (u) => {
        u.some((h) => h.isIntersecting) && (m.disconnect(), d.current());
      },
      { root: e == null ? void 0 : e.current, rootMargin: o }
    );
    return m.observe(c.current), () => m.disconnect();
  }, [e, o, t, a, i]), /* @__PURE__ */ y(ae, { children: [
    l,
    t && /* @__PURE__ */ n("div", { ref: c, className: "air-more", children: /* @__PURE__ */ n(se, { size: "sm", loading: a, onClick: r, children: s }) })
  ] });
};
function Ae(e, t) {
  let a = 0, r = e.length - 1;
  for (; a < r; ) {
    const i = a + r + 1 >>> 1;
    e[i] <= t ? a = i : r = i - 1;
  }
  return a;
}
function fi({
  items: e,
  itemKey: t,
  renderItem: a,
  height: r,
  estimate: i = 44,
  overscan: l = 3,
  scrollToIndex: s,
  label: o
}) {
  const c = P(null), [d, m] = z(0), [u, h] = z(/* @__PURE__ */ new Map()), g = me(() => e.map(t), [e, t]), k = me(() => {
    const v = [0];
    for (const p of g)
      v.push(v[v.length - 1] + (u.get(p) ?? i));
    return v;
  }, [g, u, i]), x = Math.max(0, Ae(k, d) - l), S = Math.min(e.length, Ae(k, d + r) + 1 + l), f = P({ offsets: k, keys: g, index: void 0 });
  return j(() => {
    const v = c.current;
    if (!v) return;
    const p = f.current, _ = s !== void 0 && g[s] !== void 0 ? s : void 0;
    if (_ !== void 0 && _ !== p.index)
      v.scrollTop = k[_];
    else if (p.offsets !== k) {
      const w = Ae(p.offsets, v.scrollTop);
      g[w] !== void 0 && g[w] === p.keys[w] && (v.scrollTop += k[w] - p.offsets[w]);
    }
    f.current = { offsets: k, keys: g, index: _ }, m(v.scrollTop);
  }, [s, k, g]), j(() => {
    const v = c.current;
    if (!v) return;
    const p = new ResizeObserver((_) => {
      h((w) => {
        let N = w;
        for (const H of _) {
          const b = g[Number(H.target.dataset.index)], E = H.target.getBoundingClientRect().height;
          E > 0 && E !== w.get(b) && (N === w && (N = new Map(w)), N.set(b, E));
        }
        return N;
      });
    });
    return v.querySelectorAll(":scope > div > [data-index]").forEach((_) => p.observe(_)), () => p.disconnect();
  }, [g, x, S]), /* @__PURE__ */ n(
    "div",
    {
      role: "list",
      className: "air-virtual-list",
      "aria-label": o,
      ref: c,
      style: { height: r, overflow: "auto", overflowAnchor: "none" },
      onScroll: (v) => m(v.currentTarget.scrollTop),
      children: /* @__PURE__ */ n("div", { style: { height: k[e.length], position: "relative" }, children: e.slice(x, S).map((v, p) => {
        const _ = x + p;
        return /* @__PURE__ */ n(
          "div",
          {
            role: "listitem",
            "aria-posinset": _ + 1,
            "aria-setsize": e.length,
            "data-index": _,
            style: {
              position: "absolute",
              top: k[_],
              width: "100%",
              display: "flow-root"
            },
            children: a(v, _)
          },
          g[_]
        );
      }) })
    }
  );
}
const hi = ({ items: e, ariaLabel: t, className: a, style: r }) => {
  const i = e.some(
    ({ label: l }) => l != null && typeof l != "boolean" && l !== ""
  );
  return /* @__PURE__ */ n(
    "ol",
    {
      className: M("air-timeline", a),
      style: r,
      "aria-label": t,
      role: "list",
      children: e.map(({ id: l, label: s, marker: o, content: c }) => /* @__PURE__ */ y("li", { className: "air-timeline__item", children: [
        i && /* @__PURE__ */ n("div", { className: "air-timeline__label", children: s }),
        /* @__PURE__ */ n("div", { className: "air-timeline__rail", "aria-hidden": "true", children: /* @__PURE__ */ n("span", { className: "air-timeline__marker", children: o ?? /* @__PURE__ */ n("span", { className: "air-timeline__dot" }) }) }),
        /* @__PURE__ */ n("div", { className: "air-timeline__content", children: c })
      ] }, l))
    }
  );
}, mi = ({ text: e, query: t, className: a }) => {
  const r = typeof t == "string" ? [t] : t, i = [...new Set(r)].filter((c) => c.trim() && c.length <= e.length);
  if (!i.length) return e;
  const l = i.sort((c, d) => d.length - c.length).map((c) => c.replace(/[.*+?^$(){}|[\]\\]/g, "\\$&")).join("|"), s = e.split(new RegExp("(" + l + ")", "iu")), o = M("air-highlight-text", a);
  return /* @__PURE__ */ n(ae, { children: s.map(
    (c, d) => d % 2 ? /* @__PURE__ */ n("mark", { className: o, children: c }, d) : c
  ) });
};
export {
  Zr as Accordion,
  Ya as AppShell,
  Ia as AutoComplete,
  ha as Badge,
  se as Button,
  aa as ButtonGroup,
  ma as Card,
  Ke as Checkbox,
  Ba as Collapse,
  Aa as CommandPalette,
  Or as ConfirmDialog,
  ya as ConfirmProvider,
  Xa as CopyButton,
  Da as DateRangePicker,
  Ka as Descriptions,
  De as Dialog,
  ci as Divider,
  Ca as Drawer,
  _a as DropdownMenu,
  be as DropdownPopup,
  Ta as EmptyState,
  ga as Field,
  Va as FilePicker,
  mi as HighlightText,
  T as Icon,
  le as IconButton,
  na as Image,
  ja as ImagePreview,
  ui as InfiniteScroll,
  Le as Input,
  Fa as InputNumber,
  Ra as Kbd,
  fa as LinkButton,
  ri as Main,
  xa as MultiSelect,
  ti as NavGroup,
  ni as NavItem,
  za as NoticeBanner,
  ai as PageContent,
  ia as PageHeader,
  Kr as Popover,
  $a as Progress,
  Jr as Radio,
  Ha as RadioGroup,
  di as ReorderList,
  Pa as SearchInput,
  li as Section,
  Hr as SegmentedControl,
  Sa as Select,
  Za as Sidebar,
  ei as SidebarFooter,
  Ja as SidebarHeader,
  qa as Skeleton,
  Ua as Slider,
  ii as Space,
  ve as Spinner,
  oi as Stack,
  va as StatCard,
  Ga as Steps,
  ba as Switch,
  Wa as Table,
  wa as Tabs,
  Oa as Tag,
  pa as Textarea,
  La as ThemeToggle,
  hi as Timeline,
  Ea as ToastProvider,
  Qa as ToggleGroup,
  si as Toolbar,
  Na as Tooltip,
  fi as VirtualList,
  M as cn,
  ua as iconList,
  Ur as isIconName,
  ta as useClipboard,
  ka as useConfirm,
  da as useTheme,
  Ma as useToast
};
