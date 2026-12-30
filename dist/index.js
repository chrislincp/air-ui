import { jsx as t, jsxs as k, Fragment as Y } from "react/jsx-runtime";
import { createLucideIcon as Be, Rocket as Re, Zap as qe, Sparkles as Ge, MoonStar as Xe, Moon as Ve, Sun as We, Palette as je, VolumeX as Qe, Volume2 as Ye, Pause as Ze, Play as Je, Music as et, Video as tt, Camera as nt, ImagePlus as rt, Image as at, Newspaper as it, BookOpen as ot, Bookmark as st, Tag as lt, MapPin as ct, Phone as dt, AtSign as ut, Mail as ft, MessageSquare as ht, Users as mt, User as vt, QrCode as bt, Laptop as gt, Tablet as pt, Smartphone as yt, Monitor as wt, Boxes as kt, Layers as Nt, Trophy as _t, Gamepad2 as Ct, Swords as Dt, Wrench as St, Puzzle as xt, Compass as At, Globe as Et, Terminal as Lt, Code2 as Mt, GitPullRequest as Tt, GitBranch as zt, Archive as Pt, Package as It, FileCode as Ft, FileArchive as Ht, FileText as Ut, File as Ot, FolderGit2 as Kt, FolderKanban as $t, FolderOpen as Bt, Folder as Rt, Database as qt, Server as Gt, HardDrive as Xt, HardDriveDownload as Vt, CloudUpload as Wt, CloudDownload as jt, Cloud as Qt, Upload as Yt, Download as Zt, LoaderCircle as Jt, ShieldAlert as en, Shield as tn, ShieldCheck as nn, KeyRound as rn, LockOpen as an, Lock as on, Calendar as sn, History as ln, TrendingUp as cn, Clock as dn, Bell as un, CircleHelp as fn, Square as hn, CircleX as mn, CheckCircle2 as vn, AlertTriangle as bn, AlertCircle as gn, Activity as pn, Info as yn, Send as wn, LogOut as kn, LogIn as Nn, RefreshCw as _n, Undo2 as Cn, RotateCcw as Dn, EyeOff as Sn, Eye as xn, ExternalLink as An, Link2 as En, Share2 as Ln, Heart as Mn, Star as Tn, PinOff as zn, Pin as Pn, Save as In, Clipboard as Fn, Copy as Hn, Trash2 as Un, Brush as On, Pencil as Kn, Settings as $n, SlidersHorizontal as Bn, ListFilter as Rn, Filter as qn, Search as Gn, Check as Xn, X as Vn, Minus as Wn, Plus as jn, Ellipsis as Qn, List as Yn, Columns2 as Zn, LayoutGrid as Jn, House as er, Minimize as tr, Expand as nr, PanelRight as rr, PanelLeft as ar, Menu as ir, GripVertical as or, ChevronsUpDown as sr, ChevronDown as lr, ChevronUp as cr, ChevronRight as dr, ChevronLeft as ur, ArrowUpRight as fr, ArrowRightLeft as hr, ArrowUpDown as mr, ArrowRight as vr, ArrowLeft as br, ArrowDown as gr, ArrowUp as pr } from "lucide-react";
import { useState as M, useEffect as q, useCallback as ne, useRef as z, useImperativeHandle as ke, useLayoutEffect as $, useId as ee, useMemo as de, useContext as ze, createContext as Pe, Fragment as yr } from "react";
import { createPortal as Ie } from "react-dom";
function E(...e) {
  return e.filter(Boolean).join(" ");
}
function Ee() {
  return typeof window > "u" || !window.matchMedia ? "light" : window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}
