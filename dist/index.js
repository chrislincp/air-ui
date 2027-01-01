import { jsx as n, jsxs as k, Fragment as Q } from "react/jsx-runtime";
import { createLucideIcon as qe, Rocket as Ge, Zap as We, Sparkles as Xe, MoonStar as Ve, Moon as je, Sun as Qe, Palette as Ye, VolumeX as Ze, Volume2 as Je, Pause as et, Play as tt, Music as nt, Video as rt, Camera as at, ImagePlus as it, Image as ot, Newspaper as st, BookOpen as lt, Bookmark as ct, Tag as dt, MapPin as ut, Phone as ft, AtSign as ht, Mail as mt, MessageSquare as vt, Users as gt, User as bt, QrCode as pt, Laptop as yt, Tablet as wt, Smartphone as kt, Monitor as Nt, Boxes as _t, Layers as Ct, Trophy as Dt, Gamepad2 as St, Swords as xt, Wrench as At, Puzzle as Et, Compass as Lt, Globe as Tt, Terminal as Mt, Code2 as zt, GitPullRequest as Pt, GitBranch as It, Archive as Ft, Package as Ht, FileCode as Ut, FileArchive as Ot, FileText as $t, File as Kt, FolderGit2 as Bt, FolderKanban as Rt, FolderOpen as qt, Folder as Gt, Database as Wt, Server as Xt, HardDrive as Vt, HardDriveDownload as jt, CloudUpload as Qt, CloudDownload as Yt, Cloud as Zt, Upload as Jt, Download as en, LoaderCircle as tn, ShieldAlert as nn, Shield as rn, ShieldCheck as an, KeyRound as on, LockOpen as sn, Lock as ln, Calendar as cn, History as dn, TrendingUp as un, Clock as fn, Bell as hn, CircleHelp as mn, Square as vn, CircleX as gn, CheckCircle2 as bn, AlertTriangle as pn, AlertCircle as yn, Activity as wn, Info as kn, Send as Nn, LogOut as _n, LogIn as Cn, RefreshCw as Dn, Undo2 as Sn, RotateCcw as xn, EyeOff as An, Eye as En, ExternalLink as Ln, Link2 as Tn, Share2 as Mn, Heart as zn, Star as Pn, PinOff as In, Pin as Fn, Save as Hn, Clipboard as Un, Copy as On, Trash2 as $n, Brush as Kn, Pencil as Bn, Settings as Rn, SlidersHorizontal as qn, ListFilter as Gn, Filter as Wn, Search as Xn, Check as Vn, X as jn, Minus as Qn, Plus as Yn, Ellipsis as Zn, List as Jn, Columns2 as er, LayoutGrid as tr, House as nr, Minimize as rr, Expand as ar, PanelRight as ir, PanelLeft as or, Menu as sr, GripVertical as lr, ChevronsUpDown as cr, ChevronDown as dr, ChevronUp as ur, ChevronRight as fr, ChevronLeft as hr, ArrowUpRight as mr, ArrowRightLeft as vr, ArrowUpDown as gr, ArrowRight as br, ArrowLeft as pr, ArrowDown as yr, ArrowUp as wr } from "lucide-react";
import { useState as T, useEffect as q, useCallback as ne, useRef as z, useImperativeHandle as _e, useLayoutEffect as K, useId as ee, useMemo as de, useContext as Ie, createContext as Fe, Fragment as kr } from "react";
import { createPortal as He } from "react-dom";
function E(...e) {
  return e.filter(Boolean).join(" ");
}
function Te() {
  return typeof window > "u" || !window.matchMedia ? "light" : window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}
function Me(e, t, a) {
  if (typeof window > "u") return a;
  try {
    const r = window.localStorage.getItem(e);
    if (r && t.includes(r)) return r;
  } catch {
  }
  return a;
}
const Nr = ["light", "dark", "system"], _r = ["blue", "indigo", "emerald", "amber", "rose"];
function Wr(e = {}) {
  var D;
  const {
    storageKey: t = "air_ui_theme",
    accentStorageKey: a = "air_ui_accent",
    defaultMode: r = "system",
    defaultAccent: i = "blue"
  } = e, [l, s] = T(
    () => Me(t, Nr, r)
  ), [o, c] = T(
    () => Me(a, _r, i)
  ), [d, m] = T(Te), u = l === "system" ? d : l;
  q(() => {
    if (typeof window > "u" || !window.matchMedia) return;
    const h = window.matchMedia("(prefers-color-scheme: dark)"), v = (p) => m(p.matches ? "dark" : "light");
    return m(h.matches ? "dark" : "light"), h.addEventListener("change", v), () => h.removeEventListener("change", v);
  }, []);
  const f = (D = e.themeColor) == null ? void 0 : D[u];
  q(() => {
    const h = document.documentElement;
    h.setAttribute("data-theme", u), h.style.colorScheme = u;
    const v = document.querySelector('meta[name="theme-color"]');
    v && f && (v.content = f);
    try {
      window.localStorage.setItem(t, l);
    } catch {
    }
  }, [l, u, t, f]), q(() => {
    const h = document.documentElement;
    o === "blue" ? h.removeAttribute("data-accent") : h.setAttribute("data-accent", o);
    try {
      window.localStorage.setItem(a, o);
    } catch {
    }
  }, [o, a]);
  const g = ne((h) => s(h), []), w = ne((h) => c(h), []), S = ne(() => {
    s((h) => (h === "system" ? Te() : h) === "dark" ? "light" : "dark");
  }, []);
  return {
    mode: l,
    resolvedTheme: u,
    accent: o,
    setMode: g,
    setAccent: w,
    toggleTheme: S
  };
}
/*! Github icon from lucide-react 0.511.0 (ISC), see LICENSE. */
const Cr = qe("github", [
  ["path", { d: "M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4", key: "body" }],
  ["path", { d: "M9 18c-4.51 2-5-2-7-2", key: "tail" }]
]);
const fe = {
  ArrowUp: [wr, "上移", "导航"],
  ArrowDown: [yr, "下移", "导航"],
  ArrowLeft: [pr, "向左", "导航"],
  ArrowRight: [br, "向右", "导航"],
  ArrowUpDown: [gr, "上下排序", "导航"],
  ArrowRightLeft: [vr, "双向切换", "导航", "交换 互换 转移"],
  ArrowUpRight: [mr, "打开链接", "导航"],
  ChevronLeft: [hr, "上一页", "导航"],
  ChevronRight: [fr, "下一页", "导航"],
  ChevronUp: [ur, "收起", "导航"],
  ChevronDown: [dr, "展开", "导航"],
  ChevronsUpDown: [cr, "切换排序", "导航"],
  GripVertical: [lr, "拖拽排序", "导航"],
  Menu: [sr, "菜单", "导航"],
  PanelLeft: [or, "左侧栏", "导航"],
  PanelRight: [ir, "右侧栏", "导航"],
  Expand: [ar, "展开全屏", "导航"],
  Minimize: [rr, "最小化", "导航"],
  House: [nr, "首页", "导航", "Home"],
  LayoutGrid: [tr, "网格", "导航"],
  Columns2: [er, "双栏", "导航", "对比 分栏"],
  List: [Jn, "列表", "导航"],
  Ellipsis: [Zn, "更多", "导航"],
  Plus: [Yn, "添加", "操作", "新增"],
  Minus: [Qn, "减少", "操作"],
  X: [jn, "关闭", "操作", "取消"],
  Check: [Vn, "确认", "操作", "勾选"],
  Search: [Xn, "搜索", "操作"],
  Filter: [Wn, "筛选", "操作"],
  ListFilter: [Gn, "列表筛选", "操作", "过滤"],
  SlidersHorizontal: [qn, "调节", "操作"],
  Settings: [Rn, "设置", "操作"],
  Pencil: [Bn, "编辑", "操作", "修改"],
  Brush: [Kn, "画笔", "操作", "刷子 绘制"],
  Trash2: [$n, "删除", "操作"],
  Copy: [On, "复制", "操作"],
  Clipboard: [Un, "剪贴板", "操作"],
  Save: [Hn, "保存", "操作"],
  Pin: [Fn, "置顶", "操作"],
  PinOff: [In, "取消置顶", "操作", "取消固定"],
  Star: [Pn, "收藏", "操作"],
  Heart: [zn, "喜欢", "操作"],
  Share2: [Mn, "分享", "操作"],
  Link2: [Tn, "链接", "操作"],
  ExternalLink: [Ln, "外部链接", "操作"],
  Eye: [En, "查看", "操作", "显示"],
  EyeOff: [An, "隐藏", "操作"],
  RotateCcw: [xn, "重置", "操作", "撤销"],
  Undo2: [Sn, "撤销", "操作", "回退 撤回"],
  RefreshCw: [Dn, "刷新", "操作", "同步"],
  LogIn: [Cn, "登录", "操作"],
  LogOut: [_n, "退出登录", "操作"],
  Send: [Nn, "发送", "操作"],
  Info: [kn, "信息提示", "状态"],
  Activity: [wn, "活动", "状态", "监测 心跳"],
  AlertCircle: [yn, "错误提示", "状态"],
  AlertTriangle: [pn, "警告", "状态", "提醒 TriangleAlert"],
  CheckCircle2: [bn, "成功", "状态", "完成"],
  CircleX: [gn, "失败", "状态"],
  Square: [vn, "方形", "状态", "停止"],
  CircleHelp: [mn, "帮助", "状态"],
  Bell: [hn, "通知", "状态"],
  Clock: [fn, "时间", "状态"],
  TrendingUp: [un, "上升趋势", "状态", "增长 提升"],
  History: [dn, "历史记录", "状态"],
  Calendar: [cn, "日期", "状态", "日历"],
  Lock: [ln, "锁定", "状态"],
  LockOpen: [sn, "解锁", "状态", "Unlock"],
  KeyRound: [on, "密钥", "状态"],
  ShieldCheck: [an, "安全验证", "状态"],
  Shield: [rn, "保护", "状态", "盾牌"],
  ShieldAlert: [nn, "防护警告", "状态", "风险"],
  LoaderCircle: [tn, "加载中", "状态", "Loader2"],
  Download: [en, "下载", "文件"],
  Upload: [Jt, "上传", "文件"],
  Cloud: [Zt, "云盘", "文件", "网盘 夸克 百度 Quark Baidu"],
  CloudDownload: [Yt, "网盘下载", "文件"],
  CloudUpload: [Qt, "网盘上传", "文件"],
  HardDriveDownload: [jt, "直链下载", "文件", "本地"],
  HardDrive: [Vt, "硬盘", "文件"],
  Server: [Xt, "服务器", "文件"],
  Database: [Wt, "数据库", "文件"],
  Folder: [Gt, "文件夹", "文件"],
  FolderOpen: [qt, "打开目录", "文件"],
  FolderKanban: [Rt, "项目管理", "文件"],
  FolderGit2: [Bt, "代码仓库", "文件"],
  File: [Kt, "文件", "文件"],
  FileText: [$t, "文档", "文件"],
  FileArchive: [Ot, "压缩包", "文件"],
  FileCode: [Ut, "代码文件", "文件"],
  Package: [Ht, "软件包", "文件"],
  Archive: [Ft, "归档", "文件"],
  Github: [Cr, "GitHub", "平台", "代码托管"],
  GitBranch: [It, "分支", "平台"],
  GitPullRequest: [Pt, "合并请求", "平台"],
  Code2: [zt, "代码", "平台"],
  Terminal: [Mt, "终端", "平台", "命令"],
  Globe: [Tt, "网站", "平台", "全球"],
  Compass: [Lt, "浏览器", "平台"],
  Puzzle: [Et, "模组", "平台", "插件 Nexus Mods"],
  Wrench: [At, "工具", "平台", "扳手"],
  Swords: [xt, "武器", "平台", "装备"],
  Gamepad2: [St, "游戏手柄", "平台"],
  Trophy: [Dt, "奖杯成就", "平台"],
  Layers: [Ct, "分类图层", "平台"],
  Boxes: [_t, "组件", "平台"],
  Monitor: [Nt, "电脑桌面", "平台"],
  Smartphone: [kt, "手机", "平台"],
  Tablet: [wt, "平板", "平台"],
  Laptop: [yt, "笔记本电脑", "平台"],
  QrCode: [pt, "二维码", "平台"],
  User: [bt, "用户", "内容", "个人"],
  Users: [gt, "群组", "内容", "团队"],
  MessageSquare: [vt, "消息", "内容", "聊天 反馈"],
  Mail: [mt, "邮箱", "内容"],
  AtSign: [ht, "提及联系", "内容"],
  Phone: [ft, "电话", "内容"],
  MapPin: [ut, "位置", "内容"],
  Tag: [dt, "标签", "内容"],
  Bookmark: [ct, "书签", "内容"],
  BookOpen: [lt, "阅读文档", "内容"],
  Newspaper: [st, "新闻公告", "内容"],
  Image: [ot, "图片", "内容"],
  ImagePlus: [it, "添加图片", "内容"],
  Camera: [at, "相机截图", "内容"],
  Video: [rt, "视频", "内容"],
  Music: [nt, "音乐", "内容"],
  Play: [tt, "播放", "内容"],
  Pause: [et, "暂停", "内容"],
  Volume2: [Je, "音量", "内容"],
  VolumeX: [Ze, "静音", "内容"],
  Palette: [Ye, "主题", "内容", "配色"],
  Sun: [Qe, "浅色", "内容"],
  Moon: [je, "深色", "内容"],
  MoonStar: [Ve, "夜间", "内容"],
  Sparkles: [Xe, "新功能", "内容"],
  Zap: [We, "闪电", "内容", "快速"],
  Rocket: [Ge, "发版", "内容", "上线"]
}, Ce = {
  ...fe,
  Home: fe.House,
  Loader2: fe.LoaderCircle,
  TriangleAlert: fe.AlertTriangle,
  Unlock: fe.LockOpen
}, Xr = Object.freeze(
  Object.keys(fe).map((e) => {
    const [, t, a, r = ""] = Ce[e];
    return { name: e, label: t, category: a, keywords: r };
  })
);
function Dr(e) {
  return typeof e == "string" && Object.prototype.hasOwnProperty.call(Ce, e);
}
function L({ name: e, label: t, ...a }) {
  if (!Dr(e)) return null;
  const [r] = Ce[e], i = t || a["aria-label"] || a["aria-labelledby"];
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
const ue = ({ label: e = "加载中", size: t = 16 }) => /* @__PURE__ */ n(
  "span",
  {
    role: e ? "status" : void 0,
    "aria-label": e || void 0,
    "aria-hidden": !e || void 0,
    className: "air-spinner",
    style: { width: t, height: t }
  }
);
function oe({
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
  const m = s || a || "href" in d && d.href == null, u = E(
    "air-btn",
    `air-btn--${e}`,
    `air-btn--${t}`,
    r && "air-btn--icon",
    o
  ), f = /* @__PURE__ */ k(Q, { children: [
    a ? /* @__PURE__ */ n(ue, { size: 14, label: "" }) : i,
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
      children: f
    }
  ) : /* @__PURE__ */ n(
    "button",
    {
      ...d,
      type: d.type ?? "button",
      disabled: m,
      "aria-busy": a || d["aria-busy"],
      className: u,
      children: f
    }
  );
}
function ie({ label: e, variant: t = "ghost", title: a, ...r }) {
  return /* @__PURE__ */ n(
    oe,
    {
      ...r,
      variant: t,
      iconOnly: !0,
      "aria-label": r["aria-label"] ?? e,
      title: a ?? e
    }
  );
}
function Vr(e) {
  return /* @__PURE__ */ n(oe, { ...e, href: e.href });
}
function jr({
  tone: e = "neutral",
  size: t = "sm",
  dot: a = !1,
  className: r,
  children: i,
  ...l
}) {
  return /* @__PURE__ */ k(
    "span",
    {
      className: E(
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
function Qr({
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
  return /* @__PURE__ */ k(
    "div",
    {
      className: E(
        "air-card",
        e === "recessed" && "air-card--recessed",
        e === "interactive" && "air-card--interactive",
        s
      ),
      ...c,
      role: c.role ?? (d ? "button" : void 0),
      tabIndex: c.tabIndex ?? (d ? 0 : void 0),
      onKeyDown: (u) => {
        var f;
        (f = c.onKeyDown) == null || f.call(c, u), !(!d || u.defaultPrevented || u.target !== u.currentTarget) && (u.key === "Enter" || u.key === " ") && (u.preventDefault(), u.repeat || u.currentTarget.click());
      },
      children: [
        m && /* @__PURE__ */ k("div", { className: "air-card__header", children: [
          /* @__PURE__ */ k("div", { children: [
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
function Yr({ label: e, value: t, hint: a, extra: r, className: i }) {
  return /* @__PURE__ */ k("div", { className: E("air-stat", i), children: [
    /* @__PURE__ */ k("div", { className: "air-stat__top", children: [
      /* @__PURE__ */ n("span", { children: e }),
      r
    ] }),
    /* @__PURE__ */ n("div", { className: "air-stat__value", children: t }),
    a !== void 0 && /* @__PURE__ */ n("div", { className: "air-stat__hint", children: a })
  ] });
}
function Zr({ label: e, hint: t, error: a, required: r, htmlFor: i, className: l, children: s }) {
  return /* @__PURE__ */ k("div", { className: E("air-field", l), children: [
    e !== void 0 && /* @__PURE__ */ k("label", { className: "air-field__label", htmlFor: i, children: [
      e,
      r && /* @__PURE__ */ n("span", { className: "air-field__req", children: "*" })
    ] }),
    s,
    a ? /* @__PURE__ */ n("span", { className: "air-field__error", role: "alert", children: a }) : t && /* @__PURE__ */ n("span", { className: "air-field__hint", children: t })
  ] });
}
function De({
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
  const f = z(null);
  _e(e, () => f.current, []);
  const [g, w] = T(!1), S = l === "password" && i, D = r && !c && !u.readOnly && u.value != null && u.value !== "";
  return /* @__PURE__ */ k(
    "div",
    {
      className: E(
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
            ref: f,
            type: S && g ? "text" : l,
            disabled: c,
            "aria-invalid": a || void 0,
            className: E(
              "air-input",
              t === "sm" && "air-input--sm",
              D && "air-input--clearable",
              d
            ),
            ...u
          }
        ),
        D && /* @__PURE__ */ n(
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
            children: /* @__PURE__ */ n(L, { name: "X", size: 14 })
          }
        ),
        S && /* @__PURE__ */ n(
          "button",
          {
            className: "air-inline-action",
            type: "button",
            disabled: c,
            "aria-label": g ? "隐藏密码" : "显示密码",
            onClick: () => w(!g),
            children: g ? /* @__PURE__ */ n(L, { name: "EyeOff", size: 15 }) : /* @__PURE__ */ n(L, { name: "Eye", size: 15 })
          }
        ),
        o && /* @__PURE__ */ n("span", { className: "air-input__addon air-input__addon--right", children: o })
      ]
    }
  );
}
function Jr({ invalid: e = !1, className: t, ...a }) {
  return /* @__PURE__ */ n(
    "textarea",
    {
      "aria-invalid": e || void 0,
      className: E("air-textarea", e && "air-textarea--invalid", t),
      ...a
    }
  );
}
function Ue({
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
  const d = z(null);
  _e(a, () => d.current, []), K(() => {
    d.current && (d.current.indeterminate = o);
  });
  const m = e === "switch";
  return /* @__PURE__ */ k(
    "label",
    {
      className: E(
        "air-toggle-label",
        s === "sm" && "air-toggle-label--sm",
        l && "air-toggle-label--disabled",
        (!m || t !== void 0) && i
      ),
      children: [
        /* @__PURE__ */ k(
          "span",
          {
            className: E(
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
                    var f;
                    c.readOnly ? u.preventDefault() : (f = c.onClick) == null || f.call(c, u);
                  },
                  ref: d,
                  disabled: l,
                  onChange: (u) => {
                    c.readOnly || r == null || r(u.currentTarget.checked), o && (u.currentTarget.indeterminate = !0);
                  }
                }
              ),
              m ? /* @__PURE__ */ n("span", { className: "air-switch__thumb" }) : o ? /* @__PURE__ */ n("span", { "aria-hidden": "true", children: "−" }) : /* @__PURE__ */ n(L, { name: "Check", size: 12, strokeWidth: 3, "aria-hidden": "true" })
            ]
          }
        ),
        t !== void 0 && /* @__PURE__ */ n("span", { children: t })
      ]
    }
  );
}
function ea(e) {
  return /* @__PURE__ */ n(Ue, { ...e, kind: "switch" });
}
function ze({ indeterminate: e = !1, ...t }) {
  return /* @__PURE__ */ n(Ue, { ...t, indeterminate: e, kind: "checkbox" });
}
function Se(e, t, a) {
  const [r, i] = T(e), l = z(a), s = r && !e;
  return K(() => {
    s || (l.current = a);
  }), K(() => {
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
function xe(e, t = "base") {
  const a = getComputedStyle(e).getPropertyValue("--air-duration-" + t).trim();
  return a.endsWith("ms") ? parseFloat(a) : parseFloat(a) * 1e3 || 0;
}
function Ae(e, t = !1) {
  const a = z(null), r = z(null);
  return K(() => {
    const i = a.current, l = i == null ? void 0 : i.parentElement;
    if (!i || !l) return;
    const s = l.querySelector(e);
    function o(d = !1) {
      if (!i || !l) return;
      if (!s || !s.offsetWidth) {
        l.removeAttribute("data-air-indicator"), r.current = null;
        return;
      }
      const m = s.offsetLeft + (t ? 8 : 0), u = s.offsetTop + (t ? s.offsetHeight - 1 : 0), f = [t, m, u, s.offsetWidth, s.offsetHeight].join(",");
      if (r.current && i.dataset.target === f) {
        r.current = s;
        return;
      }
      i.dataset.target = f, i.style.transitionProperty = d ? "transform, width, height" : "none", i.style.transform = "translate(" + m + "px," + u + "px)", i.style.width = (t ? Math.max(0, s.offsetWidth - 16) : s.offsetWidth) + "px", i.style.height = (t ? 2 : s.offsetHeight) + "px", l.setAttribute("data-air-indicator", ""), r.current = s;
    }
    o(!!r.current && r.current !== s);
    const c = new ResizeObserver(() => o());
    c.observe(l);
    for (const d of l.children) d !== i && c.observe(d);
    return () => c.disconnect();
  }), a;
}
function Oe(e = !1) {
  const t = z(null), a = z(/* @__PURE__ */ new Map());
  return K(() => {
    const r = t.current, i = /* @__PURE__ */ new Map(), l = a.current;
    if (a.current = i, !r) return;
    const s = e ? r.offsetHeight : 0, o = xe(r), c = getComputedStyle(r).getPropertyValue("--air-ease").trim() || "ease";
    for (const d of r.children)
      d instanceof HTMLElement && i.set(d, d.offsetTop - s);
    for (const [d, m] of i) {
      const u = l.get(d);
      if (!o || u === void 0 || u === m) continue;
      const f = d.getAnimations().find((w) => w.id === "air-move"), g = f && parseFloat(getComputedStyle(d).translate.split(" ")[1]) || 0;
      f == null || f.cancel(), d.animate([{ translate: "0 " + (u - m + g) + "px" }, { translate: "0 0" }], {
        id: "air-move",
        duration: o,
        easing: c
      });
    }
  }), t;
}
function pe(e) {
  if (e)
    return () => {
      const t = e.parentElement;
      if (!t || !e.isConnected) return;
      const a = e.classList.contains("air-toast"), r = xe(e, a ? "exit" : "fast");
      if (!r) return;
      const { left: i, top: l, width: s, height: o } = e.getBoundingClientRect();
      if (!s || !o) return;
      const c = e.closest("dialog[open]") ?? document.body, d = t.classList.contains("air-toast-viewport--bottom-right");
      queueMicrotask(() => {
        if (e.isConnected || !c.isConnected || !a && !t.isConnected) return;
        const m = e.cloneNode(!0);
        m.inert = !0, m.setAttribute("aria-hidden", "true"), m.removeAttribute("id"), m.querySelectorAll("[id]").forEach((w) => w.removeAttribute("id")), Object.assign(m.style, {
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
        const u = a ? "translateY(" + (d ? 8 : -8) + "px)" : "scale(.88)", f = m.animate(
          [
            { opacity: 1, transform: "none" },
            { opacity: 0, transform: u }
          ],
          { duration: r, easing: "ease-in" }
        ), g = () => m.remove();
        f.finished.then(g, g);
      });
    };
}
function Sr({
  value: e,
  options: t,
  onChange: a,
  size: r = "md",
  className: i,
  ariaLabel: l
}) {
  const s = Ae(".air-segmented__item--active");
  return /* @__PURE__ */ k(
    "div",
    {
      role: "group",
      "aria-label": l,
      className: E("air-segmented", r === "sm" && "air-segmented--sm", i),
      children: [
        /* @__PURE__ */ n("span", { className: "air-indicator", ref: s, "aria-hidden": "true" }),
        t.map((o) => {
          const c = o.value === e;
          return /* @__PURE__ */ k(
            "button",
            {
              type: "button",
              "aria-pressed": c,
              disabled: o.disabled,
              onClick: () => a(o.value),
              className: E("air-segmented__item", c && "air-segmented__item--active"),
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
function ta({
  value: e,
  items: t,
  onChange: a,
  onClose: r,
  size: i,
  variant: l,
  className: s,
  ariaLabel: o
}) {
  const c = ee(), d = z(null), m = l === "segmented", u = Ae(".air-tabs__item--active", !m), f = t.filter((h) => !h.disabled), g = f.find((h) => h.value === e) ?? f[0], w = t.some((h) => h.content !== void 0);
  function S(h) {
    var v, p;
    (p = (v = d.current) == null ? void 0 : v.querySelectorAll('[role="tab"]')[t.indexOf(h)]) == null || p.focus();
  }
  function D(h) {
    if (!r || !h.closable || h.disabled) return;
    const v = f.indexOf(h), p = h === g ? f[v + 1] ?? f[v - 1] : g;
    p && (S(p), h === g && a(p.value)), r(h.value);
  }
  return /* @__PURE__ */ k(Q, { children: [
    /* @__PURE__ */ k(
      "div",
      {
        ref: d,
        role: "tablist",
        "aria-label": o,
        className: E("air-tabs", i === "sm" && "air-tabs--sm", m && "air-tabs--segmented", s),
        children: [
          /* @__PURE__ */ n("span", { className: "air-indicator", ref: u, "aria-hidden": "true" }),
          t.map((h, v) => {
            const p = h === g, N = h.closable && r;
            return /* @__PURE__ */ k("div", { role: "presentation", className: "air-tabs__entry", children: [
              /* @__PURE__ */ k(
                "button",
                {
                  type: "button",
                  role: "tab",
                  disabled: h.disabled,
                  id: c + "-" + v,
                  "aria-controls": w ? c + "-panel" : void 0,
                  "aria-selected": p,
                  tabIndex: p ? 0 : -1,
                  onKeyDown: (b) => {
                    if (b.key === "Delete" && N) {
                      b.preventDefault(), D(h);
                      return;
                    }
                    const _ = f.indexOf(h), I = {
                      Home: 0,
                      End: f.length - 1,
                      ArrowLeft: (_ + f.length - 1) % f.length,
                      ArrowRight: (_ + 1) % f.length
                    }, y = f[I[b.key]];
                    y && (b.preventDefault(), a(y.value), S(y));
                  },
                  onClick: () => a(h.value),
                  className: E("air-tabs__item", p && "air-tabs__item--active"),
                  children: [
                    h.icon,
                    /* @__PURE__ */ n("span", { children: h.label }),
                    h.badge
                  ]
                }
              ),
              N && /* @__PURE__ */ n(
                "button",
                {
                  type: "button",
                  className: "air-inline-action",
                  disabled: h.disabled,
                  "aria-label": "关闭" + (typeof h.label == "string" ? h.label : h.value),
                  onClick: () => D(h),
                  children: /* @__PURE__ */ n(L, { name: "X", size: 13 })
                }
              )
            ] }, h.value);
          })
        ]
      }
    ),
    w && g && /* @__PURE__ */ n(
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
function he({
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
  const f = z(null), { present: g, leaving: w, content: S } = Se(e, f, u), D = z(m), h = z(null);
  return K(() => {
    var p;
    D.current = m, e && ((p = h.current) == null || p.call(h));
  }), K(() => {
    var j, G;
    const p = t.current, N = f.current;
    if (!e || !p || !N) return;
    for (const M of ((j = N.closest("dialog[open]")) == null ? void 0 : j.getAnimations()) ?? [])
      "transitionProperty" in M && M.transitionProperty === "transform" && M.finish();
    const b = window.visualViewport, _ = 8, I = 5;
    function y() {
      if (!p || !N) return;
      const M = p.getBoundingClientRect(), W = (b == null ? void 0 : b.offsetLeft) ?? 0, se = (b == null ? void 0 : b.offsetTop) ?? 0, H = (b == null ? void 0 : b.width) ?? document.documentElement.clientWidth, X = (b == null ? void 0 : b.height) ?? document.documentElement.clientHeight, Z = se + X;
      if (!M.width || M.bottom <= se || M.top >= Z) {
        D.current();
        return;
      }
      const re = Math.min(
        o ?? Math.max(M.width, 200),
        Math.max(0, H - _ * 2)
      );
      N.style.width = `${re}px`, N.style.left = `${Math.max(
        W + _,
        Math.min(M.left, W + H - _ - re)
      )}px`;
      const Y = Math.max(0, Z - _ - M.bottom - I), B = Math.max(0, M.top - I - se - _), ae = c, C = Y < Math.min(N.scrollHeight + 4, ae) && B > Y;
      N.style.maxHeight = `${Math.min(ae, C ? B : Y)}px`, N.dataset.side = C ? "top" : "bottom", N.style.top = `${C ? M.top - I - N.offsetHeight : M.bottom + I}px`;
    }
    function A(M) {
      M.target instanceof Node && (N != null && N.contains(M.target)) || y();
    }
    function F(M) {
      const W = M.composedPath();
      p && N && !W.includes(p) && !W.includes(N) && D.current();
    }
    h.current = y, y();
    function $(M) {
      M.key !== "Escape" || M.isComposing || M.defaultPrevented || (M.preventDefault(), M.stopPropagation(), D.current(), s !== "tooltip" && (p == null || p.focus({ preventScroll: !0 })));
    }
    s === "listbox" ? (G = N.querySelector(".air-dropdown__search input")) == null || G.focus({ preventScroll: !0 }) : (s === "dialog" || s === "menu") && (N.querySelector("button:not(:disabled), input:not(:disabled), a[href]") ?? N).focus({ preventScroll: !0 }), document.addEventListener("keydown", $);
    const U = new ResizeObserver(y);
    return U.observe(p), U.observe(N), document.addEventListener("pointerdown", F, !0), document.addEventListener("focusin", F, !0), window.addEventListener("scroll", A, !0), window.addEventListener("resize", y), b == null || b.addEventListener("resize", y), b == null || b.addEventListener("scroll", y), () => {
      document.removeEventListener("keydown", $), h.current = null, U.disconnect(), document.removeEventListener("pointerdown", F, !0), document.removeEventListener("focusin", F, !0), window.removeEventListener("scroll", A, !0), window.removeEventListener("resize", y), b == null || b.removeEventListener("resize", y), b == null || b.removeEventListener("scroll", y);
    };
  }, [e, t, s, o, c]), K(() => {
    const p = f.current;
    if (!e || !p || !r) return;
    const N = document.getElementById(r);
    !N || !p.contains(N) || N.scrollIntoView({ block: "nearest" });
  }, [e, r]), g ? He(
    /* @__PURE__ */ n(
      "div",
      {
        ref: f,
        "aria-hidden": w || void 0,
        "data-air-leaving": w || void 0,
        inert: w,
        className: E("air-dropdown", d),
        role: s,
        "aria-multiselectable": s === "listbox" ? i : void 0,
        tabIndex: s === "dialog" || s === "menu" ? -1 : void 0,
        id: a,
        "aria-label": l,
        onMouseDown: (p) => {
          s === "listbox" && !(p.target instanceof HTMLInputElement) && p.preventDefault();
        },
        children: S
      }
    ),
    ((v = t.current) == null ? void 0 : v.closest("dialog[open]")) ?? document.body
  ) : null;
}
function $e(e) {
  return e.normalize("NFKC").toLowerCase().trim();
}
function xr(e, t) {
  if (t.length === 0) return !0;
  const a = [e.label, e.hint ?? "", ...e.keywords ?? []].map($e).join(" ");
  return t.every((r) => a.includes(r));
}
function Ke({ itemCount: e, children: t }) {
  const a = z(null), [r, i] = T(!1), [l, s] = T(!1), o = ne(() => {
    const c = a.current;
    c && (i(c.scrollTop > 2), s(c.scrollTop + c.clientHeight < c.scrollHeight - 2));
  }, []);
  return q(() => {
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
function Ee(e, t) {
  const [a, r] = T(-1), i = a < 0 || e[a] && !t(e[a]) ? a : e.findIndex((s) => !t(s));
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
function Le(e, t, a) {
  const r = $e(t).split(/\s+/).filter(Boolean);
  return r.length ? e.filter((i) => a ? a(i, t) : xr(i, r)) : e;
}
function na({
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
  searchable: f = !1,
  searchPlaceholder: g = "搜索关键词…",
  emptyText: w = "没有匹配的选项",
  disabled: S = !1,
  className: D
}) {
  const h = ee(), v = z({ text: "", time: 0 }), p = z(null), [N, b] = T(!1), [_, I] = T(""), y = o.findIndex((C) => C.value === s), A = y >= 0 ? o[y] : void 0, F = S || r || o.length === 0, $ = N && !F;
  q(() => {
    F && H();
  }, [F]);
  const U = de(
    () => Le(o, f ? _ : "", u),
    [o, _, f, u]
  ), { active: j, setActive: G, move: M } = Ee(
    U,
    (C) => !!C.disabled
  ), W = $ && U[j] ? `${h}-${j}` : void 0, se = o.length > 8;
  function H() {
    v.current = { text: "", time: 0 }, b(!1), G(-1), I("");
  }
  function X(C = Math.max(0, y), O = !1) {
    if (!F) {
      if (I(""), O) {
        let R = o.length - 1;
        for (; R >= 0 && o[R].disabled; ) R--;
        G(R);
      } else G(C);
      b(!0);
    }
  }
  function Z(C) {
    var O;
    !C || C.disabled || (H(), (O = p.current) == null || O.focus({ preventScroll: !0 }), C.value !== s && c(C.value));
  }
  function re(C) {
    if (F || C.nativeEvent.isComposing || (C.key === "Escape" && $ ? (C.preventDefault(), H()) : C.key === "Enter" || C.key === " " ? (C.preventDefault(), $ ? Z(U[j]) : X()) : C.key === "ArrowDown" || C.key === "ArrowUp" ? (C.preventDefault(), $ ? M(C.key) : X(Math.max(0, y), y < 0 && C.key === "ArrowUp")) : (C.key === "Home" || C.key === "End") && (C.preventDefault(), $ ? M(C.key) : X(0, C.key === "End")), C.defaultPrevented) || C.key.length !== 1 || C.altKey || C.ctrlKey || C.metaKey) return;
    const O = performance.now(), R = C.key.normalize("NFKC").toLowerCase(), V = O - v.current.time < 700 ? v.current.text : "", le = V !== "" && [...V].every((ce) => ce === R), me = le ? R : V + R, ve = ($ ? j : y) + (V && !le ? 0 : 1);
    v.current = { text: me, time: O };
    for (let ce = 0; ce < o.length; ce++) {
      const te = (ve + ce + o.length) % o.length;
      if (!o[te].disabled && o[te].label.normalize("NFKC").toLowerCase().startsWith(me)) {
        C.preventDefault(), X(te);
        break;
      }
    }
  }
  function Y(C) {
    var O;
    C.nativeEvent.isComposing || (C.key === "Escape" ? (C.preventDefault(), H(), (O = p.current) == null || O.focus({ preventScroll: !0 })) : C.key === "ArrowDown" || C.key === "ArrowUp" ? (C.preventDefault(), M(C.key)) : C.key === "Enter" && U.length > 0 && (C.preventDefault(), Z(U[j])));
  }
  const B = s != null && (s !== "" || !!A) && !S && !r, ae = /* @__PURE__ */ k(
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
      "aria-controls": $ ? h : void 0,
      "aria-activedescendant": W,
      disabled: F,
      className: E(
        "air-select-trigger",
        l === "sm" && "air-select-trigger--sm",
        !a && D
      ),
      onClick: () => $ ? H() : X(),
      onKeyDown: re,
      children: [
        /* @__PURE__ */ k("span", { className: A ? void 0 : "air-select-trigger__placeholder", children: [
          (A == null ? void 0 : A.icon) && /* @__PURE__ */ n("span", { className: "air-select-icon", children: A.icon }),
          A ? A.label : d
        ] }),
        r ? /* @__PURE__ */ n(ue, { size: 14, label: "" }) : /* @__PURE__ */ n(L, { name: "ChevronDown", size: 15, className: "air-select-trigger__caret" })
      ]
    }
  );
  return /* @__PURE__ */ k(Q, { children: [
    a ? /* @__PURE__ */ k("div", { className: E("air-select-clearable", D), children: [
      ae,
      B && /* @__PURE__ */ n(
        "button",
        {
          type: "button",
          "aria-label": "清空" + e,
          className: "air-inline-action",
          onClick: () => {
            var C;
            H(), (C = p.current) == null || C.focus(), a();
          },
          children: /* @__PURE__ */ n(L, { name: "X", size: 14 })
        }
      )
    ] }) : ae,
    /* @__PURE__ */ k(
      he,
      {
        open: $,
        anchor: p,
        id: h,
        activeId: W,
        label: e,
        onDismiss: H,
        children: [
          f && /* @__PURE__ */ n("div", { className: "air-dropdown__search", children: /* @__PURE__ */ n(
            "input",
            {
              type: "search",
              "aria-label": "筛选" + e,
              "aria-controls": h,
              "aria-activedescendant": W,
              value: _,
              placeholder: g,
              onChange: (C) => {
                I(C.target.value), G(0);
              },
              onKeyDown: Y
            }
          ) }),
          /* @__PURE__ */ n(Ke, { itemCount: U.length, children: U.length === 0 ? /* @__PURE__ */ n("div", { className: "air-dropdown__empty", children: w }) : U.map((C, O) => {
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
                onMouseDown: (V) => {
                  V.button === 0 && (V.preventDefault(), Z(C));
                },
                onClick: (V) => {
                  V.detail === 0 && Z(C);
                },
                children: [
                  /* @__PURE__ */ k("span", { className: "air-dropdown__option-main", children: [
                    R && /* @__PURE__ */ n(L, { name: "Check", size: 14 }),
                    C.icon,
                    /* @__PURE__ */ n("span", { className: "air-dropdown__option-label", children: C.label })
                  ] }),
                  C.hint && /* @__PURE__ */ n("span", { className: "air-dropdown__option-hint", children: C.hint })
                ]
              },
              String(C.value)
            );
          }) }),
          se && /* @__PURE__ */ k("div", { className: "air-dropdown__footer", children: [
            /* @__PURE__ */ n("span", { children: _.trim() ? `匹配 ${U.length} / ${o.length} 项` : `共 ${o.length} 项` }),
            /* @__PURE__ */ n("span", { children: "↑↓ 切换 · Enter 确认" })
          ] })
        ]
      }
    )
  ] });
}
function ra({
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
  options: f,
  onChange: g,
  placeholder: w = "搜索并选择多项…",
  searchPlaceholder: S = "输入名称筛选…",
  emptyText: D = "没有匹配的选项",
  max: h,
  maxVisible: v,
  selectedFirst: p,
  hintPosition: N,
  renderTag: b,
  disabled: _ = !1,
  className: I
}) {
  const y = ee(), A = z(null), [F, $] = T(!1), [U, j] = T(""), G = de(() => new Map(f.map((x) => [x.value, x])), [f]), M = de(() => new Set(u), [u]), [W, se] = T(/* @__PURE__ */ new Set()), H = _ || l, X = F && !H, Z = h !== void 0 && u.length >= h, re = u.slice(0, c === void 0 ? void 0 : Math.max(0, c)), Y = de(() => r && U.trim() ? Le(f, U, i) : p ? [...f].sort((x, P) => Number(W.has(P.value)) - Number(W.has(x.value))) : f, [f, U, r, i, p, W]), B = Y.slice(0, v), ae = (x) => !!x.disabled || Z && !M.has(x.value), { active: C, setActive: O, move: R } = Ee(B, ae), V = X && B[C] ? `${y}-${C}` : void 0;
  function le() {
    $(!1), j(""), O(-1);
  }
  q(() => {
    H && le();
  }, [H]);
  function me() {
    if (!H) {
      if (F) return le();
      se(M), $(!0), O(r ? -1 : 0);
    }
  }
  function ve(x) {
    var P;
    x.nativeEvent.isComposing || H || (x.key === "Escape" ? (x.preventDefault(), le(), (P = A.current) == null || P.focus()) : x.key === "ArrowUp" || x.key === "ArrowDown" || !r && (x.key === "Home" || x.key === "End") ? (x.preventDefault(), R(x.key)) : x.key === "Enter" || !r && x.key === " " ? (x.preventDefault(), B[C] && te(B[C].value)) : x.key === "Backspace" && d && !U && u.length && (x.preventDefault(), te(u[u.length - 1])));
  }
  const ce = f.length > 8 || h !== void 0 || Y.length > B.length;
  function te(x) {
    var P;
    H || (P = G.get(x)) != null && P.disabled || (M.has(x) ? g(u.filter((J) => J !== x)) : Z || g([...u, x]));
  }
  return /* @__PURE__ */ k(Q, { children: [
    /* @__PURE__ */ k(
      "div",
      {
        id: t,
        ref: A,
        role: "combobox",
        tabIndex: H ? -1 : 0,
        "aria-busy": l || void 0,
        "aria-invalid": s || void 0,
        "aria-describedby": a,
        "aria-label": e,
        "aria-disabled": H,
        "aria-expanded": X,
        "aria-controls": X ? y : void 0,
        "aria-activedescendant": V,
        className: E("air-select-trigger", o === "sm" && "air-select-trigger--sm", I),
        onClick: me,
        onKeyDown: (x) => {
          if (!(H || x.target !== x.currentTarget || x.nativeEvent.isComposing)) {
            if (X) return ve(x);
            ["Enter", " ", "ArrowDown", "ArrowUp"].includes(x.key) && (x.preventDefault(), me());
          }
        },
        children: [
          /* @__PURE__ */ k("div", { className: "air-multi-tags", children: [
            u.length === 0 ? /* @__PURE__ */ n("span", { className: "air-select-trigger__placeholder", children: w }) : re.map((x) => {
              const P = G.get(x);
              return /* @__PURE__ */ k("span", { ref: pe, className: "air-multi-tag", children: [
                /* @__PURE__ */ n("span", { children: b ? b(x, P) : (P == null ? void 0 : P.label) ?? String(x) }),
                d && /* @__PURE__ */ n(
                  "button",
                  {
                    type: "button",
                    className: "air-multi-tag__remove",
                    disabled: H || (P == null ? void 0 : P.disabled),
                    "aria-label": `移除 ${(P == null ? void 0 : P.label) ?? String(x)}`,
                    onClick: (J) => {
                      J.stopPropagation(), te(x);
                    },
                    children: /* @__PURE__ */ n(L, { name: "X", size: 12 })
                  }
                )
              ] }, String(x));
            }),
            re.length < u.length && /* @__PURE__ */ k("span", { ref: pe, className: "air-multi-tag", children: [
              "+",
              u.length - re.length
            ] })
          ] }),
          m && !H && u.some((x) => {
            var P;
            return !((P = G.get(x)) != null && P.disabled);
          }) && /* @__PURE__ */ n(
            "button",
            {
              type: "button",
              className: "air-multi-tag__remove",
              "aria-label": "清空全部",
              onClick: (x) => {
                x.stopPropagation(), g(u.filter((P) => {
                  var J;
                  return (J = G.get(P)) == null ? void 0 : J.disabled;
                }));
              },
              children: /* @__PURE__ */ n(L, { name: "X", size: 14 })
            }
          ),
          l ? /* @__PURE__ */ n(ue, { size: 14, label: "" }) : /* @__PURE__ */ n(L, { name: "ChevronDown", size: 15, className: "air-select-trigger__caret" })
        ]
      }
    ),
    /* @__PURE__ */ k(
      he,
      {
        open: X,
        anchor: A,
        id: y,
        activeId: V,
        label: e,
        multiple: !0,
        onDismiss: le,
        children: [
          r && /* @__PURE__ */ n("div", { className: "air-dropdown__search", children: /* @__PURE__ */ n(
            "input",
            {
              "aria-controls": y,
              "aria-activedescendant": V,
              "aria-label": "筛选" + e,
              value: U,
              placeholder: h !== void 0 ? `${S}（已选 ${u.length}/${h}）` : S,
              onChange: (x) => {
                j(x.target.value), O(0);
              },
              onKeyDown: ve
            }
          ) }),
          /* @__PURE__ */ n(Ke, { itemCount: B.length, children: B.length === 0 ? /* @__PURE__ */ n("div", { className: "air-dropdown__empty", children: D }) : B.map((x, P) => {
            const J = M.has(x.value), ge = ae(x);
            return /* @__PURE__ */ k(
              "button",
              {
                id: `${y}-${P}`,
                type: "button",
                role: "option",
                tabIndex: -1,
                "data-value": String(x.value),
                disabled: ge,
                "aria-selected": J,
                "data-active": P === C ? "true" : void 0,
                className: E(
                  "air-dropdown__option",
                  N === "below" && "air-dropdown__option--stacked",
                  J && "air-dropdown__option--selected"
                ),
                onMouseEnter: () => !ge && O(P),
                onClick: (be) => {
                  be.detail === 0 && !ge && te(x.value);
                },
                onMouseDown: (be) => {
                  be.button !== 0 || ge || (be.preventDefault(), te(x.value));
                },
                children: [
                  /* @__PURE__ */ k("span", { className: "air-dropdown__option-main", children: [
                    J && /* @__PURE__ */ n(L, { name: "Check", size: 14 }),
                    x.icon,
                    /* @__PURE__ */ n("span", { className: "air-dropdown__option-label", children: x.label })
                  ] }),
                  x.hint && /* @__PURE__ */ n("span", { className: "air-dropdown__option-hint", children: x.hint })
                ]
              },
              String(x.value)
            );
          }) }),
          ce && /* @__PURE__ */ k("div", { className: "air-dropdown__footer", children: [
            /* @__PURE__ */ n("span", { children: Y.length > B.length ? `显示前 ${B.length} / ${Y.length} 项` : `共 ${Y.length} 项` }),
            /* @__PURE__ */ n("span", { children: h !== void 0 ? `已选 ${u.length} / ${h}` : `已选 ${u.length} 项` })
          ] })
        ]
      }
    )
  ] });
}
const ye = /* @__PURE__ */ new WeakMap();
function Ar(e) {
  const { documentElement: t, body: a, defaultView: r } = e.ownerDocument, i = !!r && r.innerWidth > t.clientWidth, l = a.clientWidth;
  if (e.toggleAttribute("data-air-gutter", i), e.showModal(), !i || ye.has(t)) return;
  const s = a.clientWidth - l;
  if (s > 0) {
    ye.set(t, t.style.paddingInlineEnd);
    const o = parseFloat(r.getComputedStyle(t).paddingInlineEnd);
    t.style.paddingInlineEnd = `${o + s}px`;
  }
}
function ke(e) {
  const t = e.ownerDocument.documentElement, a = ye.get(t);
  a === void 0 || t.querySelector(".air-dialog:modal") || (t.style.paddingInlineEnd = a, ye.delete(t));
}
function Pe(e) {
  if (e.target !== e.currentTarget) return !1;
  const { left: t, top: a, right: r, bottom: i } = e.currentTarget.getBoundingClientRect();
  return e.clientX < t || e.clientX >= r || e.clientY < a || e.clientY >= i;
}
function we({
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
  closeOnBackdrop: f = !0,
  keepMounted: g = !0,
  className: w,
  children: S
}) {
  const D = ee(), h = z(null), v = z(!1), { present: p, leaving: N, content: b } = Se(
    e,
    h,
    /* @__PURE__ */ k(Q, { children: [
      (s !== void 0 || a !== void 0 || !u) && /* @__PURE__ */ k("div", { className: "air-dialog__header", children: [
        s ?? /* @__PURE__ */ k("div", { children: [
          a !== void 0 && /* @__PURE__ */ n("h3", { id: D, className: "air-dialog__title", children: a }),
          r !== void 0 && /* @__PURE__ */ n("p", { className: "air-dialog__desc", children: r })
        ] }),
        !u && /* @__PURE__ */ n(
          ie,
          {
            disabled: !m,
            label: "关闭弹窗",
            size: "sm",
            variant: "ghost",
            onClick: t,
            children: /* @__PURE__ */ n(L, { name: "X", size: 16 })
          }
        )
      ] }),
      /* @__PURE__ */ n("div", { className: "air-dialog__body", children: S }),
      i !== void 0 && /* @__PURE__ */ n("div", { className: "air-dialog__footer", children: i })
    ] })
  );
  return K(() => {
    const _ = h.current;
    return () => {
      _ && (_.open && _.close(), ke(_));
    };
  }, []), K(() => {
    var I;
    const _ = h.current;
    _ && (e ? _.open || (Ar(_), d && ((I = _.querySelector(d)) == null || I.focus())) : _.open && (_.close(), ke(_)));
  }, [e, d]), /* @__PURE__ */ n(
    "dialog",
    {
      ref: h,
      "aria-hidden": N || void 0,
      "data-air-leaving": N || void 0,
      inert: N || void 0,
      "aria-label": c,
      style: { width: o },
      "aria-labelledby": a && s === void 0 ? D : void 0,
      className: E(
        "air-dialog",
        l === "sm" && "air-dialog--sm",
        l === "lg" && "air-dialog--lg",
        w
      ),
      onClose: (_) => ke(_.currentTarget),
      onCancel: (_) => {
        _.target === _.currentTarget && (_.preventDefault(), e && m && t());
      },
      onPointerDownCapture: (_) => {
        v.current = f && _.button === 0 && Pe(_);
      },
      onClick: (_) => {
        f && v.current && Pe(_) && e && m && t();
      },
      children: (p || g) && b
    }
  );
}
function Er({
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
  return /* @__PURE__ */ k(
    we,
    {
      open: e,
      onClose: d,
      initialFocus: "[data-cancel]",
      dismissible: !o,
      title: t,
      size: "sm",
      footer: /* @__PURE__ */ k(Q, { children: [
        /* @__PURE__ */ n(oe, { "data-cancel": !0, variant: "secondary", onClick: d, disabled: o, children: l }),
        /* @__PURE__ */ n(oe, { variant: s ? "danger" : "primary", onClick: c, loading: o, children: i })
      ] }),
      children: [
        /* @__PURE__ */ n("div", { style: { fontSize: "var(--air-text-base)", color: "var(--air-muted)", lineHeight: 1.6 }, children: a }),
        r && r.length > 0 && /* @__PURE__ */ n("ul", { className: "air-confirm-details", children: r.map((m, u) => /* @__PURE__ */ n("li", { children: m }, u)) })
      ]
    }
  );
}
const Be = Fe(null), aa = ({ children: e }) => {
  const [t, a] = T(), r = z(void 0), i = ne((s) => {
    var o;
    (o = r.current) == null || o.call(r, s), r.current = void 0, a(void 0);
  }, []), l = ne(
    (s) => new Promise((o) => {
      var c;
      (c = r.current) == null || c.call(r, !1), r.current = o, a(s);
    }),
    []
  );
  return q(() => {
    const s = () => i(!1);
    return window.addEventListener("popstate", s), () => {
      var o;
      window.removeEventListener("popstate", s), (o = r.current) == null || o.call(r, !1);
    };
  }, [i]), /* @__PURE__ */ k(Be.Provider, { value: l, children: [
    e,
    /* @__PURE__ */ n(
      Er,
      {
        ...t ?? { title: null, message: null },
        open: !!t,
        onCancel: () => i(!1),
        onConfirm: () => i(!0)
      }
    )
  ] });
}, ia = () => {
  const e = Ie(Be);
  if (!e) throw new Error("useConfirm requires ConfirmProvider");
  return e;
};
function oa({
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
  const d = ee(), m = z(null), [u, f] = T(""), [g, w] = T(0), S = de(() => {
    if (!e) return [];
    if (a) return a(u, t);
    const v = u.trim().toLowerCase();
    return v ? t.filter(
      (p) => [p.label, p.group, p.hint, ...p.keywords ?? []].join(" ").toLowerCase().includes(v)
    ) : t;
  }, [e, t, u, a]), D = S[g] && !S[g].disabled ? g : S.findIndex((v) => !v.disabled);
  q(() => {
    e || (f(""), w(0));
  }, [e]), q(() => {
    var v, p;
    (p = (v = m.current) == null ? void 0 : v.querySelector('[data-active="true"]')) == null || p.scrollIntoView({ block: "nearest" });
  }, [D, S.length]);
  const h = (v) => {
    !v || v.disabled || (c(), v.action());
  };
  return /* @__PURE__ */ k(
    we,
    {
      open: e,
      ariaLabel: "快速命令面板",
      initialFocus: "input",
      onClose: c,
      hideCloseButton: !0,
      className: E("air-cmd-dialog", i),
      footer: o,
      children: [
        /* @__PURE__ */ k("div", { className: "air-cmd__bar", children: [
          /* @__PURE__ */ n(L, { name: "Search", size: 16, style: { color: "var(--air-subtle)", flex: "none" } }),
          /* @__PURE__ */ n(
            "input",
            {
              type: "search",
              "aria-label": l,
              "aria-controls": d,
              "aria-activedescendant": D < 0 ? void 0 : d + "-" + D,
              className: "air-cmd__input",
              placeholder: r,
              value: u,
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
          /* @__PURE__ */ n("kbd", { className: "air-kbd", children: "Esc" })
        ] }),
        /* @__PURE__ */ k(
          "div",
          {
            className: "air-cmd__list",
            id: d,
            ref: m,
            role: "listbox",
            "aria-label": "快捷指令列表",
            children: [
              !S.length && /* @__PURE__ */ n("div", { className: "air-dropdown__empty", children: s }),
              S.map((v, p) => {
                var N;
                return /* @__PURE__ */ k(kr, { children: [
                  v.group && v.group !== ((N = S[p - 1]) == null ? void 0 : N.group) && /* @__PURE__ */ n("div", { className: "air-cmd__group", children: v.group }),
                  /* @__PURE__ */ k(
                    "button",
                    {
                      type: "button",
                      id: d + "-" + p,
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
const Re = Fe(null), Lr = {
  info: { icon: /* @__PURE__ */ n(L, { name: "Info", size: 16 }), color: "var(--air-accent)" },
  success: { icon: /* @__PURE__ */ n(L, { name: "CheckCircle2", size: 16 }), color: "var(--air-success)" },
  warning: { icon: /* @__PURE__ */ n(L, { name: "AlertTriangle", size: 16 }), color: "var(--air-warning)" },
  danger: { icon: /* @__PURE__ */ n(L, { name: "AlertCircle", size: 16 }), color: "var(--air-danger)" }
};
let Tr = 1;
function sa({
  children: e,
  position: t = "top-center"
}) {
  const a = Oe(t === "bottom-right"), [r, i] = T([]), [l, s] = T(null), o = r.length > 0;
  K(() => {
    if (!o) return;
    const f = () => {
      var w;
      return s(
        ((w = document.activeElement) == null ? void 0 : w.closest("dialog[open]")) ?? Array.from(document.querySelectorAll("dialog[open]")).at(-1) ?? document.body
      );
    };
    f();
    const g = new MutationObserver(f);
    return g.observe(document.body, {
      subtree: !0,
      childList: !0,
      attributes: !0,
      attributeFilter: ["open"]
    }), () => g.disconnect();
  }, [o]);
  const c = z(/* @__PURE__ */ new Map()), d = ne((f) => {
    window.clearTimeout(c.current.get(f)), c.current.delete(f), i((g) => g.filter((w) => w.id !== f));
  }, []);
  K(() => {
    const f = c.current;
    return () => {
      f.forEach((g) => window.clearTimeout(g)), f.clear();
    };
  }, []), K(() => {
    for (const [f, g] of c.current)
      r.some((w) => w.id === f) || (window.clearTimeout(g), c.current.delete(f));
    for (const f of r) {
      if (c.current.has(f.id)) continue;
      const g = f.durationMs ?? (f.loading ? 0 : 3200);
      g > 0 && c.current.set(
        f.id,
        window.setTimeout(() => d(f.id), g)
      );
    }
  }, [r, d]);
  const m = ne((f) => {
    const g = Tr++, w = f.tone ?? "info";
    return i((S) => [...S.slice(-4), { ...f, id: g, tone: w }]), g;
  }, []), u = ne((f, g) => {
    (g.durationMs !== void 0 || g.loading !== void 0) && (window.clearTimeout(c.current.get(f)), c.current.delete(f)), i(
      (w) => w.map(
        (S) => S.id === f ? {
          ...S,
          ...g,
          id: f,
          title: g.title ?? S.title,
          tone: g.tone ?? S.tone
        } : S
      )
    );
  }, []);
  return /* @__PURE__ */ k(Re.Provider, { value: { push: m, update: u, dismiss: d }, children: [
    e,
    o && l && He(
      /* @__PURE__ */ n(
        "div",
        {
          ref: a,
          className: `air-toast-viewport air-toast-viewport--${t}`,
          "aria-live": "polite",
          "aria-atomic": "true",
          children: r.map((f) => {
            const g = Lr[f.tone];
            return /* @__PURE__ */ k("div", { ref: pe, className: "air-toast", role: "status", children: [
              /* @__PURE__ */ n("span", { style: { color: g.color, marginTop: 2, flex: "none" }, children: f.loading ? /* @__PURE__ */ n(ue, { size: 14, label: "" }) : g.icon }),
              /* @__PURE__ */ k("div", { style: { flex: 1, minWidth: 0 }, children: [
                /* @__PURE__ */ n("div", { className: "air-toast__title", children: f.title }),
                f.description && /* @__PURE__ */ n("div", { className: "air-toast__desc", children: f.description })
              ] }),
              /* @__PURE__ */ n(
                ie,
                {
                  label: "关闭通知",
                  size: "sm",
                  variant: "ghost",
                  onClick: () => d(f.id),
                  children: /* @__PURE__ */ n(L, { name: "X", size: 14 })
                }
              )
            ] }, f.id);
          })
        }
      ),
      l
    )
  ] });
}
function la() {
  const e = Ie(Re);
  if (!e)
    throw new Error("useToast must be used inside <ToastProvider>");
  return e;
}
const Mr = {
  info: /* @__PURE__ */ n(L, { name: "Info", size: 16 }),
  success: /* @__PURE__ */ n(L, { name: "CheckCircle2", size: 16 }),
  warning: /* @__PURE__ */ n(L, { name: "AlertTriangle", size: 16 }),
  danger: /* @__PURE__ */ n(L, { name: "AlertCircle", size: 16 })
};
function ca({
  tone: e = "info",
  title: t,
  children: a,
  action: r,
  onDismiss: i,
  className: l
}) {
  return /* @__PURE__ */ k("div", { className: E("air-banner", `air-banner--${e}`, l), role: "status", children: [
    /* @__PURE__ */ k("div", { className: "air-banner__main", children: [
      /* @__PURE__ */ n("span", { className: "air-banner__icon", "aria-hidden": "true", children: Mr[e] }),
      /* @__PURE__ */ k("div", { children: [
        t !== void 0 && /* @__PURE__ */ n("div", { className: "air-banner__title", children: t }),
        /* @__PURE__ */ n("div", { children: a })
      ] })
    ] }),
    /* @__PURE__ */ k("div", { style: { display: "flex", alignItems: "center", gap: 6, flex: "none" }, children: [
      r,
      i && /* @__PURE__ */ n(ie, { label: "关闭提示", size: "sm", variant: "ghost", onClick: i, children: /* @__PURE__ */ n(L, { name: "X", size: 14 }) })
    ] })
  ] });
}
function zr({
  open: e,
  keepMounted: t,
  children: a
}) {
  const r = z(null), { present: i, content: l } = Se(e, r, a);
  return !t && !i ? null : /* @__PURE__ */ n("div", { ref: r, className: "air-fold", "data-open": e, hidden: !i, inert: !e, children: /* @__PURE__ */ n("div", { children: /* @__PURE__ */ n("div", { className: "air-accordion__content", children: l }) }) });
}
function Pr({
  items: e,
  openIds: t,
  onOpenChange: a,
  keepMounted: r,
  defaultOpenIds: i = [],
  multiple: l = !0,
  className: s
}) {
  const [o, c] = T(i), d = t ?? o, m = (u) => {
    const f = d.includes(u) ? d.filter((g) => g !== u) : l ? [...d, u] : [u];
    t === void 0 && c(f), a == null || a(f);
  };
  return /* @__PURE__ */ n("div", { className: E("air-accordion", s), children: e.map((u) => {
    const f = d.includes(u.id);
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
              onClick: () => m(u.id),
              children: [
                /* @__PURE__ */ n("span", { children: u.title }),
                /* @__PURE__ */ n(L, { name: "ChevronDown", size: 16, className: "air-accordion__chevron" })
              ]
            }
          ),
          /* @__PURE__ */ n(zr, { open: f, keepMounted: r, children: u.content })
        ]
      },
      u.id
    );
  }) });
}
function da({ icon: e, title: t, description: a, action: r, className: i }) {
  return /* @__PURE__ */ k("div", { className: E("air-empty", i), children: [
    e && /* @__PURE__ */ n("div", { className: "air-empty__icon", children: e }),
    /* @__PURE__ */ n("h4", { className: "air-empty__title", children: t }),
    a && /* @__PURE__ */ n("p", { className: "air-empty__desc", children: a }),
    r && /* @__PURE__ */ n("div", { style: { marginTop: 8 }, children: r })
  ] });
}
function ua({ mode: e, onChange: t, size: a = "sm" }) {
  return /* @__PURE__ */ n(
    Sr,
    {
      ariaLabel: "外观模式",
      size: a,
      value: e,
      onChange: t,
      options: [
        { value: "light", label: "浅色", icon: /* @__PURE__ */ n(L, { name: "Sun", size: 13 }) },
        { value: "dark", label: "深色", icon: /* @__PURE__ */ n(L, { name: "Moon", size: 13 }) },
        { value: "system", label: "系统", icon: /* @__PURE__ */ n(L, { name: "Monitor", size: 13 }) }
      ]
    }
  );
}
const fa = ({ shortcut: e, ...t }) => {
  const a = z(null);
  q(() => {
    if (!e) return;
    function i(l) {
      var o;
      if (l.key !== e || l.isComposing || l.defaultPrevented || l.metaKey || l.ctrlKey || l.altKey || l.target instanceof Element && l.target.closest("input,textarea,select,[contenteditable=true]"))
        return;
      const s = (o = a.current) == null ? void 0 : o.querySelector("input");
      !s || s.disabled || !s.getClientRects().length || document.querySelector("dialog[open]") && !s.closest("dialog[open]") || (l.preventDefault(), s.focus());
    }
    return document.addEventListener("keydown", i), () => document.removeEventListener("keydown", i);
  }, [e]);
  const r = /* @__PURE__ */ n(
    De,
    {
      type: "search",
      leftSlot: /* @__PURE__ */ n(L, { name: "Search", size: 15 }),
      rightSlot: e && /* @__PURE__ */ n("kbd", { className: "air-kbd", children: e }),
      ...t
    }
  );
  return e ? /* @__PURE__ */ n("div", { ref: a, children: r }) : r;
}, ha = ({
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
  const m = ee(), u = z(null), [f, g] = T(null), w = f !== null && !o && !c;
  q(() => {
    (o || c) && _();
  }, [o, c]);
  const S = t.find((y) => y.value === e), D = w ? Le(t, f, s).slice(0, i) : [], { active: h, setActive: v, move: p } = Ee(D, (y) => !!y.disabled), N = D[h] ? m + "-" + h : void 0;
  function b() {
    w || o || c || (g(r && S ? "" : e), v(-1));
  }
  function _() {
    g(null), v(-1);
  }
  function I(y) {
    !y || y.disabled || (a(y.value), _());
  }
  return /* @__PURE__ */ k(Q, { children: [
    /* @__PURE__ */ n(
      De,
      {
        ...d,
        ref: u,
        role: "combobox",
        autoComplete: "off",
        "aria-autocomplete": "list",
        disabled: o,
        readOnly: c,
        "aria-expanded": w,
        "aria-controls": w ? m : void 0,
        "aria-activedescendant": N,
        value: w ? f : (S == null ? void 0 : S.label) ?? e,
        placeholder: w && S ? S.label : d.placeholder,
        onFocus: (y) => {
          var A;
          (A = d.onFocus) == null || A.call(d, y), b();
        },
        onClick: (y) => {
          var A;
          (A = d.onClick) == null || A.call(d, y), b();
        },
        onClear: () => {
          var y, A;
          (y = d.onClear) == null || y.call(d), a(""), g(""), v(-1), (A = u.current) == null || A.focus();
        },
        onChange: (y) => {
          const A = y.target.value;
          g(A), v(0), r || a(A);
        },
        onKeyDown: (y) => {
          var A;
          (A = d.onKeyDown) == null || A.call(d, y), !(y.defaultPrevented || y.nativeEvent.isComposing) && (y.key === "Escape" && w && (y.preventDefault(), y.stopPropagation(), _()), y.key === "Enter" && w && (y.preventDefault(), I(h < 0 ? D.find((F) => !F.disabled) : D[h])), (y.key === "ArrowDown" || y.key === "ArrowUp") && (y.preventDefault(), b(), w ? p(y.key) : v(0)));
        }
      }
    ),
    /* @__PURE__ */ n(
      he,
      {
        open: w,
        anchor: u,
        id: m,
        activeId: N,
        label: d["aria-label"] ?? d.placeholder ?? "建议",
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
                y.hint && /* @__PURE__ */ n("small", { children: y.hint })
              ]
            },
            y.value
          )),
          !D.length && /* @__PURE__ */ n("div", { className: "air-dropdown__empty", children: l })
        ] })
      }
    )
  ] });
}, ma = ({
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
  const [f, g] = T(null), w = (h) => {
    const v = Math.max(0, Math.min(100, l ?? 12));
    return Math.max(a ?? -1 / 0, Math.min(r ?? 1 / 0, Number(h.toFixed(v))));
  };
  function S(h) {
    if (d || m) return;
    const v = f && Number.isFinite(Number(f)) ? Number(f) : e ?? 0;
    g(null), t(w(v + h * i));
  }
  const D = (h, v) => /* @__PURE__ */ n(
    "button",
    {
      className: "air-inline-action",
      type: "button",
      disabled: d || m || v !== void 0 && e === v && f === null,
      "aria-label": h > 0 ? "增加" : "减少",
      onMouseDown: (p) => p.preventDefault(),
      onClick: () => S(h),
      children: h > 0 ? "+" : "−"
    }
  );
  return /* @__PURE__ */ n(
    De,
    {
      ...u,
      type: "number",
      value: f ?? e ?? "",
      onClear: c && (() => {
        g(null), c();
      }),
      min: a,
      max: r,
      step: i,
      disabled: d,
      readOnly: m,
      leftSlot: o ? D(-1, a) : u.leftSlot,
      rightSlot: o ? D(1, r) : u.rightSlot,
      onChange: (h) => {
        const v = h.target.valueAsNumber;
        g(h.target.value), Number.isFinite(v) && w(v) === v && t(v);
      },
      onBlur: (h) => {
        var v;
        if (f !== null && !d && !m) {
          const p = f === "" ? s ? null : e : w(Number(f));
          p !== e && (p === null || Number.isFinite(p)) && t(p);
        }
        g(null), (v = u.onBlur) == null || v.call(u, h);
      },
      onKeyDown: (h) => {
        var v;
        (v = u.onKeyDown) == null || v.call(u, h), !(h.defaultPrevented || h.nativeEvent.isComposing) && (h.key === "Enter" && (h.preventDefault(), h.currentTarget.blur()), (h.key === "ArrowUp" || h.key === "ArrowDown") && (h.preventDefault(), S(h.key === "ArrowUp" ? 1 : -1)));
      }
    }
  );
}, va = ({
  className: e,
  ...t
}) => /* @__PURE__ */ n("input", { ...t, className: E("air-slider", e), type: "range" }), Ir = ({ label: e, card: t, size: a, className: r, ...i }) => /* @__PURE__ */ k("label", { className: E("air-radio", a === "sm" && "air-radio--sm", t && "air-radio--card", r), children: [
  /* @__PURE__ */ n("input", { ...i, type: "radio", size: typeof a == "number" ? a : void 0 }),
  e
] });
function ga({
  label: e,
  name: t,
  value: a,
  options: r,
  onChange: i,
  disabled: l,
  card: s,
  size: o
}) {
  const c = ee();
  return /* @__PURE__ */ n("div", { className: "air-space", role: "radiogroup", "aria-label": e, children: r.map((d) => /* @__PURE__ */ n(
    Ir,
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
const ba = ({ id: e, className: t, width: a = 320, ...r }) => {
  const i = ee();
  return /* @__PURE__ */ n(
    he,
    {
      role: "dialog",
      width: a,
      id: e ?? i,
      className: E("air-popover", t),
      ...r
    }
  );
}, pa = ({ content: e, children: t }) => {
  const a = ee(), r = z(null), [i, l] = T(!1), [s, o] = T(null), c = i || !!s;
  return K(() => {
    if (!s) return;
    const d = s.getAttribute("aria-describedby");
    return s.setAttribute("aria-describedby", [d, a].filter(Boolean).join(" ")), () => {
      var u;
      const m = (u = s.getAttribute("aria-describedby")) == null ? void 0 : u.split(/\s+/).filter((f) => f !== a).join(" ");
      m ? s.setAttribute("aria-describedby", m) : s.removeAttribute("aria-describedby");
    };
  }, [a, s]), /* @__PURE__ */ k(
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
          he,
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
}, ya = ({
  items: e,
  children: t,
  label: a,
  ...r
}) => {
  const i = ee(), l = z(null), [s, o] = T(!1), c = r.disabled || r.loading, d = s && !c;
  return _e(r.ref, () => l.current, []), q(() => {
    c && o(!1);
  }, [c]), /* @__PURE__ */ k(Q, { children: [
    /* @__PURE__ */ n(
      oe,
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
      he,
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
              var w;
              const u = [
                ...m.currentTarget.querySelectorAll("button:enabled")
              ], f = u.indexOf(m.target);
              if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(m.key)) return;
              m.preventDefault();
              const g = m.key === "Home" ? 0 : m.key === "End" ? u.length - 1 : (f + (m.key === "ArrowDown" ? 1 : -1) + u.length) % u.length;
              (w = u[g]) == null || w.focus();
            },
            children: e.map((m, u) => {
              var f;
              return /* @__PURE__ */ k("div", { children: [
                m.group && m.group !== ((f = e[u - 1]) == null ? void 0 : f.group) && /* @__PURE__ */ n("small", { children: m.group }),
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
}, wa = ({
  className: e,
  side: t = "right",
  ...a
}) => /* @__PURE__ */ n(we, { ...a, className: E("air-drawer", "air-drawer--" + t, e) }), ka = ({
  className: e,
  label: t,
  ...a
}) => {
  const r = Number(a.max) > 0 ? Number(a.max) : 1, i = Math.min(1, Math.max(0, Number(a.value) / r || 0)), l = /* @__PURE__ */ n(
    "progress",
    {
      ...a,
      className: E("air-progress", e),
      style: { "--air-progress-value": i * 100 + "%", ...a.style }
    }
  );
  return t ? /* @__PURE__ */ k("label", { className: "air-progress-label", children: [
    t,
    l
  ] }) : l;
}, Na = ({
  children: e,
  selected: t,
  onSelect: a,
  onRemove: r,
  disabled: i,
  removeLabel: l
}) => /* @__PURE__ */ k(
  "span",
  {
    ref: r ? pe : void 0,
    className: E(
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
          children: /* @__PURE__ */ n(L, { name: "X", size: 12 })
        }
      )
    ]
  }
), _a = ({
  items: e,
  columns: t = 1
}) => /* @__PURE__ */ n(
  "dl",
  {
    className: "air-descriptions",
    style: { gridTemplateColumns: "repeat(" + t + ", minmax(0,1fr))" },
    children: e.map((a, r) => /* @__PURE__ */ k("div", { children: [
      /* @__PURE__ */ n("dt", { children: a.label }),
      /* @__PURE__ */ n("dd", { children: a.value })
    ] }, r))
  }
), Ca = ({
  title: e,
  children: t,
  open: a,
  defaultOpen: r = !1,
  onOpenChange: i,
  keepMounted: l = !0
}) => {
  const [s, o] = T(r);
  return /* @__PURE__ */ n(
    Pr,
    {
      keepMounted: l,
      items: [{ id: "panel", title: e, content: t }],
      openIds: a ?? s ? ["panel"] : [],
      onOpenChange: (c) => {
        o(!!c.length), i == null || i(!!c.length);
      }
    }
  );
}, Da = ({ children: e, className: t, ...a }) => /* @__PURE__ */ n("kbd", { ...a, className: E("air-kbd", t), children: e }), Sa = ({
  className: e,
  loading: t = !0,
  children: a,
  ...r
}) => t ? /* @__PURE__ */ n("div", { "aria-hidden": "true", ...r, className: E("air-skeleton", e) }) : /* @__PURE__ */ n("div", { className: "air-reveal", children: a }), xa = ({ items: e, current: t }) => /* @__PURE__ */ n("ol", { className: "air-steps", children: e.map((a, r) => /* @__PURE__ */ n("li", { "aria-current": r === t ? "step" : void 0, "data-done": r < t, children: a }, r)) });
function Aa({
  compact: e,
  sticky: t,
  loading: a,
  className: r,
  children: i,
  ...l
}) {
  const s = E(
    "air-table",
    e && "air-table--compact",
    t && "air-table--sticky",
    r
  );
  return l.rows === void 0 ? /* @__PURE__ */ k("div", { className: "air-table-wrap", "aria-busy": a, children: [
    a && /* @__PURE__ */ n("div", { className: "air-table-state", children: /* @__PURE__ */ n(ue, { size: 20 }) }),
    /* @__PURE__ */ n("table", { ...l, className: s, children: i })
  ] }) : /* @__PURE__ */ n(Fr, { ...l, loading: a, className: s });
}
function Fr({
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
  var I;
  const [m, u] = T(null), [f, g] = T([]), w = r === void 0 ? m : r, S = (I = t.find((y) => y.key === (w == null ? void 0 : w.key))) == null ? void 0 : I.compare, D = w && S ? [...e].sort((y, A) => S(y, A) * (w.direction === "asc" ? 1 : -1)) : e, h = new Set(l ?? f), v = D.map(a), p = v.filter((y) => h.has(y)), N = v.length > 0 && v.length === p.length;
  function b(y) {
    const A = (w == null ? void 0 : w.key) !== y ? { key: y, direction: "asc" } : w.direction === "asc" ? { key: y, direction: "desc" } : null;
    r === void 0 && u(A), i == null || i(A);
  }
  function _(y) {
    l === void 0 && g(y), s == null || s(y);
  }
  return /* @__PURE__ */ n("div", { className: "air-table-wrap", children: /* @__PURE__ */ k("table", { ...d, "aria-busy": o, children: [
    /* @__PURE__ */ n("thead", { children: /* @__PURE__ */ k("tr", { children: [
      s && /* @__PURE__ */ n("th", { scope: "col", children: /* @__PURE__ */ n(
        ze,
        {
          "aria-label": "全选当前行",
          checked: N,
          indeterminate: !N && p.length > 0,
          disabled: o || !v.length,
          onChange: (y) => _(y ? v : [])
        }
      ) }),
      t.map((y) => {
        const A = (w == null ? void 0 : w.key) === y.key ? w.direction : void 0, F = A === "asc" ? "ArrowUp" : A === "desc" ? "ArrowDown" : "ArrowUpDown";
        return /* @__PURE__ */ n(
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
                onClick: () => b(y.key),
                children: [
                  y.title,
                  /* @__PURE__ */ n(L, { name: F, size: 14 })
                ]
              }
            ) : y.title
          },
          y.key
        );
      })
    ] }) }),
    /* @__PURE__ */ n("tbody", { children: o || !D.length ? /* @__PURE__ */ n("tr", { children: /* @__PURE__ */ n(
      "td",
      {
        className: "air-table-state",
        colSpan: t.length + +!!s,
        children: o ? /* @__PURE__ */ n(ue, { size: 20 }) : /* @__PURE__ */ n("span", { role: "status", children: c })
      }
    ) }) : D.map((y, A) => /* @__PURE__ */ k("tr", { "data-selected": h.has(v[A]) || void 0, children: [
      s && /* @__PURE__ */ n("td", { children: /* @__PURE__ */ n(
        ze,
        {
          "aria-label": "选择第" + (A + 1) + "行",
          checked: h.has(v[A]),
          onChange: (F) => _(F ? [...p, v[A]] : p.filter(($) => $ !== v[A]))
        }
      ) }),
      t.map((F) => /* @__PURE__ */ n("td", { children: F.render(y) }, F.key))
    ] }, v[A])) })
  ] }) });
}
const Hr = () => {
  const [e, t] = T(!1), a = z(void 0);
  return q(() => () => window.clearTimeout(a.current), []), { copied: e, copy: async (i) => {
    try {
      return await navigator.clipboard.writeText(i), t(!0), window.clearTimeout(a.current), a.current = window.setTimeout(() => t(!1), 2e3), !0;
    } catch {
      return t(!1), !1;
    }
  } };
}, Ea = ({
  text: e,
  onResult: t,
  children: a = "复制",
  onClick: r,
  leftIcon: i = /* @__PURE__ */ n(L, { name: "Copy", size: 14 }),
  ...l
}) => {
  const { copied: s, copy: o } = Hr(), [c, d] = T(!1);
  return /* @__PURE__ */ n(
    oe,
    {
      ...l,
      leftIcon: s ? /* @__PURE__ */ n(L, { name: "Check", size: 14 }) : i,
      onClick: async (m) => {
        if (r == null || r(m), m.defaultPrevented) return;
        const u = await o(e);
        d(!u), t == null || t(u);
      },
      children: s ? "已复制" : c ? "复制失败，请重试" : a
    }
  );
}, La = ({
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
  const d = z(null), [m, u] = T(!1), [f, g] = T(""), w = {
    type: "文件类型不符合要求",
    size: "文件超过大小限制",
    count: "文件数量超过限制"
  };
  function S(D) {
    if (!(D != null && D.length) || i) return;
    const h = Array.from(D), v = e == null ? void 0 : e.toLowerCase().split(",").map((b) => b.trim()).filter(Boolean), p = r ? t : 1, N = [];
    for (const b of h)
      p !== void 0 && h.length > p ? N.push({ file: b, reason: "count" }) : a !== void 0 && b.size > a ? N.push({ file: b, reason: "size" }) : v != null && v.length && !v.some(
        (_) => _.startsWith(".") ? b.name.toLowerCase().endsWith(_) : _.endsWith("/*") ? b.type.toLowerCase().startsWith(_.slice(0, -1)) : b.type.toLowerCase() === _
      ) && N.push({ file: b, reason: "type" });
    if (N.length) {
      g(w[N[0].reason]), o == null || o(
        N.map(({ file: b }) => b),
        N
      );
      return;
    }
    g(""), s(h);
  }
  return /* @__PURE__ */ k(
    "span",
    {
      className: E("air-file", c && "air-file--drop", m && "air-file--over"),
      onDragOver: (D) => {
        c && (D.preventDefault(), u(!i));
      },
      onDragLeave: () => u(!1),
      onDrop: (D) => {
        c && (D.preventDefault(), u(!1), S(D.dataTransfer.files));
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
            onChange: (D) => {
              const h = D.target.files;
              S(h), D.target.value = "";
            }
          }
        ),
        /* @__PURE__ */ n(oe, { size: "sm", disabled: i, onClick: () => {
          var D;
          return (D = d.current) == null ? void 0 : D.click();
        }, children: l }),
        f && !o && /* @__PURE__ */ n("small", { role: "alert", children: f })
      ]
    }
  );
}, Ur = ({
  fallback: e = "图片加载失败",
  placeholder: t,
  className: a,
  src: r,
  onLoad: i,
  onError: l,
  ...s
}) => {
  const [o, c] = T();
  return o && o.src === r && o.failed ? /* @__PURE__ */ n("span", { role: "status", children: e }) : /* @__PURE__ */ k(Q, { children: [
    (!o || o.src !== r) && t,
    /* @__PURE__ */ n(
      "img",
      {
        ...s,
        src: r,
        className: E(o && o.src === r && "air-image-ready", a),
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
function Or({ src: e, alt: t, direction: a }) {
  const [r, i] = T({}), l = r.current !== e, s = l ? r.current : r.previous;
  return /* @__PURE__ */ k(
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
          Ur,
          {
            src: e,
            alt: t,
            placeholder: /* @__PURE__ */ n("span", { className: "air-preview-loading", children: /* @__PURE__ */ n(ue, { label: "图片加载中", size: 20 }) }),
            onLoad: (o) => {
              const c = xe(o.currentTarget) > 0;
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
const Ta = ({
  images: e,
  index: t,
  onChange: a,
  onClose: r,
  alt: i = "图片预览"
}) => {
  const [l, s] = T(1);
  function o(c) {
    s(c), a((t + c + e.length) % e.length);
  }
  return /* @__PURE__ */ n(
    we,
    {
      open: !!e[t],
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
          onKeyDown: (c) => {
            c.key === "ArrowLeft" && o(-1), c.key === "ArrowRight" && o(1);
          },
          children: [
            e.length > 1 && /* @__PURE__ */ n(ie, { label: "上一张", onClick: () => o(-1), children: /* @__PURE__ */ n(L, { name: "ChevronLeft" }) }),
            /* @__PURE__ */ n(Or, { src: e[t], direction: l, alt: i + " " + (t + 1) }),
            e.length > 1 && /* @__PURE__ */ n(ie, { label: "下一张", onClick: () => o(1), children: /* @__PURE__ */ n(L, { name: "ChevronRight" }) })
          ]
        }
      )
    }
  );
}, $r = ({ className: e, ...t }) => /* @__PURE__ */ n("div", { role: "group", ...t, className: E("air-button-group", e) });
function Ma({
  label: e,
  options: t,
  values: a,
  multiple: r,
  onChange: i
}) {
  return /* @__PURE__ */ n($r, { "aria-label": e, children: t.map((l) => {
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
const za = ({ className: e, ...t }) => /* @__PURE__ */ n("div", { ...t, className: E("air-shell", e) }), Pa = ({ className: e, size: t, ...a }) => /* @__PURE__ */ n("aside", { ...a, className: E("air-sidebar", t === "sm" && "air-sidebar--sm", e) }), Ia = ({ className: e, ...t }) => /* @__PURE__ */ n("header", { ...t, className: E("air-sidebar-header", e) }), Fa = ({ className: e, ...t }) => /* @__PURE__ */ n("footer", { ...t, className: E("air-sidebar-footer", e) }), Ha = ({
  className: e,
  label: t,
  children: a,
  ...r
}) => {
  const i = Ae(".air-nav-item[aria-current]");
  return /* @__PURE__ */ k("nav", { ...r, className: E("air-nav", e), "aria-label": t, children: [
    /* @__PURE__ */ n("span", { className: "air-indicator", ref: i, "aria-hidden": "true" }),
    /* @__PURE__ */ n("small", { children: t }),
    a
  ] });
}, Ua = ({
  active: e,
  icon: t,
  badge: a,
  children: r,
  className: i,
  ...l
}) => /* @__PURE__ */ k(
  "button",
  {
    type: "button",
    ...l,
    className: E("air-nav-item", i),
    "aria-current": e ? "page" : void 0,
    children: [
      t,
      r,
      a != null && /* @__PURE__ */ n("span", { className: "air-nav-item__badge", children: a })
    ]
  }
), Oa = ({ className: e, ...t }) => /* @__PURE__ */ n("main", { ...t, className: E("air-main", e) }), Kr = ({ className: e, ...t }) => /* @__PURE__ */ n("header", { ...t, className: E("air-page-header", e) }), $a = ({ className: e, ...t }) => /* @__PURE__ */ n("div", { ...t, className: E("air-page-content", e) }), Ka = ({ className: e, ...t }) => /* @__PURE__ */ n("div", { ...t, className: E("air-space", e) }), Ba = ({ className: e, ...t }) => /* @__PURE__ */ n("div", { ...t, className: E("air-stack", e) }), Ra = ({ className: e, ...t }) => /* @__PURE__ */ n("div", { role: "group", ...t, className: E("air-toolbar", e) }), qa = ({
  className: e,
  heading: t,
  actions: a,
  children: r,
  ...i
}) => /* @__PURE__ */ k("section", { ...i, className: E("air-section", e), children: [
  (t || a) && /* @__PURE__ */ k(Kr, { children: [
    /* @__PURE__ */ n("strong", { children: t }),
    a
  ] }),
  r
] }), Ga = ({ children: e }) => /* @__PURE__ */ n("div", { role: "separator", className: "air-divider", children: e });
function Wa({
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
  const d = Oe(), [m, u] = T(), [f, g] = T(), w = !l && e.length > 1, S = !o && w, D = c === "sm", h = D ? "xs" : "sm";
  function v() {
    g(void 0), u(void 0);
  }
  function p(N, b) {
    if (l || N === b || b < 0 || b >= e.length) return;
    const _ = [...e];
    _.splice(b, 0, ..._.splice(N, 1)), r(_);
  }
  return /* @__PURE__ */ n("ol", { ref: d, className: D ? "air-reorder air-reorder--sm" : "air-reorder", "aria-label": i, children: e.map((N, b) => /* @__PURE__ */ k(
    "li",
    {
      "data-drag": m === b,
      "data-drop": m !== void 0 && f === b && m !== b ? m < b ? "after" : "before" : void 0,
      onDragOver: (_) => {
        m === void 0 || l || (_.preventDefault(), g(b));
      },
      onDragLeave: (_) => {
        !_.currentTarget.contains(_.relatedTarget) && f === b && g(void 0);
      },
      onDrop: (_) => {
        m !== void 0 && (_.preventDefault(), p(m, b), v());
      },
      children: [
        /* @__PURE__ */ n(
          "span",
          {
            draggable: w,
            className: "air-grip",
            "aria-hidden": !S,
            role: S ? "group" : void 0,
            tabIndex: S ? 0 : void 0,
            "aria-label": S ? `第${b + 1}项，按上下方向键排序` : void 0,
            onKeyDown: (_) => {
              !S || _.key !== "ArrowUp" && _.key !== "ArrowDown" || (_.preventDefault(), p(b, b + (_.key === "ArrowUp" ? -1 : 1)));
            },
            onDragStart: (_) => {
              _.dataTransfer.setData("text/plain", String(b)), u(b);
            },
            onDragEnd: v,
            children: /* @__PURE__ */ n(L, { name: "GripVertical", size: 15 })
          }
        ),
        /* @__PURE__ */ n("div", { children: a(N, b) }),
        o && /* @__PURE__ */ k(Q, { children: [
          /* @__PURE__ */ n(
            ie,
            {
              size: h,
              label: "上移第" + (b + 1) + "项",
              disabled: l || !b,
              onClick: () => p(b, b - 1),
              children: /* @__PURE__ */ n(L, { name: "ArrowUp", size: 14 })
            }
          ),
          /* @__PURE__ */ n(
            ie,
            {
              size: h,
              label: "下移第" + (b + 1) + "项",
              disabled: l || b === e.length - 1,
              onClick: () => p(b, b + 1),
              children: /* @__PURE__ */ n(L, { name: "ArrowDown", size: 14 })
            }
          )
        ] }),
        s && /* @__PURE__ */ n(
          ie,
          {
            size: h,
            variant: D ? "danger-ghost" : "ghost",
            label: "移除第" + (b + 1) + "项",
            disabled: l,
            onClick: () => r(e.filter((_, I) => I !== b)),
            children: /* @__PURE__ */ n(L, { name: "X", size: 14 })
          }
        )
      ]
    },
    t(N)
  )) });
}
const Xa = ({
  root: e,
  hasMore: t,
  loading: a,
  onLoadMore: r,
  count: i,
  children: l,
  label: s = "显示更多",
  rootMargin: o = "160px"
}) => {
  const c = z(null), d = z(r);
  return K(() => {
    d.current = r;
  }), q(() => {
    if (!t || a || !c.current || typeof IntersectionObserver > "u")
      return;
    const m = new IntersectionObserver(
      (u) => {
        u.some((f) => f.isIntersecting) && (m.disconnect(), d.current());
      },
      { root: e == null ? void 0 : e.current, rootMargin: o }
    );
    return m.observe(c.current), () => m.disconnect();
  }, [e, o, t, a, i]), /* @__PURE__ */ k(Q, { children: [
    l,
    t && /* @__PURE__ */ n("div", { ref: c, className: "air-more", children: /* @__PURE__ */ n(oe, { size: "sm", loading: a, onClick: r, children: s }) })
  ] });
};
function Ne(e, t) {
  let a = 0, r = e.length - 1;
  for (; a < r; ) {
    const i = a + r + 1 >>> 1;
    e[i] <= t ? a = i : r = i - 1;
  }
  return a;
}
function Va({
  items: e,
  itemKey: t,
  renderItem: a,
  height: r,
  estimate: i = 44,
  overscan: l = 3,
  scrollToIndex: s,
  label: o
}) {
  const c = z(null), [d, m] = T(0), [u, f] = T(/* @__PURE__ */ new Map()), g = de(() => e.map(t), [e, t]), w = de(() => {
    const v = [0];
    for (const p of g)
      v.push(v[v.length - 1] + (u.get(p) ?? i));
    return v;
  }, [g, u, i]), S = Math.max(0, Ne(w, d) - l), D = Math.min(e.length, Ne(w, d + r) + 1 + l), h = z({ offsets: w, keys: g, index: void 0 });
  return K(() => {
    const v = c.current;
    if (!v) return;
    const p = h.current, N = s !== void 0 && g[s] !== void 0 ? s : void 0;
    if (N !== void 0 && N !== p.index)
      v.scrollTop = w[N];
    else if (p.offsets !== w) {
      const b = Ne(p.offsets, v.scrollTop);
      g[b] !== void 0 && g[b] === p.keys[b] && (v.scrollTop += w[b] - p.offsets[b]);
    }
    h.current = { offsets: w, keys: g, index: N }, m(v.scrollTop);
  }, [s, w, g]), K(() => {
    const v = c.current;
    if (!v) return;
    const p = new ResizeObserver((N) => {
      f((b) => {
        let _ = b;
        for (const I of N) {
          const y = g[Number(I.target.dataset.index)], A = I.target.getBoundingClientRect().height;
          A > 0 && A !== b.get(y) && (_ === b && (_ = new Map(b)), _.set(y, A));
        }
        return _;
      });
    });
    return v.querySelectorAll(":scope > div > [data-index]").forEach((N) => p.observe(N)), () => p.disconnect();
  }, [g, S, D]), /* @__PURE__ */ n(
    "div",
    {
      role: "list",
      className: "air-virtual-list",
      "aria-label": o,
      ref: c,
      style: { height: r, overflow: "auto", overflowAnchor: "none" },
      onScroll: (v) => m(v.currentTarget.scrollTop),
      children: /* @__PURE__ */ n("div", { style: { height: w[e.length], position: "relative" }, children: e.slice(S, D).map((v, p) => {
        const N = S + p;
        return /* @__PURE__ */ n(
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
          g[N]
        );
      }) })
    }
  );
}
const ja = ({ items: e, ariaLabel: t, className: a, style: r }) => {
  const i = e.some(
    ({ label: l }) => l != null && typeof l != "boolean" && l !== ""
  );
  return /* @__PURE__ */ n(
    "ol",
    {
      className: E("air-timeline", a),
      style: r,
      "aria-label": t,
      role: "list",
      children: e.map(({ id: l, label: s, marker: o, content: c }) => /* @__PURE__ */ k("li", { className: "air-timeline__item", children: [
        i && /* @__PURE__ */ n("div", { className: "air-timeline__label", children: s }),
        /* @__PURE__ */ n("div", { className: "air-timeline__rail", "aria-hidden": "true", children: /* @__PURE__ */ n("span", { className: "air-timeline__marker", children: o ?? /* @__PURE__ */ n("span", { className: "air-timeline__dot" }) }) }),
        /* @__PURE__ */ n("div", { className: "air-timeline__content", children: c })
      ] }, l))
    }
  );
}, Qa = ({ text: e, query: t, className: a }) => {
  const r = typeof t == "string" ? [t] : t, i = [...new Set(r)].filter((c) => c.trim() && c.length <= e.length);
  if (!i.length) return e;
  const l = i.sort((c, d) => d.length - c.length).map((c) => c.replace(/[.*+?^$(){}|[\]\\]/g, "\\$&")).join("|"), s = e.split(new RegExp("(" + l + ")", "iu")), o = E("air-highlight-text", a);
  return /* @__PURE__ */ n(Q, { children: s.map(
    (c, d) => d % 2 ? /* @__PURE__ */ n("mark", { className: o, children: c }, d) : c
  ) });
};
export {
  Pr as Accordion,
  za as AppShell,
  ha as AutoComplete,
  jr as Badge,
  oe as Button,
  $r as ButtonGroup,
  Qr as Card,
  ze as Checkbox,
  Ca as Collapse,
  oa as CommandPalette,
  Er as ConfirmDialog,
  aa as ConfirmProvider,
  Ea as CopyButton,
  _a as Descriptions,
  we as Dialog,
  Ga as Divider,
  wa as Drawer,
  ya as DropdownMenu,
  he as DropdownPopup,
  da as EmptyState,
  Zr as Field,
  La as FilePicker,
  Qa as HighlightText,
  L as Icon,
  ie as IconButton,
  Ur as Image,
  Ta as ImagePreview,
  Xa as InfiniteScroll,
  De as Input,
  ma as InputNumber,
  Da as Kbd,
  Vr as LinkButton,
  Oa as Main,
  ra as MultiSelect,
  Ha as NavGroup,
  Ua as NavItem,
  ca as NoticeBanner,
  $a as PageContent,
  Kr as PageHeader,
  ba as Popover,
  ka as Progress,
  Ir as Radio,
  ga as RadioGroup,
  Wa as ReorderList,
  fa as SearchInput,
  qa as Section,
  Sr as SegmentedControl,
  na as Select,
  Pa as Sidebar,
  Fa as SidebarFooter,
  Ia as SidebarHeader,
  Sa as Skeleton,
  va as Slider,
  Ka as Space,
  ue as Spinner,
  Ba as Stack,
  Yr as StatCard,
  xa as Steps,
  ea as Switch,
  Aa as Table,
  ta as Tabs,
  Na as Tag,
  Jr as Textarea,
  ua as ThemeToggle,
  ja as Timeline,
  sa as ToastProvider,
  Ma as ToggleGroup,
  Ra as Toolbar,
  pa as Tooltip,
  Va as VirtualList,
  E as cn,
  Xr as iconList,
  Dr as isIconName,
  Hr as useClipboard,
  ia as useConfirm,
  Wr as useTheme,
  la as useToast
};