function Le(e, n, a) {
  if (typeof window > "u") return a;
  try {
    const r = window.localStorage.getItem(e);
    if (r && n.includes(r)) return r;
  } catch {
  }
  return a;
}
const wr = ["light", "dark", "system"], kr = ["blue", "indigo", "emerald", "amber", "rose"];
function Rr(e = {}) {
  var D;
  const {
    storageKey: n = "air_ui_theme",
    accentStorageKey: a = "air_ui_accent",
    defaultMode: r = "system",
    defaultAccent: i = "blue"
  } = e, [c, s] = M(
    () => Le(n, wr, r)
  ), [o, u] = M(
    () => Le(a, kr, i)
  ), [l, m] = M(Ee), d = c === "system" ? l : c;
  q(() => {
    if (typeof window > "u" || !window.matchMedia) return;
    const h = window.matchMedia("(prefers-color-scheme: dark)"), v = (p) => m(p.matches ? "dark" : "light");
    return m(h.matches ? "dark" : "light"), h.addEventListener("change", v), () => h.removeEventListener("change", v);
  }, []);
  const f = (D = e.themeColor) == null ? void 0 : D[d];
  q(() => {
    const h = document.documentElement;
    h.setAttribute("data-theme", d), h.style.colorScheme = d;
    const v = document.querySelector('meta[name="theme-color"]');
    v && f && (v.content = f);
    try {
      window.localStorage.setItem(n, c);
    } catch {
    }
  }, [c, d, n, f]), q(() => {
    const h = document.documentElement;
    o === "blue" ? h.removeAttribute("data-accent") : h.setAttribute("data-accent", o);
    try {
      window.localStorage.setItem(a, o);
    } catch {
    }
  }, [o, a]);
  const b = ne((h) => s(h), []), w = ne((h) => u(h), []), S = ne(() => {
    s((h) => (h === "system" ? Ee() : h) === "dark" ? "light" : "dark");
  }, []);
  return {
    mode: c,
    resolvedTheme: d,
    accent: o,
    setMode: b,
    setAccent: w,
    toggleTheme: S
  };
}
/*! Github icon from lucide-react 0.511.0 (ISC), see LICENSE. */
const Nr = Be("github", [
  ["path", { d: "M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4", key: "body" }],
  ["path", { d: "M9 18c-4.51 2-5-2-7-2", key: "tail" }]
]);
const fe = {
  ArrowUp: [pr, "上移", "导航"],
  ArrowDown: [gr, "下移", "导航"],
  ArrowLeft: [br, "向左", "导航"],
  ArrowRight: [vr, "向右", "导航"],
  ArrowUpDown: [mr, "上下排序", "导航"],
  ArrowRightLeft: [hr, "双向切换", "导航", "交换 互换 转移"],
  ArrowUpRight: [fr, "打开链接", "导航"],
  ChevronLeft: [ur, "上一页", "导航"],
  ChevronRight: [dr, "下一页", "导航"],
  ChevronUp: [cr, "收起", "导航"],
  ChevronDown: [lr, "展开", "导航"],
  ChevronsUpDown: [sr, "切换排序", "导航"],
  GripVertical: [or, "拖拽排序", "导航"],
  Menu: [ir, "菜单", "导航"],
  PanelLeft: [ar, "左侧栏", "导航"],
  PanelRight: [rr, "右侧栏", "导航"],
  Expand: [nr, "展开全屏", "导航"],
  Minimize: [tr, "最小化", "导航"],
  House: [er, "首页", "导航", "Home"],
  LayoutGrid: [Jn, "网格", "导航"],
  Columns2: [Zn, "双栏", "导航", "对比 分栏"],
  List: [Yn, "列表", "导航"],
  Ellipsis: [Qn, "更多", "导航"],
  Plus: [jn, "添加", "操作", "新增"],
  Minus: [Wn, "减少", "操作"],
  X: [Vn, "关闭", "操作", "取消"],
  Check: [Xn, "确认", "操作", "勾选"],
  Search: [Gn, "搜索", "操作"],
  Filter: [qn, "筛选", "操作"],
  ListFilter: [Rn, "列表筛选", "操作", "过滤"],
  SlidersHorizontal: [Bn, "调节", "操作"],
  Settings: [$n, "设置", "操作"],
  Pencil: [Kn, "编辑", "操作", "修改"],
  Brush: [On, "画笔", "操作", "刷子 绘制"],
  Trash2: [Un, "删除", "操作"],
  Copy: [Hn, "复制", "操作"],
  Clipboard: [Fn, "剪贴板", "操作"],
  Save: [In, "保存", "操作"],
  Pin: [Pn, "置顶", "操作"],
  PinOff: [zn, "取消置顶", "操作", "取消固定"],
  Star: [Tn, "收藏", "操作"],
  Heart: [Mn, "喜欢", "操作"],
  Share2: [Ln, "分享", "操作"],
  Link2: [En, "链接", "操作"],
  ExternalLink: [An, "外部链接", "操作"],
  Eye: [xn, "查看", "操作", "显示"],
  EyeOff: [Sn, "隐藏", "操作"],
  RotateCcw: [Dn, "重置", "操作", "撤销"],
  Undo2: [Cn, "撤销", "操作", "回退 撤回"],
  RefreshCw: [_n, "刷新", "操作", "同步"],
  LogIn: [Nn, "登录", "操作"],
  LogOut: [kn, "退出登录", "操作"],
  Send: [wn, "发送", "操作"],
  Info: [yn, "信息提示", "状态"],
  Activity: [pn, "活动", "状态", "监测 心跳"],
  AlertCircle: [gn, "错误提示", "状态"],
  AlertTriangle: [bn, "警告", "状态", "提醒 TriangleAlert"],
  CheckCircle2: [vn, "成功", "状态", "完成"],
  CircleX: [mn, "失败", "状态"],
  Square: [hn, "方形", "状态", "停止"],
  CircleHelp: [fn, "帮助", "状态"],
  Bell: [un, "通知", "状态"],
  Clock: [dn, "时间", "状态"],
  TrendingUp: [cn, "上升趋势", "状态", "增长 提升"],
  History: [ln, "历史记录", "状态"],
  Calendar: [sn, "日期", "状态", "日历"],
  Lock: [on, "锁定", "状态"],
  LockOpen: [an, "解锁", "状态", "Unlock"],
  KeyRound: [rn, "密钥", "状态"],
  ShieldCheck: [nn, "安全验证", "状态"],
  Shield: [tn, "保护", "状态", "盾牌"],
  ShieldAlert: [en, "防护警告", "状态", "风险"],
  LoaderCircle: [Jt, "加载中", "状态", "Loader2"],
  Download: [Zt, "下载", "文件"],
  Upload: [Yt, "上传", "文件"],
  Cloud: [Qt, "云盘", "文件", "网盘 夸克 百度 Quark Baidu"],
  CloudDownload: [jt, "网盘下载", "文件"],
  CloudUpload: [Wt, "网盘上传", "文件"],
  HardDriveDownload: [Vt, "直链下载", "文件", "本地"],
  HardDrive: [Xt, "硬盘", "文件"],
  Server: [Gt, "服务器", "文件"],
  Database: [qt, "数据库", "文件"],
  Folder: [Rt, "文件夹", "文件"],
  FolderOpen: [Bt, "打开目录", "文件"],
  FolderKanban: [$t, "项目管理", "文件"],
  FolderGit2: [Kt, "代码仓库", "文件"],
  File: [Ot, "文件", "文件"],
  FileText: [Ut, "文档", "文件"],
  FileArchive: [Ht, "压缩包", "文件"],
  FileCode: [Ft, "代码文件", "文件"],
  Package: [It, "软件包", "文件"],
  Archive: [Pt, "归档", "文件"],
  Github: [Nr, "GitHub", "平台", "代码托管"],
  GitBranch: [zt, "分支", "平台"],
  GitPullRequest: [Tt, "合并请求", "平台"],
  Code2: [Mt, "代码", "平台"],
  Terminal: [Lt, "终端", "平台", "命令"],
  Globe: [Et, "网站", "平台", "全球"],
  Compass: [At, "浏览器", "平台"],
  Puzzle: [xt, "模组", "平台", "插件 Nexus Mods"],
  Wrench: [St, "工具", "平台", "扳手"],
  Swords: [Dt, "武器", "平台", "装备"],
  Gamepad2: [Ct, "游戏手柄", "平台"],
  Trophy: [_t, "奖杯成就", "平台"],
  Layers: [Nt, "分类图层", "平台"],
  Boxes: [kt, "组件", "平台"],
  Monitor: [wt, "电脑桌面", "平台"],
  Smartphone: [yt, "手机", "平台"],
  Tablet: [pt, "平板", "平台"],
  Laptop: [gt, "笔记本电脑", "平台"],
  QrCode: [bt, "二维码", "平台"],
  User: [vt, "用户", "内容", "个人"],
  Users: [mt, "群组", "内容", "团队"],
  MessageSquare: [ht, "消息", "内容", "聊天 反馈"],
  Mail: [ft, "邮箱", "内容"],
  AtSign: [ut, "提及联系", "内容"],
  Phone: [dt, "电话", "内容"],
  MapPin: [ct, "位置", "内容"],
  Tag: [lt, "标签", "内容"],
  Bookmark: [st, "书签", "内容"],
  BookOpen: [ot, "阅读文档", "内容"],
  Newspaper: [it, "新闻公告", "内容"],
  Image: [at, "图片", "内容"],
  ImagePlus: [rt, "添加图片", "内容"],
  Camera: [nt, "相机截图", "内容"],
  Video: [tt, "视频", "内容"],
  Music: [et, "音乐", "内容"],
  Play: [Je, "播放", "内容"],
  Pause: [Ze, "暂停", "内容"],
  Volume2: [Ye, "音量", "内容"],
  VolumeX: [Qe, "静音", "内容"],
  Palette: [je, "主题", "内容", "配色"],
  Sun: [We, "浅色", "内容"],
  Moon: [Ve, "深色", "内容"],
  MoonStar: [Xe, "夜间", "内容"],
  Sparkles: [Ge, "新功能", "内容"],
  Zap: [qe, "闪电", "内容", "快速"],
  Rocket: [Re, "发版", "内容", "上线"]
}, Ne = {
  ...fe,
  Home: fe.House,
  Loader2: fe.LoaderCircle,
  TriangleAlert: fe.AlertTriangle,
  Unlock: fe.LockOpen
}, qr = Object.freeze(
  Object.keys(fe).map((e) => {
    const [, n, a, r = ""] = Ne[e];
    return { name: e, label: n, category: a, keywords: r };
  })
);
function _r(e) {
  return typeof e == "string" && Object.prototype.hasOwnProperty.call(Ne, e);
}
function L({ name: e, label: n, ...a }) {
  if (!_r(e)) return null;
  const [r] = Ne[e], i = n || a["aria-label"] || a["aria-labelledby"];
  return /* @__PURE__ */ t(
    r,
    {
      role: i ? "img" : void 0,
      "aria-hidden": i ? void 0 : !0,
      "aria-label": n,
      ...a
    }
  );
}
const ue = ({ label: e = "加载中", size: n = 16 }) => /* @__PURE__ */ t(
  "span",
  {
    role: e ? "status" : void 0,
    "aria-label": e || void 0,
    "aria-hidden": !e || void 0,
    className: "air-spinner",
    style: { width: n, height: n }
  }
);
function oe({
  variant: e = "secondary",
  size: n = "md",
  loading: a = !1,
  iconOnly: r = !1,
  leftIcon: i,
  rightIcon: c,
  disabled: s,
  className: o,
  children: u,
  ...l
}) {
  const m = s || a || "href" in l && l.href == null, d = E(
    "air-btn",
    `air-btn--${e}`,
    `air-btn--${n}`,
    r && "air-btn--icon",
    o
  ), f = /* @__PURE__ */ k(Y, { children: [
    a ? /* @__PURE__ */ t(ue, { size: 14, label: "" }) : i,
    !(r && a) && u,
    !a && c
  ] });
  return "href" in l ? /* @__PURE__ */ t(
    "a",
    {
      ...l,
      className: d,
      href: m ? void 0 : l.href,
      role: m ? "link" : l.role,
      "aria-disabled": m || l["aria-disabled"],
      "aria-busy": a || l["aria-busy"],
      tabIndex: m ? -1 : l.tabIndex,
      onClick: m ? (b) => {
        b.preventDefault(), b.stopPropagation();
      } : l.onClick,
      children: f
    }
  ) : /* @__PURE__ */ t(
    "button",
    {
      ...l,
      type: l.type ?? "button",
      disabled: m,
      "aria-busy": a || l["aria-busy"],
      className: d,
      children: f
    }
  );
}
function ie({ label: e, variant: n = "ghost", title: a, ...r }) {
  return /* @__PURE__ */ t(
    oe,
    {
      ...r,
      variant: n,
      iconOnly: !0,
      "aria-label": r["aria-label"] ?? e,
      title: a ?? e
    }
  );
}
function Gr(e) {
  return /* @__PURE__ */ t(oe, { ...e, href: e.href });
}
function Xr({
  tone: e = "neutral",
  size: n = "sm",
  dot: a = !1,
  className: r,
  children: i,
  ...c
}) {
  return /* @__PURE__ */ k(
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
        a && /* @__PURE__ */ t("span", { className: "air-badge__dot", "aria-hidden": "true" }),
        i
      ]
    }
  );
}
function Vr({
  variant: e = "default",
  title: n,
  description: a,
  extra: r,
  footer: i,
  noPadding: c = !1,
  className: s,
  children: o,
  ...u
}) {
  const l = e === "interactive" && !!u.onClick, m = n !== void 0 || a !== void 0 || r !== void 0;
  return /* @__PURE__ */ k(
    "div",
    {
      className: E(
        "air-card",
        e === "recessed" && "air-card--recessed",
        e === "interactive" && "air-card--interactive",
        s
      ),
      ...u,
      role: u.role ?? (l ? "button" : void 0),
      tabIndex: u.tabIndex ?? (l ? 0 : void 0),
      onKeyDown: (d) => {
        var f;
        (f = u.onKeyDown) == null || f.call(u, d), !(!l || d.defaultPrevented || d.target !== d.currentTarget) && (d.key === "Enter" || d.key === " ") && (d.preventDefault(), d.repeat || d.currentTarget.click());
      },
      children: [
        m && /* @__PURE__ */ k("div", { className: "air-card__header", children: [
          /* @__PURE__ */ k("div", { children: [
            n !== void 0 && /* @__PURE__ */ t("h3", { className: "air-card__title", children: n }),
            a !== void 0 && /* @__PURE__ */ t("p", { className: "air-card__desc", children: a })
          ] }),
          r
        ] }),
        /* @__PURE__ */ t("div", { className: c ? void 0 : "air-card__body", children: o }),
        i !== void 0 && /* @__PURE__ */ t("div", { className: "air-card__footer", children: i })
      ]
    }
  );
}
function Wr({ label: e, value: n, hint: a, extra: r, className: i }) {
  return /* @__PURE__ */ k("div", { className: E("air-stat", i), children: [
    /* @__PURE__ */ k("div", { className: "air-stat__top", children: [
      /* @__PURE__ */ t("span", { children: e }),
      r
    ] }),
    /* @__PURE__ */ t("div", { className: "air-stat__value", children: n }),
    a !== void 0 && /* @__PURE__ */ t("div", { className: "air-stat__hint", children: a })
  ] });
}
function jr({ label: e, hint: n, error: a, required: r, htmlFor: i, className: c, children: s }) {
  return /* @__PURE__ */ k("div", { className: E("air-field", c), children: [
    e !== void 0 && /* @__PURE__ */ k("label", { className: "air-field__label", htmlFor: i, children: [
      e,
      r && /* @__PURE__ */ t("span", { className: "air-field__req", children: "*" })
    ] }),
    s,
    a ? /* @__PURE__ */ t("span", { className: "air-field__error", role: "alert", children: a }) : n && /* @__PURE__ */ t("span", { className: "air-field__hint", children: n })
  ] });
}
function _e({
  ref: e,
  size: n = "md",
  invalid: a = !1,
  onClear: r,
  showPasswordToggle: i,
  type: c,
  leftSlot: s,
  rightSlot: o,
  disabled: u,
  className: l,
  containerClassName: m,
  ...d
}) {
  const f = z(null);
  ke(e, () => f.current, []);
  const [b, w] = M(!1), S = c === "password" && i, D = r && !u && !d.readOnly && d.value != null && d.value !== "";
  return /* @__PURE__ */ k(
    "div",
    {
      className: E(
        "air-input-wrap",
        a && "air-input-wrap--invalid",
        u && "air-input-wrap--disabled",
        m
      ),
      children: [
        s && /* @__PURE__ */ t("span", { className: "air-input__addon", children: s }),
        /* @__PURE__ */ t(
          "input",
          {
            ref: f,
            type: S && b ? "text" : c,
            disabled: u,
            "aria-invalid": a || void 0,
            className: E(
              "air-input",
              n === "sm" && "air-input--sm",
              D && "air-input--clearable",
              l
            ),
            ...d
          }
        ),
        D && /* @__PURE__ */ t(
          "button",
          {
            className: "air-inline-action",
            type: "button",
            "aria-label": "清空",
            onMouseDown: (h) => h.preventDefault(),
            onClick: () => {
              var h;
              (h = f.current) == null || h.focus(), r();
            },
            children: /* @__PURE__ */ t(L, { name: "X", size: 14 })
          }
        ),
        S && /* @__PURE__ */ t(
          "button",
          {
            className: "air-inline-action",
            type: "button",
            disabled: u,
            "aria-label": b ? "隐藏密码" : "显示密码",
            onClick: () => w(!b),
            children: b ? /* @__PURE__ */ t(L, { name: "EyeOff", size: 15 }) : /* @__PURE__ */ t(L, { name: "Eye", size: 15 })
          }
        ),
        o && /* @__PURE__ */ t("span", { className: "air-input__addon air-input__addon--right", children: o })
      ]
    }
  );
}
function Qr({ invalid: e = !1, className: n, ...a }) {
  return /* @__PURE__ */ t(
    "textarea",
    {
      "aria-invalid": e || void 0,
      className: E("air-textarea", e && "air-textarea--invalid", n),
      ...a
    }
  );
}
function Fe({
  kind: e,
  label: n,
  ref: a,
  onChange: r,
  className: i,
  disabled: c,
  size: s,
  indeterminate: o = !1,
  ...u
}) {
  const l = z(null);
  ke(a, () => l.current, []), $(() => {
    l.current && (l.current.indeterminate = o);
  });
  const m = e === "switch";
  return /* @__PURE__ */ k(
    "label",
    {
      className: E(
        "air-toggle-label",
        s === "sm" && "air-toggle-label--sm",
        c && "air-toggle-label--disabled",
        (!m || n !== void 0) && i
      ),
      children: [
        /* @__PURE__ */ k(
          "span",
          {
            className: E(
              m ? "air-switch" : "air-checkbox",
              m && n === void 0 && i
            ),
            children: [
              /* @__PURE__ */ t(
                "input",
                {
                  ...u,
                  type: "checkbox",
                  "aria-readonly": u.readOnly || u["aria-readonly"],
                  role: m ? "switch" : u.role,
                  onClick: (d) => {
                    var f;
                    u.readOnly ? d.preventDefault() : (f = u.onClick) == null || f.call(u, d);
                  },
                  ref: l,
                  disabled: c,
                  onChange: (d) => {
                    u.readOnly || r == null || r(d.currentTarget.checked), o && (d.currentTarget.indeterminate = !0);
                  }
                }
              ),
              m ? /* @__PURE__ */ t("span", { className: "air-switch__thumb" }) : o ? /* @__PURE__ */ t("span", { "aria-hidden": "true", children: "−" }) : /* @__PURE__ */ t(L, { name: "Check", size: 12, strokeWidth: 3, "aria-hidden": "true" })
            ]
          }
        ),
        n !== void 0 && /* @__PURE__ */ t("span", { children: n })
      ]
    }
  );
}
function Yr(e) {
  return /* @__PURE__ */ t(Fe, { ...e, kind: "switch" });
}
function Me({ indeterminate: e = !1, ...n }) {
  return /* @__PURE__ */ t(Fe, { ...n, indeterminate: e, kind: "checkbox" });
}
function Ce(e, n, a) {
  const [r, i] = M(e), c = z(a), s = r && !e;
  return $(() => {
    s || (c.current = a);
  }), $(() => {
    var l, m;
    if (e) {
      i(!0);
      return;
    }
    if (!r) return;
    const o = ((m = (l = n.current) == null ? void 0 : l.getAnimations) == null ? void 0 : m.call(l).filter(
      (d) => "transitionProperty" in d && ["opacity", "transform", "grid-template-rows"].includes(String(d.transitionProperty))
    )) ?? [];
    if (!o.length) {
      i(!1);
      return;
    }
    let u = !1;
    return Promise.allSettled(o.map((d) => d.finished)).then(() => {
      u || i(!1);
    }), () => {
      u = !0;
    };
  }, [e, r, n]), { present: e || r, leaving: s, content: s ? c.current : a };
}
function De(e, n = "base") {
  const a = getComputedStyle(e).getPropertyValue("--air-duration-" + n).trim();
  return a.endsWith("ms") ? parseFloat(a) : parseFloat(a) * 1e3 || 0;
}
function Se(e, n = !1) {
  const a = z(null), r = z(null);
  return $(() => {
    const i = a.current, c = i == null ? void 0 : i.parentElement;
    if (!i || !c) return;
    const s = c.querySelector(e);
    function o(l = !1) {
      if (!i || !c) return;
      if (!s || !s.offsetWidth) {
        c.removeAttribute("data-air-indicator"), r.current = null;
        return;
      }
      const m = s.offsetLeft + (n ? 8 : 0), d = s.offsetTop + (n ? s.offsetHeight - 1 : 0), f = [n, m, d, s.offsetWidth, s.offsetHeight].join(",");
      if (r.current && i.dataset.target === f) {
        r.current = s;
        return;
      }
      i.dataset.target = f, i.style.transitionProperty = l ? "transform, width, height" : "none", i.style.transform = "translate(" + m + "px," + d + "px)", i.style.width = (n ? Math.max(0, s.offsetWidth - 16) : s.offsetWidth) + "px", i.style.height = (n ? 2 : s.offsetHeight) + "px", c.setAttribute("data-air-indicator", ""), r.current = s;
    }
    o(!!r.current && r.current !== s);
    const u = new ResizeObserver(() => o());
    u.observe(c);
    for (const l of c.children) l !== i && u.observe(l);
    return () => u.disconnect();
  }), a;
}
function He(e = !1) {
  const n = z(null), a = z(/* @__PURE__ */ new Map());
  return $(() => {
    const r = n.current, i = /* @__PURE__ */ new Map(), c = a.current;
    if (a.current = i, !r) return;
    const s = e ? r.offsetHeight : 0, o = De(r), u = getComputedStyle(r).getPropertyValue("--air-ease").trim() || "ease";
    for (const l of r.children)
      l instanceof HTMLElement && i.set(l, l.offsetTop - s);
    for (const [l, m] of i) {
      const d = c.get(l);
      if (!o || d === void 0 || d === m) continue;
      const f = l.getAnimations().find((w) => w.id === "air-move"), b = f && parseFloat(getComputedStyle(l).translate.split(" ")[1]) || 0;
      f == null || f.cancel(), l.animate([{ translate: "0 " + (d - m + b) + "px" }, { translate: "0 0" }], {
        id: "air-move",
        duration: o,
        easing: u
      });
    }
  }), n;
}
function pe(e) {
  if (e)
    return () => {
      const n = e.parentElement;
      if (!n || !e.isConnected) return;
      const a = e.classList.contains("air-toast"), r = De(e, a ? "exit" : "fast");
      if (!r) return;
      const { left: i, top: c, width: s, height: o } = e.getBoundingClientRect();
      if (!s || !o) return;
      const u = e.closest("dialog[open]") ?? document.body, l = n.classList.contains("air-toast-viewport--bottom-right");
      queueMicrotask(() => {
        if (e.isConnected || !u.isConnected || !a && !n.isConnected) return;
        const m = e.cloneNode(!0);
        m.inert = !0, m.setAttribute("aria-hidden", "true"), m.removeAttribute("id"), m.querySelectorAll("[id]").forEach((w) => w.removeAttribute("id")), Object.assign(m.style, {
          animation: "none",
          pointerEvents: "none",
          position: "fixed",
          left: i + "px",
          top: c + "px",
          width: s + "px",
          height: o + "px",
          margin: 0,
          zIndex: "var(--air-z-toast)"
        }), u.appendChild(m);
        const d = a ? "translateY(" + (l ? 8 : -8) + "px)" : "scale(.88)", f = m.animate(
          [
            { opacity: 1, transform: "none" },
            { opacity: 0, transform: d }
          ],
          { duration: r, easing: "ease-in" }
        ), b = () => m.remove();
        f.finished.then(b, b);
      });
    };
}
function Cr({
  value: e,
  options: n,
  onChange: a,
  size: r = "md",
  className: i,
  ariaLabel: c
}) {
  const s = Se(".air-segmented__item--active");
  return /* @__PURE__ */ k(
    "div",
    {
      role: "group",
      "aria-label": c,
      className: E("air-segmented", r === "sm" && "air-segmented--sm", i),
      children: [
        /* @__PURE__ */ t("span", { className: "air-indicator", ref: s, "aria-hidden": "true" }),
        n.map((o) => {
          const u = o.value === e;
          return /* @__PURE__ */ k(
            "button",
            {
              type: "button",
              "aria-pressed": u,
              disabled: o.disabled,
              onClick: () => a(o.value),
              className: E("air-segmented__item", u && "air-segmented__item--active"),
              children: [
                o.icon,
                /* @__PURE__ */ t("span", { children: o.label })
              ]
            },
            o.value
          );
        })
      ]
    }
  );
}
function Zr({
  value: e,
  items: n,
  onChange: a,
  onClose: r,
  size: i,
  variant: c,
  className: s,
  ariaLabel: o
}) {
  const u = ee(), l = z(null), m = c === "segmented", d = Se(".air-tabs__item--active", !m), f = n.filter((h) => !h.disabled), b = f.find((h) => h.value === e) ?? f[0], w = n.some((h) => h.content !== void 0);
  function S(h) {
    var v, p;
    (p = (v = l.current) == null ? void 0 : v.querySelectorAll('[role="tab"]')[n.indexOf(h)]) == null || p.focus();
  }
  function D(h) {
    if (!r || !h.closable || h.disabled) return;
    const v = f.indexOf(h), p = h === b ? f[v + 1] ?? f[v - 1] : b;
    p && (S(p), h === b && a(p.value)), r(h.value);
  }
  return /* @__PURE__ */ k(Y, { children: [
    /* @__PURE__ */ k(
      "div",
      {
        ref: l,
        role: "tablist",
        "aria-label": o,
        className: E("air-tabs", i === "sm" && "air-tabs--sm", m && "air-tabs--segmented", s),
        children: [
          /* @__PURE__ */ t("span", { className: "air-indicator", ref: d, "aria-hidden": "true" }),
          n.map((h, v) => {
            const p = h === b, N = h.closable && r;
            return /* @__PURE__ */ k("div", { role: "presentation", className: "air-tabs__entry", children: [
              /* @__PURE__ */ k(
                "button",
                {
                  type: "button",
                  role: "tab",
                  disabled: h.disabled,
                  id: u + "-" + v,
                  "aria-controls": w ? u + "-panel" : void 0,
                  "aria-selected": p,
                  tabIndex: p ? 0 : -1,
                  onKeyDown: (g) => {
                    if (g.key === "Delete" && N) {
                      g.preventDefault(), D(h);
                      return;
                    }
                    const _ = f.indexOf(h), I = {
                      Home: 0,
                      End: f.length - 1,
                      ArrowLeft: (_ + f.length - 1) % f.length,
                      ArrowRight: (_ + 1) % f.length
                    }, y = f[I[g.key]];
                    y && (g.preventDefault(), a(y.value), S(y));
                  },
                  onClick: () => a(h.value),
                  className: E("air-tabs__item", p && "air-tabs__item--active"),
                  children: [
                    h.icon,
                    /* @__PURE__ */ t("span", { children: h.label }),
                    h.badge
                  ]
                }
              ),
              N && /* @__PURE__ */ t(
                "button",
                {
                  type: "button",
                  className: "air-inline-action",
                  disabled: h.disabled,
                  "aria-label": "关闭" + (typeof h.label == "string" ? h.label : h.value),
                  onClick: () => D(h),
                  children: /* @__PURE__ */ t(L, { name: "X", size: 13 })
                }
              )
            ] }, h.value);
          })
        ]
      }
    ),
    w && b && /* @__PURE__ */ t(
      "div",
      {
        role: "tabpanel",
        id: u + "-panel",
        "aria-labelledby": u + "-" + n.indexOf(b),
        tabIndex: 0,
        className: "air-tabs__panel",
        children: b.content
      },
      b.value
    )
  ] });
}
function he({
  open: e,
  anchor: n,
  id: a,
  activeId: r,
  multiple: i,
  label: c,
  role: s = "listbox",
  width: o,
  maxHeight: u = 280,
  className: l,
  onDismiss: m,
  children: d
}) {
  var v;
  const f = z(null), { present: b, leaving: w, content: S } = Ce(e, f, d), D = z(m), h = z(null);
  return $(() => {
    var p;
    D.current = m, e && ((p = h.current) == null || p.call(h));
  }), $(() => {
    var j, G;
    const p = n.current, N = f.current;
    if (!e || !p || !N) return;
    for (const T of ((j = N.closest("dialog[open]")) == null ? void 0 : j.getAnimations()) ?? [])
      "transitionProperty" in T && T.transitionProperty === "transform" && T.finish();
    const g = window.visualViewport, _ = 8, I = 5;
    function y() {
      if (!p || !N) return;
      const T = p.getBoundingClientRect(), X = (g == null ? void 0 : g.offsetLeft) ?? 0, se = (g == null ? void 0 : g.offsetTop) ?? 0, H = (g == null ? void 0 : g.width) ?? document.documentElement.clientWidth, V = (g == null ? void 0 : g.height) ?? document.documentElement.clientHeight, Z = se + V;
      if (!T.width || T.bottom <= se || T.top >= Z) {
        D.current();
        return;
      }
      const re = Math.min(
        o ?? Math.max(T.width, 200),
        Math.max(0, H - _ * 2)
      );
      N.style.width = `${re}px`, N.style.left = `${Math.max(
        X + _,
        Math.min(T.left, X + H - _ - re)
      )}px`;
      const Q = Math.max(0, Z - _ - T.bottom - I), B = Math.max(0, T.top - I - se - _), ae = u, C = Q < Math.min(N.scrollHeight + 4, ae) && B > Q;
      N.style.maxHeight = `${Math.min(ae, C ? B : Q)}px`, N.dataset.side = C ? "top" : "bottom", N.style.top = `${C ? T.top - I - N.offsetHeight : T.bottom + I}px`;
    }
    function A(T) {
      T.target instanceof Node && (N != null && N.contains(T.target)) || y();
    }
    function F(T) {
      const X = T.composedPath();
      p && N && !X.includes(p) && !X.includes(N) && D.current();
    }
    h.current = y, y();
    function K(T) {
      T.key !== "Escape" || T.isComposing || T.defaultPrevented || (T.preventDefault(), T.stopPropagation(), D.current(), s !== "tooltip" && (p == null || p.focus({ preventScroll: !0 })));
    }
    s === "listbox" ? (G = N.querySelector(".air-dropdown__search input")) == null || G.focus({ preventScroll: !0 }) : (s === "dialog" || s === "menu") && (N.querySelector("button:not(:disabled), input:not(:disabled), a[href]") ?? N).focus({ preventScroll: !0 }), document.addEventListener("keydown", K);
    const U = new ResizeObserver(y);
    return U.observe(p), U.observe(N), document.addEventListener("pointerdown", F, !0), document.addEventListener("focusin", F, !0), window.addEventListener("scroll", A, !0), window.addEventListener("resize", y), g == null || g.addEventListener("resize", y), g == null || g.addEventListener("scroll", y), () => {
      document.removeEventListener("keydown", K), h.current = null, U.disconnect(), document.removeEventListener("pointerdown", F, !0), document.removeEventListener("focusin", F, !0), window.removeEventListener("scroll", A, !0), window.removeEventListener("resize", y), g == null || g.removeEventListener("resize", y), g == null || g.removeEventListener("scroll", y);
    };
  }, [e, n, s, o, u]), $(() => {
    const p = f.current;
    if (!e || !p || !r) return;
    const N = document.getElementById(r);
    !N || !p.contains(N) || N.scrollIntoView({ block: "nearest" });
  }, [e, r]), b ? Ie(
    /* @__PURE__ */ t(
      "div",
      {
        ref: f,
        "aria-hidden": w || void 0,
        "data-air-leaving": w || void 0,
        inert: w,
        className: E("air-dropdown", l),
        role: s,
        "aria-multiselectable": s === "listbox" ? i : void 0,
        tabIndex: s === "dialog" || s === "menu" ? -1 : void 0,
        id: a,
        "aria-label": c,
        onMouseDown: (p) => {
          s === "listbox" && !(p.target instanceof HTMLInputElement) && p.preventDefault();
        },
        children: S
      }
    ),
    ((v = n.current) == null ? void 0 : v.closest("dialog[open]")) ?? document.body
  ) : null;
}
function Ue(e) {
  return e.normalize("NFKC").toLowerCase().trim();
}
function Dr(e, n) {
  if (n.length === 0) return !0;
  const a = [e.label, e.hint ?? "", ...e.keywords ?? []].map(Ue).join(" ");
  return n.every((r) => a.includes(r));
}
function Oe({ itemCount: e, children: n }) {
  const a = z(null), [r, i] = M(!1), [c, s] = M(!1), o = ne(() => {
    const u = a.current;
    u && (i(u.scrollTop > 2), s(u.scrollTop + u.clientHeight < u.scrollHeight - 2));
  }, []);
  return q(() => {
    o();
    const u = a.current;
    if (!u) return;
    const l = new ResizeObserver(o);
    return l.observe(u), () => l.disconnect();
  }, [e, o]), /* @__PURE__ */ t(
    "div",
    {
      className: "air-dropdown__list-wrap",
      "data-scroll-top": r ? "true" : void 0,
      "data-scroll-bottom": c ? "true" : void 0,
      children: /* @__PURE__ */ t("div", { ref: a, className: "air-dropdown__list", onScroll: o, children: n })
    }
  );
}
function xe(e, n) {
  const [a, r] = M(-1), i = a < 0 || e[a] && !n(e[a]) ? a : e.findIndex((s) => !n(s));
  function c(s) {
    const o = s === "ArrowUp" || s === "End" ? -1 : 1, u = o === 1 ? 0 : e.length - 1, l = i < 0 || s === "Home" || s === "End" ? u : i + o;
    for (let m = l; m >= 0 && m < e.length; m += o)
      if (!n(e[m])) {
        r(m);
        break;
      }
  }
  return { active: i, setActive: r, move: c };
}
function Ae(e, n, a) {
  const r = Ue(n).split(/\s+/).filter(Boolean);
  return r.length ? e.filter((i) => a ? a(i, n) : Dr(i, r)) : e;
}
function Jr({
  label: e = "选择项",
  id: n,
  onClear: a,
  loading: r = !1,
  invalid: i = !1,
  size: c = "md",
  value: s,
  options: o,
  onChange: u,
  placeholder: l = "请选择…",
  "aria-describedby": m,
  filterOption: d,
  searchable: f = !1,
  searchPlaceholder: b = "搜索关键词…",
  emptyText: w = "没有匹配的选项",
  disabled: S = !1,
  className: D
}) {
  const h = ee(), v = z({ text: "", time: 0 }), p = z(null), [N, g] = M(!1), [_, I] = M(""), y = o.findIndex((C) => C.value === s), A = y >= 0 ? o[y] : void 0, F = S || r || o.length === 0, K = N && !F;
  q(() => {
    F && H();
  }, [F]);
  const U = de(
    () => Ae(o, f ? _ : "", d),
    [o, _, f, d]
  ), { active: j, setActive: G, move: T } = xe(
    U,
    (C) => !!C.disabled
  ), X = K && U[j] ? `${h}-${j}` : void 0, se = o.length > 8;
  function H() {
    v.current = { text: "", time: 0 }, g(!1), G(-1), I("");
  }
  function V(C = Math.max(0, y), O = !1) {
    if (!F) {
      if (I(""), O) {
        let R = o.length - 1;
        for (; R >= 0 && o[R].disabled; ) R--;
        G(R);
      } else G(C);
      g(!0);
    }
  }
  function Z(C) {
    var O;
    !C || C.disabled || (H(), (O = p.current) == null || O.focus({ preventScroll: !0 }), C.value !== s && u(C.value));
  }
  function re(C) {
    if (F || C.nativeEvent.isComposing || (C.key === "Escape" && K ? (C.preventDefault(), H()) : C.key === "Enter" || C.key === " " ? (C.preventDefault(), K ? Z(U[j]) : V()) : C.key === "ArrowDown" || C.key === "ArrowUp" ? (C.preventDefault(), K ? T(C.key) : V(Math.max(0, y), y < 0 && C.key === "ArrowUp")) : (C.key === "Home" || C.key === "End") && (C.preventDefault(), K ? T(C.key) : V(0, C.key === "End")), C.defaultPrevented) || C.key.length !== 1 || C.altKey || C.ctrlKey || C.metaKey) return;
    const O = performance.now(), R = C.key.normalize("NFKC").toLowerCase(), W = O - v.current.time < 700 ? v.current.text : "", le = W !== "" && [...W].every((ce) => ce === R), me = le ? R : W + R, ve = (K ? j : y) + (W && !le ? 0 : 1);
    v.current = { text: me, time: O };
    for (let ce = 0; ce < o.length; ce++) {
      const te = (ve + ce + o.length) % o.length;
      if (!o[te].disabled && o[te].label.normalize("NFKC").toLowerCase().startsWith(me)) {
        C.preventDefault(), V(te);
        break;
      }
    }
  }
  function Q(C) {
    var O;
    C.nativeEvent.isComposing || (C.key === "Escape" ? (C.preventDefault(), H(), (O = p.current) == null || O.focus({ preventScroll: !0 })) : C.key === "ArrowDown" || C.key === "ArrowUp" ? (C.preventDefault(), T(C.key)) : C.key === "Enter" && U.length > 0 && (C.preventDefault(), Z(U[j])));
  }
  const B = s != null && (s !== "" || !!A) && !S && !r, ae = /* @__PURE__ */ k(
    "button",
    {
      "aria-invalid": i || void 0,
      "aria-busy": r || void 0,
      "aria-describedby": m,
      "aria-haspopup": "listbox",
      "data-value": String(s ?? ""),
      id: n,
      ref: p,
      type: "button",
      role: "combobox",
      "aria-label": e,
      "aria-expanded": K,
      "aria-controls": K ? h : void 0,
      "aria-activedescendant": X,
      disabled: F,
      className: E(
        "air-select-trigger",
        c === "sm" && "air-select-trigger--sm",
        !a && D
      ),
      onClick: () => K ? H() : V(),
      onKeyDown: re,
      children: [
        /* @__PURE__ */ k("span", { className: A ? void 0 : "air-select-trigger__placeholder", children: [
          (A == null ? void 0 : A.icon) && /* @__PURE__ */ t("span", { className: "air-select-icon", children: A.icon }),
          A ? A.label : l
        ] }),
        r ? /* @__PURE__ */ t(ue, { size: 14, label: "" }) : /* @__PURE__ */ t(L, { name: "ChevronDown", size: 15, className: "air-select-trigger__caret" })
      ]
    }
  );
  return /* @__PURE__ */ k(Y, { children: [
    a ? /* @__PURE__ */ k("div", { className: E("air-select-clearable", D), children: [
      ae,
      B && /* @__PURE__ */ t(
        "button",
        {
          type: "button",
          "aria-label": "清空" + e,
          className: "air-inline-action",
          onClick: () => {
            var C;
            H(), (C = p.current) == null || C.focus(), a();
          },
          children: /* @__PURE__ */ t(L, { name: "X", size: 14 })
        }
      )
    ] }) : ae,
    /* @__PURE__ */ k(
      he,
      {
        open: K,
        anchor: p,
        id: h,
        activeId: X,
        label: e,
        onDismiss: H,
        children: [
          f && /* @__PURE__ */ t("div", { className: "air-dropdown__search", children: /* @__PURE__ */ t(
            "input",
            {
              type: "search",
              "aria-label": "筛选" + e,
              "aria-controls": h,
              "aria-activedescendant": X,
              value: _,
              placeholder: b,
              onChange: (C) => {
                I(C.target.value), G(0);
              },
              onKeyDown: Q
            }
          ) }),
          /* @__PURE__ */ t(Oe, { itemCount: U.length, children: U.length === 0 ? /* @__PURE__ */ t("div", { className: "air-dropdown__empty", children: w }) : U.map((C, O) => {
            const R = C.value === s;
            return /* @__PURE__ */ k(
              "button",
              {
                id: `${h}-${O}`,
                type: "button",
                role: "option",
                tabIndex: -1,
                "data-value": String(C.value),
                disabled: C.disabled,
                "aria-selected": R,
                "data-active": O === j ? "true" : void 0,
                className: E(
                  "air-dropdown__option",
                  R && "air-dropdown__option--selected"
                ),
                onMouseEnter: () => !C.disabled && G(O),
                onMouseDown: (W) => {
                  W.button === 0 && (W.preventDefault(), Z(C));
                },
                onClick: (W) => {
                  W.detail === 0 && Z(C);
                },
                children: [
                  /* @__PURE__ */ k("span", { className: "air-dropdown__option-main", children: [
                    R && /* @__PURE__ */ t(L, { name: "Check", size: 14 }),
                    C.icon,
                    /* @__PURE__ */ t("span", { className: "air-dropdown__option-label", children: C.label })
                  ] }),
                  C.hint && /* @__PURE__ */ t("span", { className: "air-dropdown__option-hint", children: C.hint })
                ]
              },
              String(C.value)
            );
          }) }),
          se && /* @__PURE__ */ k("div", { className: "air-dropdown__footer", children: [
            /* @__PURE__ */ t("span", { children: _.trim() ? `匹配 ${U.length} / ${o.length} 项` : `共 ${o.length} 项` }),
            /* @__PURE__ */ t("span", { children: "↑↓ 切换 · Enter 确认" })
          ] })
        ]
      }
    )
  ] });
}
function ea({
  label: e = "多选项",
  id: n,
  "aria-describedby": a,
  searchable: r = !0,
  filterOption: i,
  loading: c = !1,
  invalid: s = !1,
  size: o = "md",
  maxTagCount: u,
  removable: l = !0,
  clearable: m = !0,
  values: d,
  options: f,
  onChange: b,
  placeholder: w = "搜索并选择多项…",
  searchPlaceholder: S = "输入名称筛选…",
  emptyText: D = "没有匹配的选项",
  max: h,
  maxVisible: v,
  selectedFirst: p,
  hintPosition: N,
  renderTag: g,
  disabled: _ = !1,
  className: I
}) {
  const y = ee(), A = z(null), [F, K] = M(!1), [U, j] = M(""), G = de(() => new Map(f.map((x) => [x.value, x])), [f]), T = de(() => new Set(d), [d]), [X, se] = M(/* @__PURE__ */ new Set()), H = _ || c, V = F && !H, Z = h !== void 0 && d.length >= h, re = d.slice(0, u === void 0 ? void 0 : Math.max(0, u)), Q = de(() => r && U.trim() ? Ae(f, U, i) : p ? [...f].sort((x, P) => Number(X.has(P.value)) - Number(X.has(x.value))) : f, [f, U, r, i, p, X]), B = Q.slice(0, v), ae = (x) => !!x.disabled || Z && !T.has(x.value), { active: C, setActive: O, move: R } = xe(B, ae), W = V && B[C] ? `${y}-${C}` : void 0;
  function le() {
    K(!1), j(""), O(-1);
  }
  q(() => {
    H && le();
  }, [H]);
  function me() {
    if (!H) {
      if (F) return le();
      se(T), K(!0), O(r ? -1 : 0);
    }
  }
  function ve(x) {
    var P;
    x.nativeEvent.isComposing || H || (x.key === "Escape" ? (x.preventDefault(), le(), (P = A.current) == null || P.focus()) : x.key === "ArrowUp" || x.key === "ArrowDown" || !r && (x.key === "Home" || x.key === "End") ? (x.preventDefault(), R(x.key)) : x.key === "Enter" || !r && x.key === " " ? (x.preventDefault(), B[C] && te(B[C].value)) : x.key === "Backspace" && l && !U && d.length && (x.preventDefault(), te(d[d.length - 1])));
  }
  const ce = f.length > 8 || h !== void 0 || Q.length > B.length;
  function te(x) {
    var P;
    H || (P = G.get(x)) != null && P.disabled || (T.has(x) ? b(d.filter((J) => J !== x)) : Z || b([...d, x]));
  }
  return /* @__PURE__ */ k(Y, { children: [
    /* @__PURE__ */ k(
      "div",
      {
        id: n,
        ref: A,
        role: "combobox",
        tabIndex: H ? -1 : 0,
        "aria-busy": c || void 0,
        "aria-invalid": s || void 0,
        "aria-describedby": a,
        "aria-label": e,
        "aria-disabled": H,
        "aria-expanded": V,
        "aria-controls": V ? y : void 0,
        "aria-activedescendant": W,
        className: E("air-select-trigger", o === "sm" && "air-select-trigger--sm", I),
        onClick: me,
        onKeyDown: (x) => {
          if (!(H || x.target !== x.currentTarget || x.nativeEvent.isComposing)) {
            if (V) return ve(x);
            ["Enter", " ", "ArrowDown", "ArrowUp"].includes(x.key) && (x.preventDefault(), me());
          }
        },
        children: [
          /* @__PURE__ */ k("div", { className: "air-multi-tags", children: [
            d.length === 0 ? /* @__PURE__ */ t("span", { className: "air-select-trigger__placeholder", children: w }) : re.map((x) => {
              const P = G.get(x);
              return /* @__PURE__ */ k("span", { ref: pe, className: "air-multi-tag", children: [
                /* @__PURE__ */ t("span", { children: g ? g(x, P) : (P == null ? void 0 : P.label) ?? String(x) }),
                l && /* @__PURE__ */ t(
                  "button",
                  {
                    type: "button",
                    className: "air-multi-tag__remove",
                    disabled: H || (P == null ? void 0 : P.disabled),
                    "aria-label": `移除 ${(P == null ? void 0 : P.label) ?? String(x)}`,
                    onClick: (J) => {
                      J.stopPropagation(), te(x);
                    },
                    children: /* @__PURE__ */ t(L, { name: "X", size: 12 })
                  }
                )
              ] }, String(x));
            }),
            re.length < d.length && /* @__PURE__ */ k("span", { ref: pe, className: "air-multi-tag", children: [
              "+",
              d.length - re.length
            ] })
          ] }),
          m && !H && d.some((x) => {
            var P;
            return !((P = G.get(x)) != null && P.disabled);
          }) && /* @__PURE__ */ t(
            "button",
            {
              type: "button",
              className: "air-multi-tag__remove",
              "aria-label": "清空全部",
              onClick: (x) => {
                x.stopPropagation(), b(d.filter((P) => {
                  var J;
                  return (J = G.get(P)) == null ? void 0 : J.disabled;
                }));
              },
              children: /* @__PURE__ */ t(L, { name: "X", size: 14 })
            }
          ),
          c ? /* @__PURE__ */ t(ue, { size: 14, label: "" }) : /* @__PURE__ */ t(L, { name: "ChevronDown", size: 15, className: "air-select-trigger__caret" })
        ]
      }
    ),
    /* @__PURE__ */ k(
      he,
      {
        open: V,
        anchor: A,
        id: y,
        activeId: W,
        label: e,
        multiple: !0,
        onDismiss: le,
        children: [
          r && /* @__PURE__ */ t("div", { className: "air-dropdown__search", children: /* @__PURE__ */ t(
            "input",
            {
              "aria-controls": y,
              "aria-activedescendant": W,
              "aria-label": "筛选" + e,
              value: U,
              placeholder: h !== void 0 ? `${S}（已选 ${d.length}/${h}）` : S,
              onChange: (x) => {
                j(x.target.value), O(0);
              },
              onKeyDown: ve
            }
          ) }),
          /* @__PURE__ */ t(Oe, { itemCount: B.length, children: B.length === 0 ? /* @__PURE__ */ t("div", { className: "air-dropdown__empty", children: D }) : B.map((x, P) => {
            const J = T.has(x.value), be = ae(x);
            return /* @__PURE__ */ k(
              "button",
              {
                id: `${y}-${P}`,
                type: "button",
                role: "option",
                tabIndex: -1,
                "data-value": String(x.value),
                disabled: be,
                "aria-selected": J,
                "data-active": P === C ? "true" : void 0,
                className: E(
                  "air-dropdown__option",
                  N === "below" && "air-dropdown__option--stacked",
                  J && "air-dropdown__option--selected"
                ),
                onMouseEnter: () => !be && O(P),
                onClick: (ge) => {
                  ge.detail === 0 && !be && te(x.value);
                },
                onMouseDown: (ge) => {
                  ge.button !== 0 || be || (ge.preventDefault(), te(x.value));
                },
                children: [
                  /* @__PURE__ */ k("span", { className: "air-dropdown__option-main", children: [
                    J && /* @__PURE__ */ t(L, { name: "Check", size: 14 }),
                    x.icon,
                    /* @__PURE__ */ t("span", { className: "air-dropdown__option-label", children: x.label })
                  ] }),
                  x.hint && /* @__PURE__ */ t("span", { className: "air-dropdown__option-hint", children: x.hint })
                ]
              },
              String(x.value)
            );
          }) }),
          ce && /* @__PURE__ */ k("div", { className: "air-dropdown__footer", children: [
            /* @__PURE__ */ t("span", { children: Q.length > B.length ? `显示前 ${B.length} / ${Q.length} 项` : `共 ${Q.length} 项` }),
            /* @__PURE__ */ t("span", { children: h !== void 0 ? `已选 ${d.length} / ${h}` : `已选 ${d.length} 项` })
          ] })
        ]
      }
    )
  ] });
}
function Te(e) {
  if (e.target !== e.currentTarget) return !1;
  const { left: n, top: a, right: r, bottom: i } = e.currentTarget.getBoundingClientRect();
  return e.clientX < n || e.clientX >= r || e.clientY < a || e.clientY >= i;
}
function ye({
  open: e,
  onClose: n,
  title: a,
  description: r,
  footer: i,
  size: c = "md",
  header: s,
  width: o,
  ariaLabel: u,
  initialFocus: l,
  dismissible: m = !0,
  hideCloseButton: d = !1,
  closeOnBackdrop: f = !0,
  keepMounted: b = !0,
  className: w,
  children: S
}) {
  const D = ee(), h = z(null), v = z(!1), { present: p, leaving: N, content: g } = Ce(
    e,
    h,
    /* @__PURE__ */ k(Y, { children: [
      (s !== void 0 || a !== void 0 || !d) && /* @__PURE__ */ k("div", { className: "air-dialog__header", children: [
        s ?? /* @__PURE__ */ k("div", { children: [
          a !== void 0 && /* @__PURE__ */ t("h3", { id: D, className: "air-dialog__title", children: a }),
          r !== void 0 && /* @__PURE__ */ t("p", { className: "air-dialog__desc", children: r })
        ] }),
        !d && /* @__PURE__ */ t(
          ie,
          {
            disabled: !m,
            label: "关闭弹窗",
            size: "sm",
            variant: "ghost",
            onClick: n,
            children: /* @__PURE__ */ t(L, { name: "X", size: 16 })
          }
        )
      ] }),
      /* @__PURE__ */ t("div", { className: "air-dialog__body", children: S }),
      i !== void 0 && /* @__PURE__ */ t("div", { className: "air-dialog__footer", children: i })
    ] })
  );
  return $(() => {
    const _ = h.current;
    return () => {
      _ != null && _.open && _.close();
    };
  }, []), $(() => {
    var I;
    const _ = h.current;
    _ && (e ? _.open || (_.showModal(), l && ((I = _.querySelector(l)) == null || I.focus())) : _.open && _.close());
  }, [e, l]), /* @__PURE__ */ t(
    "dialog",
    {
      ref: h,
      "aria-hidden": N || void 0,
      "data-air-leaving": N || void 0,
      inert: N || void 0,
      "aria-label": u,
      style: { width: o },
      "aria-labelledby": a && s === void 0 ? D : void 0,
      className: E(
        "air-dialog",
        c === "sm" && "air-dialog--sm",
        c === "lg" && "air-dialog--lg",
        w
      ),
      onCancel: (_) => {
        _.preventDefault(), e && m && n();
      },
      onPointerDownCapture: (_) => {
        v.current = f && _.button === 0 && Te(_);
      },
      onClick: (_) => {
        f && v.current && Te(_) && e && m && n();
      },
      children: (p || b) && g
    }
  );
}
function Sr({
  open: e,
  title: n,
  message: a,
  details: r,
  confirmLabel: i = "确认继续",
  cancelLabel: c = "取消",
  danger: s = !1,
  loading: o = !1,
  onConfirm: u,
  onCancel: l
}) {
  return /* @__PURE__ */ k(
    ye,
    {
      open: e,
      onClose: l,
      initialFocus: "[data-cancel]",
      dismissible: !o,
      title: n,
      size: "sm",
      footer: /* @__PURE__ */ k(Y, { children: [
        /* @__PURE__ */ t(oe, { "data-cancel": !0, variant: "secondary", onClick: l, disabled: o, children: c }),
        /* @__PURE__ */ t(oe, { variant: s ? "danger" : "primary", onClick: u, loading: o, children: i })
      ] }),
      children: [
        /* @__PURE__ */ t("div", { style: { fontSize: "var(--air-text-base)", color: "var(--air-muted)", lineHeight: 1.6 }, children: a }),
        r && r.length > 0 && /* @__PURE__ */ t("ul", { className: "air-confirm-details", children: r.map((m, d) => /* @__PURE__ */ t("li", { children: m }, d)) })
      ]
    }
  );
}
const Ke = Pe(null), ta = ({ children: e }) => {
  const [n, a] = M(), r = z(void 0), i = ne((s) => {
    var o;
    (o = r.current) == null || o.call(r, s), r.current = void 0, a(void 0);
  }, []), c = ne(
    (s) => new Promise((o) => {
      var u;
      (u = r.current) == null || u.call(r, !1), r.current = o, a(s);
    }),
    []
  );
  return q(() => {
    const s = () => i(!1);
    return window.addEventListener("popstate", s), () => {
      var o;
      window.removeEventListener("popstate", s), (o = r.current) == null || o.call(r, !1);
    };
  }, [i]), /* @__PURE__ */ k(Ke.Provider, { value: c, children: [
    e,
    /* @__PURE__ */ t(
      Sr,
      {
        ...n ?? { title: null, message: null },
        open: !!n,
        onCancel: () => i(!1),
        onConfirm: () => i(!0)
      }
    )
  ] });
}, na = () => {
  const e = ze(Ke);
  if (!e) throw new Error("useConfirm requires ConfirmProvider");
  return e;
};
function ra({
  open: e,
  commands: n = [],
  getResults: a,
  placeholder: r = "搜索页面、命令或切换主题…",
  className: i,
  searchLabel: c = r,
  emptyText: s = "没有匹配的命令",
  footer: o,
  onClose: u
}) {
  const l = ee(), m = z(null), [d, f] = M(""), [b, w] = M(0), S = de(() => {
    if (!e) return [];
    if (a) return a(d, n);
    const v = d.trim().toLowerCase();
    return v ? n.filter(
      (p) => [p.label, p.group, p.hint, ...p.keywords ?? []].join(" ").toLowerCase().includes(v)
    ) : n;
  }, [e, n, d, a]), D = S[b] && !S[b].disabled ? b : S.findIndex((v) => !v.disabled);
  q(() => {
    e || (f(""), w(0));
  }, [e]), q(() => {
    var v, p;
    (p = (v = m.current) == null ? void 0 : v.querySelector('[data-active="true"]')) == null || p.scrollIntoView({ block: "nearest" });
  }, [D, S.length]);
  const h = (v) => {
    !v || v.disabled || (u(), v.action());
  };
  return /* @__PURE__ */ k(
    ye,
    {
      open: e,
      ariaLabel: "快速命令面板",
      initialFocus: "input",
      onClose: u,
      hideCloseButton: !0,
      className: E("air-cmd-dialog", i),
      footer: o,
      children: [
        /* @__PURE__ */ k("div", { className: "air-cmd__bar", children: [
          /* @__PURE__ */ t(L, { name: "Search", size: 16, style: { color: "var(--air-subtle)", flex: "none" } }),
          /* @__PURE__ */ t(
            "input",
            {
              type: "search",
              "aria-label": c,
              "aria-controls": l,
              "aria-activedescendant": D < 0 ? void 0 : l + "-" + D,
              className: "air-cmd__input",
              placeholder: r,
              value: d,
              onChange: (v) => {
                f(v.target.value), w(0);
              },
              onKeyDown: (v) => {
                if (!(v.nativeEvent.isComposing || D < 0)) {
                  if (v.key === "Enter")
                    v.preventDefault(), h(S[D]);
                  else if (v.key === "ArrowDown" || v.key === "ArrowUp") {
                    v.preventDefault();
                    const p = v.key === "ArrowDown" ? 1 : -1;
                    let N = D;
                    do
                      N = (N + p + S.length) % S.length;
                    while (S[N].disabled);
                    w(N);
                  }
                }
              }
            }
          ),
          /* @__PURE__ */ t("kbd", { className: "air-kbd", children: "Esc" })
        ] }),
        /* @__PURE__ */ k(
          "div",
          {
            className: "air-cmd__list",
            id: l,
            ref: m,
            role: "listbox",
            "aria-label": "快捷指令列表",
            children: [
              !S.length && /* @__PURE__ */ t("div", { className: "air-dropdown__empty", children: s }),
              S.map((v, p) => {
                var N;
                return /* @__PURE__ */ k(yr, { children: [
                  v.group && v.group !== ((N = S[p - 1]) == null ? void 0 : N.group) && /* @__PURE__ */ t("div", { className: "air-cmd__group", children: v.group }),
                  /* @__PURE__ */ k(
                    "button",
                    {
                      type: "button",
                      id: l + "-" + p,
                      role: "option",
                      tabIndex: -1,
                      disabled: v.disabled,
                      "aria-selected": p === D,
                      "data-active": p === D,
                      className: "air-cmd__item",
                      onMouseEnter: () => {
                        v.disabled || w(p);
                      },
                      onClick: () => h(v),
                      children: [
                        /* @__PURE__ */ k("span", { className: "air-cmd__item-left", children: [
                          v.icon,
                          /* @__PURE__ */ t("span", { children: v.label })
                        ] }),
                        v.hint && /* @__PURE__ */ t("span", { className: "air-cmd__hint", children: v.hint })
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
const $e = Pe(null), xr = {
  info: { icon: /* @__PURE__ */ t(L, { name: "Info", size: 16 }), color: "var(--air-accent)" },
  success: { icon: /* @__PURE__ */ t(L, { name: "CheckCircle2", size: 16 }), color: "var(--air-success)" },
  warning: { icon: /* @__PURE__ */ t(L, { name: "AlertTriangle", size: 16 }), color: "var(--air-warning)" },
  danger: { icon: /* @__PURE__ */ t(L, { name: "AlertCircle", size: 16 }), color: "var(--air-danger)" }
};
let Ar = 1;
function aa({
  children: e,
  position: n = "top-center"
}) {
  const a = He(n === "bottom-right"), [r, i] = M([]), [c, s] = M(null), o = r.length > 0;
  $(() => {
    if (!o) return;
    const f = () => {
      var w;
      return s(
        ((w = document.activeElement) == null ? void 0 : w.closest("dialog[open]")) ?? Array.from(document.querySelectorAll("dialog[open]")).at(-1) ?? document.body
      );
    };
    f();
    const b = new MutationObserver(f);
    return b.observe(document.body, {
      subtree: !0,
      childList: !0,
      attributes: !0,
      attributeFilter: ["open"]
    }), () => b.disconnect();
  }, [o]);
  const u = z(/* @__PURE__ */ new Map()), l = ne((f) => {
    window.clearTimeout(u.current.get(f)), u.current.delete(f), i((b) => b.filter((w) => w.id !== f));
  }, []);
  $(() => {
    const f = u.current;
    return () => {
      f.forEach((b) => window.clearTimeout(b)), f.clear();
    };
  }, []), $(() => {
    for (const [f, b] of u.current)
      r.some((w) => w.id === f) || (window.clearTimeout(b), u.current.delete(f));
    for (const f of r) {
      if (u.current.has(f.id)) continue;
      const b = f.durationMs ?? (f.loading ? 0 : 3200);
      b > 0 && u.current.set(
        f.id,
        window.setTimeout(() => l(f.id), b)
      );
    }
  }, [r, l]);
  const m = ne((f) => {
    const b = Ar++, w = f.tone ?? "info";
    return i((S) => [...S.slice(-4), { ...f, id: b, tone: w }]), b;
  }, []), d = ne((f, b) => {
    (b.durationMs !== void 0 || b.loading !== void 0) && (window.clearTimeout(u.current.get(f)), u.current.delete(f)), i(
      (w) => w.map(
        (S) => S.id === f ? {
          ...S,
          ...b,
          id: f,
          title: b.title ?? S.title,
          tone: b.tone ?? S.tone
        } : S
      )
    );
  }, []);
  return /* @__PURE__ */ k($e.Provider, { value: { push: m, update: d, dismiss: l }, children: [
    e,
    o && c && Ie(
      /* @__PURE__ */ t(
        "div",
        {
          ref: a,
          className: `air-toast-viewport air-toast-viewport--${n}`,
          "aria-live": "polite",
          "aria-atomic": "true",
          children: r.map((f) => {
            const b = xr[f.tone];
            return /* @__PURE__ */ k("div", { ref: pe, className: "air-toast", role: "status", children: [
              /* @__PURE__ */ t("span", { style: { color: b.color, marginTop: 2, flex: "none" }, children: f.loading ? /* @__PURE__ */ t(ue, { size: 14, label: "" }) : b.icon }),
              /* @__PURE__ */ k("div", { style: { flex: 1, minWidth: 0 }, children: [
                /* @__PURE__ */ t("div", { className: "air-toast__title", children: f.title }),
                f.description && /* @__PURE__ */ t("div", { className: "air-toast__desc", children: f.description })
              ] }),
              /* @__PURE__ */ t(
                ie,
                {
                  label: "关闭通知",
                  size: "sm",
                  variant: "ghost",
                  onClick: () => l(f.id),
                  children: /* @__PURE__ */ t(L, { name: "X", size: 14 })
                }
              )
            ] }, f.id);
          })
        }
      ),
      c
    )
  ] });
}
function ia() {
  const e = ze($e);
  if (!e)
    throw new Error("useToast must be used inside <ToastProvider>");
  return e;
}
const Er = {
  info: /* @__PURE__ */ t(L, { name: "Info", size: 16 }),
  success: /* @__PURE__ */ t(L, { name: "CheckCircle2", size: 16 }),
  warning: /* @__PURE__ */ t(L, { name: "AlertTriangle", size: 16 }),
  danger: /* @__PURE__ */ t(L, { name: "AlertCircle", size: 16 })
};
function oa({
  tone: e = "info",
  title: n,
  children: a,
  action: r,
  onDismiss: i,
  className: c
}) {
  return /* @__PURE__ */ k("div", { className: E("air-banner", `air-banner--${e}`, c), role: "status", children: [
    /* @__PURE__ */ k("div", { className: "air-banner__main", children: [
      /* @__PURE__ */ t("span", { className: "air-banner__icon", "aria-hidden": "true", children: Er[e] }),
      /* @__PURE__ */ k("div", { children: [
        n !== void 0 && /* @__PURE__ */ t("div", { className: "air-banner__title", children: n }),
        /* @__PURE__ */ t("div", { children: a })
      ] })
    ] }),
    /* @__PURE__ */ k("div", { style: { display: "flex", alignItems: "center", gap: 6, flex: "none" }, children: [
      r,
      i && /* @__PURE__ */ t(ie, { label: "关闭提示", size: "sm", variant: "ghost", onClick: i, children: /* @__PURE__ */ t(L, { name: "X", size: 14 }) })
    ] })
  ] });
}
function Lr({
  open: e,
  keepMounted: n,
  children: a
}) {
  const r = z(null), { present: i, content: c } = Ce(e, r, a);
  return !n && !i ? null : /* @__PURE__ */ t("div", { ref: r, className: "air-fold", "data-open": e, hidden: !i, inert: !e, children: /* @__PURE__ */ t("div", { children: /* @__PURE__ */ t("div", { className: "air-accordion__content", children: c }) }) });
}
function Mr({
  items: e,
  openIds: n,
  onOpenChange: a,
  keepMounted: r,
  defaultOpenIds: i = [],
  multiple: c = !0,
  className: s
}) {
  const [o, u] = M(i), l = n ?? o, m = (d) => {
    const f = l.includes(d) ? l.filter((b) => b !== d) : c ? [...l, d] : [d];
    n === void 0 && u(f), a == null || a(f);
  };
  return /* @__PURE__ */ t("div", { className: E("air-accordion", s), children: e.map((d) => {
    const f = l.includes(d.id);
    return /* @__PURE__ */ k(
      "div",
      {
        className: E("air-accordion__item", f && "air-accordion__item--open"),
        children: [
          /* @__PURE__ */ k(
            "button",
            {
              type: "button",
              className: "air-accordion__trigger",
              "aria-expanded": f,
              onClick: () => m(d.id),
              children: [
                /* @__PURE__ */ t("span", { children: d.title }),
                /* @__PURE__ */ t(L, { name: "ChevronDown", size: 16, className: "air-accordion__chevron" })
              ]
            }
          ),
          /* @__PURE__ */ t(Lr, { open: f, keepMounted: r, children: d.content })
        ]
      },
      d.id
    );
  }) });
}
function sa({ icon: e, title: n, description: a, action: r, className: i }) {
  return /* @__PURE__ */ k("div", { className: E("air-empty", i), children: [
    e && /* @__PURE__ */ t("div", { className: "air-empty__icon", children: e }),
    /* @__PURE__ */ t("h4", { className: "air-empty__title", children: n }),
    a && /* @__PURE__ */ t("p", { className: "air-empty__desc", children: a }),
    r && /* @__PURE__ */ t("div", { style: { marginTop: 8 }, children: r })
  ] });
}
function la({ mode: e, onChange: n, size: a = "sm" }) {
  return /* @__PURE__ */ t(
    Cr,
    {
      ariaLabel: "外观模式",
      size: a,
      value: e,
      onChange: n,
      options: [
        { value: "light", label: "浅色", icon: /* @__PURE__ */ t(L, { name: "Sun", size: 13 }) },
        { value: "dark", label: "深色", icon: /* @__PURE__ */ t(L, { name: "Moon", size: 13 }) },
        { value: "system", label: "系统", icon: /* @__PURE__ */ t(L, { name: "Monitor", size: 13 }) }
      ]
    }
  );
}
const ca = ({ shortcut: e, ...n }) => {
  const a = z(null);
  q(() => {
    if (!e) return;
    function i(c) {
      var o;
      if (c.key !== e || c.isComposing || c.defaultPrevented || c.metaKey || c.ctrlKey || c.altKey || c.target instanceof Element && c.target.closest("input,textarea,select,[contenteditable=true]"))
        return;
      const s = (o = a.current) == null ? void 0 : o.querySelector("input");
      !s || s.disabled || !s.getClientRects().length || document.querySelector("dialog[open]") && !s.closest("dialog[open]") || (c.preventDefault(), s.focus());
    }
    return document.addEventListener("keydown", i), () => document.removeEventListener("keydown", i);
  }, [e]);
  const r = /* @__PURE__ */ t(
    _e,
    {
      type: "search",
      leftSlot: /* @__PURE__ */ t(L, { name: "Search", size: 15 }),
      rightSlot: e && /* @__PURE__ */ t("kbd", { className: "air-kbd", children: e }),
      ...n
    }
  );
  return e ? /* @__PURE__ */ t("div", { ref: a, children: r }) : r;
}, da = ({
  value: e,
  options: n,
  onChange: a,
  selectionOnly: r,
  maxVisible: i = 80,
  emptyText: c = "没有匹配的选项",
  filterOption: s,
  disabled: o,
  readOnly: u,
  ...l
}) => {
  const m = ee(), d = z(null), [f, b] = M(null), w = f !== null && !o && !u;
  q(() => {
    (o || u) && _();
  }, [o, u]);
  const S = n.find((y) => y.value === e), D = w ? Ae(n, f, s).slice(0, i) : [], { active: h, setActive: v, move: p } = xe(D, (y) => !!y.disabled), N = D[h] ? m + "-" + h : void 0;
  function g() {
    w || o || u || (b(r && S ? "" : e), v(-1));
  }
  function _() {
    b(null), v(-1);
  }
  function I(y) {
    !y || y.disabled || (a(y.value), _());
  }
  return /* @__PURE__ */ k(Y, { children: [
    /* @__PURE__ */ t(
      _e,
      {
        ...l,
        ref: d,
        role: "combobox",
        autoComplete: "off",
        "aria-autocomplete": "list",
        disabled: o,
        readOnly: u,
        "aria-expanded": w,
        "aria-controls": w ? m : void 0,
        "aria-activedescendant": N,
        value: w ? f : (S == null ? void 0 : S.label) ?? e,
        placeholder: w && S ? S.label : l.placeholder,
        onFocus: (y) => {
          var A;
          (A = l.onFocus) == null || A.call(l, y), g();
        },
        onClick: (y) => {
          var A;
          (A = l.onClick) == null || A.call(l, y), g();
        },
        onClear: () => {
          var y, A;
          (y = l.onClear) == null || y.call(l), a(""), b(""), v(-1), (A = d.current) == null || A.focus();
        },
        onChange: (y) => {
          const A = y.target.value;
          b(A), v(0), r || a(A);
        },
        onKeyDown: (y) => {
          var A;
          (A = l.onKeyDown) == null || A.call(l, y), !(y.defaultPrevented || y.nativeEvent.isComposing) && (y.key === "Escape" && w && (y.preventDefault(), y.stopPropagation(), _()), y.key === "Enter" && w && (y.preventDefault(), I(h < 0 ? D.find((F) => !F.disabled) : D[h])), (y.key === "ArrowDown" || y.key === "ArrowUp") && (y.preventDefault(), g(), w ? p(y.key) : v(0)));
        }
      }
    ),
    /* @__PURE__ */ t(
      he,
      {
        open: w,
        anchor: d,
        id: m,
        activeId: N,
        label: l["aria-label"] ?? l.placeholder ?? "建议",
        onDismiss: _,
        children: /* @__PURE__ */ k("div", { className: "air-dropdown__list", children: [
          D.map((y, A) => /* @__PURE__ */ k(
            "button",
            {
              type: "button",
              className: "air-dropdown__option",
              role: "option",
              "aria-selected": e === y.value,
              id: m + "-" + A,
              disabled: y.disabled,
              tabIndex: -1,
              "data-active": A === h,
              onMouseEnter: () => !y.disabled && v(A),
              onClick: () => I(y),
              children: [
                y.label,
                y.hint && /* @__PURE__ */ t("small", { children: y.hint })
              ]
            },
            y.value
          )),
          !D.length && /* @__PURE__ */ t("div", { className: "air-dropdown__empty", children: c })
        ] })
      }
    )
  ] });
}, ua = ({
  value: e,
  onChange: n,
  min: a,
  max: r,
  step: i = 1,
  precision: c,
  allowEmpty: s = !1,
  controls: o = !0,
  onClear: u,
  disabled: l,
  readOnly: m,
  ...d
}) => {
  const [f, b] = M(null), w = (h) => {
    const v = Math.max(0, Math.min(100, c ?? 12));
    return Math.max(a ?? -1 / 0, Math.min(r ?? 1 / 0, Number(h.toFixed(v))));
  };
  function S(h) {
    if (l || m) return;
    const v = f && Number.isFinite(Number(f)) ? Number(f) : e ?? 0;
    b(null), n(w(v + h * i));
  }
  const D = (h, v) => /* @__PURE__ */ t(
    "button",
    {
      className: "air-inline-action",
      type: "button",
      disabled: l || m || v !== void 0 && e === v && f === null,
      "aria-label": h > 0 ? "增加" : "减少",
      onMouseDown: (p) => p.preventDefault(),
      onClick: () => S(h),
      children: h > 0 ? "+" : "−"
    }
  );
  return /* @__PURE__ */ t(
    _e,
    {
      ...d,
      type: "number",
      value: f ?? e ?? "",
      onClear: u && (() => {
        b(null), u();
      }),
      min: a,
      max: r,
      step: i,
      disabled: l,
      readOnly: m,
      leftSlot: o ? D(-1, a) : d.leftSlot,
      rightSlot: o ? D(1, r) : d.rightSlot,
      onChange: (h) => {
        const v = h.target.valueAsNumber;
        b(h.target.value), Number.isFinite(v) && w(v) === v && n(v);
      },
      onBlur: (h) => {
        var v;
        if (f !== null && !l && !m) {
          const p = f === "" ? s ? null : e : w(Number(f));
          p !== e && (p === null || Number.isFinite(p)) && n(p);
        }
        b(null), (v = d.onBlur) == null || v.call(d, h);
      },
      onKeyDown: (h) => {
        var v;
        (v = d.onKeyDown) == null || v.call(d, h), !(h.defaultPrevented || h.nativeEvent.isComposing) && (h.key === "Enter" && (h.preventDefault(), h.currentTarget.blur()), (h.key === "ArrowUp" || h.key === "ArrowDown") && (h.preventDefault(), S(h.key === "ArrowUp" ? 1 : -1)));
      }
    }
  );
}, fa = ({
  className: e,
  ...n
}) => /* @__PURE__ */ t("input", { ...n, className: E("air-slider", e), type: "range" }), Tr = ({ label: e, card: n, size: a, className: r, ...i }) => /* @__PURE__ */ k("label", { className: E("air-radio", a === "sm" && "air-radio--sm", n && "air-radio--card", r), children: [
  /* @__PURE__ */ t("input", { ...i, type: "radio", size: typeof a == "number" ? a : void 0 }),
  e
] });
function ha({
  label: e,
  name: n,
  value: a,
  options: r,
  onChange: i,
  disabled: c,
  card: s,
  size: o
}) {
  const u = ee();
  return /* @__PURE__ */ t("div", { className: "air-space", role: "radiogroup", "aria-label": e, children: r.map((l) => /* @__PURE__ */ t(
    Tr,
    {
      name: n ?? u,
      card: s,
      size: o,
      label: l.label,
      value: l.value,
      checked: l.value === a,
      disabled: c || l.disabled,
      onChange: () => i(l.value)
    },
    l.value
  )) });
}
const ma = ({ id: e, className: n, width: a = 320, ...r }) => {
  const i = ee();
  return /* @__PURE__ */ t(
    he,
    {
      role: "dialog",
      width: a,
      id: e ?? i,
      className: E("air-popover", n),
      ...r
    }
  );
}, va = ({ content: e, children: n }) => {
  const a = ee(), r = z(null), [i, c] = M(!1), [s, o] = M(null), u = i || !!s;
  return $(() => {
    if (!s) return;
    const l = s.getAttribute("aria-describedby");
    return s.setAttribute("aria-describedby", [l, a].filter(Boolean).join(" ")), () => {
      var d;
      const m = (d = s.getAttribute("aria-describedby")) == null ? void 0 : d.split(/\s+/).filter((f) => f !== a).join(" ");
      m ? s.setAttribute("aria-describedby", m) : s.removeAttribute("aria-describedby");
    };
  }, [a, s]), /* @__PURE__ */ k(
    "span",
    {
      ref: r,
      className: "air-tooltip-trigger",
      onMouseEnter: () => c(!0),
      onMouseLeave: () => c(!1),
      onFocus: (l) => o(l.target),
      onBlur: () => o(null),
      children: [
        n,
        /* @__PURE__ */ t(
          he,
          {
            open: u,
            anchor: r,
            id: a,
            role: "tooltip",
            width: 200,
            className: "air-tooltip",
            label: typeof e == "string" ? e : "说明",
            onDismiss: () => {
              c(!1), o(null);
            },
            children: e
          }
        )
      ]
    }
  );
}, ba = ({
  items: e,
  children: n,
  label: a,
  ...r
}) => {
  const i = ee(), c = z(null), [s, o] = M(!1), u = r.disabled || r.loading, l = s && !u;
  return ke(r.ref, () => c.current, []), q(() => {
    u && o(!1);
  }, [u]), /* @__PURE__ */ k(Y, { children: [
    /* @__PURE__ */ t(
      oe,
      {
        ...r,
        ref: c,
        "aria-haspopup": "menu",
        "aria-expanded": l,
        "aria-controls": l ? i : void 0,
        onClick: (m) => {
          var d;
          (d = r.onClick) == null || d.call(r, m), m.defaultPrevented || o(!s);
        },
        onKeyDown: (m) => {
          var d;
          (d = r.onKeyDown) == null || d.call(r, m), !m.defaultPrevented && m.key === "ArrowDown" && (m.preventDefault(), o(!0));
        },
        children: n
      }
    ),
    /* @__PURE__ */ t(
      he,
      {
        open: l,
        anchor: c,
        id: i,
        role: "menu",
        label: a,
        className: "air-menu",
        onDismiss: () => o(!1),
        children: /* @__PURE__ */ t(
          "div",
          {
            onKeyDown: (m) => {
              var w;
              const d = [
                ...m.currentTarget.querySelectorAll("button:enabled")
              ], f = d.indexOf(m.target);
              if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(m.key)) return;
              m.preventDefault();
              const b = m.key === "Home" ? 0 : m.key === "End" ? d.length - 1 : (f + (m.key === "ArrowDown" ? 1 : -1) + d.length) % d.length;
              (w = d[b]) == null || w.focus();
            },
            children: e.map((m, d) => {
              var f;
              return /* @__PURE__ */ k("div", { children: [
                m.group && m.group !== ((f = e[d - 1]) == null ? void 0 : f.group) && /* @__PURE__ */ t("small", { children: m.group }),
                /* @__PURE__ */ t(
                  "button",
                  {
                    role: "menuitem",
                    tabIndex: -1,
                    type: "button",
                    disabled: m.disabled,
                    "data-danger": m.danger,
                    className: "air-dropdown__option",
                    onClick: () => {
                      var b;
                      o(!1), (b = c.current) == null || b.focus(), m.onSelect();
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
}, ga = ({
  className: e,
  side: n = "right",
  ...a
}) => /* @__PURE__ */ t(ye, { ...a, className: E("air-drawer", "air-drawer--" + n, e) }), pa = ({
  className: e,
  label: n,
  ...a
}) => {
  const r = Number(a.max) > 0 ? Number(a.max) : 1, i = Math.min(1, Math.max(0, Number(a.value) / r || 0)), c = /* @__PURE__ */ t(
    "progress",
    {
      ...a,
      className: E("air-progress", e),
      style: { "--air-progress-value": i * 100 + "%", ...a.style }
    }
  );
  return n ? /* @__PURE__ */ k("label", { className: "air-progress-label", children: [
    n,
    c
  ] }) : c;
}, ya = ({
  children: e,
  selected: n,
  onSelect: a,
  onRemove: r,
  disabled: i,
  removeLabel: c
}) => /* @__PURE__ */ k(
  "span",
  {
    ref: r ? pe : void 0,
    className: E(
      "air-tag",
      n && "air-tag--selected",
      a && "air-tag--selectable",
      i && "air-tag--disabled"
    ),
    children: [
      a ? /* @__PURE__ */ t("button", { type: "button", disabled: i, "aria-pressed": !!n, onClick: a, children: e }) : e,
      r && /* @__PURE__ */ t(
        "button",
        {
          type: "button",
          "aria-label": c ?? (typeof e == "string" ? "移除 " + e : "移除"),
          disabled: i,
          onClick: r,
          children: /* @__PURE__ */ t(L, { name: "X", size: 12 })
        }
      )
    ]
  }
), wa = ({
  items: e,
  columns: n = 1
}) => /* @__PURE__ */ t(
  "dl",
  {
    className: "air-descriptions",
    style: { gridTemplateColumns: "repeat(" + n + ", minmax(0,1fr))" },
    children: e.map((a, r) => /* @__PURE__ */ k("div", { children: [
      /* @__PURE__ */ t("dt", { children: a.label }),
      /* @__PURE__ */ t("dd", { children: a.value })
    ] }, r))
  }
), ka = ({
  title: e,
  children: n,
  open: a,
  defaultOpen: r = !1,
  onOpenChange: i,
  keepMounted: c = !0
}) => {
  const [s, o] = M(r);
  return /* @__PURE__ */ t(
    Mr,
    {
      keepMounted: c,
      items: [{ id: "panel", title: e, content: n }],
      openIds: a ?? s ? ["panel"] : [],
      onOpenChange: (u) => {
        o(!!u.length), i == null || i(!!u.length);
      }
    }
  );
}, Na = ({ children: e, className: n, ...a }) => /* @__PURE__ */ t("kbd", { ...a, className: E("air-kbd", n), children: e }), _a = ({
  className: e,
  loading: n = !0,
  children: a,
  ...r
}) => n ? /* @__PURE__ */ t("div", { "aria-hidden": "true", ...r, className: E("air-skeleton", e) }) : /* @__PURE__ */ t("div", { className: "air-reveal", children: a }), Ca = ({ items: e, current: n }) => /* @__PURE__ */ t("ol", { className: "air-steps", children: e.map((a, r) => /* @__PURE__ */ t("li", { "aria-current": r === n ? "step" : void 0, "data-done": r < n, children: a }, r)) });
function Da({
  compact: e,
  sticky: n,
  loading: a,
  className: r,
  children: i,
  ...c
}) {
  const s = E(
    "air-table",
    e && "air-table--compact",
    n && "air-table--sticky",
    r
  );
  return c.rows === void 0 ? /* @__PURE__ */ k("div", { className: "air-table-wrap", "aria-busy": a, children: [
    a && /* @__PURE__ */ t("div", { className: "air-table-state", children: /* @__PURE__ */ t(ue, { size: 20 }) }),
    /* @__PURE__ */ t("table", { ...c, className: s, children: i })
  ] }) : /* @__PURE__ */ t(zr, { ...c, loading: a, className: s });
}
function zr({
  rows: e,
  columns: n,
  rowKey: a,
  sort: r,
  onSortChange: i,
  selectedKeys: c,
  onSelectionChange: s,
  loading: o,
  emptyText: u = "暂无数据",
  ...l
}) {
  var I;
  const [m, d] = M(null), [f, b] = M([]), w = r === void 0 ? m : r, S = (I = n.find((y) => y.key === (w == null ? void 0 : w.key))) == null ? void 0 : I.compare, D = w && S ? [...e].sort((y, A) => S(y, A) * (w.direction === "asc" ? 1 : -1)) : e, h = new Set(c ?? f), v = D.map(a), p = v.filter((y) => h.has(y)), N = v.length > 0 && v.length === p.length;
  function g(y) {
    const A = (w == null ? void 0 : w.key) !== y ? { key: y, direction: "asc" } : w.direction === "asc" ? { key: y, direction: "desc" } : null;
    r === void 0 && d(A), i == null || i(A);
  }
  function _(y) {
    c === void 0 && b(y), s == null || s(y);
  }
  return /* @__PURE__ */ t("div", { className: "air-table-wrap", children: /* @__PURE__ */ k("table", { ...l, "aria-busy": o, children: [
    /* @__PURE__ */ t("thead", { children: /* @__PURE__ */ k("tr", { children: [
      s && /* @__PURE__ */ t("th", { scope: "col", children: /* @__PURE__ */ t(
        Me,
        {
          "aria-label": "全选当前行",
          checked: N,
          indeterminate: !N && p.length > 0,
          disabled: o || !v.length,
          onChange: (y) => _(y ? v : [])
        }
      ) }),
      n.map((y) => {
        const A = (w == null ? void 0 : w.key) === y.key ? w.direction : void 0, F = A === "asc" ? "ArrowUp" : A === "desc" ? "ArrowDown" : "ArrowUpDown";
        return /* @__PURE__ */ t(
          "th",
          {
            scope: "col",
            "aria-sort": A === "asc" ? "ascending" : A === "desc" ? "descending" : void 0,
            children: y.compare ? /* @__PURE__ */ k(
              "button",
              {
                type: "button",
                className: "air-table-sort",
                disabled: o,
                onClick: () => g(y.key),
                children: [
                  y.title,
                  /* @__PURE__ */ t(L, { name: F, size: 14 })
                ]
              }
            ) : y.title
          },
          y.key
        );
      })
    ] }) }),
    /* @__PURE__ */ t("tbody", { children: o || !D.length ? /* @__PURE__ */ t("tr", { children: /* @__PURE__ */ t(
      "td",
      {
        className: "air-table-state",
        colSpan: n.length + +!!s,
        children: o ? /* @__PURE__ */ t(ue, { size: 20 }) : /* @__PURE__ */ t("span", { role: "status", children: u })
      }
    ) }) : D.map((y, A) => /* @__PURE__ */ k("tr", { "data-selected": h.has(v[A]) || void 0, children: [
      s && /* @__PURE__ */ t("td", { children: /* @__PURE__ */ t(
        Me,
        {
          "aria-label": "选择第" + (A + 1) + "行",
          checked: h.has(v[A]),
          onChange: (F) => _(F ? [...p, v[A]] : p.filter((K) => K !== v[A]))
        }
      ) }),
      n.map((F) => /* @__PURE__ */ t("td", { children: F.render(y) }, F.key))
    ] }, v[A])) })
  ] }) });
}
const Pr = () => {
  const [e, n] = M(!1), a = z(void 0);
  return q(() => () => window.clearTimeout(a.current), []), { copied: e, copy: async (i) => {
    try {
      return await navigator.clipboard.writeText(i), n(!0), window.clearTimeout(a.current), a.current = window.setTimeout(() => n(!1), 2e3), !0;
    } catch {
      return n(!1), !1;
    }
  } };
}, Sa = ({
  text: e,
  onResult: n,
  children: a = "复制",
  onClick: r,
  leftIcon: i = /* @__PURE__ */ t(L, { name: "Copy", size: 14 }),
  ...c
}) => {
  const { copied: s, copy: o } = Pr(), [u, l] = M(!1);
  return /* @__PURE__ */ t(
    oe,
    {
      ...c,
      leftIcon: s ? /* @__PURE__ */ t(L, { name: "Check", size: 14 }) : i,
      onClick: async (m) => {
        if (r == null || r(m), m.defaultPrevented) return;
        const d = await o(e);
        l(!d), n == null || n(d);
      },
      children: s ? "已复制" : u ? "复制失败，请重试" : a
    }
  );
}, xa = ({
  accept: e,
  maxFiles: n,
  maxSize: a,
  multiple: r,
  disabled: i,
  children: c,
  onFiles: s,
  onReject: o,
  drop: u
}) => {
  const l = z(null), [m, d] = M(!1), [f, b] = M(""), w = {
    type: "文件类型不符合要求",
    size: "文件超过大小限制",
    count: "文件数量超过限制"
  };
  function S(D) {
    if (!(D != null && D.length) || i) return;
    const h = Array.from(D), v = e == null ? void 0 : e.toLowerCase().split(",").map((g) => g.trim()).filter(Boolean), p = r ? n : 1, N = [];
    for (const g of h)
      p !== void 0 && h.length > p ? N.push({ file: g, reason: "count" }) : a !== void 0 && g.size > a ? N.push({ file: g, reason: "size" }) : v != null && v.length && !v.some(
        (_) => _.startsWith(".") ? g.name.toLowerCase().endsWith(_) : _.endsWith("/*") ? g.type.toLowerCase().startsWith(_.slice(0, -1)) : g.type.toLowerCase() === _
      ) && N.push({ file: g, reason: "type" });
    if (N.length) {
      b(w[N[0].reason]), o == null || o(
        N.map(({ file: g }) => g),
        N
      );
      return;
    }
    b(""), s(h);
  }
  return /* @__PURE__ */ k(
    "span",
    {
      className: E("air-file", u && "air-file--drop", m && "air-file--over"),
      onDragOver: (D) => {
        u && (D.preventDefault(), d(!i));
      },
      onDragLeave: () => d(!1),
      onDrop: (D) => {
        u && (D.preventDefault(), d(!1), S(D.dataTransfer.files));
      },
      children: [
        /* @__PURE__ */ t(
          "input",
          {
            ref: l,
            type: "file",
            hidden: !0,
            accept: e,
            disabled: i,
            multiple: r,
            onChange: (D) => {
              const h = D.target.files;
              S(h), D.target.value = "";
            }
          }
        ),
        /* @__PURE__ */ t(oe, { size: "sm", disabled: i, onClick: () => {
          var D;
          return (D = l.current) == null ? void 0 : D.click();
        }, children: c }),
        f && !o && /* @__PURE__ */ t("small", { role: "alert", children: f })
      ]
    }
  );
}, Ir = ({
  fallback: e = "图片加载失败",
  placeholder: n,
  className: a,
  src: r,
  onLoad: i,
  onError: c,
  ...s
}) => {
  const [o, u] = M();
  return o && o.src === r && o.failed ? /* @__PURE__ */ t("span", { role: "status", children: e }) : /* @__PURE__ */ k(Y, { children: [
    (!o || o.src !== r) && n,
    /* @__PURE__ */ t(
      "img",
      {
        ...s,
        src: r,
        className: E(o && o.src === r && "air-image-ready", a),
        onLoad: (l) => {
          u({ src: r, failed: !1 }), i == null || i(l);
        },
        onError: (l) => {
          u({ src: r, failed: !0 }), c == null || c(l);
        }
      }
    )
  ] });
};
function Fr({ src: e, alt: n, direction: a }) {
  const [r, i] = M({}), c = r.current !== e, s = c ? r.current : r.previous;
  return /* @__PURE__ */ k(
    "div",
    {
      className: "air-preview-frame",
      style: { "--air-shift": a * 16 + "px" },
      children: [
        s && /* @__PURE__ */ t(
          "img",
          {
            src: s,
            alt: "",
            "aria-hidden": "true",
            className: c ? void 0 : "air-image-old",
            onAnimationEnd: () => i(
              (o) => o.previous === s ? { current: o.current } : o
            )
          },
          "previous-" + s
        ),
        /* @__PURE__ */ t(
          Ir,
          {
            src: e,
            alt: n,
            placeholder: /* @__PURE__ */ t("span", { className: "air-preview-loading", children: /* @__PURE__ */ t(ue, { label: "图片加载中", size: 20 }) }),
            onLoad: (o) => {
              const u = De(o.currentTarget) > 0;
              i((l) => ({
                current: e,
                previous: u && l.current !== e ? l.current : void 0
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
const Aa = ({
  images: e,
  index: n,
  onChange: a,
  onClose: r,
  alt: i = "图片预览"
}) => {
  const [c, s] = M(1);
  function o(u) {
    s(u), a((n + u + e.length) % e.length);
  }
  return /* @__PURE__ */ t(
    ye,
    {
      open: !!e[n],
      keepMounted: !1,
      onClose: r,
      title: i,
      width: "min(92vw, 1100px)",
      className: "air-preview",
      initialFocus: ".air-preview-content",
      children: /* @__PURE__ */ k(
        "div",
        {
          tabIndex: 0,
          className: "air-preview-content",
          onKeyDown: (u) => {
            u.key === "ArrowLeft" && o(-1), u.key === "ArrowRight" && o(1);
          },
          children: [
            e.length > 1 && /* @__PURE__ */ t(ie, { label: "上一张", onClick: () => o(-1), children: /* @__PURE__ */ t(L, { name: "ChevronLeft" }) }),
            /* @__PURE__ */ t(Fr, { src: e[n], direction: c, alt: i + " " + (n + 1) }),
            e.length > 1 && /* @__PURE__ */ t(ie, { label: "下一张", onClick: () => o(1), children: /* @__PURE__ */ t(L, { name: "ChevronRight" }) })
          ]
        }
      )
    }
  );
}, Hr = ({ className: e, ...n }) => /* @__PURE__ */ t("div", { role: "group", ...n, className: E("air-button-group", e) });
function Ea({
  label: e,
  options: n,
  values: a,
  multiple: r,
  onChange: i
}) {
  return /* @__PURE__ */ t(Hr, { "aria-label": e, children: n.map((c) => {
    const s = a.includes(c.value);
    return /* @__PURE__ */ t(
      "button",
      {
        type: "button",
        disabled: c.disabled,
        "aria-pressed": s,
        className: "air-btn air-btn--sm air-btn--secondary",
        onClick: () => i(
          r ? s ? a.filter((o) => o !== c.value) : [...a, c.value] : [c.value]
        ),
        children: c.label
      },
      c.value
    );
  }) });
}
const La = ({ className: e, ...n }) => /* @__PURE__ */ t("div", { ...n, className: E("air-shell", e) }), Ma = ({ className: e, size: n, ...a }) => /* @__PURE__ */ t("aside", { ...a, className: E("air-sidebar", n === "sm" && "air-sidebar--sm", e) }), Ta = ({ className: e, ...n }) => /* @__PURE__ */ t("header", { ...n, className: E("air-sidebar-header", e) }), za = ({ className: e, ...n }) => /* @__PURE__ */ t("footer", { ...n, className: E("air-sidebar-footer", e) }), Pa = ({
  className: e,
  label: n,
  children: a,
  ...r
}) => {
  const i = Se(".air-nav-item[aria-current]");
  return /* @__PURE__ */ k("nav", { ...r, className: E("air-nav", e), "aria-label": n, children: [
    /* @__PURE__ */ t("span", { className: "air-indicator", ref: i, "aria-hidden": "true" }),
    /* @__PURE__ */ t("small", { children: n }),
    a
  ] });
}, Ia = ({
  active: e,
  icon: n,
  badge: a,
  children: r,
  className: i,
  ...c
}) => /* @__PURE__ */ k(
  "button",
  {
    type: "button",
    ...c,
    className: E("air-nav-item", i),
    "aria-current": e ? "page" : void 0,
    children: [
      n,
      r,
      a != null && /* @__PURE__ */ t("span", { className: "air-nav-item__badge", children: a })
    ]
  }
), Fa = ({ className: e, ...n }) => /* @__PURE__ */ t("main", { ...n, className: E("air-main", e) }), Ur = ({ className: e, ...n }) => /* @__PURE__ */ t("header", { ...n, className: E("air-page-header", e) }), Ha = ({ className: e, ...n }) => /* @__PURE__ */ t("div", { ...n, className: E("air-page-content", e) }), Ua = ({ className: e, ...n }) => /* @__PURE__ */ t("div", { ...n, className: E("air-space", e) }), Oa = ({ className: e, ...n }) => /* @__PURE__ */ t("div", { ...n, className: E("air-stack", e) }), Ka = ({ className: e, ...n }) => /* @__PURE__ */ t("div", { role: "group", ...n, className: E("air-toolbar", e) }), $a = ({
  className: e,
  heading: n,
  actions: a,
  children: r,
  ...i
}) => /* @__PURE__ */ k("section", { ...i, className: E("air-section", e), children: [
  (n || a) && /* @__PURE__ */ k(Ur, { children: [
    /* @__PURE__ */ t("strong", { children: n }),
    a
  ] }),
  r
] }), Ba = ({ children: e }) => /* @__PURE__ */ t("div", { role: "separator", className: "air-divider", children: e });
function Ra({
  items: e,
  itemKey: n,
  renderItem: a,
  onChange: r,
  label: i,
  disabled: c,
  removable: s,
  showMoveButtons: o = !0,
  size: u
}) {
  const l = He(), [m, d] = M(), [f, b] = M(), w = !c && e.length > 1, S = !o && w, D = u === "sm", h = D ? "xs" : "sm";
  function v() {
    b(void 0), d(void 0);
  }
  function p(N, g) {
    if (c || N === g || g < 0 || g >= e.length) return;
    const _ = [...e];
    _.splice(g, 0, ..._.splice(N, 1)), r(_);
  }
  return /* @__PURE__ */ t("ol", { ref: l, className: D ? "air-reorder air-reorder--sm" : "air-reorder", "aria-label": i, children: e.map((N, g) => /* @__PURE__ */ k(
    "li",
    {
      "data-drag": m === g,
      "data-drop": m !== void 0 && f === g && m !== g ? m < g ? "after" : "before" : void 0,
      onDragOver: (_) => {
        m === void 0 || c || (_.preventDefault(), b(g));
      },
      onDragLeave: (_) => {
        !_.currentTarget.contains(_.relatedTarget) && f === g && b(void 0);
      },
      onDrop: (_) => {
        m !== void 0 && (_.preventDefault(), p(m, g), v());
      },
      children: [
        /* @__PURE__ */ t(
          "span",
          {
            draggable: w,
            className: "air-grip",
            "aria-hidden": !S,
            role: S ? "group" : void 0,
            tabIndex: S ? 0 : void 0,
            "aria-label": S ? `第${g + 1}项，按上下方向键排序` : void 0,
            onKeyDown: (_) => {
              !S || _.key !== "ArrowUp" && _.key !== "ArrowDown" || (_.preventDefault(), p(g, g + (_.key === "ArrowUp" ? -1 : 1)));
            },
            onDragStart: (_) => {
              _.dataTransfer.setData("text/plain", String(g)), d(g);
            },
            onDragEnd: v,
            children: /* @__PURE__ */ t(L, { name: "GripVertical", size: 15 })
          }
        ),
        /* @__PURE__ */ t("div", { children: a(N, g) }),
        o && /* @__PURE__ */ k(Y, { children: [
          /* @__PURE__ */ t(
            ie,
            {
              size: h,
              label: "上移第" + (g + 1) + "项",
              disabled: c || !g,
              onClick: () => p(g, g - 1),
              children: /* @__PURE__ */ t(L, { name: "ArrowUp", size: 14 })
            }
          ),
          /* @__PURE__ */ t(
            ie,
            {
              size: h,
              label: "下移第" + (g + 1) + "项",
              disabled: c || g === e.length - 1,
              onClick: () => p(g, g + 1),
              children: /* @__PURE__ */ t(L, { name: "ArrowDown", size: 14 })
            }
          )
        ] }),
        s && /* @__PURE__ */ t(
          ie,
          {
            size: h,
            variant: D ? "danger-ghost" : "ghost",
            label: "移除第" + (g + 1) + "项",
            disabled: c,
            onClick: () => r(e.filter((_, I) => I !== g)),
            children: /* @__PURE__ */ t(L, { name: "X", size: 14 })
          }
        )
      ]
    },
    n(N)
  )) });
}
const qa = ({
  root: e,
  hasMore: n,
  loading: a,
  onLoadMore: r,
  count: i,
  children: c,
  label: s = "显示更多",
  rootMargin: o = "160px"
}) => {
  const u = z(null), l = z(r);
  return $(() => {
    l.current = r;
  }), q(() => {
    if (!n || a || !u.current || typeof IntersectionObserver > "u")
      return;
    const m = new IntersectionObserver(
      (d) => {
        d.some((f) => f.isIntersecting) && (m.disconnect(), l.current());
      },
      { root: e == null ? void 0 : e.current, rootMargin: o }
    );
    return m.observe(u.current), () => m.disconnect();
  }, [e, o, n, a, i]), /* @__PURE__ */ k(Y, { children: [
    c,
    n && /* @__PURE__ */ t("div", { ref: u, className: "air-more", children: /* @__PURE__ */ t(oe, { size: "sm", loading: a, onClick: r, children: s }) })
  ] });
};
function we(e, n) {
  let a = 0, r = e.length - 1;
  for (; a < r; ) {
    const i = a + r + 1 >>> 1;
    e[i] <= n ? a = i : r = i - 1;
  }
  return a;
}
function Ga({
  items: e,
  itemKey: n,
  renderItem: a,
  height: r,
  estimate: i = 44,
  overscan: c = 3,
  scrollToIndex: s,
  label: o
}) {
  const u = z(null), [l, m] = M(0), [d, f] = M(/* @__PURE__ */ new Map()), b = de(() => e.map(n), [e, n]), w = de(() => {
    const v = [0];
    for (const p of b)
      v.push(v[v.length - 1] + (d.get(p) ?? i));
    return v;
  }, [b, d, i]), S = Math.max(0, we(w, l) - c), D = Math.min(e.length, we(w, l + r) + 1 + c), h = z({ offsets: w, keys: b, index: void 0 });
  return $(() => {
    const v = u.current;
    if (!v) return;
    const p = h.current, N = s !== void 0 && b[s] !== void 0 ? s : void 0;
    if (N !== void 0 && N !== p.index)
      v.scrollTop = w[N];
    else if (p.offsets !== w) {
      const g = we(p.offsets, v.scrollTop);
      b[g] !== void 0 && b[g] === p.keys[g] && (v.scrollTop += w[g] - p.offsets[g]);
    }
    h.current = { offsets: w, keys: b, index: N }, m(v.scrollTop);
  }, [s, w, b]), $(() => {
    const v = u.current;
    if (!v) return;
    const p = new ResizeObserver((N) => {
      f((g) => {
        let _ = g;
        for (const I of N) {
          const y = b[Number(I.target.dataset.index)], A = I.target.getBoundingClientRect().height;
          A > 0 && A !== g.get(y) && (_ === g && (_ = new Map(g)), _.set(y, A));
        }
        return _;
      });
    });
    return v.querySelectorAll(":scope > div > [data-index]").forEach((N) => p.observe(N)), () => p.disconnect();
  }, [b, S, D]), /* @__PURE__ */ t(
    "div",
    {
      role: "list",
      className: "air-virtual-list",
      "aria-label": o,
      ref: u,
      style: { height: r, overflow: "auto", overflowAnchor: "none" },
      onScroll: (v) => m(v.currentTarget.scrollTop),
      children: /* @__PURE__ */ t("div", { style: { height: w[e.length], position: "relative" }, children: e.slice(S, D).map((v, p) => {
        const N = S + p;
        return /* @__PURE__ */ t(
          "div",
          {
            role: "listitem",
            "aria-posinset": N + 1,
            "aria-setsize": e.length,
            "data-index": N,
            style: {
              position: "absolute",
              top: w[N],
              width: "100%",
              display: "flow-root"
            },
            children: a(v, N)
          },
          b[N]
        );
      }) })
    }
  );
}
export {
  Mr as Accordion,
  La as AppShell,
  da as AutoComplete,
  Xr as Badge,
  oe as Button,
  Hr as ButtonGroup,
  Vr as Card,
  Me as Checkbox,
  ka as Collapse,
  ra as CommandPalette,
  Sr as ConfirmDialog,
  ta as ConfirmProvider,
  Sa as CopyButton,
  wa as Descriptions,
  ye as Dialog,
  Ba as Divider,
  ga as Drawer,
  ba as DropdownMenu,
  he as DropdownPopup,
  sa as EmptyState,
  jr as Field,
  xa as FilePicker,
  L as Icon,
  ie as IconButton,
  Ir as Image,
  Aa as ImagePreview,
  qa as InfiniteScroll,
  _e as Input,
  ua as InputNumber,
  Na as Kbd,
  Gr as LinkButton,
  Fa as Main,
  ea as MultiSelect,
  Pa as NavGroup,
  Ia as NavItem,
  oa as NoticeBanner,
  Ha as PageContent,
  Ur as PageHeader,
  ma as Popover,
  pa as Progress,
  Tr as Radio,
  ha as RadioGroup,
  Ra as ReorderList,
  ca as SearchInput,
  $a as Section,
  Cr as SegmentedControl,
  Jr as Select,
  Ma as Sidebar,
  za as SidebarFooter,
  Ta as SidebarHeader,
  _a as Skeleton,
  fa as Slider,
  Ua as Space,
  ue as Spinner,
  Oa as Stack,
  Wr as StatCard,
  Ca as Steps,
  Yr as Switch,
  Da as Table,
  Zr as Tabs,
  ya as Tag,
  Qr as Textarea,
  la as ThemeToggle,
  aa as ToastProvider,
  Ea as ToggleGroup,
  Ka as Toolbar,
  va as Tooltip,
  Ga as VirtualList,
  E as cn,
  qr as iconList,
  _r as isIconName,
  Pr as useClipboard,
  na as useConfirm,
  Rr as useTheme,
  ia as useToast
};
