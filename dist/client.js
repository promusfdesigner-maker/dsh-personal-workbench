window.__ModuleLoader__.load({id:"@local/dsh-personal-workbench",factory:(require)=>{const module={exports:{}};const exports=module.exports;
var __create = Object.create;
var __getProtoOf = Object.getPrototypeOf;
var __defProp = Object.defineProperty;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __hasOwnProp = Object.prototype.hasOwnProperty;
function __accessProp(key) {
  return this[key];
}
var __toESMCache_node;
var __toESMCache_esm;
var __toESM = (mod, isNodeMode, target) => {
  var canCache = mod != null && typeof mod === "object";
  if (canCache) {
    var cache = isNodeMode ? __toESMCache_node ??= new WeakMap : __toESMCache_esm ??= new WeakMap;
    var cached = cache.get(mod);
    if (cached)
      return cached;
  }
  target = mod != null ? __create(__getProtoOf(mod)) : {};
  const to = isNodeMode || !mod || !mod.__esModule || !__hasOwnProp.call(mod, "default") ? __defProp(target, "default", { value: mod, enumerable: true }) : target;
  if (mod && typeof mod === "object" || typeof mod === "function") {
    for (let key of __getOwnPropNames(mod))
      if (!__hasOwnProp.call(to, key))
        __defProp(to, key, {
          get: __accessProp.bind(mod, key),
          enumerable: true
        });
  }
  if (canCache)
    cache.set(mod, to);
  return to;
};
var __toCommonJS = (from) => {
  var entry = (__moduleCache ??= new WeakMap).get(from), desc;
  if (entry)
    return entry;
  entry = __defProp({}, "__esModule", { value: true });
  if (from && typeof from === "object" || typeof from === "function") {
    for (var key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(entry, key))
        __defProp(entry, key, {
          get: __accessProp.bind(from, key),
          enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable
        });
  }
  __moduleCache.set(from, entry);
  return entry;
};
var __moduleCache;
var __returnValue = (v) => v;
function __exportSetter(name, newValue) {
  this[name] = __returnValue.bind(null, newValue);
}
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, {
      get: all[name],
      enumerable: true,
      configurable: true,
      set: __exportSetter.bind(all, name)
    });
};

// src/client/index.jsx
var exports_client = {};
__export(exports_client, {
  apply: () => apply,
  inject: () => inject
});
module.exports = __toCommonJS(exports_client);
var import_react14 = __toESM(require("react"), 1);
var import_react_dom = require("react-dom");

// src/client/App.jsx
var import_react13 = __toESM(require("react"), 1);

// src/client/store.jsx
var import_react = __toESM(require("react"), 1);

// src/client/api.js
var BASE = "/personal-workbench/api";
async function req(method, path, body) {
  const opts = { method, headers: { "content-type": "application/json" } };
  if (body !== undefined)
    opts.body = JSON.stringify(body);
  const res = await fetch(BASE + path, opts);
  let data = null;
  try {
    data = await res.json();
  } catch {}
  if (!res.ok)
    throw new Error(data?.error || `请求失败（${res.status}）`);
  return data;
}
var api = {
  state: () => req("GET", "/state"),
  today: (date) => req("GET", "/today" + (date ? `?date=${date}` : "")),
  health: () => req("GET", "/health"),
  create: (kind, body) => req("POST", `/${kind}`, body),
  update: (kind, id, body) => req("PUT", `/${kind}/${id}`, body),
  remove: (kind, id) => req("DELETE", `/${kind}/${id}`),
  act: (kind, id, action, body) => req("POST", `/${kind}/${id}/${action}`, body || {}),
  eventOccurrence: (id, body) => req("POST", `/events/${id}/occurrence`, body),
  deleteOccurrence: (id, instanceDate) => req("POST", `/events/${id}/occurrence-delete`, { instanceDate }),
  eventsRange: (from, to) => req("GET", `/events/range?from=${from}&to=${to}`),
  completeTask: (id) => req("POST", `/tasks/${id}/complete`),
  setFocusToday: (ids) => req("POST", "/tasks/focus", { ids }),
  reopenTask: (id) => req("POST", `/tasks/${id}/reopen`),
  archiveTask: (id) => req("POST", `/tasks/${id}/archive`),
  restoreTask: (id) => req("POST", `/tasks/${id}/restore`),
  checkin: (id, body) => req("POST", `/goals/${id}/checkin`, body),
  milestone: (id, body) => req("POST", `/goals/${id}/milestone`, body),
  goalValue: (id, body) => req("POST", `/goals/${id}/value`, body),
  split: (id) => req("POST", `/captures/${id}/split`),
  applySplit: (id, selected) => req("POST", `/captures/${id}/apply`, { selected }),
  undoCapture: (id) => req("POST", `/captures/${id}/undo`),
  duplicates: (text) => req("POST", `/captures/duplicates`, { text }),
  tags: (text) => req("POST", `/captures/tags`, { text }),
  version: (id, body) => req("POST", `/articles/${id}/version`, body),
  restoreVersion: (id, versionId) => req("POST", `/articles/${id}/restore`, { versionId }),
  publishArticle: (id, body) => req("POST", `/articles/${id}/publish`, body),
  exportArticle: (id) => req("GET", `/articles/${id}/export`),
  focusStart: (body) => req("POST", `/focus`, body),
  focusPause: (id) => req("POST", `/focus/${id}/pause`),
  focusResume: (id) => req("POST", `/focus/${id}/resume`),
  focusEnd: (id, body) => req("POST", `/focus/${id}/end`, body),
  saveLog: (date, body) => req("PUT", `/logs/${date}`, body),
  recordMetrics: (id, metrics) => req("POST", `/platformPosts/${id}/metrics`, { metrics }),
  publishPost: (id, body) => req("POST", `/platformPosts/${id}/publish`, body),
  runAutomation: (id) => req("POST", `/automations/${id}/run`, { force: true }),
  insights: (days) => req("GET", `/insights?days=${days || 90}`),
  insightsRange: (from, to) => req("GET", `/insights/range?from=${from}&to=${to}`),
  platformStats: () => req("GET", `/insights/platform`),
  search: (q, extra = {}) => {
    const p = new URLSearchParams({ q, fuzzy: "true" });
    for (const k of ["status", "tag", "from", "to"])
      if (extra[k])
        p.set(k, extra[k]);
    return req("GET", `/search?${p.toString()}`);
  },
  saveSettings: (settings) => req("PUT", `/settings`, settings),
  backups: () => req("GET", `/backups`),
  backup: (label) => req("POST", `/backup`, { label }),
  restore: (name) => req("POST", `/restore`, { name }),
  exportData: () => req("POST", `/export`),
  importPreview: (data) => req("POST", `/import`, data),
  importConfirm: (data) => req("POST", `/import/confirm`, data),
  recycle: () => req("GET", `/recycle`),
  restoreRecycled: (id) => req("POST", `/recycle/${id}/restore`),
  purgeRecycled: (id) => req("DELETE", `/recycle/${id}`),
  emptyRecycle: () => req("POST", `/recycle/empty`),
  aiStatus: () => req("GET", "/ai/status"),
  aiSplit: (captureId) => req("POST", "/ai/split", { captureId }),
  aiTopics: (inspirationIds) => req("POST", "/ai/topics", { inspirationIds }),
  aiOutline: (articleId, topicId) => req("POST", "/ai/outline", { articleId, topicId }),
  aiDraft: (articleId) => req("POST", "/ai/draft", { articleId }),
  aiRewrite: (articleId, selection, instruction, before) => req("POST", "/ai/rewrite", { articleId, selection, instruction, before }),
  aiBreakdown: (goalId) => req("POST", "/ai/breakdown", { goalId }),
  aiApply: (runId, selected) => req("POST", "/ai/apply", { runId, selected }),
  aiCancel: (runId) => req("POST", "/ai/cancel", { runId }),
  aiUndo: (runId) => req("POST", "/ai/undo", { runId }),
  aiReview: (from, to) => req("POST", "/ai/review", { from, to }),
  aiChat: (message, context) => req("POST", "/ai/chat", { message, context })
};

// src/client/store.jsx
var Ctx = import_react.default.createContext(null);
function WorkbenchProvider({ children }) {
  const [state, setState] = import_react.default.useState(null);
  const [loading, setLoading] = import_react.default.useState(true);
  const [aiStatus, setAiStatus] = import_react.default.useState({ available: false, model: null });
  const [toasts, setToasts] = import_react.default.useState([]);
  const [proposal, setProposal] = import_react.default.useState(null);
  const [aiPanelOpen, setAiPanelOpen] = import_react.default.useState(false);
  const pushToast = import_react.default.useCallback((msg, kind = "info") => {
    const id = Math.random().toString(36).slice(2);
    setToasts((t) => [...t, { id, msg, kind }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 3200);
  }, []);
  const refresh = import_react.default.useCallback(async (silent) => {
    try {
      const s = await api.state();
      setState(s);
      setLoading(false);
      return s;
    } catch (err) {
      if (!silent)
        pushToast(err.message, "error");
      return state;
    }
  }, [state]);
  const refreshAi = import_react.default.useCallback(async () => {
    try {
      setAiStatus(await api.aiStatus());
    } catch {
      setAiStatus({ available: false, model: null });
    }
  }, []);
  import_react.default.useEffect(() => {
    refresh();
    refreshAi();
  }, []);
  const run = import_react.default.useCallback(async (fn, { successMsg } = {}) => {
    try {
      const res = await fn();
      await refresh(true);
      if (successMsg)
        pushToast(successMsg, "success");
      return { ok: true, res };
    } catch (err) {
      pushToast(err.message, "error");
      return { ok: false, error: err.message };
    }
  }, [refresh, pushToast]);
  const value = { state, loading, aiStatus, refresh, refreshAi, run, toasts, pushToast, api, proposal, setProposal, aiPanelOpen, setAiPanelOpen };
  return import_react.default.createElement(Ctx.Provider, { value }, children, import_react.default.createElement(Toasts, { toasts }));
}
function useWorkbench() {
  return import_react.default.useContext(Ctx);
}
function Toasts({ toasts }) {
  return import_react.default.createElement("div", {
    style: { position: "fixed", top: 64, left: "50%", transform: "translateX(-50%)", zIndex: 2147482200, display: "flex", flexDirection: "column", gap: 8, pointerEvents: "none" }
  }, toasts.map((t) => import_react.default.createElement("div", {
    key: t.id,
    style: { background: t.kind === "error" ? "var(--pwb-danger)" : "var(--pwb-primary)", color: "#fff", padding: "8px 16px", borderRadius: 8, fontSize: 14, boxShadow: "0 4px 16px rgba(0,0,0,.2)", maxWidth: 360 }
  }, t.msg)));
}

// src/client/styles.js
var CSS = `
.pwb{--pwb-bg:#FAF9F6;--pwb-surface:#FFFFFF;--pwb-primary:#638574;--pwb-primary-strong:#4F6F5F;
--pwb-blue:#7895B2;--pwb-apricot:#D8A778;--pwb-purple:#968BA8;--pwb-text:#29332F;--pwb-muted:#69756F;
--pwb-border:#E6E1D8;--pwb-border-strong:#D8D2C6;--pwb-hover:#F1EEE7;--pwb-danger:#B3593F;
--pwb-radius:12px;--pwb-radius-sm:8px;--pwb-shadow:0 1px 2px rgba(41,51,47,.05),0 4px 16px rgba(41,51,47,.06);}
.pwb[data-dark="1"]{--pwb-bg:#1B1D1C;--pwb-surface:#242726;--pwb-primary:#7FA693;--pwb-primary-strong:#96B8A8;
--pwb-blue:#8FA8C4;--pwb-apricot:#D9B28A;--pwb-purple:#A79BB8;--pwb-text:#E8E9E4;--pwb-muted:#A8AEAA;
--pwb-border:#333836;--pwb-border-strong:#424844;--pwb-hover:#2C302E;--pwb-danger:#D07A60;
--pwb-shadow:0 1px 2px rgba(0,0,0,.3),0 4px 16px rgba(0,0,0,.35);}
.pwb{position:fixed;inset:0;z-index:2147482000;background:var(--pwb-bg);color:var(--pwb-text);
font-family:-apple-system,BlinkMacSystemFont,"PingFang SC","Hiragino Sans GB","Microsoft YaHei","Segoe UI",sans-serif;
font-size:16px;line-height:1.75;display:flex;flex-direction:column;overflow:hidden;
-webkit-font-smoothing:antialiased;pointer-events:auto;text-align:left;}
.pwb *{box-sizing:border-box;}
.pwb a{color:var(--pwb-primary);}
/* 低特异性重置：避免覆盖 .pwb-btn 等组件样式，也不给不存在的图标留空位 */
.pwb :where(button){font-family:inherit;font-size:14px;line-height:1.4;cursor:pointer;border:none;background:none;color:inherit;padding:0;margin:0;text-align:center;-webkit-appearance:none;appearance:none;}
.pwb input,.pwb textarea,.pwb select{font-family:inherit;font-size:14px;color:var(--pwb-text);background:var(--pwb-surface);
border:1px solid var(--pwb-border);border-radius:var(--pwb-radius-sm);padding:7px 10px;outline:none;line-height:1.5;min-width:0;}
.pwb input:focus,.pwb textarea:focus,.pwb select:focus{border-color:var(--pwb-primary);box-shadow:0 0 0 3px color-mix(in srgb,var(--pwb-primary) 18%,transparent);}
.pwb textarea{resize:vertical;line-height:1.8;}
.pwb :where(button):focus-visible,.pwb a:focus-visible{outline:2px solid var(--pwb-primary);outline-offset:2px;}

/* 顶栏：在 macOS 上为红绿灯留出宿主声明的 title strip，同时整行可拖动（控件自动排除） */
.pwb-topbar{position:relative;display:flex;align-items:center;gap:10px;padding:calc(var(--dsh-frame-top-clearance, 0px) + 8px) 16px 8px;
background:var(--pwb-surface);border-bottom:1px solid var(--pwb-border);flex-shrink:0;-webkit-app-region:drag;min-height:50px;}
html[data-platform="darwin"][data-fullscreen] .pwb-topbar{padding-top:8px;}
.pwb-topbar > *{-webkit-app-region:no-drag;}
/* 覆盖宿主对 body 门户的整块 no-drag：根为拖拽区，正文区显式 no-drag，仅顶栏可拖动 */
html[data-platform="darwin"] body > .pwb{-webkit-app-region:drag;}
html[data-platform="darwin"] .pwb-body{-webkit-app-region:no-drag;}
.pwb-logo{display:flex;align-items:center;gap:8px;font-weight:600;font-size:15px;color:var(--pwb-primary-strong);white-space:nowrap;flex-shrink:0;}
.pwb-logo .dot{width:10px;height:10px;border-radius:3px;background:var(--pwb-primary);}
.pwb-search-wrap{position:relative;flex:1;max-width:460px;min-width:0;}
.pwb-search{display:flex;align-items:center;gap:6px;background:var(--pwb-bg);border:1px solid var(--pwb-border);border-radius:var(--pwb-radius-sm);padding:5px 10px;min-height:32px;cursor:text;}
.pwb-search:focus-within{border-color:var(--pwb-primary);box-shadow:0 0 0 3px color-mix(in srgb,var(--pwb-primary) 18%,transparent);}
.pwb .pwb-search-input{flex:1;border:none;background:none;box-shadow:none;padding:0;height:22px;font-size:13px;border-radius:0;min-width:0;}
.pwb .pwb-search-input:focus{border:none;box-shadow:none;}
.pwb-kbd{font-size:11px;color:var(--pwb-muted);border:1px solid var(--pwb-border-strong);border-radius:4px;padding:0 5px;white-space:nowrap;flex-shrink:0;}
.pwb-search-pop{position:absolute;top:calc(100% + 6px);left:0;right:0;z-index:30;background:var(--pwb-surface);border:1px solid var(--pwb-border);border-radius:var(--pwb-radius);box-shadow:0 12px 40px rgba(0,0,0,.18);padding:8px;max-height:min(60vh,480px);overflow-y:auto;}
.pwb-search-hint{padding:10px;color:var(--pwb-muted);font-size:13px;text-align:center;}
.pwb-search-kind{font-size:12px;color:var(--pwb-muted);padding:4px 6px 2px;}
.pwb-search-item{display:flex;flex-direction:column;align-items:flex-start;gap:1px;width:100%;padding:6px 8px;border-radius:6px;text-align:left;cursor:pointer;}
.pwb-search-item:hover{background:var(--pwb-hover);}
.pwb-search-item-title{font-size:14px;color:var(--pwb-text);}
.pwb-search-item-sub{font-size:12px;color:var(--pwb-muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;}
.pwb-spacer{flex:1;min-width:4px;}

/* 布局 */
.pwb-body{flex:1;display:flex;min-height:0;position:relative;}
.pwb-nav{width:200px;flex-shrink:0;display:flex;flex-direction:column;border-right:1px solid var(--pwb-border);background:var(--pwb-surface);overflow:hidden;}
.pwb-nav-scroll{flex:1;overflow-y:auto;padding:10px 8px;}
.pwb-nav-foot{border-top:1px solid var(--pwb-border);padding:8px;flex-shrink:0;}
.pwb-nav[data-collapsed="1"]{width:56px;}
.pwb-nav[data-collapsed="1"] .pwb-nav-scroll{padding:10px 6px;}
.pwb-nav[data-collapsed="1"] .pwb-nav-group{display:none;}
.pwb-nav[data-collapsed="1"] .pwb-nav-group-wrap{border-top:1px solid var(--pwb-border);padding-top:6px;margin-top:6px;}
.pwb-nav[data-collapsed="1"] .pwb-nav-group-wrap:first-child{border-top:0;padding-top:0;margin-top:0;}
.pwb-nav[data-collapsed="1"] .pwb-nav-item{justify-content:center;padding:8px 0;}
.pwb-nav[data-collapsed="1"] .pwb-nav-label{display:none;}
.pwb-nav[data-collapsed="1"] .pwb-nav-foot{padding:8px 6px;}
.pwb-nav-item{display:flex;align-items:center;gap:10px;width:100%;text-align:left;padding:7px 10px;border-radius:var(--pwb-radius-sm);color:var(--pwb-muted);font-size:14px;margin-bottom:2px;white-space:nowrap;overflow:hidden;transition:background .15s,color .15s;}
.pwb-nav-item:hover{background:var(--pwb-hover);color:var(--pwb-text);}
.pwb-nav-item[data-active="1"]{background:color-mix(in srgb,var(--pwb-primary) 14%,transparent);color:var(--pwb-primary-strong);font-weight:600;}
.pwb-nav-item svg{flex-shrink:0;}
.pwb-nav-label{overflow:hidden;text-overflow:ellipsis;}
.pwb-nav-group{padding:10px 10px 3px;font-size:11px;letter-spacing:.06em;color:var(--pwb-muted);white-space:nowrap;overflow:hidden;}
.pwb-nav-drawer{position:absolute;left:0;top:0;bottom:0;z-index:80;width:224px;box-shadow:0 8px 32px rgba(0,0,0,.22);transform:translateX(-105%);transition:transform .18s ease;}
.pwb-nav-drawer[data-open="1"]{transform:none;}
.pwb-nav-backdrop{position:absolute;inset:0;z-index:70;background:rgba(0,0,0,.35);}
.pwb-main{flex:1;min-width:0;overflow-y:auto;position:relative;}

/* 右侧 AI 助手 */
.pwb-ai{width:340px;flex-shrink:0;border-left:1px solid var(--pwb-border);background:var(--pwb-surface);display:flex;flex-direction:column;min-height:0;}
.pwb-ai[data-hidden="1"]{display:none;}

/* 卡片/区块 */
.pwb-card{background:var(--pwb-surface);border:1px solid var(--pwb-border);border-radius:var(--pwb-radius);padding:16px;box-shadow:var(--pwb-shadow);}
.pwb-card.clickable{cursor:pointer;transition:border-color .15s,background .15s;}
.pwb-card.clickable:hover{border-color:var(--pwb-border-strong);}
.pwb-card.clickable:focus-visible{outline:2px solid var(--pwb-primary);outline-offset:2px;}
.pwb-section{margin:0 auto;max-width:960px;padding:20px 24px 48px;}
.pwb-h1{font-size:22px;font-weight:650;margin:0 0 4px;}
.pwb-h2{font-size:16px;font-weight:650;margin:0 0 8px;}
.pwb-h3{font-size:14px;font-weight:600;margin:0 0 6px;color:var(--pwb-muted);}
.pwb-sub{color:var(--pwb-muted);font-size:14px;margin:0 0 16px;}
.pwb-hint{font-size:13px;color:var(--pwb-muted);}
.pwb-row{display:flex;gap:12px;align-items:center;flex-wrap:wrap;min-width:0;}
.pwb-col{display:flex;flex-direction:column;gap:8px;}
.pwb-grid{display:grid;gap:12px;}
.pwb-grid.cols-2{grid-template-columns:repeat(auto-fill,minmax(260px,1fr));}
.pwb-grid.cols-3{grid-template-columns:repeat(auto-fill,minmax(220px,1fr));}
.pwb-page-head{display:flex;justify-content:space-between;align-items:flex-start;gap:12px;flex-wrap:wrap;}
.pwb-toolbar{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-bottom:12px;}
.pwb-actions{display:flex;align-items:center;gap:8px;flex-wrap:wrap;}
.pwb-toolbar-group{display:flex;align-items:center;gap:8px;flex-wrap:wrap;}

/* 按钮：纯文字 / 图文 / 纯图标 都整体居中，状态切换不跳动 */
.pwb-btn{display:inline-flex;align-items:center;justify-content:center;gap:6px;min-height:34px;padding:6px 14px;border-radius:var(--pwb-radius-sm);
background:var(--pwb-surface);border:1px solid var(--pwb-border-strong);font-size:14px;font-weight:500;line-height:1.35;color:var(--pwb-text);
white-space:nowrap;flex-shrink:0;text-align:center;vertical-align:middle;transition:background .15s,border-color .15s,color .15s,opacity .15s;text-decoration:none;}
.pwb-btn svg{flex-shrink:0;display:block;}
.pwb-btn:hover{background:var(--pwb-hover);}
.pwb-btn:active{background:var(--pwb-border);}
.pwb-btn:focus-visible{outline:2px solid var(--pwb-primary);outline-offset:2px;}
.pwb-btn.primary{background:var(--pwb-primary);border-color:var(--pwb-primary);color:#fff;}
.pwb-btn.primary:hover{background:var(--pwb-primary-strong);border-color:var(--pwb-primary-strong);}
.pwb-btn.primary:active{opacity:.9;}
.pwb-btn.ghost{border-color:transparent;background:transparent;}
.pwb-btn.ghost:hover{background:var(--pwb-hover);}
.pwb-btn.danger{color:var(--pwb-danger);}
.pwb-btn.sm{min-height:28px;padding:4px 10px;font-size:13px;gap:5px;}
.pwb-btn.icon-only{width:30px;min-width:30px;padding:0;height:30px;}
.pwb-btn.sm.icon-only{width:24px;min-width:24px;height:24px;padding:0;}
.pwb-btn:disabled{opacity:.55;cursor:not-allowed;pointer-events:none;}

/* 标签 / 徽标 */
.pwb-tag{display:inline-flex;align-items:center;padding:1px 8px;border-radius:999px;font-size:12px;line-height:1.6;background:color-mix(in srgb,var(--pwb-blue) 16%,transparent);color:var(--pwb-blue);white-space:nowrap;}
.pwb-tag.green{background:color-mix(in srgb,var(--pwb-primary) 16%,transparent);color:var(--pwb-primary-strong);}
.pwb-tag.apricot{background:color-mix(in srgb,var(--pwb-apricot) 20%,transparent);color:#9A6B35;}
.pwb[data-dark="1"] .pwb-tag.apricot{color:#E0B98F;}
.pwb-tag.purple{background:color-mix(in srgb,var(--pwb-purple) 18%,transparent);color:var(--pwb-purple);}
.pwb-tag.gray{background:var(--pwb-hover);color:var(--pwb-muted);}

/* 任务/条目 */
.pwb-item{display:flex;align-items:flex-start;gap:10px;padding:9px 12px;border:1px solid var(--pwb-border);border-radius:var(--pwb-radius);background:var(--pwb-surface);margin-bottom:8px;min-width:0;}
.pwb-item.clickable{cursor:pointer;transition:border-color .15s,background .15s;}
.pwb-item.clickable:hover{border-color:var(--pwb-border-strong);background:var(--pwb-hover);}
.pwb-item.clickable:focus-visible{outline:2px solid var(--pwb-primary);outline-offset:1px;}
.pwb-item .title{font-size:15px;color:var(--pwb-text);}
.pwb-item[data-done="1"] .title{color:var(--pwb-muted);text-decoration:line-through;}
.pwb-item-main{flex:1;min-width:0;}
.pwb-item-title-btn{display:block;width:100%;text-align:left;cursor:pointer;font-size:15px;color:var(--pwb-text);background:none;border:none;padding:0;line-height:1.5;}
.pwb-item-title-btn:hover{color:var(--pwb-primary-strong);}
.pwb-item-title-btn:focus-visible{outline:2px solid var(--pwb-primary);outline-offset:2px;border-radius:4px;}
.pwb-check{width:18px;height:18px;border-radius:5px;border:1.5px solid var(--pwb-border-strong);flex-shrink:0;margin-top:3px;display:inline-flex;align-items:center;justify-content:center;color:#fff;cursor:pointer;}
.pwb-check:hover{border-color:var(--pwb-primary);}
.pwb-check:focus-visible{outline:2px solid var(--pwb-primary);outline-offset:2px;}
.pwb-check[data-on="1"]{background:var(--pwb-primary);border-color:var(--pwb-primary);}

/* 进度条 */
.pwb-bar{height:6px;border-radius:3px;background:var(--pwb-hover);overflow:hidden;flex:1;min-width:40px;}
.pwb-bar>i{display:block;height:100%;background:var(--pwb-primary);border-radius:3px;transition:width .2s;}

/* 弹窗 */
.pwb-modal-mask{position:fixed;inset:0;background:rgba(0,0,0,.38);z-index:2147482100;display:flex;align-items:center;justify-content:center;padding:24px;}
.pwb-modal{background:var(--pwb-surface);border-radius:var(--pwb-radius);box-shadow:0 12px 48px rgba(0,0,0,.28);width:100%;max-width:560px;max-height:88vh;overflow:auto;padding:20px;}
.pwb-modal-head{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:12px;}
.pwb-modal-head .pwb-h2{margin:0;}
.pwb-modal-foot{display:flex;align-items:center;justify-content:flex-end;gap:8px;flex-wrap:wrap;margin-top:16px;}

/* 表单 */
.pwb-field{display:flex;flex-direction:column;gap:4px;margin-bottom:12px;min-width:0;}
.pwb-field>label{font-size:13px;color:var(--pwb-muted);}
.pwb-field-hint{font-size:12px;color:var(--pwb-muted);}
.pwb-field-row{display:flex;gap:12px;flex-wrap:wrap;}
.pwb-field-row>.pwb-field{flex:1 1 120px;min-width:0;}
.pwb-form-error{font-size:13px;color:var(--pwb-danger);background:color-mix(in srgb,var(--pwb-danger) 10%,transparent);border-radius:6px;padding:6px 10px;margin-bottom:10px;}
.pwb-recur-box{border:1px solid var(--pwb-border);border-radius:var(--pwb-radius-sm);padding:10px 12px 2px;margin-bottom:12px;background:var(--pwb-bg);}
.pwb-toggle{display:inline-flex;align-items:center;gap:8px;cursor:pointer;}
.pwb-toggle input{width:16px;height:16px;}

/* 空状态 */
.pwb-empty{text-align:center;color:var(--pwb-muted);padding:40px 20px;font-size:14px;}
.pwb-empty .big{font-size:16px;color:var(--pwb-text);margin-bottom:6px;}
.pwb-empty-compact{text-align:left;padding:6px 2px;font-size:13px;display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;}

/* 首页模块 */
.pwb-modules{display:flex;flex-direction:column;gap:10px;margin-top:8px;}
.pwb-module{background:var(--pwb-surface);border:1px solid var(--pwb-border);border-radius:var(--pwb-radius);padding:10px 16px;box-shadow:var(--pwb-shadow);min-width:0;}
/* 快速记录贴底：首页滚动时也保持可用，不被空模块推到折叠下方 */
.pwb-module[data-module="quickNote"]{position:sticky;bottom:0;z-index:5;}
.pwb-module-head{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:6px;}
.pwb-module-title{display:flex;align-items:center;gap:6px;font-size:15px;font-weight:650;color:var(--pwb-text);}
.pwb-module-actions{display:flex;align-items:center;gap:4px;flex-wrap:wrap;}
.pwb-module-empty{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;color:var(--pwb-muted);font-size:13px;padding:2px 0;min-height:28px;}
.pwb-quicknote{display:flex;align-items:center;gap:8px;flex-wrap:wrap;}
.pwb-quicknote input{flex:1;min-width:160px;}
.pwb-focus-row{display:flex;align-items:center;gap:10px;padding:6px 0;border-bottom:1px solid var(--pwb-border);min-width:0;}
.pwb-focus-row:last-child{border-bottom:0;}
.pwb-focus-index{width:18px;color:var(--pwb-muted);font-size:13px;flex-shrink:0;text-align:center;}
.pwb-goal-mini{display:flex;flex-direction:column;gap:4px;padding:7px 0;border-bottom:1px solid var(--pwb-border);cursor:pointer;text-align:left;width:100%;background:none;border-left:none;border-right:none;border-top:none;border-radius:0;}
.pwb-goal-mini:last-child{border-bottom:0;}
.pwb-goal-mini:hover .pwb-goal-mini-title{color:var(--pwb-primary-strong);}
.pwb-goal-mini:focus-visible{outline:2px solid var(--pwb-primary);outline-offset:1px;border-radius:4px;}
.pwb-goal-mini-title{font-size:14px;color:var(--pwb-text);}
.pwb-goal-mini-meta{display:flex;align-items:center;gap:8px;}
.pwb-goal-mini-next{font-size:12px;color:var(--pwb-muted);}
.pwb-goal-progress{background:var(--pwb-bg);border:1px solid var(--pwb-border);border-radius:var(--pwb-radius-sm);padding:10px 12px;margin-bottom:12px;}
.pwb-layout-row{display:flex;align-items:center;gap:8px;padding:6px 0;border-bottom:1px solid var(--pwb-border);}
.pwb-layout-row:last-child{border-bottom:0;}
.pwb-layout-row .pwb-layout-label{flex:1;font-size:14px;}
.pwb-layout-row[data-hidden="1"] .pwb-layout-label{color:var(--pwb-muted);text-decoration:line-through;}

/* 时间轴 / 日程 */
.pwb-timeline{position:relative;padding-left:6px;}
.pwb-tl{display:flex;gap:10px;padding:5px 0;position:relative;width:100%;text-align:left;align-items:baseline;cursor:pointer;border-radius:6px;}
.pwb-tl:hover{background:var(--pwb-hover);}
.pwb-tl:focus-visible{outline:2px solid var(--pwb-primary);outline-offset:1px;}
.pwb-tl-time{width:46px;flex-shrink:0;color:var(--pwb-muted);font-variant-numeric:tabular-nums;font-size:13px;text-align:right;}
.pwb-tl-main{display:flex;align-items:center;gap:6px;flex-wrap:wrap;min-width:0;}
.pwb-tl-title{font-size:14px;color:var(--pwb-text);}

/* 月历 */
.pwb-month{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:6px;margin-top:8px;}
.pwb-month-wd{text-align:center;font-size:12px;color:var(--pwb-muted);padding:2px 0;}
.pwb-day-cell{position:relative;display:flex;flex-direction:column;align-items:stretch;gap:2px;min-height:88px;padding:6px;border:1px solid var(--pwb-border);border-radius:10px;background:var(--pwb-surface);cursor:pointer;text-align:left;transition:background .15s,border-color .15s;min-width:0;}
.pwb-day-cell:hover{border-color:var(--pwb-border-strong);background:var(--pwb-hover);}
.pwb-day-cell:focus-visible{outline:2px solid var(--pwb-primary);outline-offset:1px;}
.pwb-day-cell[data-today="1"]{border-color:var(--pwb-primary);}
.pwb-day-cell[data-selected="1"]{background:color-mix(in srgb,var(--pwb-primary) 10%,var(--pwb-surface));}
.pwb-day-head{display:flex;align-items:center;gap:4px;margin-bottom:2px;}
.pwb-day-num{font-size:13px;font-weight:600;line-height:1.4;}
.pwb-day-today-tag{font-size:10px;color:#fff;background:var(--pwb-primary);border-radius:4px;padding:0 4px;line-height:1.5;}
.pwb-day-line{display:flex;align-items:center;gap:3px;width:100%;min-width:0;font-size:11px;line-height:1.5;padding:1px 4px;border-radius:4px;text-align:left;color:var(--pwb-primary-strong);background:transparent;cursor:pointer;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}
.pwb-day-line:hover{background:color-mix(in srgb,var(--pwb-primary) 18%,transparent);}
.pwb-day-line[data-kind="task"]{color:var(--pwb-blue);}
.pwb-day-line:focus-visible{outline:1px solid var(--pwb-primary);}
.pwb-day-line-text{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}
.pwb-day-more{font-size:11px;color:var(--pwb-muted);padding:0 4px;}
.pwb-day-empty{font-size:11px;color:var(--pwb-muted);padding:0 4px;}
.pwb-day-detail-actions{display:flex;gap:8px;flex-wrap:wrap;margin:8px 0 12px;}
.pwb-day-detail-section{margin-top:10px;}
.pwb-day-detail-row{display:flex;align-items:center;gap:8px;width:100%;padding:8px 10px;border:1px solid var(--pwb-border);border-radius:var(--pwb-radius-sm);margin-bottom:6px;cursor:pointer;text-align:left;background:var(--pwb-surface);}
.pwb-day-detail-row:hover{background:var(--pwb-hover);}
.pwb-day-detail-row:focus-visible{outline:2px solid var(--pwb-primary);outline-offset:1px;}
.pwb-undo-bar{display:flex;align-items:center;justify-content:space-between;gap:10px;background:var(--pwb-hover);border:1px solid var(--pwb-border);border-radius:var(--pwb-radius-sm);padding:6px 10px;margin-bottom:10px;font-size:13px;}

/* 写作编辑器 */
.pwb-editor{display:flex;min-height:0;flex:1;}
.pwb-editor textarea{flex:1;font-size:16px;line-height:1.85;padding:20px;border:none;background:var(--pwb-surface);border-radius:0;resize:none;min-height:60vh;}
.pwb-editor textarea:focus{box-shadow:none;}
.pwb-editor-outline{width:220px;flex-shrink:0;border-right:1px solid var(--pwb-border);padding:12px;overflow-y:auto;background:var(--pwb-bg);}

/* 看板 */
.pwb-kanban{display:flex;gap:12px;overflow-x:auto;padding-bottom:12px;min-height:200px;}
.pwb-kcol{width:240px;flex-shrink:0;background:var(--pwb-bg);border:1px solid var(--pwb-border);border-radius:var(--pwb-radius);padding:10px;}
.pwb-kcol h4{margin:0 0 8px;font-size:13px;color:var(--pwb-muted);}

/* 选择行（稿件选择等） */
.pwb-pick-row{display:flex;align-items:center;justify-content:space-between;gap:10px;width:100%;padding:9px 10px;border-bottom:1px solid var(--pwb-border);text-align:left;cursor:pointer;font-size:14px;}
.pwb-pick-row:hover{background:var(--pwb-hover);}
.pwb-pick-row:focus-visible{outline:2px solid var(--pwb-primary);outline-offset:-2px;}

/* 助手消息 */
.pwb-chat{display:flex;flex-direction:column;height:100%;min-height:0;}
.pwb-chat-msgs{flex:1;overflow-y:auto;padding:14px;display:flex;flex-direction:column;gap:10px;}
.pwb-msg{padding:10px 12px;border-radius:var(--pwb-radius);max-width:92%;font-size:14px;line-height:1.7;white-space:pre-wrap;}
.pwb-msg.user{background:color-mix(in srgb,var(--pwb-primary) 14%,transparent);align-self:flex-end;}
.pwb-msg.ai{background:var(--pwb-hover);align-self:flex-start;}
.pwb-chat-input{display:flex;gap:8px;padding:10px;border-top:1px solid var(--pwb-border);}
.pwb-chat-input textarea{flex:1;min-height:38px;max-height:120px;}

.pwb-scroll-thin::-webkit-scrollbar{width:10px;height:10px;}
.pwb-scroll-thin::-webkit-scrollbar-thumb{background:var(--pwb-border-strong);border-radius:5px;}

@media (max-width:900px){
  .pwb-ai{position:absolute;right:0;top:0;bottom:0;z-index:60;width:min(340px,88vw);box-shadow:-8px 0 32px rgba(0,0,0,.22);}
  .pwb-section{padding:16px 14px 40px;}
}
@media (max-width:760px){
  .pwb-logo{display:none;}
  .pwb-topbar{gap:6px;padding-left:10px;padding-right:10px;}
  .pwb-search-wrap{max-width:none;}
  .pwb-kbd{display:none;}
}
`;

// src/client/components.jsx
var import_react2 = __toESM(require("react"), 1);
var PATHS = {
  today: "M3 5h18v16H3z M3 9h18 M8 3v4 M16 3v4",
  inbox: "M3 6h18l-2 12H5z M3 6l6 6h6l6-6",
  calendar: "M4 6h16v14H4z M4 10h16 M8 3v4 M16 3v4",
  target: "M12 20a8 8 0 100-16 8 8 0 000 16z M12 16a4 4 0 100-8 4 4 0 000 8z M12 12h.01",
  pen: "M4 20l4-1L20 7l-3-3L5 16z M13 6l3 3",
  list: "M8 6h12 M8 12h12 M8 18h12 M4 6h.01 M4 12h.01 M4 18h.01",
  chart: "M4 20h16 M6 16v-5 M11 16V8 M16 16v-3",
  send: "M22 2L11 13 M22 2l-7 20-4-9-9-4z",
  settings: "M12 15a3 3 0 100-6 3 3 0 000 6z M19 12a7 7 0 00-.1-1l2-1.5-2-3.5-2.4 1a7 7 0 00-1.7-1L14.5 3h-5L9.2 6a7 7 0 00-1.7 1l-2.4-1-2 3.5L5 11a7 7 0 000 2l-2 1.5 2 3.5 2.4-1a7 7 0 001.7 1l.3 3h5l.3-3a7 7 0 001.7-1l2.4 1 2-3.5-2-1.5a7 7 0 00.1-1z",
  search: "M11 19a8 8 0 100-16 8 8 0 000 16z M21 21l-4.3-4.3",
  plus: "M12 5v14 M5 12h14",
  close: "M18 6L6 18 M6 6l12 12",
  back: "M19 12H5 M12 19l-7-7 7-7",
  check: "M20 6L9 17l-5-5",
  chevron: "M9 18l6-6-6-6",
  book: "M4 19.5A2.5 2.5 0 016.5 17H20V4H6.5A2.5 2.5 0 004 6.5v13z M4 19.5A2.5 2.5 0 006.5 22H20",
  flask: "M9 3h6 M10 3v5l-5 8a2 2 0 002 3h10a2 2 0 002-3l-5-8V3",
  decide: "M12 3l7 4v5c0 5-3.5 8-7 9-3.5-1-7-4-7-9V7z M9 12l2 2 4-4",
  bulb: "M9 18h6 M10 21h4 M12 3a6 6 0 00-4 10c1 1 1 2 1 3h6c0-1 0-2 1-3a6 6 0 00-4-10z",
  library: "M4 5h16v14H4z M8 9h8 M8 13h8",
  style: "M12 3c2 5 7 5 7 10a7 7 0 11-14 0c0-5 5-5 7-10z",
  clock: "M12 21a9 9 0 100-18 9 9 0 000 18z M12 7v5l3 2",
  spark: "M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z",
  folder: "M3 7a2 2 0 012-2h4l2 2h8a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2z",
  download: "M12 3v12 M7 10l5 5 5-5 M4 21h16",
  upload: "M12 21V9 M7 14l5-5 5 5 M4 3h16",
  trash: "M4 7h16 M9 7V5h6v2 M6 7l1 13h10l1-13 M10 11v6 M14 11v6",
  stop: "M7 7h10v10H7z",
  play: "M7 5l12 7-12 7z",
  pause: "M8 5v14 M16 5v14",
  dashboard: "M4 4h7v7H4z M13 4h7v7h-7z M4 13h7v7H4z M13 13h7v7h-7z",
  menu: "M4 6h16 M4 12h16 M4 18h16",
  layout: "M4 5h16v14H4z M4 10h16 M9 10v9",
  up: "M12 19V5 M6 11l6-6 6 6",
  down: "M12 5v14 M6 13l6 6 6-6",
  eye: "M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z M12 15a3 3 0 100-6 3 3 0 000 6z",
  eyeOff: "M3 3l18 18 M10.6 6.2A9.8 9.8 0 0112 6c6.5 0 10 6 10 6a17 17 0 01-3 3.7 M6.8 7.5A17 17 0 002 12s3.5 7 10 7c1.2 0 2.3-.2 3.3-.5 M9.9 9.9a3 3 0 004.2 4.2",
  undo: "M9 14L4 9l5-5 M4 9h10a6 6 0 010 12H8",
  arrowRight: "M5 12h14 M13 6l6 6-6 6",
  refresh: "M20 11a8 8 0 10-2.3 6.4 M20 4v7h-7"
};
function Icon({ name, size = 16, className }) {
  const d = PATHS[name];
  return import_react2.default.createElement("svg", {
    className,
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": true,
    focusable: "false"
  }, d ? import_react2.default.createElement("path", { d }) : null);
}
function Button({ children, variant, size, icon, className, type = "button", ...rest }) {
  const cls = [
    "pwb-btn",
    variant === "primary" ? "primary" : "",
    variant === "ghost" ? "ghost" : "",
    variant === "danger" ? "danger" : "",
    size === "sm" ? "sm" : "",
    !children && icon ? "icon-only" : "",
    className || ""
  ].filter(Boolean).join(" ");
  const props = { type, className: cls, ...rest };
  if (!props.title && props["aria-label"])
    props.title = props["aria-label"];
  return import_react2.default.createElement("button", props, icon ? import_react2.default.createElement(Icon, { name: icon, size: size === "sm" ? 14 : 15 }) : null, children);
}
function Field({ label, children, hint, ...rest }) {
  return import_react2.default.createElement("div", { className: "pwb-field" }, label ? import_react2.default.createElement("label", null, label) : null, children, hint ? import_react2.default.createElement("div", { className: "pwb-field-hint" }, hint) : null);
}
function Input(props) {
  return import_react2.default.createElement("input", props);
}
function Textarea(props) {
  return import_react2.default.createElement("textarea", props);
}
function Select({ options = [], ...rest }) {
  return import_react2.default.createElement("select", rest, options.map((o) => import_react2.default.createElement("option", { key: o.value, value: o.value }, o.label)));
}
function Toggle({ checked, onChange, label }) {
  return import_react2.default.createElement("label", { className: "pwb-toggle" }, import_react2.default.createElement("input", { type: "checkbox", checked: !!checked, onChange: (e) => onChange(e.target.checked) }), label ? import_react2.default.createElement("span", { style: { fontSize: 14 } }, label) : null);
}
function Progress({ percent, label }) {
  const p = percent == null ? 0 : Math.min(100, Math.max(0, percent));
  return import_react2.default.createElement("div", { className: "pwb-row", style: { gap: 10 } }, import_react2.default.createElement("div", { className: "pwb-bar" }, import_react2.default.createElement("i", { style: { width: `${p}%` } })), import_react2.default.createElement("span", { style: { fontSize: 13, color: "var(--pwb-muted)", whiteSpace: "nowrap" } }, label != null ? label : `${Math.round(p)}%`));
}
function Tag({ children, tone }) {
  const cls = ["pwb-tag", tone].filter(Boolean).join(" ");
  return import_react2.default.createElement("span", { className: cls }, children);
}
function Checkbox({ checked, onChange, label }) {
  return import_react2.default.createElement("span", {
    className: "pwb-check",
    "data-on": checked ? "1" : "0",
    role: "checkbox",
    "aria-checked": checked ? "true" : "false",
    tabIndex: 0,
    onClick: (e) => {
      e.stopPropagation();
      onChange(!checked);
    },
    onKeyDown: (e) => {
      if (e.key === " " || e.key === "Enter") {
        e.preventDefault();
        e.stopPropagation();
        onChange(!checked);
      }
    }
  }, checked ? import_react2.default.createElement(Icon, { name: "check", size: 12 }) : null);
}
function Empty({ title, hint, children, compact }) {
  return import_react2.default.createElement("div", { className: compact ? "pwb-empty pwb-empty-compact" : "pwb-empty" }, title ? import_react2.default.createElement("div", { className: "big" }, title) : null, hint ? import_react2.default.createElement("div", null, hint) : null, children);
}
function Modal({ title, onClose, children, footer, width }) {
  const dialogRef = import_react2.default.useRef(null);
  import_react2.default.useEffect(() => {
    const previous = document.activeElement;
    const onKey = (e) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        onClose?.();
      }
    };
    window.addEventListener("keydown", onKey);
    const t = setTimeout(() => {
      const root = dialogRef.current;
      if (!root)
        return;
      const focusable = root.querySelector('input:not([type="hidden"]),textarea,select,button,[tabindex="0"]');
      if (focusable && !root.contains(document.activeElement)) {
        try {
          focusable.focus();
        } catch {}
      }
    }, 0);
    return () => {
      window.removeEventListener("keydown", onKey);
      clearTimeout(t);
      if (previous && previous.focus && document.contains(previous)) {
        try {
          previous.focus();
        } catch {}
      }
    };
  }, [onClose]);
  return import_react2.default.createElement("div", {
    className: "pwb-modal-mask",
    "data-window-drag-exclude": "",
    onClick: (e) => {
      if (e.target === e.currentTarget)
        onClose?.();
    }
  }, import_react2.default.createElement("div", { className: "pwb-modal", ref: dialogRef, style: width ? { maxWidth: width } : undefined, role: "dialog", "aria-modal": "true", "aria-label": typeof title === "string" ? title : undefined }, import_react2.default.createElement("div", { className: "pwb-modal-head" }, import_react2.default.createElement("div", { className: "pwb-h2" }, title), import_react2.default.createElement(Button, { variant: "ghost", size: "sm", icon: "close", "aria-label": "关闭", onClick: onClose })), children, footer ? import_react2.default.createElement("div", { className: "pwb-modal-foot" }, footer) : null));
}

// src/client/Assistant.jsx
var import_react3 = __toESM(require("react"), 1);
function Assistant({ hidden }) {
  const { aiStatus, proposal, setProposal, api, run, refresh, pushToast } = useWorkbench();
  return import_react3.default.createElement("div", { className: "pwb-ai", "data-hidden": hidden ? "1" : "0" }, import_react3.default.createElement("div", { style: { padding: 12, borderBottom: "1px solid var(--pwb-border)", display: "flex", alignItems: "center", gap: 8 } }, import_react3.default.createElement(Icon, { name: "spark", size: 16 }), import_react3.default.createElement("span", { style: { fontWeight: 600, fontSize: 14 } }, "DSH 助手"), import_react3.default.createElement("div", { style: { flex: 1 } }), import_react3.default.createElement(Tag, { tone: aiStatus.available ? "green" : "gray" }, aiStatus.available ? aiStatus.model ? "模型可用" : "模型可用" : "离线")), proposal ? import_react3.default.createElement(ProposalPanel, { proposal, setProposal, api, run, refresh, pushToast }) : import_react3.default.createElement(ChatPanel, { api }));
}
function ProposalPanel({ proposal, setProposal, api, run, refresh, pushToast }) {
  const [selected, setSelected] = import_react3.default.useState(() => (proposal.items || []).map(() => true));
  const [items, setItems] = import_react3.default.useState(() => (proposal.items || []).map((it) => ({ ...it })));
  const [busy, setBusy] = import_react3.default.useState(false);
  const [result, setResult] = import_react3.default.useState(null);
  const toggle = (i) => setSelected((s) => s.map((v, j) => j === i ? !v : v));
  const edit = (i, patch) => setItems((arr) => arr.map((it, j) => j === i ? { ...it, ...patch } : it));
  const apply = async () => {
    setBusy(true);
    const picked = items.filter((_, i) => selected[i]);
    const r = await run(() => api.aiApply(proposal.runId, picked));
    setBusy(false);
    if (r.ok && r.res && !r.res.conflict) {
      setResult(r.res.result || { created: [] });
    } else if (r.res?.conflict) {
      pushToast("原文已改动，已阻止覆盖；请对比最新内容后重试。", "error");
    }
  };
  const undo = async () => {
    await run(() => api.aiUndo(proposal.runId));
    setResult(null);
    setProposal(null);
    refresh();
  };
  return import_react3.default.createElement("div", { className: "pwb-col", style: { flex: 1, overflowY: "auto", padding: 12, gap: 10 } }, import_react3.default.createElement("div", { style: { fontSize: 13, color: "var(--pwb-muted)" } }, import_react3.default.createElement("div", null, "引擎：" + (proposal.engine === "model" ? "模型" : "离线规则")), import_react3.default.createElement("div", { style: { fontSize: 12 } }, "逐项勾选，确认后才会写入；写入后可撤销。")), items.map((it, i) => import_react3.default.createElement("div", { key: i, className: "pwb-card", style: { padding: 10, display: "flex", gap: 8, alignItems: "flex-start" } }, import_react3.default.createElement(Checkbox, { checked: selected[i], onChange: () => toggle(i) }), import_react3.default.createElement("div", { style: { flex: 1, display: "flex", flexDirection: "column", gap: 4 } }, import_react3.default.createElement(Tag, { tone: it.type === "event" ? "blue" : it.type === "inspiration" ? "purple" : it.type === "material" ? "apricot" : it.type === "milestone" ? "apricot" : "green" }, typeLabel(it.type)), it.title !== undefined || it.kind === "milestone" ? import_react3.default.createElement(Input, { value: it.title ?? it.name ?? "", onChange: (e) => edit(i, { title: e.target.value }), style: { width: "100%" } }) : import_react3.default.createElement(Textarea, { value: it.content ?? "", onChange: (e) => edit(i, { content: e.target.value }), rows: 2 }), it.type === "event" && (it.startDate || it.needsConfirm) ? import_react3.default.createElement("div", { style: { fontSize: 12, color: "var(--pwb-muted)" } }, `${it.startDate || "日期待定"} ${it.allDay ? "全天" : it.startTime || ""}${it.needsConfirm ? " · 时间待确认" : ""}`) : null))), result ? import_react3.default.createElement("div", { className: "pwb-card", style: { padding: 10, background: "color-mix(in srgb,var(--pwb-primary) 10%,transparent)" } }, import_react3.default.createElement("div", { style: { fontSize: 13 } }, "已应用" + (result.created?.length ? `，共 ${result.created.length} 项` : "")), import_react3.default.createElement(Button, { size: "sm", variant: "ghost", icon: "back", onClick: undo, style: { marginTop: 6 } }, "撤销"), import_react3.default.createElement(Button, { size: "sm", variant: "ghost", onClick: () => {
    setResult(null);
    setProposal(null);
  }, style: { marginLeft: 8 } }, "关闭")) : import_react3.default.createElement("div", { className: "pwb-row" }, import_react3.default.createElement(Button, { variant: "ghost", onClick: () => setProposal(null) }, "取消"), import_react3.default.createElement(Button, { variant: "primary", icon: "check", onClick: apply, disabled: busy || !selected.some(Boolean) }, "确认应用")));
}
function typeLabel(t) {
  return { task: "待办", event: "日程", inspiration: "灵感", material: "素材", topic: "选题", milestone: "里程碑" }[t] || t;
}
function ChatPanel({ api }) {
  const { state, aiPanelOpen, setAiPanelOpen } = useWorkbench();
  const [msgs, setMsgs] = import_react3.default.useState([]);
  const [input, setInput] = import_react3.default.useState("");
  const [busy, setBusy] = import_react3.default.useState(false);
  const send = async () => {
    const text = input.trim();
    if (!text || busy)
      return;
    setInput("");
    setMsgs((m) => [...m, { role: "user", text }]);
    setBusy(true);
    try {
      const res = await api.aiChat(text);
      setMsgs((m) => [...m, { role: "ai", text: res.reply }]);
    } catch (err) {
      setMsgs((m) => [...m, { role: "ai", text: err.message }]);
    } finally {
      setBusy(false);
    }
  };
  return import_react3.default.createElement("div", { className: "pwb-chat" }, import_react3.default.createElement("div", { className: "pwb-chat-msgs pwb-scroll-thin" }, msgs.length === 0 ? import_react3.default.createElement("div", { style: { color: "var(--pwb-muted)", fontSize: 13, padding: 12 } }, "在这里向 DSH 助手提问；涉及写入的操作会先展示候选，由你确认后再执行。") : msgs.map((m, i) => import_react3.default.createElement("div", { key: i, className: "pwb-msg " + m.role }, m.text)), busy ? import_react3.default.createElement("div", { className: "pwb-msg ai" }, "…") : null), import_react3.default.createElement("div", { className: "pwb-chat-input" }, import_react3.default.createElement("textarea", { value: input, onChange: (e) => setInput(e.target.value), placeholder: "输入问题…", onKeyDown: (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      send();
    }
  } }), import_react3.default.createElement(Button, { variant: "primary", icon: "send", onClick: send, disabled: busy || !input.trim() })));
}

// src/client/pages/today.jsx
var import_react5 = __toESM(require("react"), 1);

// src/client/editors.jsx
var import_react4 = __toESM(require("react"), 1);

// src/client/dates.js
var fmtKey = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
var parseKey = (k) => {
  const [y, m, d] = String(k).split("-").map(Number);
  return new Date(y, m - 1, d);
};
var addDays = (k, n) => {
  const d = parseKey(k);
  d.setDate(d.getDate() + n);
  return fmtKey(d);
};
var todayKey = () => fmtKey(new Date);
var weekStart = (k) => {
  const d = parseKey(k);
  const wd = d.getDay();
  d.setDate(d.getDate() - (wd === 0 ? 6 : wd - 1));
  return fmtKey(d);
};
var monthStart = (k) => k.slice(0, 8) + "01";
var monthEnd = (k) => {
  const d = parseKey(monthStart(k));
  d.setMonth(d.getMonth() + 1, 0);
  return fmtKey(d);
};
var weekdayLabel = (k) => ["周日", "周一", "周二", "周三", "周四", "周五", "周六"][parseKey(k).getDay()];
var anchorLabel = (k, view) => {
  if (view === "month")
    return `${k.slice(0, 4)}年${+k.slice(5, 7)}月`;
  if (view === "week") {
    const s = weekStart(k);
    return `${s} ~ ${addDays(s, 6)}`;
  }
  return `${k} ${weekdayLabel(k)}`;
};
var formatCn = (key) => {
  if (!key)
    return "";
  const [y, m, d] = String(key).split("-");
  return `${y}年${+m}月${+d}日`;
};

// src/client/editors.jsx
function TaskModal({ task = {}, defaultDate, onClose, onSaved, onDeleted }) {
  const { run, state } = useWorkbench();
  const isNew = !task.id;
  const [f, setF] = import_react4.default.useState(() => ({
    title: task.title || "",
    notes: task.notes || "",
    due: task.due || defaultDate || "",
    priority: task.priority ?? 0,
    estimateMin: task.estimateMin ?? "",
    tags: (task.tags || []).join(","),
    status: task.status || "todo",
    goalIds: task.goalIds || []
  }));
  const goals = (state?.goals || []).filter((g) => g.status !== "archived");
  const [busy, setBusy] = import_react4.default.useState(false);
  const [err, setErr] = import_react4.default.useState("");
  const save = async () => {
    if (!f.title.trim()) {
      setErr("请填写标题");
      return;
    }
    setErr("");
    setBusy(true);
    const body = {
      title: f.title.trim(),
      notes: f.notes,
      due: f.due || null,
      priority: +f.priority,
      estimateMin: f.estimateMin === "" ? null : +f.estimateMin,
      status: f.status,
      tags: f.tags ? f.tags.split(/[,，]/).map((s) => s.trim()).filter(Boolean) : [],
      goalIds: f.goalIds || []
    };
    const r = await run(() => isNew ? api.create("tasks", body) : api.update("tasks", task.id, body));
    setBusy(false);
    if (r.ok)
      onSaved?.();
  };
  const remove = async () => {
    if (!confirm("删除这条待办？删除后可在「设置 → 回收站」恢复。"))
      return;
    const r = await run(() => api.remove("tasks", task.id), { successMsg: "已删除，可在回收站恢复" });
    if (r.ok) {
      if (onDeleted)
        onDeleted(r.res);
      else
        onSaved?.();
    }
  };
  return import_react4.default.createElement(Modal, {
    title: isNew ? "新建待办" : "编辑待办",
    onClose,
    width: 560,
    footer: [
      !isNew ? import_react4.default.createElement(Button, { key: "d", variant: "ghost", icon: "trash", onClick: remove, style: { marginRight: "auto", color: "var(--pwb-danger)" } }, "删除") : null,
      import_react4.default.createElement(Button, { key: "c", variant: "ghost", onClick: onClose }, "取消"),
      import_react4.default.createElement(Button, { key: "o", variant: "primary", icon: "check", onClick: save, disabled: busy }, busy ? "保存中…" : "保存")
    ]
  }, err ? import_react4.default.createElement("div", { className: "pwb-form-error" }, err) : null, import_react4.default.createElement(Field, { label: "标题" }, import_react4.default.createElement(Input, { autoFocus: true, value: f.title, onChange: (e) => setF({ ...f, title: e.target.value }), placeholder: "要做的事…", style: { width: "100%" } })), import_react4.default.createElement("div", { className: "pwb-field-row" }, import_react4.default.createElement(Field, { label: "截止日期" }, import_react4.default.createElement(Input, { type: "date", value: f.due, onChange: (e) => setF({ ...f, due: e.target.value }) })), import_react4.default.createElement(Field, { label: "预计耗时（分钟）" }, import_react4.default.createElement(Input, { type: "number", min: 0, value: f.estimateMin, onChange: (e) => setF({ ...f, estimateMin: e.target.value }) }))), import_react4.default.createElement("div", { className: "pwb-field-row" }, import_react4.default.createElement(Field, { label: "优先级" }, import_react4.default.createElement(Select, { value: String(f.priority), onChange: (e) => setF({ ...f, priority: +e.target.value }), options: [["0", "无"], ["1", "低"], ["2", "中"], ["3", "高"]].map(([value, label]) => ({ value, label })) })), import_react4.default.createElement(Field, { label: "状态" }, import_react4.default.createElement(Select, { value: f.status, onChange: (e) => setF({ ...f, status: e.target.value }), options: [["todo", "未开始"], ["doing", "进行中"], ["done", "已完成"], ["cancelled", "已取消"]].map(([value, label]) => ({ value, label })) }))), import_react4.default.createElement(Field, { label: "标签（逗号分隔）" }, import_react4.default.createElement(Input, { value: f.tags, onChange: (e) => setF({ ...f, tags: e.target.value }) })), goals.length > 0 && import_react4.default.createElement(Field, { label: "关联目标（用于计算目标进度）" }, import_react4.default.createElement("div", { className: "pwb-row", style: { gap: 10 } }, goals.map((g) => {
    const on = (f.goalIds || []).includes(g.id);
    const toggle = (v) => setF((x) => ({ ...x, goalIds: v ? [...new Set([...x.goalIds || [], g.id])] : (x.goalIds || []).filter((id) => id !== g.id) }));
    return import_react4.default.createElement("label", { key: g.id, className: "pwb-row", style: { gap: 6, cursor: "pointer", fontSize: 14 }, onClick: () => toggle(!on) }, import_react4.default.createElement(Checkbox, { checked: on, onChange: (v) => toggle(v) }), import_react4.default.createElement("span", null, g.title));
  }))), import_react4.default.createElement(Field, { label: "说明" }, import_react4.default.createElement(Textarea, { value: f.notes, onChange: (e) => setF({ ...f, notes: e.target.value }), rows: 3 })));
}
var WEEKDAY_NAMES = [["一", 1], ["二", 2], ["三", 3], ["四", 4], ["五", 5], ["六", 6], ["日", 0]];
var REMINDER_OPTIONS = [["0", "不提醒"], ["5", "提前 5 分钟"], ["10", "提前 10 分钟"], ["15", "提前 15 分钟"], ["30", "提前 30 分钟"], ["60", "提前 1 小时"]];
function addMinutes(hm, mins) {
  const [h, m] = String(hm || "09:00").split(":").map(Number);
  const total = (h * 60 + m + mins + 1440) % 1440;
  return `${String(Math.floor(total / 60)).padStart(2, "0")}:${String(total % 60).padStart(2, "0")}`;
}
function EventModal({ event = {}, defaultDate, onClose, onSaved, onDeleted }) {
  const { run } = useWorkbench();
  const isNew = !event.id;
  const occurrenceDate = event.instanceDate || event.startDate || defaultDate || todayKey();
  const isRecurring = !isNew && !!(event.recurrence && event.recurrence.freq);
  const init = import_react4.default.useMemo(() => {
    const startDate = occurrenceDate;
    const allDay = !!event.allDay;
    const startTime = event.startTime || "09:00";
    const endTime = event.endTime || addMinutes(startTime, 60);
    const endDate = event.endDate || startDate;
    const rec = isRecurring ? JSON.parse(JSON.stringify(event.recurrence)) : null;
    return { startDate, endDate, startTime, endTime, allDay, rec };
  }, [event.id]);
  const [f, setF] = import_react4.default.useState(() => ({
    title: event.title || "",
    notes: event.notes || "",
    allDay: init.allDay,
    startDate: init.startDate,
    endDate: init.endDate,
    startTime: init.startTime,
    endTime: init.endTime,
    reminder: event.reminder?.minutesBefore ?? 0,
    freq: init.rec?.freq || "none",
    interval: init.rec?.interval || 1,
    weekdays: init.rec?.byweekday || [],
    monthDay: init.rec?.bymonthday || Number(String(init.startDate).slice(8, 10)),
    endType: init.rec?.end?.type || "never",
    endUntil: init.rec?.end?.until || "",
    endCount: init.rec?.end?.count || 3,
    mode: "series"
  }));
  const [busy, setBusy] = import_react4.default.useState(false);
  const [err, setErr] = import_react4.default.useState("");
  const set = (patch) => setF((x) => ({ ...x, ...patch }));
  import_react4.default.useEffect(() => {
    if (!isRecurring)
      return;
    if (f.mode === "this")
      set({ startDate: occurrenceDate, endDate: event.endDate || occurrenceDate });
  }, [f.mode]);
  const buildRecurrence = () => {
    if (f.freq === "none")
      return null;
    const end = f.endType === "until" ? { type: "until", until: f.endUntil || addDays(f.startDate, 30) } : f.endType === "count" ? { type: "count", count: Math.max(1, +f.endCount || 1) } : { type: "never" };
    const rec = { freq: f.freq, interval: Math.max(1, +f.interval || 1), end };
    if (f.freq === "weekly")
      rec.byweekday = f.weekdays && f.weekdays.length ? f.weekdays : [new Date(f.startDate + "T00:00:00").getDay()];
    if (f.freq === "monthly")
      rec.bymonthday = Math.min(31, Math.max(1, +f.monthDay || 1));
    return rec;
  };
  const save = async () => {
    if (!f.title.trim()) {
      setErr("请填写标题");
      return;
    }
    setErr("");
    setBusy(true);
    let endDate = f.endDate || f.startDate;
    if (!f.allDay && endDate === f.startDate && f.endTime <= f.startTime)
      endDate = addDays(f.startDate, 1);
    const body = {
      title: f.title.trim(),
      notes: f.notes,
      allDay: f.allDay,
      startDate: f.startDate,
      endDate: f.allDay ? f.startDate : endDate,
      startTime: f.allDay ? null : f.startTime,
      endTime: f.allDay ? null : f.endTime,
      reminder: f.reminder && +f.reminder > 0 ? { minutesBefore: +f.reminder } : null,
      recurrence: buildRecurrence()
    };
    let r;
    if (isNew)
      r = await run(() => api.create("events", body), { successMsg: "已保存" });
    else if (isRecurring && f.mode === "this")
      r = await run(() => api.eventOccurrence(event.id, { instanceDate: occurrenceDate, mode: "this", patch: body }), { successMsg: "已保存仅本次" });
    else {
      const patch = { ...body };
      if (isRecurring) {
        if (f.startDate === occurrenceDate)
          delete patch.startDate;
        if (f.endDate === (event.endDate || occurrenceDate))
          delete patch.endDate;
        if (f.allDay !== init.allDay) {
          patch.startTime = body.startTime;
          patch.endTime = body.endTime;
        }
      }
      r = await run(() => api.update("events", event.id, patch), { successMsg: "已保存" });
    }
    setBusy(false);
    if (r.ok)
      onSaved?.();
  };
  const remove = async () => {
    const msg = isRecurring ? "删除这个重复日程的整个系列？删除后可在「设置 → 回收站」恢复。" : "删除这条日程？删除后可在「设置 → 回收站」恢复。";
    if (!confirm(msg))
      return;
    const r = await run(() => api.remove("events", event.id), { successMsg: "已删除，可在回收站恢复" });
    if (r.ok) {
      if (onDeleted)
        onDeleted(r.res);
      else
        onSaved?.();
    }
  };
  const timeRow = !f.allDay ? import_react4.default.createElement("div", { className: "pwb-field-row" }, import_react4.default.createElement(Field, { label: "开始时间" }, import_react4.default.createElement(Input, { type: "time", value: f.startTime, onChange: (e) => set({ startTime: e.target.value }) })), import_react4.default.createElement(Field, { label: "结束时间" }, import_react4.default.createElement(Input, { type: "time", value: f.endTime, onChange: (e) => set({ endTime: e.target.value }) })), import_react4.default.createElement(Field, { label: "结束日期" }, import_react4.default.createElement(Input, { type: "date", value: f.endDate, onChange: (e) => set({ endDate: e.target.value }) }))) : null;
  return import_react4.default.createElement(Modal, {
    title: isNew ? "新建日程" : "编辑日程",
    onClose,
    width: 600,
    footer: [
      !isNew ? import_react4.default.createElement(Button, { key: "d", variant: "ghost", icon: "trash", onClick: remove, style: { marginRight: "auto", color: "var(--pwb-danger)" } }, isRecurring ? "删除整个系列" : "删除") : null,
      import_react4.default.createElement(Button, { key: "c", variant: "ghost", onClick: onClose }, "取消"),
      import_react4.default.createElement(Button, { key: "o", variant: "primary", icon: "check", onClick: save, disabled: busy }, busy ? "保存中…" : "保存")
    ]
  }, err ? import_react4.default.createElement("div", { className: "pwb-form-error" }, err) : null, import_react4.default.createElement(Field, { label: "标题" }, import_react4.default.createElement(Input, { autoFocus: true, value: f.title, onChange: (e) => set({ title: e.target.value }), placeholder: "日程内容…", style: { width: "100%" } })), import_react4.default.createElement("div", { className: "pwb-field-row" }, import_react4.default.createElement(Field, { label: "日期" }, import_react4.default.createElement(Input, { type: "date", value: f.startDate, onChange: (e) => set({ startDate: e.target.value, endDate: f.endDate === f.startDate ? e.target.value : f.endDate }) })), import_react4.default.createElement(Field, { label: "全天" }, import_react4.default.createElement("div", { style: { paddingTop: 6 } }, import_react4.default.createElement(Checkbox, { checked: f.allDay, onChange: (v) => set({ allDay: v }) })))), timeRow, import_react4.default.createElement("div", { className: "pwb-field-row" }, import_react4.default.createElement(Field, { label: "重复" }, import_react4.default.createElement(Select, {
    value: f.freq,
    onChange: (e) => {
      const freq = e.target.value;
      const patch = { freq };
      if (freq === "weekly" && (!f.weekdays || !f.weekdays.length))
        patch.weekdays = [new Date(f.startDate + "T00:00:00").getDay()];
      if (freq === "monthly")
        patch.monthDay = Number(f.startDate.slice(8, 10));
      set(patch);
    },
    options: [["none", "不重复"], ["daily", "每天"], ["weekly", "每周"], ["monthly", "每月"]].map(([value, label]) => ({ value, label }))
  })), import_react4.default.createElement(Field, { label: "提醒" }, import_react4.default.createElement(Select, { value: String(f.reminder), onChange: (e) => set({ reminder: +e.target.value }), options: REMINDER_OPTIONS.map(([value, label]) => ({ value, label })) }))), f.freq !== "none" && import_react4.default.createElement("div", { className: "pwb-recur-box" }, import_react4.default.createElement("div", { className: "pwb-field-row" }, import_react4.default.createElement(Field, { label: "间隔" }, import_react4.default.createElement(Input, { type: "number", min: 1, value: f.interval, onChange: (e) => set({ interval: +e.target.value }) })), f.freq === "monthly" ? import_react4.default.createElement(Field, { label: "每月几日" }, import_react4.default.createElement(Input, { type: "number", min: 1, max: 31, value: f.monthDay, onChange: (e) => set({ monthDay: +e.target.value }) })) : null, import_react4.default.createElement(Field, { label: "结束" }, import_react4.default.createElement(Select, { value: f.endType, onChange: (e) => set({ endType: e.target.value }), options: [["never", "永不结束"], ["until", "直到某天"], ["count", "重复次数"]].map(([value, label]) => ({ value, label })) })), f.endType === "until" ? import_react4.default.createElement(Field, { label: "结束日期" }, import_react4.default.createElement(Input, { type: "date", value: f.endUntil, onChange: (e) => set({ endUntil: e.target.value }) })) : null, f.endType === "count" ? import_react4.default.createElement(Field, { label: "次数" }, import_react4.default.createElement(Input, { type: "number", min: 1, value: f.endCount, onChange: (e) => set({ endCount: +e.target.value }) })) : null), f.freq === "weekly" && import_react4.default.createElement(Field, { label: "每周几" }, import_react4.default.createElement("div", { className: "pwb-row", style: { gap: 4 } }, WEEKDAY_NAMES.map(([n, wd]) => {
    const on = (f.weekdays || []).includes(wd);
    return import_react4.default.createElement(Button, { key: wd, size: "sm", variant: on ? "primary" : "ghost", onClick: () => set({ weekdays: on ? f.weekdays.filter((x) => x !== wd) : [...f.weekdays || [], wd] }) }, n);
  })))), isRecurring && import_react4.default.createElement(Field, { label: "改动范围" }, import_react4.default.createElement(Select, { value: f.mode, onChange: (e) => set({ mode: e.target.value }), options: [{ value: "this", label: "仅本次" }, { value: "series", label: "整个系列" }] })), import_react4.default.createElement(Field, { label: "备注" }, import_react4.default.createElement(Textarea, { value: f.notes, onChange: (e) => set({ notes: e.target.value }), rows: 2 })));
}
var HORIZONS = [["vision", "长期愿景"], ["year", "年度目标"], ["quarter", "季度目标"], ["project", "项目/里程碑"], ["milestone", "里程碑"]];
var PROGRESS_TYPES = [["task", "任务型"], ["numeric", "数值型"], ["milestone", "里程碑型"], ["habit", "习惯型"], ["manual", "手动型"]];
var GOAL_STATUS = [["active", "进行中"], ["paused", "已暂停"], ["done", "已完成"], ["archived", "已归档"]];
function descendantIds(goals, id) {
  const out = new Set([id]);
  let changed = true;
  while (changed) {
    changed = false;
    for (const g of goals) {
      if (g.parentId && out.has(g.parentId) && !out.has(g.id)) {
        out.add(g.id);
        changed = true;
      }
    }
  }
  return out;
}
function GoalModal({ goal = {}, onClose, onSaved }) {
  const { state, run } = useWorkbench();
  const live = goal.id ? (state?.goals || []).find((x) => x.id === goal.id) || goal : goal;
  const [g, setG] = import_react4.default.useState(() => ({
    title: goal.title || "",
    description: goal.description || "",
    horizon: goal.horizon || "",
    due: goal.due || "",
    status: goal.status || "active",
    progressType: goal.progressType || "task",
    target: goal.numeric?.target ?? 0,
    unit: goal.numeric?.unit || "次",
    current: goal.numeric?.current ?? 0,
    habitTarget: goal.habit?.targetPerPeriod ?? 3,
    habitPeriod: goal.habit?.period ?? "day",
    manualPercent: goal.manual?.percent ?? 0,
    nextStep: goal.nextStep || "",
    milestones: (goal.milestones || []).map((m) => ({ id: m.id, title: m.title, weight: m.weight ?? 1, done: !!m.done }))
  }));
  const [busy, setBusy] = import_react4.default.useState(false);
  const [err, setErr] = import_react4.default.useState("");
  const set = (patch) => setG((x) => ({ ...x, ...patch }));
  const save = async () => {
    if (!g.title.trim()) {
      setErr("请填写标题");
      return;
    }
    setErr("");
    setBusy(true);
    const body = {
      title: g.title.trim(),
      description: g.description,
      horizon: g.horizon || null,
      due: g.due || null,
      status: g.status,
      progressType: g.progressType,
      nextStep: g.nextStep,
      numeric: { current: +g.current || 0, target: +g.target || 0, unit: g.unit },
      habit: { targetPerPeriod: +g.habitTarget || 0, period: g.habitPeriod },
      manual: { percent: +g.manualPercent || 0 },
      milestones: g.milestones.filter((m) => m.title.trim()).map((m) => ({ id: m.id, title: m.title.trim(), weight: +m.weight || 1, done: !!m.done }))
    };
    const r = await run(() => goal.id ? api.update("goals", goal.id, body) : api.create("goals", body));
    setBusy(false);
    if (r.ok)
      onSaved?.();
  };
  const progress = live.progress || null;
  const ids = live.id ? descendantIds(state?.goals || [], live.id) : new Set;
  const tasks = live.id ? (state?.tasks || []).filter((t) => !t.archivedAt && (t.goalIds || []).some((x) => ids.has(x))) : [];
  const milestoneToggle = async (idx, m, done) => {
    set({ milestones: g.milestones.map((x, i) => i === idx ? { ...x, done } : x) });
    if (m.id)
      await run(() => api.milestone(live.id, { milestoneId: m.id, done }));
  };
  return import_react4.default.createElement(Modal, {
    title: goal.id ? "编辑目标" : "新建目标",
    onClose,
    width: 640,
    footer: [
      import_react4.default.createElement(Button, { key: "c", variant: "ghost", onClick: onClose }, "取消"),
      import_react4.default.createElement(Button, { key: "o", variant: "primary", icon: "check", onClick: save, disabled: busy }, busy ? "保存中…" : "保存")
    ]
  }, err ? import_react4.default.createElement("div", { className: "pwb-form-error" }, err) : null, live.id && import_react4.default.createElement("div", { className: "pwb-goal-progress" }, import_react4.default.createElement("div", { className: "pwb-row", style: { justifyContent: "space-between" } }, import_react4.default.createElement("span", { style: { fontSize: 13, color: "var(--pwb-muted)" } }, "当前进度"), import_react4.default.createElement(Tag, { tone: "green" }, { numeric: "数值型", task: "任务型", milestone: "里程碑型", habit: "习惯型", manual: "手动型" }[live.progressType] || "")), import_react4.default.createElement(Progress, { percent: progress?.percent, label: progress?.label || "待设置" }), live.progressType === "numeric" && import_react4.default.createElement("div", { className: "pwb-row", style: { marginTop: 6 } }, import_react4.default.createElement(Button, { size: "sm", icon: "plus", onClick: () => run(() => api.goalValue(live.id, { current: (live.numeric?.current || 0) + 1 })) }, "当前值 +1"), import_react4.default.createElement("span", { style: { fontSize: 12, color: "var(--pwb-muted)" } }, `目标 ${live.numeric?.target ?? 0} ${live.numeric?.unit || ""}`)), live.progressType === "habit" && import_react4.default.createElement("div", { className: "pwb-row", style: { marginTop: 6 } }, import_react4.default.createElement(Button, { size: "sm", icon: "check", onClick: () => run(() => api.checkin(live.id, {}), { successMsg: "已打卡" }) }, "打卡 +1"), import_react4.default.createElement("span", { style: { fontSize: 12, color: "var(--pwb-muted)" } }, `每${{ day: "天", week: "周", month: "月" }[live.habit?.period] || "天"} ${live.habit?.targetPerPeriod ?? 0} 次`)), live.progressType === "task" && import_react4.default.createElement("div", { style: { marginTop: 8 } }, tasks.length === 0 ? import_react4.default.createElement("div", { className: "pwb-hint" }, "还没有关联任务。可在「日程与待办」创建任务并关联该目标。") : tasks.map((t) => import_react4.default.createElement("div", { key: t.id, className: "pwb-row", style: { justifyContent: "space-between", padding: "4px 0" } }, import_react4.default.createElement("div", { className: "pwb-row", style: { gap: 8 } }, import_react4.default.createElement(Checkbox, { checked: t.status === "done", onChange: (v) => run(() => v ? api.completeTask(t.id) : api.reopenTask(t.id)) }), import_react4.default.createElement("span", { style: { fontSize: 14, textDecoration: t.status === "done" ? "line-through" : "none" } }, t.title))))), live.progressType === "milestone" && (live.milestones || []).length > 0 && import_react4.default.createElement("div", { style: { marginTop: 8 } }, live.milestones.map((m) => import_react4.default.createElement("div", { key: m.id, className: "pwb-row", style: { justifyContent: "space-between", padding: "3px 0" } }, import_react4.default.createElement("div", { className: "pwb-row", style: { gap: 8 } }, import_react4.default.createElement(Checkbox, { checked: !!m.done, onChange: (v) => run(() => api.milestone(live.id, { milestoneId: m.id, done: v })) }), import_react4.default.createElement("span", { style: { fontSize: 14 } }, m.title)), import_react4.default.createElement("span", { style: { fontSize: 12, color: "var(--pwb-muted)" } }, `权重 ${m.weight}`))))), import_react4.default.createElement(Field, { label: "标题" }, import_react4.default.createElement(Input, { autoFocus: true, value: g.title, onChange: (e) => set({ title: e.target.value }), style: { width: "100%" } })), import_react4.default.createElement("div", { className: "pwb-field-row" }, import_react4.default.createElement(Field, { label: "层级" }, import_react4.default.createElement(Select, { value: g.horizon, onChange: (e) => set({ horizon: e.target.value }), options: [["", "不指定"], ...HORIZONS.map(([value, label]) => ({ value, label }))] })), import_react4.default.createElement(Field, { label: "期限" }, import_react4.default.createElement(Input, { type: "date", value: g.due, onChange: (e) => set({ due: e.target.value }) })), import_react4.default.createElement(Field, { label: "状态" }, import_react4.default.createElement(Select, { value: g.status, onChange: (e) => set({ status: e.target.value }), options: GOAL_STATUS.map(([value, label]) => ({ value, label })) }))), import_react4.default.createElement(Field, { label: "进度类型" }, import_react4.default.createElement(Select, { value: g.progressType, onChange: (e) => set({ progressType: e.target.value }), options: PROGRESS_TYPES.map(([value, label]) => ({ value, label })) })), g.progressType === "numeric" && import_react4.default.createElement("div", { className: "pwb-field-row" }, import_react4.default.createElement(Field, { label: "当前值" }, import_react4.default.createElement(Input, { type: "number", value: g.current, onChange: (e) => set({ current: +e.target.value }) })), import_react4.default.createElement(Field, { label: "目标值" }, import_react4.default.createElement(Input, { type: "number", value: g.target, onChange: (e) => set({ target: +e.target.value }) })), import_react4.default.createElement(Field, { label: "单位" }, import_react4.default.createElement(Input, { value: g.unit, onChange: (e) => set({ unit: e.target.value }) }))), g.progressType === "habit" && import_react4.default.createElement("div", { className: "pwb-field-row" }, import_react4.default.createElement(Field, { label: "每周期次数" }, import_react4.default.createElement(Input, { type: "number", value: g.habitTarget, onChange: (e) => set({ habitTarget: +e.target.value }) })), import_react4.default.createElement(Field, { label: "周期" }, import_react4.default.createElement(Select, { value: g.habitPeriod, onChange: (e) => set({ habitPeriod: e.target.value }), options: [["day", "每天"], ["week", "每周"], ["month", "每月"]].map(([value, label]) => ({ value, label })) }))), g.progressType === "manual" && import_react4.default.createElement(Field, { label: "手动进度 %" }, import_react4.default.createElement(Input, { type: "number", min: 0, max: 100, value: g.manualPercent, onChange: (e) => set({ manualPercent: +e.target.value }) })), g.progressType === "milestone" && import_react4.default.createElement(Field, { label: "里程碑" }, import_react4.default.createElement("div", { className: "pwb-col" }, g.milestones.map((m, i) => import_react4.default.createElement("div", { key: m.id || i, className: "pwb-row", style: { gap: 6 } }, import_react4.default.createElement(Checkbox, { checked: !!m.done, onChange: (v) => milestoneToggle(i, m, v) }), import_react4.default.createElement(Input, { value: m.title, placeholder: "里程碑标题", onChange: (e) => set({ milestones: g.milestones.map((x, j) => j === i ? { ...x, title: e.target.value } : x) }), style: { flex: 1 } }), import_react4.default.createElement(Input, { type: "number", min: 0.1, value: m.weight, title: "权重", onChange: (e) => set({ milestones: g.milestones.map((x, j) => j === i ? { ...x, weight: +e.target.value } : x) }), style: { width: 70 } }), import_react4.default.createElement(Button, { size: "sm", variant: "ghost", icon: "close", "aria-label": "移除里程碑", onClick: () => set({ milestones: g.milestones.filter((_, j) => j !== i) }) }))), import_react4.default.createElement(Button, { size: "sm", icon: "plus", onClick: () => set({ milestones: [...g.milestones, { id: "", title: "", weight: 1, done: false }] }), style: { alignSelf: "flex-start" } }, "添加里程碑"))), import_react4.default.createElement(Field, { label: "描述" }, import_react4.default.createElement(Textarea, { value: g.description, onChange: (e) => set({ description: e.target.value }), rows: 2 })), import_react4.default.createElement(Field, { label: "下一步" }, import_react4.default.createElement(Input, { value: g.nextStep, onChange: (e) => set({ nextStep: e.target.value }) })));
}
function ArticleCreateModal({ onClose, onCreated }) {
  const { run } = useWorkbench();
  const [title, setTitle] = import_react4.default.useState("");
  const [busy, setBusy] = import_react4.default.useState(false);
  const create = async () => {
    if (!title.trim())
      return;
    setBusy(true);
    const r = await run(() => api.create("articles", { title: title.trim() }), { successMsg: "稿件已创建" });
    setBusy(false);
    if (r.ok && r.res?.id)
      onCreated?.(r.res);
  };
  return import_react4.default.createElement(Modal, {
    title: "新建稿件",
    onClose,
    width: 460,
    footer: [
      import_react4.default.createElement(Button, { key: "c", variant: "ghost", onClick: onClose }, "取消"),
      import_react4.default.createElement(Button, { key: "o", variant: "primary", icon: "plus", onClick: create, disabled: busy || !title.trim() }, "创建并开始写作")
    ]
  }, import_react4.default.createElement(Field, { label: "稿件标题" }, import_react4.default.createElement(Input, { autoFocus: true, value: title, onChange: (e) => setTitle(e.target.value), placeholder: "给稿件起个标题…", style: { width: "100%" }, onKeyDown: (e) => {
    if (e.key === "Enter")
      create();
  } })));
}
function ArticlePickerModal({ onClose, onPick, onNew }) {
  const { state } = useWorkbench();
  const articles = (state?.articles || []).slice().sort((a, b) => (b.updatedAt || "").localeCompare(a.updatedAt || ""));
  return import_react4.default.createElement(Modal, {
    title: "打开已有稿件",
    onClose,
    width: 520,
    footer: [import_react4.default.createElement(Button, { key: "n", variant: "primary", icon: "plus", onClick: onNew }, "新建稿件")]
  }, articles.length === 0 ? import_react4.default.createElement(Empty, { hint: "还没有稿件。新建一篇开始写作。" }) : articles.map((a) => import_react4.default.createElement("button", {
    key: a.id,
    type: "button",
    className: "pwb-pick-row",
    onClick: () => onPick?.(a)
  }, import_react4.default.createElement("span", { style: { flex: 1, textAlign: "left" } }, a.title || "未命名"), import_react4.default.createElement("span", { style: { fontSize: 12, color: "var(--pwb-muted)" } }, "最近编辑 " + (a.updatedAt || "").slice(0, 10)))));
}
function CaptureModal({ capture, onClose, onSaved }) {
  const { run } = useWorkbench();
  const [f, setF] = import_react4.default.useState(() => ({ text: capture.text || "", source: capture.source || "manual", status: capture.status || "unprocessed" }));
  const [busy, setBusy] = import_react4.default.useState(false);
  const save = async () => {
    if (!f.text.trim())
      return;
    setBusy(true);
    const r = await run(() => api.update("captures", capture.id, { text: f.text.trim(), source: f.source, status: f.status }));
    setBusy(false);
    if (r.ok)
      onSaved?.();
  };
  return import_react4.default.createElement(Modal, {
    title: "编辑记录",
    onClose,
    width: 520,
    footer: [
      import_react4.default.createElement(Button, { key: "c", variant: "ghost", onClick: onClose }, "取消"),
      import_react4.default.createElement(Button, { key: "o", variant: "primary", icon: "check", onClick: save, disabled: busy }, "保存")
    ]
  }, import_react4.default.createElement(Field, { label: "内容" }, import_react4.default.createElement(Textarea, { autoFocus: true, value: f.text, onChange: (e) => setF({ ...f, text: e.target.value }), rows: 4 })), import_react4.default.createElement("div", { className: "pwb-field-row" }, import_react4.default.createElement(Field, { label: "来源" }, import_react4.default.createElement(Input, { value: f.source, onChange: (e) => setF({ ...f, source: e.target.value }) })), import_react4.default.createElement(Field, { label: "状态" }, import_react4.default.createElement(Select, { value: f.status, onChange: (e) => setF({ ...f, status: e.target.value }), options: [["unprocessed", "未整理"], ["processed", "已处理"], ["archived", "已归档"]].map(([value, label]) => ({ value, label })) }))));
}
function RescheduleModal({ task, onClose, onSaved }) {
  const { run } = useWorkbench();
  const [due, setDue] = import_react4.default.useState(task.due || todayKey());
  const [busy, setBusy] = import_react4.default.useState(false);
  const save = async () => {
    setBusy(true);
    const r = await run(() => api.update("tasks", task.id, { due: due || null }), { successMsg: "已重新排期" });
    setBusy(false);
    if (r.ok)
      onSaved?.();
  };
  return import_react4.default.createElement(Modal, {
    title: "重新排期",
    onClose,
    width: 400,
    footer: [
      import_react4.default.createElement(Button, { key: "c", variant: "ghost", onClick: onClose }, "取消"),
      import_react4.default.createElement(Button, { key: "o", variant: "primary", icon: "check", onClick: save, disabled: busy }, "保存")
    ]
  }, import_react4.default.createElement("div", { style: { fontSize: 14, marginBottom: 10 } }, task.title), import_react4.default.createElement(Field, { label: "新的截止日期" }, import_react4.default.createElement(Input, { type: "date", autoFocus: true, value: due, onChange: (e) => setDue(e.target.value) })));
}

// src/client/pages/today.jsx
var MODULE_DEFS = [
  { id: "today3", label: "今天三件事" },
  { id: "todayTasks", label: "今日待办" },
  { id: "timeline", label: "接下来的日程" },
  { id: "carryover", label: "昨日遗留" },
  { id: "continue", label: "继续上次工作" },
  { id: "goals", label: "目标摘要" },
  { id: "quickNote", label: "快速记录" }
];
var MODULE_LABEL = Object.fromEntries(MODULE_DEFS.map((m) => [m.id, m.label]));
function normalizeLayout(saved) {
  const arr = Array.isArray(saved) ? saved : [];
  const known = new Set(MODULE_DEFS.map((m) => m.id));
  const map = new Map;
  arr.forEach((x, i) => {
    if (x && known.has(x.id) && !map.has(x.id)) {
      map.set(x.id, { id: x.id, order: typeof x.order === "number" ? x.order : i, hidden: !!x.hidden });
    }
  });
  MODULE_DEFS.forEach((m, idx) => {
    if (!map.has(m.id))
      map.set(m.id, { id: m.id, order: arr.length ? idx - 0.5 : idx, hidden: false });
  });
  return [...map.values()].sort((a, b) => a.order - b.order);
}
function TodayPage({ navigate }) {
  const { state, run, refresh } = useWorkbench();
  const [today, setToday] = import_react5.default.useState(null);
  const [focusOpen, setFocusOpen] = import_react5.default.useState(false);
  const [note, setNote] = import_react5.default.useState("");
  const [layoutOpen, setLayoutOpen] = import_react5.default.useState(false);
  const [editingTask, setEditingTask] = import_react5.default.useState(null);
  const [editingEvent, setEditingEvent] = import_react5.default.useState(null);
  const [editingGoal, setEditingGoal] = import_react5.default.useState(null);
  const [reschedule, setReschedule] = import_react5.default.useState(null);
  const [newArticleOpen, setNewArticleOpen] = import_react5.default.useState(false);
  const [articlePickerOpen, setArticlePickerOpen] = import_react5.default.useState(false);
  const reloadToday = import_react5.default.useCallback(async () => {
    try {
      setToday(await api.today());
    } catch {}
  }, []);
  import_react5.default.useEffect(() => {
    reloadToday();
  }, [state, reloadToday]);
  const act = async (fn, opts) => {
    const r = await run(fn, opts);
    await reloadToday();
    return r;
  };
  const quickNote = async () => {
    const text = note.trim();
    if (!text)
      return;
    setNote("");
    await act(() => api.create("captures", { text, source: "quick" }), { successMsg: "已记入收集箱" });
  };
  const saveFocus = async (ids) => {
    await act(() => api.setFocusToday(ids));
    setFocusOpen(false);
  };
  const openArticle = (a) => {
    localStorage.setItem("pwb.articleId", a.id);
    localStorage.setItem("pwb.creationTab", "articles");
    navigate("creation", { tab: "articles", articleId: a.id });
  };
  if (!today)
    return import_react5.default.createElement("div", { className: "pwb-empty" }, "加载中…");
  const allArticles = state?.articles || [];
  const layout = normalizeLayout(state?.settings?.homeModules);
  const visible = layout.filter((m) => !m.hidden);
  const moduleNode = (id) => {
    switch (id) {
      case "today3":
        return import_react5.default.createElement(Today3Module, { today, onPick: () => setFocusOpen(true), onOpenTask: (t) => setEditingTask(t), onComplete: (t) => act(() => api.completeTask(t.id)), onRemove: (t) => act(() => api.setFocusToday(today.focus.filter((x) => x.id !== t.id).map((x) => x.id))) });
      case "todayTasks":
        return import_react5.default.createElement(TodayTasksModule, { today, onNew: () => setEditingTask({}), onOpen: (t) => setEditingTask(t), onToggle: (t) => act(() => t.status === "done" ? api.reopenTask(t.id) : api.completeTask(t.id)), onAll: () => navigate("calendar") });
      case "timeline":
        return import_react5.default.createElement(TimelineModule, { today, onNew: () => setEditingEvent({ startDate: today.date }), onOpen: (e) => setEditingEvent(e) });
      case "carryover":
        return import_react5.default.createElement(CarryoverModule, { today, onOpen: (t) => setEditingTask(t), onComplete: (t) => act(() => api.completeTask(t.id)), onMoveToday: (t) => act(() => api.update("tasks", t.id, { due: today.date }), { successMsg: "已移到今天" }), onReschedule: (t) => setReschedule(t), onCancel: (t) => act(() => api.update("tasks", t.id, { status: "cancelled" }), { successMsg: "已取消" }), onAll: () => navigate("calendar") });
      case "continue":
        return import_react5.default.createElement(ContinueModule, { today, allArticles, onNew: () => setNewArticleOpen(true), onPick: () => setArticlePickerOpen(true), onOpen: openArticle });
      case "goals":
        return import_react5.default.createElement(GoalsModule, { today, onNew: () => setEditingGoal({}), onOpen: (g) => setEditingGoal(g), onAll: () => navigate("goals") });
      case "quickNote":
        return import_react5.default.createElement("div", { key: "quickNote", className: "pwb-module pwb-quicknote-module", "data-module": "quickNote" }, import_react5.default.createElement("div", { className: "pwb-quicknote" }, import_react5.default.createElement(Input, { value: note, onChange: (e) => setNote(e.target.value), placeholder: "快速记录：想到什么先记下来，稍后整理…", style: { flex: 1 }, "aria-label": "快速记录", onKeyDown: (e) => {
          if (e.key === "Enter")
            quickNote();
        } }), import_react5.default.createElement(Button, { variant: "primary", icon: "plus", onClick: quickNote, disabled: !note.trim() }, "记下")));
      default:
        return null;
    }
  };
  return import_react5.default.createElement("div", { className: "pwb-section" }, import_react5.default.createElement("div", { className: "pwb-page-head" }, import_react5.default.createElement("div", null, import_react5.default.createElement("h1", { className: "pwb-h1" }, formatCn(today.date)), import_react5.default.createElement("p", { className: "pwb-sub" }, weekdayLabel(today.date) + " · " + (today.overdue.length ? `${today.overdue.length} 项已逾期` : "一切就绪"))), import_react5.default.createElement("div", { className: "pwb-actions" }, import_react5.default.createElement(Button, { variant: "ghost", size: "sm", icon: "layout", onClick: () => setLayoutOpen(true) }, "布局"), import_react5.default.createElement(Button, { variant: "primary", icon: "target", onClick: () => setFocusOpen(true) }, "今天三件事"))), import_react5.default.createElement("div", { className: "pwb-modules" }, visible.map((m) => moduleNode(m.id))), focusOpen ? import_react5.default.createElement(FocusPicker, { onClose: () => setFocusOpen(false), onSave: saveFocus, current: today.focus.map((t) => t.id) }) : null, layoutOpen ? import_react5.default.createElement(LayoutModal, { layout, onClose: () => setLayoutOpen(false), onSave: async (next) => {
    await run(() => api.saveSettings({ homeModules: next.map((m, i) => ({ id: m.id, hidden: !!m.hidden, order: i })) }), { successMsg: "已保存布局" });
    setLayoutOpen(false);
  } }) : null, editingTask ? import_react5.default.createElement(TaskModal, { task: editingTask, defaultDate: editingTask.id ? undefined : today.date, onClose: () => setEditingTask(null), onSaved: () => {
    setEditingTask(null);
    reloadToday();
  } }) : null, editingEvent ? import_react5.default.createElement(EventModal, { event: editingEvent, defaultDate: today.date, onClose: () => setEditingEvent(null), onSaved: () => {
    setEditingEvent(null);
    reloadToday();
  } }) : null, editingGoal ? import_react5.default.createElement(GoalModal, { goal: editingGoal, onClose: () => setEditingGoal(null), onSaved: () => {
    setEditingGoal(null);
    reloadToday();
  } }) : null, reschedule ? import_react5.default.createElement(RescheduleModal, { task: reschedule, onClose: () => setReschedule(null), onSaved: () => {
    setReschedule(null);
    reloadToday();
  } }) : null, newArticleOpen ? import_react5.default.createElement(ArticleCreateModal, { onClose: () => setNewArticleOpen(false), onCreated: (a) => {
    setNewArticleOpen(false);
    openArticle(a);
  } }) : null, articlePickerOpen ? import_react5.default.createElement(ArticlePickerModal, { onClose: () => setArticlePickerOpen(false), onPick: (a) => {
    setArticlePickerOpen(false);
    openArticle(a);
  }, onNew: () => {
    setArticlePickerOpen(false);
    setNewArticleOpen(true);
  } }) : null);
}
function ModuleHead({ icon, title, children }) {
  return import_react5.default.createElement("div", { className: "pwb-module-head" }, import_react5.default.createElement("div", { className: "pwb-module-title" }, import_react5.default.createElement(Icon, { name: icon, size: 15 }), import_react5.default.createElement("span", null, title)), children ? import_react5.default.createElement("div", { className: "pwb-module-actions" }, children) : null);
}
function EmptyRow({ text, children }) {
  return import_react5.default.createElement("div", { className: "pwb-module-empty" }, import_react5.default.createElement("span", null, text), children ? import_react5.default.createElement("span", { className: "pwb-actions", style: { gap: 6 } }, children) : null);
}
function Today3Module({ today, onPick, onOpenTask, onComplete, onRemove }) {
  return import_react5.default.createElement("section", { className: "pwb-module", "data-module": "today3" }, import_react5.default.createElement(ModuleHead, { icon: "target", title: "今天三件事" }, import_react5.default.createElement(Button, { size: "sm", variant: "ghost", onClick: onPick }, today.focus.length ? "更换" : "选择")), today.focus.length === 0 ? import_react5.default.createElement(EmptyRow, { text: "从待办中选出最多三件重点任务。" }, import_react5.default.createElement(Button, { size: "sm", icon: "plus", onClick: onPick }, "选择三件事")) : today.focus.map((t, i) => import_react5.default.createElement("div", { key: t.id, className: "pwb-focus-row" }, import_react5.default.createElement("span", { className: "pwb-focus-index" }, i + 1), import_react5.default.createElement(Checkbox, { checked: false, onChange: () => onComplete(t) }), import_react5.default.createElement("button", { type: "button", className: "pwb-item-title-btn", style: { flex: 1 }, onClick: () => onOpenTask(t) }, t.title), import_react5.default.createElement(Button, { size: "sm", variant: "ghost", icon: "close", "aria-label": "移出今天三件事", onClick: () => onRemove(t) }))));
}
function TodayTasksModule({ today, onNew, onOpen, onToggle, onAll }) {
  return import_react5.default.createElement("section", { className: "pwb-module", "data-module": "todayTasks" }, import_react5.default.createElement(ModuleHead, { icon: "list", title: "今日待办" }, import_react5.default.createElement(Button, { size: "sm", variant: "ghost", onClick: onAll }, "全部待办"), import_react5.default.createElement(Button, { size: "sm", icon: "plus", onClick: onNew }, "新增待办")), today.todaysTasks.length === 0 ? import_react5.default.createElement(EmptyRow, { text: "今天没有到期的待办。" }, import_react5.default.createElement(Button, { size: "sm", icon: "plus", onClick: onNew }, "新增待办")) : today.todaysTasks.map((t) => import_react5.default.createElement("div", { key: t.id, className: "pwb-focus-row" }, import_react5.default.createElement(Checkbox, { checked: t.status === "done", onChange: () => onToggle(t) }), import_react5.default.createElement("button", { type: "button", className: "pwb-item-title-btn", style: { flex: 1, textDecoration: t.status === "done" ? "line-through" : "none", color: t.status === "done" ? "var(--pwb-muted)" : undefined }, onClick: () => onOpen(t) }, t.title), t.estimateMin ? import_react5.default.createElement("span", { style: { fontSize: 12, color: "var(--pwb-muted)" } }, `预计 ${t.estimateMin} 分钟`) : null)));
}
function TimelineModule({ today, onNew, onOpen }) {
  return import_react5.default.createElement("section", { className: "pwb-module", "data-module": "timeline" }, import_react5.default.createElement(ModuleHead, { icon: "clock", title: "接下来的日程" }, import_react5.default.createElement(Button, { size: "sm", icon: "plus", onClick: onNew }, "新增日程")), today.events.length === 0 ? import_react5.default.createElement(EmptyRow, { text: "今天没有安排。" }, import_react5.default.createElement(Button, { size: "sm", icon: "plus", onClick: onNew }, "新增日程")) : import_react5.default.createElement("div", { className: "pwb-timeline" }, today.events.slice(0, 12).map((e) => import_react5.default.createElement("button", { key: e.instanceId, type: "button", className: "pwb-tl", onClick: () => onOpen(e) }, import_react5.default.createElement("span", { className: "pwb-tl-time" }, e.allDay ? "全天" : e.startTime), import_react5.default.createElement("span", { className: "pwb-tl-main" }, import_react5.default.createElement("span", { className: "pwb-tl-title" }, e.title), e.recurrence?.freq ? import_react5.default.createElement(Tag, { tone: "purple" }, "重复") : null, e.reminder ? import_react5.default.createElement(Tag, { tone: "blue" }, "提醒") : null)))));
}
function CarryoverModule({ today, onOpen, onComplete, onMoveToday, onReschedule, onCancel, onAll }) {
  return import_react5.default.createElement("section", { className: "pwb-module", "data-module": "carryover" }, import_react5.default.createElement(ModuleHead, { icon: "list", title: "昨日遗留" }, import_react5.default.createElement(Button, { size: "sm", variant: "ghost", onClick: onAll }, "查看全部待办")), today.carryover.length === 0 ? import_react5.default.createElement(EmptyRow, { text: "没有遗留任务。" }) : today.carryover.map((t) => import_react5.default.createElement("div", { key: t.id, className: "pwb-item", style: { alignItems: "center", flexWrap: "wrap" } }, import_react5.default.createElement("div", { className: "pwb-item-main" }, import_react5.default.createElement("button", { type: "button", className: "pwb-item-title-btn", onClick: () => onOpen(t) }, t.title), import_react5.default.createElement("div", { style: { fontSize: 12, color: "var(--pwb-muted)" } }, `原定 ${t.due || "无日期"}`)), import_react5.default.createElement("div", { className: "pwb-actions", style: { gap: 4 } }, import_react5.default.createElement(Button, { size: "sm", variant: "ghost", icon: "check", onClick: () => onComplete(t) }, "完成"), import_react5.default.createElement(Button, { size: "sm", variant: "ghost", onClick: () => onMoveToday(t) }, "移到今天"), import_react5.default.createElement(Button, { size: "sm", variant: "ghost", onClick: () => onReschedule(t) }, "重新排期"), import_react5.default.createElement(Button, { size: "sm", variant: "ghost", onClick: () => onCancel(t) }, "取消")))));
}
function ContinueModule({ today, allArticles, onNew, onPick, onOpen }) {
  const recent = today.recentArticles;
  return import_react5.default.createElement("section", { className: "pwb-module", "data-module": "continue" }, import_react5.default.createElement(ModuleHead, { icon: "pen", title: "继续上次工作" }, import_react5.default.createElement(Button, { size: "sm", icon: "plus", onClick: onNew }, "新建稿件"), import_react5.default.createElement(Button, { size: "sm", variant: "ghost", onClick: onPick }, "打开已有稿件")), recent.length === 0 ? import_react5.default.createElement(EmptyRow, { text: allArticles.length ? "还没有最近编辑的稿件。" : "还没有稿件，新建一篇开始写作。" }, import_react5.default.createElement(Button, { size: "sm", icon: "plus", onClick: onNew }, "新建稿件"), allArticles.length ? import_react5.default.createElement(Button, { size: "sm", variant: "ghost", onClick: onPick }, "打开已有稿件") : null) : recent.map((a) => import_react5.default.createElement("button", { key: a.id, type: "button", className: "pwb-item clickable", style: { alignItems: "center", width: "100%", textAlign: "left" }, onClick: () => onOpen(a) }, import_react5.default.createElement("span", { className: "pwb-item-main" }, import_react5.default.createElement("span", { className: "title", style: { display: "block" } }, a.title || "未命名"), import_react5.default.createElement("span", { style: { display: "block", fontSize: 12, color: "var(--pwb-muted)" } }, "最近编辑 " + (a.updatedAt || "").slice(0, 10))), import_react5.default.createElement(Icon, { name: "arrowRight", size: 14 }))));
}
function GoalsModule({ today, onNew, onOpen, onAll }) {
  const goals = today.goalSummaries;
  return import_react5.default.createElement("section", { className: "pwb-module", "data-module": "goals" }, import_react5.default.createElement(ModuleHead, { icon: "target", title: "目标摘要" }, goals.length > 6 ? import_react5.default.createElement(Button, { size: "sm", variant: "ghost", onClick: onAll }, "查看全部") : null, import_react5.default.createElement(Button, { size: "sm", icon: "plus", onClick: onNew }, "新建目标")), goals.length === 0 ? import_react5.default.createElement(EmptyRow, { text: "还没有目标。" }, import_react5.default.createElement(Button, { size: "sm", icon: "plus", onClick: onNew }, "新建目标")) : goals.slice(0, 6).map((g) => import_react5.default.createElement("button", { key: g.id, type: "button", className: "pwb-goal-mini", onClick: () => onOpen(g) }, import_react5.default.createElement("div", { className: "pwb-row", style: { justifyContent: "space-between", gap: 8 } }, import_react5.default.createElement("span", { className: "pwb-goal-mini-title" }, g.title), import_react5.default.createElement("span", { style: { fontSize: 12, color: "var(--pwb-muted)", whiteSpace: "nowrap" } }, g.progress?.label || "待设置")), import_react5.default.createElement("div", { className: "pwb-goal-mini-meta" }, import_react5.default.createElement("div", { style: { flex: 1 } }, import_react5.default.createElement(ProgressBar, { percent: g.progress?.percent })), g.nextStep ? import_react5.default.createElement("span", { className: "pwb-goal-mini-next" }, "下一步：" + g.nextStep) : null))));
}
function ProgressBar({ percent }) {
  const p = percent == null ? 0 : Math.min(100, Math.max(0, percent));
  return import_react5.default.createElement("div", { className: "pwb-bar" }, import_react5.default.createElement("i", { style: { width: `${p}%` } }));
}
function FocusPicker({ current, onSave, onClose }) {
  const { state } = useWorkbench();
  const [sel, setSel] = import_react5.default.useState(() => [...current]);
  const todos = (state?.tasks || []).filter((t) => t.status !== "done" && t.status !== "cancelled" && !t.archivedAt);
  const toggle = (id) => setSel((s) => s.includes(id) ? s.filter((x) => x !== id) : s.length < 3 ? [...s, id] : s);
  return import_react5.default.createElement(Modal, {
    title: "选择今天三件事",
    onClose,
    width: 520,
    footer: [
      import_react5.default.createElement(Button, { key: "c", variant: "ghost", onClick: onClose }, "取消"),
      import_react5.default.createElement(Button, { key: "o", variant: "primary", icon: "check", onClick: () => onSave(sel) }, `确定（${sel.length}/3）`)
    ]
  }, import_react5.default.createElement("div", { style: { maxHeight: 380, overflowY: "auto" } }, todos.length === 0 ? import_react5.default.createElement(Empty, { hint: "暂无待办，先去「日程与待办」创建一个。" }) : todos.map((t) => import_react5.default.createElement("button", { key: t.id, type: "button", className: "pwb-pick-row", onClick: () => toggle(t.id) }, import_react5.default.createElement("span", { style: { flex: 1, textAlign: "left" } }, t.title), import_react5.default.createElement(Checkbox, { checked: sel.includes(t.id), onChange: () => toggle(t.id) })))));
}
function LayoutModal({ layout, onClose, onSave }) {
  const [rows, setRows] = import_react5.default.useState(() => layout.map((m) => ({ ...m })));
  const [busy, setBusy] = import_react5.default.useState(false);
  const move = (i, dir) => {
    const j = i + dir;
    if (j < 0 || j >= rows.length)
      return;
    const next = rows.slice();
    [next[i], next[j]] = [next[j], next[i]];
    setRows(next);
  };
  const toggleHidden = (i) => setRows((r) => r.map((x, j) => j === i ? { ...x, hidden: !x.hidden } : x));
  const reset = () => setRows(MODULE_DEFS.map((m) => ({ id: m.id, hidden: false })));
  const submit = async () => {
    setBusy(true);
    await onSave(rows);
    setBusy(false);
  };
  return import_react5.default.createElement(Modal, {
    title: "首页布局",
    onClose,
    width: 480,
    footer: [
      import_react5.default.createElement(Button, { key: "r", variant: "ghost", onClick: reset, style: { marginRight: "auto" } }, "恢复默认"),
      import_react5.default.createElement(Button, { key: "c", variant: "ghost", onClick: onClose }, "取消"),
      import_react5.default.createElement(Button, { key: "o", variant: "primary", icon: "check", onClick: submit, disabled: busy }, "保存布局")
    ]
  }, import_react5.default.createElement("div", { style: { fontSize: 13, color: "var(--pwb-muted)", marginBottom: 8 } }, "调整首页模块的顺序，或隐藏暂时不用的模块。"), rows.map((m, i) => import_react5.default.createElement("div", { key: m.id, className: "pwb-layout-row", "data-hidden": m.hidden ? "1" : "0" }, import_react5.default.createElement("span", { className: "pwb-layout-label" }, MODULE_LABEL[m.id] || m.id), import_react5.default.createElement(Button, { size: "sm", variant: "ghost", icon: "up", "aria-label": `上移${MODULE_LABEL[m.id] || ""}`, onClick: () => move(i, -1), disabled: i === 0 }), import_react5.default.createElement(Button, { size: "sm", variant: "ghost", icon: "down", "aria-label": `下移${MODULE_LABEL[m.id] || ""}`, onClick: () => move(i, 1), disabled: i === rows.length - 1 }), import_react5.default.createElement(Button, { size: "sm", variant: "ghost", icon: m.hidden ? "eyeOff" : "eye", "aria-label": m.hidden ? `显示${MODULE_LABEL[m.id] || ""}` : `隐藏${MODULE_LABEL[m.id] || ""}`, onClick: () => toggleHidden(i) }))));
}

// src/client/pages/inbox.jsx
var import_react6 = __toESM(require("react"), 1);
function InboxPage() {
  const { state, run, refresh } = useWorkbench();
  const [filter, setFilter] = import_react6.default.useState("unprocessed");
  const [text, setText] = import_react6.default.useState("");
  const [active, setActive] = import_react6.default.useState(null);
  const [selected, setSelected] = import_react6.default.useState([]);
  const [items, setItems] = import_react6.default.useState([]);
  const [editing, setEditing] = import_react6.default.useState(null);
  const captures = (state?.captures || []).filter((c) => filter === "all" ? true : c.status === filter);
  const quickAdd = async () => {
    const t = text.trim();
    if (!t)
      return;
    setText("");
    await run(() => api.create("captures", { text: t }), { successMsg: "已记录" });
  };
  const startSplit = async (cap) => {
    const res = await run(() => api.aiSplit(cap.id));
    if (res.ok) {
      setActive({ capture: cap, run: res.res.run, engine: res.res.engine });
      setItems((res.res.items || []).map((it) => ({ ...it })));
      setSelected((res.res.items || []).map(() => true));
    }
  };
  const apply = async () => {
    const picked = items.filter((_, i) => selected[i]);
    const res = await run(() => api.aiApply(active.run.id, picked), { successMsg: "已整理" });
    if (res.ok) {
      setActive(null);
      refresh();
    }
  };
  return import_react6.default.createElement("div", { className: "pwb-section" }, import_react6.default.createElement("div", { className: "pwb-page-head" }, import_react6.default.createElement("div", null, import_react6.default.createElement("h1", { className: "pwb-h1" }, "收集箱"), import_react6.default.createElement("p", { className: "pwb-sub" }, "先记录，再异步整理。可拆成待办、日程、灵感或素材；点击记录文字可编辑。"))), import_react6.default.createElement("div", { className: "pwb-card", style: { marginBottom: 16 } }, import_react6.default.createElement("div", { className: "pwb-row", style: { gap: 8 } }, import_react6.default.createElement(Textarea, { value: text, onChange: (e) => setText(e.target.value), placeholder: "记录文字、链接或想法…（例如：明天下午三点去银行，研究 AI 出海工具，失业焦虑可以写篇文章）", rows: 2, style: { flex: 1 } }), import_react6.default.createElement(Button, { variant: "primary", icon: "plus", onClick: quickAdd, disabled: !text.trim() }, "记录"))), import_react6.default.createElement("div", { className: "pwb-row", style: { marginBottom: 12, gap: 6 } }, [["unprocessed", "未整理"], ["processed", "已处理"], ["archived", "已归档"], ["all", "全部"]].map(([k, l]) => import_react6.default.createElement(Button, { key: k, size: "sm", variant: filter === k ? "primary" : "ghost", onClick: () => setFilter(k) }, l))), captures.length === 0 ? import_react6.default.createElement(Empty, { title: "这里很干净", hint: "用上面的输入框记录一条灵感或待办。" }) : captures.map((c) => import_react6.default.createElement("div", { key: c.id, className: "pwb-item" }, import_react6.default.createElement("div", { style: { flex: 1, minWidth: 0 } }, import_react6.default.createElement("button", { type: "button", className: "pwb-item-title-btn", style: { whiteSpace: "pre-wrap" }, title: "点击编辑记录", onClick: () => setEditing(c) }, c.text), import_react6.default.createElement("div", { className: "pwb-row", style: { gap: 6, marginTop: 4 } }, c.link ? import_react6.default.createElement(Tag, { tone: "blue" }, "链接") : null, import_react6.default.createElement("span", { style: { fontSize: 12, color: "var(--pwb-muted)" } }, (c.createdAt || "").slice(0, 10)), c.derivedIds?.length ? import_react6.default.createElement(Tag, { tone: "green" }, `已派生 ${c.derivedIds.length} 项`) : null)), c.status === "unprocessed" ? import_react6.default.createElement(Button, { size: "sm", variant: "primary", icon: "spark", onClick: () => startSplit(c) }, "整理") : c.status === "processed" ? import_react6.default.createElement(Button, { size: "sm", variant: "ghost", icon: "back", onClick: () => run(() => api.undoCapture(c.id), { successMsg: "已撤销" }) }, "撤销") : null)), active ? import_react6.default.createElement(Modal, {
    title: "拆分预览",
    onClose: () => setActive(null),
    width: 620,
    footer: [
      import_react6.default.createElement(Button, { key: "c", variant: "ghost", onClick: () => setActive(null) }, "取消"),
      import_react6.default.createElement(Button, { key: "o", variant: "primary", icon: "check", onClick: apply, disabled: !selected.some(Boolean) }, "确认创建")
    ]
  }, import_react6.default.createElement("div", { style: { fontSize: 13, color: "var(--pwb-muted)", marginBottom: 8 } }, "引擎：" + (active.engine === "model" ? "模型" : "离线规则") + " · 可逐项修改或取消，确认后才会写入。"), items.map((it, i) => import_react6.default.createElement("div", { key: i, className: "pwb-item", style: { alignItems: "center" } }, import_react6.default.createElement(Checkbox, { checked: selected[i], onChange: () => setSelected((s) => s.map((v, j) => j === i ? !v : v)) }), import_react6.default.createElement("div", { style: { flex: 1, display: "flex", flexDirection: "column", gap: 4 } }, import_react6.default.createElement(Tag, { tone: it.type === "event" ? "blue" : it.type === "inspiration" ? "purple" : "green" }, { task: "待办", event: "日程", inspiration: "灵感", material: "素材" }[it.type] || it.type), it.type === "inspiration" || it.type === "material" ? import_react6.default.createElement(Textarea, { rows: 2, value: it.content || "", onChange: (e) => setItems((arr) => arr.map((x, j) => j === i ? { ...x, content: e.target.value } : x)) }) : import_react6.default.createElement(Input, { value: it.title || "", onChange: (e) => setItems((arr) => arr.map((x, j) => j === i ? { ...x, title: e.target.value } : x)) }), it.type === "event" ? import_react6.default.createElement("div", { style: { fontSize: 12, color: "var(--pwb-muted)" } }, `${it.startDate || "日期待定"} ${it.allDay ? "全天" : it.startTime || ""}${it.needsConfirm ? " · 待确认" : ""}`) : null)))) : null, editing ? import_react6.default.createElement(CaptureModal, { capture: editing, onClose: () => setEditing(null), onSaved: () => setEditing(null) }) : null);
}

// src/client/pages/calendar.jsx
var import_react7 = __toESM(require("react"), 1);
function CalendarPage({ navigate }) {
  const { state, run, refresh } = useWorkbench();
  const [view, setView] = import_react7.default.useState("list");
  const [anchor, setAnchor] = import_react7.default.useState(() => todayKey());
  const [selectedDate, setSelectedDate] = import_react7.default.useState(() => todayKey());
  const [rangeEvents, setRangeEvents] = import_react7.default.useState([]);
  const [editingTask, setEditingTask] = import_react7.default.useState(null);
  const [editingEvent, setEditingEvent] = import_react7.default.useState(null);
  const [dayDetail, setDayDetail] = import_react7.default.useState(null);
  const [lastDeleted, setLastDeleted] = import_react7.default.useState(null);
  const loadRange = import_react7.default.useCallback(async () => {
    if (view === "list")
      return;
    const from = view === "day" ? anchor : view === "week" ? weekStart(anchor) : monthStart(anchor);
    const to = view === "day" ? anchor : view === "week" ? addDays(from, 6) : monthEnd(anchor);
    try {
      const r = await api.eventsRange(from, to);
      setRangeEvents(r.items || []);
    } catch {
      setRangeEvents([]);
    }
  }, [view, anchor]);
  import_react7.default.useEffect(() => {
    loadRange();
  }, [loadRange, state]);
  const tasks = (state?.tasks || []).filter((t) => !t.archivedAt);
  const byDate = import_react7.default.useMemo(() => {
    const map = new Map;
    const ensure = (d) => {
      if (!map.has(d))
        map.set(d, { events: [], tasks: [] });
      return map.get(d);
    };
    for (const e of rangeEvents)
      ensure(e.startDate).events.push(e);
    for (const t of tasks)
      if (t.due)
        ensure(t.due).tasks.push(t);
    for (const v of map.values()) {
      v.events.sort((a, b) => (a.allDay ? "00:00" : a.startTime || "00:00").localeCompare(b.allDay ? "00:00" : b.startTime || "00:00"));
    }
    return map;
  }, [rangeEvents, tasks]);
  const openDay = (d) => {
    setSelectedDate(d);
    setDayDetail(d);
  };
  const openEvent = (e) => {
    setDayDetail(null);
    setEditingEvent(e);
  };
  const openTask = (t) => {
    setDayDetail(null);
    setEditingTask(t);
  };
  const onEventSaved = () => {
    setEditingEvent(null);
    loadRange();
    refresh();
  };
  const onTaskSaved = () => {
    setEditingTask(null);
    loadRange();
    refresh();
  };
  const onDeleted = (kind, res, title) => {
    const r = res?.recycle;
    setEditingEvent(null);
    setEditingTask(null);
    setDayDetail(null);
    if (r?.recycleId)
      setLastDeleted({ kind, recycleId: r.recycleId, title });
    loadRange();
    refresh();
  };
  const undoDelete = async () => {
    if (!lastDeleted)
      return;
    await run(() => api.restoreRecycled(lastDeleted.recycleId), { successMsg: "已撤销删除" });
    setLastDeleted(null);
    loadRange();
    refresh();
  };
  const startNewEvent = (date) => setEditingEvent({ startDate: date });
  const startNewTask = (date) => setEditingTask({ due: date });
  return import_react7.default.createElement("div", { className: "pwb-section" }, import_react7.default.createElement("div", { className: "pwb-page-head" }, import_react7.default.createElement("div", null, import_react7.default.createElement("h1", { className: "pwb-h1" }, "日程与待办"), import_react7.default.createElement("p", { className: "pwb-sub" }, "截止时间与执行时间分开保存；移动日程不会改变任务截止日期。")), import_react7.default.createElement("div", { className: "pwb-actions" }, [["list", "列表"], ["day", "日"], ["week", "周"], ["month", "月"]].map(([v, l]) => import_react7.default.createElement(Button, { key: v, size: "sm", variant: view === v ? "primary" : "ghost", onClick: () => setView(v), "aria-pressed": view === v }, l)), import_react7.default.createElement(Button, { variant: "primary", size: "sm", icon: "plus", onClick: () => startNewTask(view === "list" ? todayKey() : view === "month" ? selectedDate : anchor) }, "新增待办"), import_react7.default.createElement(Button, { size: "sm", icon: "plus", onClick: () => startNewEvent(view === "list" ? todayKey() : view === "month" ? selectedDate : anchor) }, "新增日程"))), lastDeleted ? import_react7.default.createElement("div", { className: "pwb-undo-bar", role: "status" }, import_react7.default.createElement("span", null, `已删除「${String(lastDeleted.title || "").slice(0, 24)}」`), import_react7.default.createElement("div", { className: "pwb-actions", style: { gap: 6 } }, import_react7.default.createElement(Button, { size: "sm", icon: "undo", onClick: undoDelete }, "撤销"), import_react7.default.createElement(Button, { size: "sm", variant: "ghost", onClick: () => setLastDeleted(null) }, "关闭"))) : null, view !== "list" && import_react7.default.createElement("div", { className: "pwb-toolbar" }, import_react7.default.createElement("div", { className: "pwb-toolbar-group" }, import_react7.default.createElement(Button, { size: "sm", variant: "ghost", icon: "back", "aria-label": "上一页", onClick: () => {
    const d = addDays(anchor, view === "month" ? -1 : view === "week" ? -7 : -1);
    setAnchor(d);
    setSelectedDate(d);
  } }), import_react7.default.createElement("span", { style: { fontWeight: 600, minWidth: 150, textAlign: "center" } }, anchorLabel(anchor, view)), import_react7.default.createElement(Button, { size: "sm", variant: "ghost", icon: "chevron", "aria-label": "下一页", onClick: () => {
    const d = addDays(anchor, view === "month" ? 1 : view === "week" ? 7 : 1);
    setAnchor(d);
    setSelectedDate(d);
  } }), import_react7.default.createElement(Button, { size: "sm", variant: "ghost", onClick: () => {
    setAnchor(todayKey());
    setSelectedDate(todayKey());
  } }, "今天"))), view === "list" ? import_react7.default.createElement(ListView, { tasks, events: state?.events || [], onEditTask: setEditingTask, onEditEvent: (e) => setEditingEvent({ ...e, instanceDate: e.recurrence ? e.startDate : undefined }), onNewEvent: () => startNewEvent(todayKey()), onNewTask: () => startNewTask(todayKey()) }) : view === "month" ? import_react7.default.createElement(MonthView, { anchor, byDate, selectedDate, today: todayKey(), onOpenDay: openDay, onOpenEvent: openEvent, onOpenTask: openTask }) : view === "week" ? import_react7.default.createElement(WeekView, { anchor, byDate, today: todayKey(), selectedDate, onOpenDay: openDay, onOpenEvent: openEvent, onOpenTask: openTask, onAdd: (d) => startNewEvent(d) }) : import_react7.default.createElement(DayAgenda, { date: anchor, events: byDate.get(anchor)?.events || [], tasks: byDate.get(anchor)?.tasks || [], onOpenEvent: openEvent, onOpenTask: openTask, onAddEvent: () => startNewEvent(anchor), onAddTask: () => startNewTask(anchor) }), dayDetail ? import_react7.default.createElement(Modal, {
    title: `${formatCn(dayDetail)} ${weekdayLabel(dayDetail)}${dayDetail === todayKey() ? " · 今天" : ""}`,
    onClose: () => setDayDetail(null),
    width: 560,
    footer: [
      import_react7.default.createElement(Button, { key: "c", variant: "ghost", onClick: () => setDayDetail(null) }, "关闭"),
      import_react7.default.createElement(Button, { key: "t", icon: "plus", onClick: () => {
        setDayDetail(null);
        startNewTask(dayDetail);
      } }, "新增待办"),
      import_react7.default.createElement(Button, { key: "e", variant: "primary", icon: "plus", onClick: () => {
        setDayDetail(null);
        startNewEvent(dayDetail);
      } }, "新增日程")
    ]
  }, import_react7.default.createElement(DayAgenda, { date: dayDetail, events: byDate.get(dayDetail)?.events || [], tasks: byDate.get(dayDetail)?.tasks || [], onOpenEvent: openEvent, onOpenTask: openTask, onAddEvent: () => startNewEvent(dayDetail), onAddTask: () => startNewTask(dayDetail), hideHeading: true })) : null, editingTask ? import_react7.default.createElement(TaskModal, { task: editingTask, defaultDate: editingTask.id ? undefined : editingTask.due || anchor, onClose: () => setEditingTask(null), onSaved: onTaskSaved, onDeleted: (res) => onDeleted("tasks", res, editingTask.title) }) : null, editingEvent ? import_react7.default.createElement(EventModal, { event: editingEvent, defaultDate: anchor, onClose: () => setEditingEvent(null), onSaved: onEventSaved, onDeleted: (res) => onDeleted("events", res, editingEvent.title) }) : null);
}
function ListView({ tasks, events, onEditTask, onEditEvent, onNewEvent, onNewTask }) {
  const { run } = useWorkbench();
  const [filter, setFilter] = import_react7.default.useState("open");
  const today = todayKey();
  const shown = tasks.filter((t) => filter === "open" ? t.status === "todo" || t.status === "doing" : filter === "done" ? t.status === "done" : filter === "overdue" ? t.due && t.due < today && t.status !== "done" && t.status !== "cancelled" : true);
  const sortedEvents = events.slice().sort((a, b) => (a.startDate + (a.startTime || "")).localeCompare(b.startDate + (b.startTime || "")));
  return import_react7.default.createElement("div", { className: "pwb-grid cols-2", style: { marginTop: 8 } }, import_react7.default.createElement("div", { className: "pwb-card" }, import_react7.default.createElement("div", { className: "pwb-row", style: { justifyContent: "space-between", marginBottom: 8 } }, import_react7.default.createElement("div", { className: "pwb-row", style: { gap: 8 } }, import_react7.default.createElement("div", { className: "pwb-h2", style: { margin: 0 } }, "待办"), import_react7.default.createElement(Button, { size: "sm", variant: "ghost", icon: "plus", onClick: onNewTask }, "新增")), import_react7.default.createElement("div", { className: "pwb-actions", style: { gap: 4 } }, [["open", "进行中"], ["done", "已完成"], ["overdue", "逾期"], ["all", "全部"]].map(([k, l]) => import_react7.default.createElement(Button, { key: k, size: "sm", variant: filter === k ? "primary" : "ghost", onClick: () => setFilter(k) }, l)))), shown.map((t) => import_react7.default.createElement("div", { key: t.id, className: "pwb-item", "data-done": t.status === "done" ? "1" : "0", style: { alignItems: "center" } }, import_react7.default.createElement(Checkbox, { checked: t.status === "done", onChange: () => run(() => t.status === "done" ? api.reopenTask(t.id) : api.completeTask(t.id)) }), import_react7.default.createElement("div", { className: "pwb-item-main" }, import_react7.default.createElement("button", { type: "button", className: "pwb-item-title-btn", onClick: () => onEditTask(t) }, t.title), import_react7.default.createElement("div", { className: "pwb-row", style: { gap: 6, marginTop: 2 } }, t.due ? import_react7.default.createElement(Tag, { tone: "blue" }, `截止 ${t.due}`) : null, t.status === "cancelled" ? import_react7.default.createElement(Tag, { tone: "gray" }, "已取消") : null, t.priority > 1 ? import_react7.default.createElement(Tag, { tone: "apricot" }, "重要") : null, t.estimateMin ? import_react7.default.createElement("span", { style: { fontSize: 12, color: "var(--pwb-muted)" } }, `预计 ${t.estimateMin}m`) : null)))), shown.length === 0 ? import_react7.default.createElement(Empty, { hint: filter === "open" ? "没有进行中的待办。" : "没有匹配的待办。" }) : null), import_react7.default.createElement("div", { className: "pwb-card" }, import_react7.default.createElement("div", { className: "pwb-row", style: { justifyContent: "space-between", marginBottom: 8 } }, import_react7.default.createElement("div", { className: "pwb-h2", style: { margin: 0 } }, "日程"), import_react7.default.createElement(Button, { size: "sm", icon: "plus", onClick: onNewEvent }, "新增")), sortedEvents.length === 0 ? import_react7.default.createElement(Empty, { hint: "没有日程。" }) : sortedEvents.map((e) => import_react7.default.createElement("div", { key: e.id, className: "pwb-item", style: { alignItems: "center" } }, import_react7.default.createElement("div", { className: "pwb-item-main" }, import_react7.default.createElement("button", { type: "button", className: "pwb-item-title-btn", onClick: () => onEditEvent(e) }, e.title || "未命名日程"), import_react7.default.createElement("div", { className: "pwb-row", style: { gap: 6, marginTop: 2 } }, import_react7.default.createElement("span", { style: { fontSize: 12, color: "var(--pwb-muted)" } }, `${e.startDate} ${e.allDay ? "全天" : e.startTime || ""}`), e.recurrence?.freq ? import_react7.default.createElement(Tag, { tone: "purple" }, "重复") : null))))));
}
function MonthView({ anchor, byDate, selectedDate, today, onOpenDay, onOpenEvent, onOpenTask }) {
  const start = monthStart(anchor);
  const firstDow = parseKey(start).getDay();
  const daysInMonth = new Date(parseKey(start).getFullYear(), parseKey(start).getMonth() + 1, 0).getDate();
  const cells = [];
  for (let i = 0;i < firstDow; i++)
    cells.push(null);
  for (let d = 1;d <= daysInMonth; d++)
    cells.push(addDays(start, d - 1));
  while (cells.length % 7 !== 0)
    cells.push(null);
  return import_react7.default.createElement("div", { className: "pwb-month", role: "grid", "aria-label": anchorLabel(anchor, "month") }, ["日", "一", "二", "三", "四", "五", "六"].map((w) => import_react7.default.createElement("div", { key: w, className: "pwb-month-wd", role: "columnheader" }, w)), cells.map((d, i) => {
    if (!d)
      return import_react7.default.createElement("div", { key: "x" + i, "aria-hidden": "true" });
    const day = byDate.get(d) || { events: [], tasks: [] };
    const items = [
      ...day.events.map((e) => ({ kind: "event", id: e.instanceId || e.id, title: e.title || "未命名日程", time: e.allDay ? "全天" : e.startTime || "", ref: e })),
      ...day.tasks.map((t) => ({ kind: "task", id: t.id, title: t.title || "未命名待办", time: t.status === "done" ? "已完成" : "", ref: t }))
    ];
    const shown = items.slice(0, 2);
    const rest = items.length - shown.length;
    return import_react7.default.createElement("div", {
      key: d,
      className: "pwb-day-cell",
      role: "button",
      tabIndex: 0,
      "data-today": d === today ? "1" : "0",
      "data-selected": d === selectedDate ? "1" : "0",
      "aria-label": `${formatCn(d)} ${weekdayLabel(d)}，${items.length} 项记录`,
      onClick: () => onOpenDay(d),
      onKeyDown: (e) => {
        if (e.target !== e.currentTarget)
          return;
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onOpenDay(d);
        }
      }
    }, import_react7.default.createElement("div", { className: "pwb-day-head" }, import_react7.default.createElement("span", { className: "pwb-day-num" }, +d.slice(8)), d === today ? import_react7.default.createElement("span", { className: "pwb-day-today-tag" }, "今天") : null), shown.map((it) => import_react7.default.createElement("button", {
      key: it.kind + ":" + it.id,
      type: "button",
      className: "pwb-day-line",
      "data-kind": it.kind,
      title: `${it.time ? it.time + " " : ""}${it.title}`,
      onClick: (e) => {
        e.stopPropagation();
        if (it.kind === "event")
          onOpenEvent(it.ref);
        else
          onOpenTask(it.ref);
      }
    }, import_react7.default.createElement("span", { className: "pwb-day-line-text" }, `${it.time ? it.time + " " : ""}${it.title}`))), rest > 0 ? import_react7.default.createElement("div", { className: "pwb-day-more" }, `还有 ${rest} 项`) : null, items.length === 0 ? import_react7.default.createElement("div", { className: "pwb-day-empty" }, "点击查看 / 新增") : null);
  }));
}
function WeekView({ anchor, byDate, today, selectedDate, onOpenDay, onOpenEvent, onOpenTask, onAdd }) {
  const days = Array.from({ length: 7 }, (_, i) => addDays(weekStart(anchor), i));
  return import_react7.default.createElement("div", { className: "pwb-week", style: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(130px, 1fr))", gap: 8, marginTop: 8 } }, days.map((d) => {
    const day = byDate.get(d) || { events: [], tasks: [] };
    const items = [
      ...day.events.map((e) => ({ kind: "event", id: e.instanceId || e.id, title: e.title || "未命名日程", time: e.allDay ? "全天" : e.startTime || "", ref: e })),
      ...day.tasks.map((t) => ({ kind: "task", id: t.id, title: t.title || "未命名待办", time: "", ref: t }))
    ];
    return import_react7.default.createElement("div", { key: d, className: "pwb-card", "data-today": d === today ? "1" : "0", style: { padding: 10, minHeight: 140, borderColor: d === today ? "var(--pwb-primary)" : undefined } }, import_react7.default.createElement("div", { className: "pwb-row", style: { justifyContent: "space-between", gap: 4, marginBottom: 6 } }, import_react7.default.createElement("button", { type: "button", className: "pwb-item-title-btn", style: { fontSize: 13, fontWeight: 600 }, onClick: () => onOpenDay(d) }, `${d.slice(5)} ${weekdayLabel(d)}${d === today ? " · 今天" : ""}`), import_react7.default.createElement(Button, { size: "sm", variant: "ghost", icon: "plus", "aria-label": `${d} 新增日程`, onClick: () => onAdd(d) })), items.map((it) => import_react7.default.createElement("button", {
      key: it.kind + ":" + it.id,
      type: "button",
      className: "pwb-day-line",
      "data-kind": it.kind,
      onClick: () => it.kind === "event" ? onOpenEvent(it.ref) : onOpenTask(it.ref)
    }, import_react7.default.createElement("span", { className: "pwb-day-line-text" }, `${it.time ? it.time + " " : ""}${it.title}`))), items.length === 0 ? import_react7.default.createElement("div", { className: "pwb-day-empty" }, "暂无安排") : null);
  }));
}
function DayAgenda({ date, events, tasks, onOpenEvent, onOpenTask, onAddEvent, onAddTask, hideHeading }) {
  return import_react7.default.createElement("div", { className: "pwb-day-agenda", style: { marginTop: hideHeading ? 0 : 8 } }, !hideHeading && import_react7.default.createElement("div", { className: "pwb-card" }, import_react7.default.createElement("div", { className: "pwb-row", style: { justifyContent: "space-between", gap: 8, marginBottom: 8 } }, import_react7.default.createElement("div", { className: "pwb-row", style: { gap: 8 } }, import_react7.default.createElement("div", { className: "pwb-h2", style: { margin: 0 } }, `${formatCn(date)} ${weekdayLabel(date)}`), date === todayKey() ? import_react7.default.createElement(Tag, { tone: "green" }, "今天") : null), import_react7.default.createElement("div", { className: "pwb-actions", style: { gap: 6 } }, import_react7.default.createElement(Button, { size: "sm", icon: "plus", onClick: onAddEvent }, "新增日程"), import_react7.default.createElement(Button, { size: "sm", icon: "plus", onClick: onAddTask }, "新增待办"))), import_react7.default.createElement(DayAgendaBody, { events, tasks, onOpenEvent, onOpenTask })), hideHeading && import_react7.default.createElement(DayAgendaBody, { events, tasks, onOpenEvent, onOpenTask }));
}
function DayAgendaBody({ events, tasks, onOpenEvent, onOpenTask }) {
  const { run } = useWorkbench();
  return import_react7.default.createElement(import_react7.default.Fragment, null, import_react7.default.createElement("div", { className: "pwb-day-detail-section" }, import_react7.default.createElement("div", { className: "pwb-h3" }, `日程（${events.length}）`), events.length === 0 ? import_react7.default.createElement("div", { className: "pwb-hint" }, "这一天没有日程。") : events.map((e) => import_react7.default.createElement("button", { key: e.instanceId || e.id, type: "button", className: "pwb-day-detail-row", onClick: () => onOpenEvent(e) }, import_react7.default.createElement("span", { style: { fontSize: 13, color: "var(--pwb-muted)", width: 46, flexShrink: 0 } }, e.allDay ? "全天" : e.startTime || ""), import_react7.default.createElement("span", { style: { flex: 1, minWidth: 0, fontSize: 14 } }, e.title || "未命名日程"), e.recurrence?.freq ? import_react7.default.createElement(Tag, { tone: "purple" }, "重复") : null, import_react7.default.createElement(Icon, { name: "chevron", size: 13 })))), import_react7.default.createElement("div", { className: "pwb-day-detail-section" }, import_react7.default.createElement("div", { className: "pwb-h3" }, `待办（${tasks.length}）`), tasks.length === 0 ? import_react7.default.createElement("div", { className: "pwb-hint" }, "这一天没有到期待办。") : tasks.map((t) => import_react7.default.createElement("div", { key: t.id, className: "pwb-day-detail-row" }, import_react7.default.createElement(Checkbox, { checked: t.status === "done", onChange: () => run(() => t.status === "done" ? api.reopenTask(t.id) : api.completeTask(t.id)) }), import_react7.default.createElement("button", { type: "button", className: "pwb-item-title-btn", style: { flex: 1, textDecoration: t.status === "done" ? "line-through" : "none" }, onClick: () => onOpenTask(t) }, t.title), import_react7.default.createElement(Icon, { name: "chevron", size: 13 })))));
}

// src/client/pages/goals.jsx
var import_react8 = __toESM(require("react"), 1);
var HORIZON = { vision: "长期愿景", year: "年度目标", quarter: "季度目标", project: "项目/里程碑", milestone: "里程碑" };
var STATUS = { active: "进行中", paused: "已暂停", done: "已完成", archived: "已归档" };
function GoalsPage() {
  const { state, run, setProposal, setAiPanelOpen } = useWorkbench();
  const [editing, setEditing] = import_react8.default.useState(null);
  const goals = state?.goals || [];
  const tree = buildTree(goals);
  const breakdown = async (g) => {
    const res = await run(() => api.aiBreakdown(g.id));
    if (res.ok && res.res.items) {
      setProposal({ runId: res.res.run.id, operation: "goalBreakdown", items: res.res.items, engine: res.res.engine });
      setAiPanelOpen(true);
    }
  };
  return import_react8.default.createElement("div", { className: "pwb-section" }, import_react8.default.createElement("div", { className: "pwb-page-head" }, import_react8.default.createElement("div", null, import_react8.default.createElement("h1", { className: "pwb-h1" }, "目标与计划"), import_react8.default.createElement("p", { className: "pwb-sub" }, "从长期愿景到任务，支持跳过层级。进度实时回算，撤销完成自动回退。")), import_react8.default.createElement(Button, { variant: "primary", icon: "plus", onClick: () => setEditing({ title: "", progressType: "task" }) }, "新建目标")), goals.length === 0 ? import_react8.default.createElement(Empty, { title: "还没有目标", hint: "创建一个目标，再把任务关联上去。" }, import_react8.default.createElement(Button, { variant: "primary", icon: "plus", style: { marginTop: 12 }, onClick: () => setEditing({ title: "", progressType: "task" }) }, "新建目标")) : import_react8.default.createElement("div", { className: "pwb-grid", style: { marginTop: 8 } }, tree.map((node) => import_react8.default.createElement(GoalCard, {
    key: node.g.id,
    node,
    depth: 0,
    onEdit: setEditing,
    onBreakdown: breakdown,
    onCheckin: (g) => run(() => api.checkin(g.id, {}), { successMsg: "已打卡" }),
    onMilestone: (g, m, done) => run(() => api.milestone(g.id, { milestoneId: m.id, done })),
    onValue: (g, v) => run(() => api.goalValue(g.id, { current: v }))
  }))), editing ? import_react8.default.createElement(GoalModal, { goal: editing, onClose: () => setEditing(null), onSaved: () => setEditing(null) }) : null);
}
function buildTree(goals) {
  const byParent = new Map;
  const roots = [];
  for (const g of goals) {
    if (!g.parentId)
      roots.push(g);
    else {
      if (!byParent.has(g.parentId))
        byParent.set(g.parentId, []);
      byParent.get(g.parentId).push(g);
    }
  }
  const visit = (g, depth) => [{ g, depth }, ...(byParent.get(g.id) || []).flatMap((c) => visit(c, depth + 1))];
  return roots.flatMap((r) => visit(r, 0));
}
function GoalCard({ node, depth, onEdit, onBreakdown, onCheckin, onMilestone, onValue }) {
  const { g } = node;
  const pct = g.progress?.percent;
  const tone = g.status === "done" ? "green" : g.status === "paused" ? "gray" : g.status === "archived" ? "gray" : "purple";
  return import_react8.default.createElement("div", { className: "pwb-card", style: { marginLeft: depth * 16, marginBottom: 8 } }, import_react8.default.createElement("div", { className: "pwb-row", style: { justifyContent: "space-between" } }, import_react8.default.createElement("div", { className: "pwb-row", style: { gap: 8, minWidth: 0 } }, import_react8.default.createElement(Icon, { name: "target", size: 16 }), import_react8.default.createElement("button", { type: "button", className: "pwb-item-title-btn", style: { fontWeight: 600, fontSize: 15, width: "auto" }, onClick: () => onEdit(g) }, g.title), g.horizon ? import_react8.default.createElement(Tag, { tone }, HORIZON[g.horizon] || g.horizon) : null, g.status !== "active" ? import_react8.default.createElement(Tag, { tone: "gray" }, STATUS[g.status] || g.status) : null), import_react8.default.createElement("div", { className: "pwb-actions", style: { gap: 4 } }, import_react8.default.createElement(Button, { size: "sm", variant: "ghost", icon: "spark", onClick: () => onBreakdown(g) }, "拆解"), import_react8.default.createElement(Button, { size: "sm", variant: "ghost", icon: "settings", "aria-label": `编辑目标 ${g.title}`, onClick: () => onEdit(g) }))), import_react8.default.createElement(Progress, { percent: pct, label: g.progress?.label }), g.progressType === "numeric" && import_react8.default.createElement("div", { className: "pwb-row", style: { marginTop: 8, gap: 6 } }, import_react8.default.createElement(Input, { type: "number", defaultValue: g.numeric?.current ?? 0, style: { width: 90 }, "aria-label": "当前值", onBlur: (e) => {
    if (+e.target.value !== (g.numeric?.current ?? 0))
      onValue(g, +e.target.value);
  } }), import_react8.default.createElement("span", { style: { fontSize: 13, color: "var(--pwb-muted)" } }, `/ ${g.numeric?.target ?? 0} ${g.numeric?.unit || ""}`)), g.progressType === "habit" && import_react8.default.createElement("div", { className: "pwb-row", style: { marginTop: 8 } }, import_react8.default.createElement(Button, { size: "sm", icon: "check", onClick: () => onCheckin(g) }, "打卡"), import_react8.default.createElement("span", { style: { fontSize: 13, color: "var(--pwb-muted)" } }, `目标 ${g.habit?.targetPerPeriod ?? 0} 次/周期`)), g.progressType === "milestone" && (g.milestones || []).length > 0 && import_react8.default.createElement("div", { className: "pwb-col", style: { marginTop: 8, gap: 4 } }, g.milestones.map((m) => import_react8.default.createElement("div", { key: m.id, className: "pwb-row", style: { justifyContent: "space-between" } }, import_react8.default.createElement("div", { className: "pwb-row", style: { gap: 8 } }, import_react8.default.createElement(Checkbox, { checked: !!m.done, onChange: (v) => onMilestone(g, m, v) }), import_react8.default.createElement("span", { style: { fontSize: 14, textDecoration: m.done ? "line-through" : "none", color: m.done ? "var(--pwb-muted)" : undefined } }, m.title)), import_react8.default.createElement("span", { style: { fontSize: 12, color: "var(--pwb-muted)" } }, `权重 ${m.weight}`)))), g.nextStep ? import_react8.default.createElement("div", { style: { fontSize: 13, color: "var(--pwb-muted)", marginTop: 6 } }, "下一步：" + g.nextStep) : null);
}

// src/client/pages/creation.jsx
var import_react9 = __toESM(require("react"), 1);
var TOPIC_COLS = [["planned", "待策划"], ["collecting", "素材收集"], ["writing", "写作中"], ["to_publish", "待发布"], ["published", "已发布"]];
function CreationPage({ params }) {
  const [tab, setTab] = import_react9.default.useState(() => params?.tab || localStorage.getItem("pwb.creationTab") || "inspirations");
  import_react9.default.useEffect(() => {
    if (params?.tab) {
      setTab(params.tab);
      localStorage.setItem("pwb.creationTab", params.tab);
    }
  }, [params?.tab, params?.articleId]);
  const switchTab = (k) => {
    setTab(k);
    localStorage.setItem("pwb.creationTab", k);
  };
  return import_react9.default.createElement("div", { className: "pwb-section" }, import_react9.default.createElement("div", { className: "pwb-page-head" }, import_react9.default.createElement("div", null, import_react9.default.createElement("h1", { className: "pwb-h1" }, "创作中心"), import_react9.default.createElement("p", { className: "pwb-sub" }, "灵感 → 选题 → 策划与素材 → 大纲 → 写作 → 待发布 → 已发布 → 复盘。"))), import_react9.default.createElement("div", { className: "pwb-row", style: { gap: 6, marginBottom: 12 } }, [["inspirations", "灵感池"], ["topics", "选题看板"], ["articles", "写作"]].map(([k, l]) => import_react9.default.createElement(Button, { key: k, size: "sm", variant: tab === k ? "primary" : "ghost", onClick: () => switchTab(k), "aria-pressed": tab === k }, l))), tab === "inspirations" ? import_react9.default.createElement(InspirationsView) : tab === "topics" ? import_react9.default.createElement(TopicsView) : import_react9.default.createElement(ArticlesView, { initialArticleId: params?.articleId }));
}
function InspirationsView() {
  const { state, run, setProposal, setAiPanelOpen, refresh } = useWorkbench();
  const [selected, setSelected] = import_react9.default.useState([]);
  const [filter, setFilter] = import_react9.default.useState("");
  const [editing, setEditing] = import_react9.default.useState(null);
  const inspirations = (state?.inspirations || []).filter((i) => i.status !== "archived");
  const shown = inspirations.filter((i) => !filter || (i.tags || []).includes(filter) || (i.source || "").includes(filter));
  const genTopics = async () => {
    if (!selected.length)
      return;
    const res = await run(() => api.aiTopics(selected));
    if (res.ok && res.res.items) {
      setProposal({ runId: res.res.run.id, operation: "createTopics", items: res.res.items, engine: res.res.engine });
      setAiPanelOpen(true);
    }
  };
  return import_react9.default.createElement("div", null, import_react9.default.createElement("div", { className: "pwb-row", style: { marginBottom: 12, gap: 8 } }, import_react9.default.createElement(Input, { value: filter, onChange: (e) => setFilter(e.target.value), placeholder: "按标签或来源筛选…", style: { width: 200 } }), import_react9.default.createElement(Button, { size: "sm", icon: "plus", onClick: () => setEditing({ title: "", content: "" }) }, "新灵感"), import_react9.default.createElement("div", { style: { flex: 1 } }), import_react9.default.createElement(Button, { variant: "primary", size: "sm", icon: "spark", disabled: !selected.length, onClick: genTopics }, `提炼选题（${selected.length}）`)), shown.length === 0 ? import_react9.default.createElement(Empty, { title: "还没有灵感", hint: "在收集箱记录，或直接新建一条灵感。" }) : import_react9.default.createElement("div", { className: "pwb-grid cols-2" }, shown.map((i) => import_react9.default.createElement("div", { key: i.id, className: "pwb-card", style: { position: "relative" } }, import_react9.default.createElement("div", { style: { position: "absolute", top: 12, left: 12 } }, import_react9.default.createElement(Checkbox, { checked: selected.includes(i.id), onChange: () => setSelected((s) => s.includes(i.id) ? s.filter((x) => x !== i.id) : [...s, i.id]) })), import_react9.default.createElement("div", { style: { paddingLeft: 28 } }, import_react9.default.createElement("div", { style: { fontWeight: 600, fontSize: 15, marginBottom: 4 } }, i.title || "（无标题）"), import_react9.default.createElement("div", { style: { fontSize: 14, color: "var(--pwb-muted)", marginBottom: 8, whiteSpace: "pre-wrap" } }, (i.content || "").slice(0, 160)), import_react9.default.createElement("div", { className: "pwb-row", style: { gap: 4 } }, (i.tags || []).slice(0, 4).map((t) => import_react9.default.createElement(Tag, { key: t, tone: "purple" }, t)), i.source ? import_react9.default.createElement(Tag, { tone: "blue" }, i.source) : null, import_react9.default.createElement("span", { style: { marginLeft: "auto", fontSize: 12, color: "var(--pwb-muted)" } }, (i.createdAt || "").slice(0, 10))), import_react9.default.createElement(Button, { size: "sm", variant: "ghost", icon: "settings", onClick: () => setEditing(i), style: { marginTop: 6 } }, "编辑"))))), editing ? import_react9.default.createElement(InspirationModal, { inspiration: editing, onClose: () => setEditing(null), onSave: async (body, id) => {
    if (id)
      await run(() => api.update("inspirations", id, body));
    else
      await run(() => api.create("inspirations", body));
    setEditing(null);
  } }) : null);
}
function InspirationModal({ inspiration, onSave, onClose }) {
  const [i, setI] = import_react9.default.useState(() => ({ title: inspiration.title || "", content: inspiration.content || "", source: inspiration.source || "", tags: (inspiration.tags || []).join(","), myThoughts: inspiration.myThoughts || "" }));
  return import_react9.default.createElement(Modal, { title: inspiration.id ? "编辑灵感" : "新灵感", onClose, footer: [import_react9.default.createElement(Button, { key: "c", variant: "ghost", onClick: onClose }, "取消"), import_react9.default.createElement(Button, { key: "o", variant: "primary", onClick: () => onSave({ ...i, tags: i.tags ? i.tags.split(/[,，]/).map((s) => s.trim()).filter(Boolean) : [] }, inspiration.id) }, "保存")] }, import_react9.default.createElement(Field, { label: "标题" }, import_react9.default.createElement(Input, { autoFocus: true, value: i.title, onChange: (e) => setI({ ...i, title: e.target.value }), style: { width: "100%" } })), import_react9.default.createElement(Field, { label: "原文 / 想法" }, import_react9.default.createElement(Textarea, { rows: 4, value: i.content, onChange: (e) => setI({ ...i, content: e.target.value }) })), import_react9.default.createElement("div", { className: "pwb-field-row" }, import_react9.default.createElement(Field, { label: "来源" }, import_react9.default.createElement(Input, { value: i.source, onChange: (e) => setI({ ...i, source: e.target.value }) })), import_react9.default.createElement(Field, { label: "标签" }, import_react9.default.createElement(Input, { value: i.tags, onChange: (e) => setI({ ...i, tags: e.target.value }) }))), import_react9.default.createElement(Field, { label: "我的想法" }, import_react9.default.createElement(Textarea, { rows: 2, value: i.myThoughts, onChange: (e) => setI({ ...i, myThoughts: e.target.value }) })));
}
function TopicsView() {
  const { state, run } = useWorkbench();
  const [editing, setEditing] = import_react9.default.useState(null);
  const topics = state?.topics || [];
  const drag = (e, id) => e.dataTransfer.setData("text/plain", id);
  const drop = async (e, status) => {
    e.preventDefault();
    const id = e.dataTransfer.getData("text/plain");
    await run(() => api.act("topics", id, "status", { status }));
  };
  return import_react9.default.createElement("div", null, import_react9.default.createElement(Button, { size: "sm", icon: "plus", onClick: () => setEditing({ title: "", status: "planned" }), style: { marginBottom: 12 } }, "新选题"), import_react9.default.createElement("div", { className: "pwb-kanban" }, TOPIC_COLS.map(([status, label]) => import_react9.default.createElement("div", { key: status, className: "pwb-kcol", onDragOver: (e) => e.preventDefault(), onDrop: (e) => drop(e, status) }, import_react9.default.createElement("h4", null, `${label}（${topics.filter((t) => t.status === status).length}）`), topics.filter((t) => t.status === status).map((t) => import_react9.default.createElement("div", { key: t.id, className: "pwb-card", style: { padding: 10, marginBottom: 8, cursor: "grab" }, draggable: true, onDragStart: (e) => drag(e, t.id), onClick: () => setEditing(t) }, import_react9.default.createElement("div", { style: { fontWeight: 600, fontSize: 14, marginBottom: 4 } }, t.title || "（无标题）"), t.platform ? import_react9.default.createElement(Tag, { tone: "blue" }, t.platform) : null, t.plannedPublishAt ? import_react9.default.createElement("div", { style: { fontSize: 12, color: "var(--pwb-muted)", marginTop: 4 } }, `计划 ${t.plannedPublishAt}`) : null, t.published?.url ? import_react9.default.createElement("a", { href: t.published.url, style: { fontSize: 12 } }, "查看发布") : null))))), editing ? import_react9.default.createElement(TopicModal, { topic: editing, onClose: () => setEditing(null), onSave: async (body, id) => {
    if (id)
      await run(() => api.update("topics", id, body));
    else
      await run(() => api.create("topics", body));
    setEditing(null);
  }, onPublish: (id, pub) => run(() => api.act("topics", id, "publish", pub), { successMsg: "已登记发布" }) }) : null);
}
function TopicModal({ topic, onSave, onClose, onPublish }) {
  const [t, setT] = import_react9.default.useState(() => ({ title: topic.title || "", direction: topic.direction || "", audience: topic.audience || "", painPoint: topic.painPoint || "", coreIdea: topic.coreIdea || "", platform: topic.platform || "", format: topic.format || "", plannedPublishAt: topic.plannedPublishAt || "" }));
  const [pubUrl, setPubUrl] = import_react9.default.useState(topic.published?.url || "");
  return import_react9.default.createElement(Modal, { title: topic.id ? "选题详情" : "新选题", onClose, width: 620, footer: [
    topic.id && topic.status !== "published" ? import_react9.default.createElement(Button, { key: "p", size: "sm", icon: "send", onClick: () => onPublish(topic.id, { platform: t.platform, url: pubUrl }) }, "登记发布") : null,
    import_react9.default.createElement(Button, { key: "c", variant: "ghost", onClick: onClose }, "关闭"),
    import_react9.default.createElement(Button, { key: "o", variant: "primary", onClick: () => onSave({ ...t, plannedPublishAt: t.plannedPublishAt || null }, topic.id) }, "保存")
  ] }, import_react9.default.createElement(Field, { label: "标题" }, import_react9.default.createElement(Input, { autoFocus: true, value: t.title, onChange: (e) => setT({ ...t, title: e.target.value }), style: { width: "100%" } })), import_react9.default.createElement("div", { className: "pwb-field-row" }, import_react9.default.createElement(Field, { label: "平台" }, import_react9.default.createElement(Input, { value: t.platform, onChange: (e) => setT({ ...t, platform: e.target.value }), placeholder: "公众号 / 知乎 / 小红书…" })), import_react9.default.createElement(Field, { label: "形式" }, import_react9.default.createElement(Input, { value: t.format, onChange: (e) => setT({ ...t, format: e.target.value }), placeholder: "长文 / 笔记 / 口播…" })), import_react9.default.createElement(Field, { label: "计划发布" }, import_react9.default.createElement(Input, { type: "date", value: t.plannedPublishAt, onChange: (e) => setT({ ...t, plannedPublishAt: e.target.value }) }))), import_react9.default.createElement(Field, { label: "核心观点" }, import_react9.default.createElement(Textarea, { rows: 2, value: t.coreIdea, onChange: (e) => setT({ ...t, coreIdea: e.target.value }) })), import_react9.default.createElement(Field, { label: "目标读者 / 痛点" }, import_react9.default.createElement("div", { className: "pwb-field-row" }, import_react9.default.createElement(Input, { value: t.audience, placeholder: "目标读者", onChange: (e) => setT({ ...t, audience: e.target.value }) }), import_react9.default.createElement(Input, { value: t.painPoint, placeholder: "读者痛点", onChange: (e) => setT({ ...t, painPoint: e.target.value }) }))));
}
function ArticlesView({ initialArticleId }) {
  const { state, run } = useWorkbench();
  const [articleId, setArticleId] = import_react9.default.useState(() => initialArticleId || localStorage.getItem("pwb.articleId") || null);
  import_react9.default.useEffect(() => {
    if (initialArticleId)
      setArticleId(initialArticleId);
  }, [initialArticleId]);
  const [newTitle, setNewTitle] = import_react9.default.useState("");
  const articles = (state?.articles || []).slice().sort((a, b) => (b.updatedAt || "").localeCompare(a.updatedAt || ""));
  const article = articles.find((a) => a.id === articleId) || null;
  import_react9.default.useEffect(() => {
    if (articleId)
      localStorage.setItem("pwb.articleId", articleId);
  }, [articleId]);
  const createArticle = async () => {
    const t = newTitle.trim() || "未命名稿件";
    const res = await run(() => api.create("articles", { title: t }));
    if (res.ok && res.res?.id)
      setArticleId(res.res.id);
    setNewTitle("");
  };
  return import_react9.default.createElement("div", { style: { display: "flex", gap: 12, height: "calc(100vh - 150px)" } }, import_react9.default.createElement("div", { className: "pwb-card", style: { width: 220, flexShrink: 0, overflowY: "auto" } }, import_react9.default.createElement("div", { className: "pwb-row", style: { gap: 6, marginBottom: 8 } }, import_react9.default.createElement(Input, { value: newTitle, onChange: (e) => setNewTitle(e.target.value), placeholder: "新稿件标题", style: { flex: 1 } }), import_react9.default.createElement(Button, { size: "sm", icon: "plus", onClick: createArticle })), articles.map((a) => import_react9.default.createElement("div", { key: a.id, className: "pwb-nav-item", "data-active": a.id === articleId ? "1" : "0", onClick: () => setArticleId(a.id) }, import_react9.default.createElement(Icon, { name: "pen", size: 14 }), import_react9.default.createElement("span", null, a.title || "未命名")))), article ? import_react9.default.createElement(Editor, { article, key: article.id }) : import_react9.default.createElement(Empty, { title: "选择或新建稿件", hint: "在左侧选择稿件，或输入标题新建。" }));
}
function Editor({ article }) {
  const { state, run, refresh, setProposal, setAiPanelOpen } = useWorkbench();
  const [content, setContent] = import_react9.default.useState(article.content || "");
  const [title, setTitle] = import_react9.default.useState(article.title || "");
  const [saved, setSaved] = import_react9.default.useState(true);
  const [versionOpen, setVersionOpen] = import_react9.default.useState(false);
  const [rewrite, setRewrite] = import_react9.default.useState(null);
  const textareaRef = import_react9.default.useRef(null);
  const saveTimer = import_react9.default.useRef(null);
  import_react9.default.useEffect(() => {
    setContent(article.content || "");
    setTitle(article.title || "");
  }, [article.id]);
  const autosave = (nextTitle, nextContent) => {
    setSaved(false);
    clearTimeout(saveTimer.current);
    saveTimer.current = setTimeout(async () => {
      await run(() => api.update("articles", article.id, { title: nextTitle, content: nextContent }));
      setSaved(true);
    }, 800);
  };
  const onTitle = (v) => {
    setTitle(v);
    autosave(v, content);
  };
  const onContent = (v) => {
    setContent(v);
    autosave(title, v);
  };
  const genOutline = async () => {
    const res = await run(() => api.aiOutline(article.id, article.topicId));
    if (res.ok && res.res.items) {
      setProposal({ runId: res.res.run.id, operation: "createOutline", items: res.res.items, engine: res.res.engine });
      setAiPanelOpen(true);
    }
  };
  const genDraft = async () => {
    const res = await run(() => api.aiDraft(article.id));
    if (res.ok && res.res.run) {
      setProposal({ runId: res.res.run.id, operation: "generateDraft", items: [{ content: res.res.content }], engine: res.res.engine });
      setAiPanelOpen(true);
    }
  };
  const startRewrite = (instruction) => {
    const ta = textareaRef.current;
    const sel = ta ? ta.value.slice(ta.selectionStart, ta.selectionEnd) : "";
    if (!sel) {
      alert("请先在正文中选中要改写的文字");
      return;
    }
    api.aiRewrite(article.id, sel, instruction, content).then((r) => setRewrite({ selection: sel, instruction, result: r.result, engine: r.engine, articleId: article.id }));
  };
  const acceptRewrite = async () => {
    const before = content;
    const after = before.replace(rewrite.selection, rewrite.result);
    await run(() => api.update("articles", article.id, { content: after }));
    setContent(after);
    setRewrite(null);
    refresh();
  };
  const doExport = async (fmt) => {
    const r = await api.exportArticle(article.id);
    const blob = new Blob([fmt === "md" ? r.markdown : r.html], { type: "text/" + (fmt === "md" ? "markdown" : "html") });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `${title || "稿件"}.${fmt === "md" ? "md" : "html"}`;
    a.click();
  };
  const words = (content.match(/[\u4e00-\u9fa5]/g) || []).length + (content.replace(/[\u4e00-\u9fa5]/g, " ").match(/[A-Za-z0-9]+/g) || []).length;
  const outline = article.outline || [];
  return import_react9.default.createElement("div", { className: "pwb-card", style: { flex: 1, display: "flex", flexDirection: "column", minWidth: 0 } }, import_react9.default.createElement("div", { className: "pwb-row", style: { justifyContent: "space-between", borderBottom: "1px solid var(--pwb-border)", paddingBottom: 8, marginBottom: 8 } }, import_react9.default.createElement(Input, { value: title, onChange: (e) => onTitle(e.target.value), style: { border: "none", fontWeight: 600, fontSize: 17, flex: 1, boxShadow: "none" } }), import_react9.default.createElement("div", { className: "pwb-row", style: { gap: 4 } }, import_react9.default.createElement("span", { style: { fontSize: 12, color: "var(--pwb-muted)" } }, saved ? "已保存" : "保存中…"), import_react9.default.createElement(Button, { size: "sm", variant: "ghost", icon: "spark", onClick: genOutline }, "大纲"), import_react9.default.createElement(Button, { size: "sm", variant: "ghost", icon: "spark", onClick: genDraft }, "初稿"), import_react9.default.createElement(Button, { size: "sm", variant: "ghost", icon: "clock", onClick: () => setVersionOpen(true) }, "版本"), import_react9.default.createElement(Button, { size: "sm", variant: "ghost", icon: "download", onClick: () => doExport("md") }, "导出"))), import_react9.default.createElement("div", { className: "pwb-editor", style: { flex: 1, minHeight: 0 } }, outline.length ? import_react9.default.createElement("div", { className: "pwb-editor-outline" }, import_react9.default.createElement("div", { className: "pwb-h3" }, "大纲"), outline.map((o, i) => import_react9.default.createElement("div", { key: i, style: { paddingLeft: (o.level - 1) * 12, fontSize: 13, padding: "3px 0", color: "var(--pwb-muted)" } }, o.text))) : null, import_react9.default.createElement("textarea", { ref: textareaRef, value: content, onChange: (e) => onContent(e.target.value), placeholder: "开始写作…（Markdown）" })), import_react9.default.createElement("div", { className: "pwb-row", style: { gap: 8, borderTop: "1px solid var(--pwb-border)", paddingTop: 8 } }, import_react9.default.createElement("span", { style: { fontSize: 12, color: "var(--pwb-muted)" } }, `${words} 字 · 约 ${Math.max(1, Math.round(words / 400))} 分钟阅读`), import_react9.default.createElement("div", { style: { flex: 1 } }), ["润色", "扩写", "精简", "重写", "举例"].map((op) => import_react9.default.createElement(Button, { key: op, size: "sm", variant: "ghost", onClick: () => startRewrite(op) }, op))), versionOpen ? import_react9.default.createElement(VersionModal, { article, onClose: () => setVersionOpen(false), onRestore: async (vid) => {
    await run(() => api.restoreVersion(article.id, vid), { successMsg: "已恢复" });
    setContent(article.content);
    setVersionOpen(false);
    refresh();
  }, onSave: async (name) => {
    await run(() => api.version(article.id, { name, content }));
    setVersionOpen(false);
  } }) : null, rewrite ? import_react9.default.createElement(RewriteModal, { rewrite, onClose: () => setRewrite(null), onAccept: acceptRewrite, onRetry: () => startRewrite(rewrite.instruction) }) : null);
}
function VersionModal({ article, onClose, onRestore, onSave }) {
  const [name, setName] = import_react9.default.useState("");
  return import_react9.default.createElement(Modal, { title: "版本历史", onClose, footer: [
    import_react9.default.createElement(Input, { key: "n", value: name, placeholder: "新版本名", onChange: (e) => setName(e.target.value), style: { flex: 1 } }),
    import_react9.default.createElement(Button, { key: "s", variant: "primary", size: "sm", onClick: () => onSave(name || `版本 ${article.versions.length + 1}`) }, "保存当前为版本")
  ] }, (article.versions || []).slice().reverse().map((v) => import_react9.default.createElement("div", { key: v.id, className: "pwb-item", style: { alignItems: "center" } }, import_react9.default.createElement("div", { style: { flex: 1 } }, import_react9.default.createElement("div", { className: "title" }, v.name), import_react9.default.createElement("div", { style: { fontSize: 12, color: "var(--pwb-muted)" } }, (v.createdAt || "").slice(0, 16))), import_react9.default.createElement(Button, { size: "sm", variant: "ghost", icon: "back", onClick: () => onRestore(v.id) }, "恢复"))));
}
function RewriteModal({ rewrite, onClose, onAccept, onRetry }) {
  return import_react9.default.createElement(Modal, { title: "改写对比", onClose, width: 620, footer: [
    import_react9.default.createElement(Button, { key: "r", variant: "ghost", icon: "spark", onClick: onRetry }, "重新生成"),
    import_react9.default.createElement(Button, { key: "c", variant: "ghost", onClick: onClose }, "拒绝"),
    import_react9.default.createElement(Button, { key: "a", variant: "primary", icon: "check", onClick: onAccept }, "接受")
  ] }, import_react9.default.createElement("div", { style: { fontSize: 12, color: "var(--pwb-muted)", marginBottom: 8 } }, `指令：${rewrite.instruction} · 引擎：${rewrite.engine === "model" ? "模型" : "离线"}`), import_react9.default.createElement(Field, { label: "原文" }, import_react9.default.createElement("div", { style: { background: "var(--pwb-hover)", borderRadius: 8, padding: 10, fontSize: 14, whiteSpace: "pre-wrap" } }, rewrite.selection)), import_react9.default.createElement(Field, { label: "改写后" }, import_react9.default.createElement("div", { style: { background: "color-mix(in srgb,var(--pwb-primary) 8%,transparent)", borderRadius: 8, padding: 10, fontSize: 14, whiteSpace: "pre-wrap" } }, rewrite.result)));
}

// src/client/pages/phase2.jsx
var import_react10 = __toESM(require("react"), 1);
var fmtKey2 = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
var addDays2 = (k, n) => {
  const d = new Date(k + "T00:00:00");
  d.setDate(d.getDate() + n);
  return fmtKey2(d);
};
var todayKey2 = () => fmtKey2(new Date);
function Phase2Page({ mode }) {
  if (mode === "logs")
    return import_react10.default.createElement(LogsView);
  if (mode === "insights")
    return import_react10.default.createElement(InsightsView);
  if (mode === "contentCalendar")
    return import_react10.default.createElement(ContentCalendarView);
  return import_react10.default.createElement(CommandsView);
}
function LogsView() {
  const { state, run } = useWorkbench();
  const [date, setDate] = import_react10.default.useState(todayKey2());
  const log = (state?.logs || []).find((l) => l.date === date);
  const [form, setForm] = import_react10.default.useState({ summary: "", feelings: "", problems: "", insights: "", reflection: "", tomorrow: "" });
  const [focus, setFocus] = import_react10.default.useState(null);
  const [elapsed, setElapsed] = import_react10.default.useState(0);
  import_react10.default.useEffect(() => {
    setForm({ summary: log?.summary || "", feelings: log?.feelings || "", problems: log?.problems || "", insights: log?.insights || "", reflection: log?.reflection || "", tomorrow: log?.tomorrow || "" });
  }, [date, log?.id]);
  const activeFocus = (state?.focusSessions || []).find((s) => s.status === "running" || s.status === "paused") || null;
  import_react10.default.useEffect(() => {
    setFocus(activeFocus);
    if (activeFocus) {
      const tick = () => setElapsed(focusSeconds(activeFocus));
      tick();
      const t = setInterval(tick, 1000);
      return () => clearInterval(t);
    }
  }, [state?.focusSessions, activeFocus?.id, activeFocus?.status]);
  const save = () => run(() => api.saveLog(date, form), { successMsg: "日志已保存" });
  const genReview = async () => {
    const res = await run(() => api.aiReview(date, date));
    if (res.ok)
      setForm((f) => ({ ...f, summary: res.res.text }));
  };
  return import_react10.default.createElement("div", { className: "pwb-section" }, import_react10.default.createElement("div", { className: "pwb-page-head" }, import_react10.default.createElement("div", null, import_react10.default.createElement("h1", { className: "pwb-h1" }, "工作日志"), import_react10.default.createElement("p", { className: "pwb-sub" }, "每日汇总任务、时间、创作、灵感与目标进展；重新生成不会覆盖你的手写内容。"))), import_react10.default.createElement(FocusCard, { focus: activeFocus, elapsed, setFocus, run }), import_react10.default.createElement("div", { className: "pwb-toolbar", style: { marginTop: 12 } }, import_react10.default.createElement("div", { className: "pwb-toolbar-group" }, import_react10.default.createElement(Button, { size: "sm", variant: "ghost", icon: "back", "aria-label": "前一天", onClick: () => setDate(addDays2(date, -1)) }), import_react10.default.createElement(Input, { type: "date", value: date, onChange: (e) => setDate(e.target.value), "aria-label": "日志日期" }), import_react10.default.createElement(Button, { size: "sm", variant: "ghost", icon: "chevron", "aria-label": "后一天", onClick: () => setDate(addDays2(date, 1)) }), import_react10.default.createElement(Button, { size: "sm", variant: "ghost", onClick: () => setDate(todayKey2()) }, "今天")), import_react10.default.createElement("div", { className: "pwb-toolbar-group" }, import_react10.default.createElement(Button, { size: "sm", icon: "spark", onClick: genReview }, "生成复盘"), import_react10.default.createElement(Button, { size: "sm", variant: "primary", icon: "check", onClick: save }, "保存"))), import_react10.default.createElement("div", { className: "pwb-grid", style: { gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))" } }, [["summary", "今日汇总（客观）", 4], ["feelings", "感受", 2], ["problems", "问题", 2], ["insights", "新认识", 2], ["reflection", "个人反思", 2], ["tomorrow", "明日重点", 2]].map(([k, label, rows]) => import_react10.default.createElement(Field, { key: k, label }, import_react10.default.createElement(Textarea, { rows, value: form[k], onChange: (e) => setForm({ ...form, [k]: e.target.value }) })))));
}
function focusSeconds(s) {
  let sec = 0;
  for (const seg of s.segments || []) {
    if (seg.start && seg.end)
      sec += (new Date(seg.end) - new Date(seg.start)) / 1000;
    else if (seg.start && !seg.end)
      sec += (Date.now() - new Date(seg.start)) / 1000;
  }
  return Math.round(sec);
}
function FocusCard({ focus, elapsed, setFocus, run }) {
  const [title, setTitle] = import_react10.default.useState("");
  const start = () => run(() => api.focusStart({ title: title || "专注" }));
  const mm = String(Math.floor(elapsed / 60)).padStart(2, "0");
  const ss = String(elapsed % 60).padStart(2, "0");
  return import_react10.default.createElement("div", { className: "pwb-card", style: { background: "color-mix(in srgb,var(--pwb-primary) 8%,var(--pwb-surface))" } }, import_react10.default.createElement("div", { className: "pwb-row", style: { justifyContent: "space-between" } }, import_react10.default.createElement("div", { className: "pwb-h2", style: { margin: 0, display: "flex", gap: 6, alignItems: "center" } }, import_react10.default.createElement(Icon, { name: "clock", size: 16 }), "专注模式"), focus ? import_react10.default.createElement(Tag, { tone: focus.status === "running" ? "green" : "gray" }, focus.status === "running" ? "进行中" : "已暂停") : null), focus ? import_react10.default.createElement("div", { style: { textAlign: "center", padding: "18px 0" } }, import_react10.default.createElement("div", { style: { fontSize: 44, fontVariantNumeric: "tabular-nums", fontWeight: 650 } }, `${mm}:${ss}`), import_react10.default.createElement("div", { style: { color: "var(--pwb-muted)", fontSize: 14, marginBottom: 12 } }, focus.title || "专注"), import_react10.default.createElement("div", { className: "pwb-row", style: { justifyContent: "center", gap: 8 } }, focus.status === "running" ? import_react10.default.createElement(Button, { icon: "pause", onClick: () => run(() => api.focusPause(focus.id)) }, "暂停") : import_react10.default.createElement(Button, { icon: "play", onClick: () => run(() => api.focusResume(focus.id)) }, "继续"), import_react10.default.createElement(Button, { variant: "primary", icon: "stop", onClick: () => run(() => api.focusEnd(focus.id, {}), { successMsg: "已结束，实际耗时已计入" }) }, "结束"))) : import_react10.default.createElement("div", { className: "pwb-row", style: { marginTop: 8, gap: 8 } }, import_react10.default.createElement(Input, { value: title, onChange: (e) => setTitle(e.target.value), placeholder: "专注什么？", style: { flex: 1 } }), import_react10.default.createElement(Button, { variant: "primary", icon: "play", onClick: start }, "开始专注")));
}
function InsightsView() {
  const { run, api: a } = useWorkbench();
  const [range, setRange] = import_react10.default.useState(null);
  const [longTerm, setLongTerm] = import_react10.default.useState(null);
  const [platform, setPlatform] = import_react10.default.useState(null);
  const [from, setFrom] = import_react10.default.useState(addDays2(todayKey2(), -6));
  const [to, setTo] = import_react10.default.useState(todayKey2());
  import_react10.default.useEffect(() => {
    a.insightsRange(from, to).then(setRange).catch(() => {});
    a.insights(90).then(setLongTerm).catch(() => {});
    a.platformStats().then((r) => setPlatform(r.items)).catch(() => {});
  }, [from, to]);
  return import_react10.default.createElement("div", { className: "pwb-section" }, import_react10.default.createElement("h1", { className: "pwb-h1" }, "数据洞察"), import_react10.default.createElement("p", { className: "pwb-sub" }, "客观记录与 AI 推断、行动建议分开；缺失数据标记为未知。"), import_react10.default.createElement("div", { className: "pwb-row", style: { gap: 8, marginBottom: 12 } }, import_react10.default.createElement(Input, { type: "date", value: from, onChange: (e) => setFrom(e.target.value) }), import_react10.default.createElement("span", null, "至"), import_react10.default.createElement(Input, { type: "date", value: to, onChange: (e) => setTo(e.target.value) })), import_react10.default.createElement("div", { className: "pwb-grid cols-3" }, import_react10.default.createElement(StatCard, { label: "任务完成率", value: range ? range.taskRate != null ? `${range.taskRate}%` : "—" : "—", sub: range ? `${range.taskDone}/${range.taskTotal}` : "" }), import_react10.default.createElement(StatCard, { label: "实际投入", value: range ? `${range.actualMin}m` : "—", sub: "来自专注计时" }), import_react10.default.createElement(StatCard, { label: "习惯达成率", value: range?.habitRate != null ? `${range.habitRate}%` : "—", sub: range ? `${range.habitGoals} 个习惯目标` : "" }), import_react10.default.createElement(StatCard, { label: "产出稿件", value: range ? String(range.articles) : "—", sub: "本周期" }), import_react10.default.createElement(StatCard, { label: "新增灵感", value: range ? String(range.inspirations) : "—", sub: "本周期" }), import_react10.default.createElement(StatCard, { label: "长期任务完成率（90 天）", value: longTerm ? longTerm.taskRate != null ? `${longTerm.taskRate}%` : "—" : "—", sub: longTerm && longTerm.insufficient ? "数据不足" : "" })), platform && platform.length ? import_react10.default.createElement("div", { className: "pwb-card", style: { marginTop: 12 } }, import_react10.default.createElement("div", { className: "pwb-h2" }, "平台数据（空值=未采集，0=真实为零）"), import_react10.default.createElement("table", { style: { width: "100%", borderCollapse: "collapse", fontSize: 13 } }, import_react10.default.createElement("thead", null, import_react10.default.createElement("tr", null, ["稿件", "平台", "阅读", "点赞", "收藏", "评论", "分享", "涨粉"].map((h) => import_react10.default.createElement("th", { key: h, style: { textAlign: "left", padding: 6, borderBottom: "1px solid var(--pwb-border)", color: "var(--pwb-muted)" } }, h)))), import_react10.default.createElement("tbody", null, platform.map((p) => import_react10.default.createElement("tr", { key: p.id }, [p.title, p.platform, val(p.views), val(p.likes), val(p.favorites), val(p.comments), val(p.shares), val(p.followers)].map((v, i) => import_react10.default.createElement("td", { key: i, style: { padding: 6, borderBottom: "1px solid var(--pwb-border)" } }, v))))))) : null);
}
function val(v) {
  return v == null ? "—" : String(v);
}
function StatCard({ label, value, sub }) {
  return import_react10.default.createElement("div", { className: "pwb-card", style: { textAlign: "center" } }, import_react10.default.createElement("div", { style: { fontSize: 28, fontWeight: 650, color: "var(--pwb-primary-strong)" } }, value), import_react10.default.createElement("div", { style: { fontSize: 13, color: "var(--pwb-muted)" } }, label), sub ? import_react10.default.createElement("div", { style: { fontSize: 12, color: "var(--pwb-muted)" } }, sub) : null);
}
function ContentCalendarView() {
  const { state, run } = useWorkbench();
  const [editing, setEditing] = import_react10.default.useState(null);
  const posts = state?.platformPosts || [];
  const articles = state?.articles || [];
  return import_react10.default.createElement("div", { className: "pwb-section" }, import_react10.default.createElement("h1", { className: "pwb-h1" }, "内容日历"), import_react10.default.createElement("p", { className: "pwb-sub" }, "从原稿派生多平台版本，各版本独立编辑与登记发布；原稿改变不会覆盖派生稿。"), import_react10.default.createElement("div", { className: "pwb-row", style: { gap: 8, marginBottom: 12 } }, import_react10.default.createElement(Button, { size: "sm", icon: "plus", onClick: () => setEditing({ title: "", platform: "公众号", format: "长文", content: "" }) }, "新派生稿")), posts.length === 0 ? import_react10.default.createElement(Empty, { hint: "先写好一篇稿件，再派生平台版本。" }) : import_react10.default.createElement("div", { className: "pwb-grid cols-2" }, posts.map((p) => import_react10.default.createElement("div", { key: p.id, className: "pwb-card" }, import_react10.default.createElement("div", { className: "pwb-row", style: { justifyContent: "space-between" } }, import_react10.default.createElement("div", { style: { fontWeight: 600, fontSize: 15 } }, p.title || "（无标题）"), import_react10.default.createElement(Tag, { tone: p.status === "published" ? "green" : "blue" }, p.platform)), import_react10.default.createElement("div", { style: { fontSize: 13, color: "var(--pwb-muted)", margin: "4px 0" } }, `计划 ${p.plannedPublishAt || "未排期"} · ${p.status === "published" ? "已发布" : "草稿"}`), import_react10.default.createElement("div", { className: "pwb-row", style: { gap: 4 } }, import_react10.default.createElement(Button, { size: "sm", variant: "ghost", onClick: () => setEditing(p) }, "编辑"), import_react10.default.createElement(Button, { size: "sm", variant: "ghost", icon: "send", onClick: () => {
    const url = prompt("发布链接（可留空）");
    run(() => api.publishPost(p.id, { url }));
  } }, "登记发布"))))), editing ? import_react10.default.createElement(PostModal, { post: editing, articles, onClose: () => setEditing(null), onSave: async (body, id) => {
    if (id)
      await run(() => api.update("platformPosts", id, body));
    else
      await run(() => api.create("platformPosts", body));
    setEditing(null);
  }, onMetrics: (id, m) => run(() => api.recordMetrics(id, m), { successMsg: "已记录指标" }) }) : null);
}
function PostModal({ post, articles, onSave, onClose, onMetrics }) {
  const [p, setP] = import_react10.default.useState(() => ({ title: post.title || "", platform: post.platform || "公众号", format: post.format || "长文", content: post.content || "", plannedPublishAt: post.plannedPublishAt || "", sourceArticleId: post.sourceArticleId || "" }));
  const [m, setM] = import_react10.default.useState(() => ({ views: post.metrics?.views ?? "", likes: post.metrics?.likes ?? "", favorites: post.metrics?.favorites ?? "", comments: post.metrics?.comments ?? "", shares: post.metrics?.shares ?? "", followers: post.metrics?.followers ?? "" }));
  const importArticle = (id) => {
    const a = articles.find((x) => x.id === id);
    if (a)
      setP({ ...p, title: a.title, content: a.content, sourceArticleId: id });
  };
  return import_react10.default.createElement(Modal, { title: post.id ? "派生稿" : "新派生稿", onClose, width: 640, footer: [
    post.id ? import_react10.default.createElement(Button, { key: "m", size: "sm", icon: "chart", onClick: () => onMetrics(post.id, Object.fromEntries(Object.entries(m).map(([k, v]) => [k, v === "" ? null : +v]))) }, "记录指标") : null,
    import_react10.default.createElement(Button, { key: "c", variant: "ghost", onClick: onClose }, "取消"),
    import_react10.default.createElement(Button, { key: "o", variant: "primary", onClick: () => onSave({ ...p, plannedPublishAt: p.plannedPublishAt || null, sourceArticleId: p.sourceArticleId || null }, post.id) }, "保存")
  ] }, import_react10.default.createElement(Field, { label: "从稿件派生" }, import_react10.default.createElement(Select, { value: p.sourceArticleId || "", onChange: (e) => importArticle(e.target.value), options: [["", "不派生"], ...articles.map((a) => ({ value: a.id, label: a.title || "未命名" }))] })), import_react10.default.createElement("div", { className: "pwb-field-row" }, import_react10.default.createElement(Field, { label: "标题" }, import_react10.default.createElement(Input, { autoFocus: true, value: p.title, onChange: (e) => setP({ ...p, title: e.target.value }) })), import_react10.default.createElement(Field, { label: "平台" }, import_react10.default.createElement(Input, { value: p.platform, onChange: (e) => setP({ ...p, platform: e.target.value }) })), import_react10.default.createElement(Field, { label: "计划发布" }, import_react10.default.createElement(Input, { type: "date", value: p.plannedPublishAt, onChange: (e) => setP({ ...p, plannedPublishAt: e.target.value }) }))), import_react10.default.createElement(Field, { label: "内容" }, import_react10.default.createElement(Textarea, { rows: 6, value: p.content, onChange: (e) => setP({ ...p, content: e.target.value }) })), post.id && import_react10.default.createElement("div", { className: "pwb-grid cols-3", style: { marginTop: 4 } }, [["views", "阅读"], ["likes", "点赞"], ["favorites", "收藏"], ["comments", "评论"], ["shares", "分享"], ["followers", "涨粉"]].map(([k, l]) => import_react10.default.createElement(Field, { key: k, label: `${l}（空=未采集）` }, import_react10.default.createElement(Input, { type: "number", value: m[k], onChange: (e) => setM({ ...m, [k]: e.target.value }) })))));
}
function CommandsView() {
  const { state, run, pushToast } = useWorkbench();
  const [editing, setEditing] = import_react10.default.useState(null);
  const commands = state?.commands || [];
  return import_react10.default.createElement("div", { className: "pwb-section" }, import_react10.default.createElement("h1", { className: "pwb-h1" }, "快捷指令"), import_react10.default.createElement("p", { className: "pwb-sub" }, "把常用请求保存为可编辑指令，设置适用对象、变量与输出位置。"), import_react10.default.createElement(Button, { size: "sm", icon: "plus", onClick: () => setEditing({ name: "", prompt: "", variables: [], applyTo: "selection", outputTo: "chat" }), style: { marginBottom: 12 } }, "新指令"), commands.length === 0 ? import_react10.default.createElement(Empty, { hint: "例如：提出反方观点、检查 AI 腔、拆成七天行动计划。" }) : import_react10.default.createElement("div", { className: "pwb-grid cols-2" }, commands.map((c) => import_react10.default.createElement("div", { key: c.id, className: "pwb-card" }, import_react10.default.createElement("div", { className: "pwb-row", style: { justifyContent: "space-between" } }, import_react10.default.createElement("div", { style: { fontWeight: 600, fontSize: 15 } }, c.name), import_react10.default.createElement(Tag, { tone: c.enabled ? "green" : "gray" }, c.enabled ? "启用" : "停用")), import_react10.default.createElement("div", { style: { fontSize: 13, color: "var(--pwb-muted)", margin: "6px 0", whiteSpace: "pre-wrap" } }, c.prompt), import_react10.default.createElement("div", { className: "pwb-row", style: { gap: 4 } }, import_react10.default.createElement(Button, { size: "sm", variant: "ghost", onClick: () => setEditing(c) }, "编辑"), import_react10.default.createElement(Button, { size: "sm", variant: "ghost", icon: "play", onClick: () => pushToast("指令已复制：" + c.prompt, "info") }, "运行"))))), editing ? import_react10.default.createElement(CommandModal, { command: editing, onClose: () => setEditing(null), onSave: async (body, id) => {
    if (id)
      await run(() => api.update("commands", id, body));
    else
      await run(() => api.create("commands", body));
    setEditing(null);
  } }) : null);
}
function CommandModal({ command, onSave, onClose }) {
  const [c, setC] = import_react10.default.useState(() => ({ name: command.name || "", prompt: command.prompt || "", variables: (command.variables || []).join(","), applyTo: command.applyTo || "selection", outputTo: command.outputTo || "chat" }));
  return import_react10.default.createElement(Modal, { title: command.id ? "编辑指令" : "新指令", onClose, footer: [import_react10.default.createElement(Button, { key: "c", variant: "ghost", onClick: onClose }, "取消"), import_react10.default.createElement(Button, { key: "o", variant: "primary", onClick: () => onSave({ ...c, variables: c.variables ? c.variables.split(/[,，]/).map((s) => s.trim()).filter(Boolean) : [] }, command.id) }, "保存")] }, import_react10.default.createElement(Field, { label: "名称" }, import_react10.default.createElement(Input, { autoFocus: true, value: c.name, onChange: (e) => setC({ ...c, name: e.target.value }), style: { width: "100%" } })), import_react10.default.createElement(Field, { label: "指令（用 {变量} 作为占位）" }, import_react10.default.createElement(Textarea, { rows: 3, value: c.prompt, onChange: (e) => setC({ ...c, prompt: e.target.value }) })), import_react10.default.createElement("div", { className: "pwb-field-row" }, import_react10.default.createElement(Field, { label: "适用对象" }, import_react10.default.createElement(Select, { value: c.applyTo, onChange: (e) => setC({ ...c, applyTo: e.target.value }), options: [["selection", "选中文字"], ["object", "当前对象"], ["global", "全局"]].map(([v, l]) => ({ value: v, label: l })) })), import_react10.default.createElement(Field, { label: "输出位置" }, import_react10.default.createElement(Select, { value: c.outputTo, onChange: (e) => setC({ ...c, outputTo: e.target.value }), options: [["chat", "助手对话"], ["article", "稿件"], ["log", "日志"]].map(([v, l]) => ({ value: v, label: l })) }))), import_react10.default.createElement(Field, { label: "变量（逗号分隔）" }, import_react10.default.createElement(Input, { value: c.variables, onChange: (e) => setC({ ...c, variables: e.target.value }) })));
}

// src/client/pages/phase3.jsx
var import_react11 = __toESM(require("react"), 1);
function Phase3Page({ mode, params }) {
  if (mode === "library")
    return import_react11.default.createElement(LibraryView, { initialTab: params?.tab });
  if (mode === "lab")
    return import_react11.default.createElement(LabView);
  if (mode === "decisions")
    return import_react11.default.createElement(DecisionsView);
  return import_react11.default.createElement(IncubatorView);
}
function LibraryView({ initialTab }) {
  const [tab, setTab] = import_react11.default.useState(() => initialTab || localStorage.getItem("pwb.libraryTab") || "library");
  import_react11.default.useEffect(() => {
    if (initialTab) {
      setTab(initialTab);
      localStorage.setItem("pwb.libraryTab", initialTab);
    }
  }, [initialTab]);
  const switchTab = (k) => {
    setTab(k);
    localStorage.setItem("pwb.libraryTab", k);
  };
  return import_react11.default.createElement("div", { className: "pwb-section" }, import_react11.default.createElement("h1", { className: "pwb-h1" }, "个人资料库与写作风格"), import_react11.default.createElement("p", { className: "pwb-sub" }, "本地资料与写作风格档案；私人日记默认不发给外部模型，引用区分本人记录、外部材料与 AI 推断。"), import_react11.default.createElement("div", { className: "pwb-row", style: { gap: 6, marginBottom: 12 } }, import_react11.default.createElement(Button, { size: "sm", variant: tab === "library" ? "primary" : "ghost", onClick: () => switchTab("library"), "aria-pressed": tab === "library" }, "资料库"), import_react11.default.createElement(Button, { size: "sm", variant: tab === "styles" ? "primary" : "ghost", onClick: () => switchTab("styles"), "aria-pressed": tab === "styles" }, "风格档案")), tab === "library" ? import_react11.default.createElement(LibraryList) : import_react11.default.createElement(StyleList));
}
function LibraryList() {
  const { state, run } = useWorkbench();
  const [editing, setEditing] = import_react11.default.useState(null);
  const [importing, setImporting] = import_react11.default.useState(false);
  const items = state?.libraryItems || [];
  return import_react11.default.createElement("div", null, import_react11.default.createElement("div", { className: "pwb-row", style: { gap: 8, marginBottom: 12 } }, import_react11.default.createElement(Button, { size: "sm", icon: "upload", onClick: () => setImporting(true) }, "导入 Markdown"), import_react11.default.createElement(Button, { size: "sm", icon: "plus", onClick: () => setEditing({ title: "", content: "" }) }, "新建资料")), items.length === 0 ? import_react11.default.createElement(Empty, { hint: "导入本地 Markdown、文章或读书笔记。" }) : import_react11.default.createElement("div", { className: "pwb-grid cols-2" }, items.map((l) => import_react11.default.createElement("div", { key: l.id, className: "pwb-card" }, import_react11.default.createElement("div", { className: "pwb-row", style: { justifyContent: "space-between" } }, import_react11.default.createElement("div", { style: { fontWeight: 600, fontSize: 15 } }, l.title || "（无标题）"), import_react11.default.createElement(Tag, { tone: l.authScope === "private" ? "apricot" : "green" }, l.authScope === "private" ? "私人" : "可引用")), import_react11.default.createElement("div", { style: { fontSize: 13, color: "var(--pwb-muted)", margin: "6px 0", whiteSpace: "pre-wrap" } }, (l.content || "").slice(0, 160)), import_react11.default.createElement("div", { className: "pwb-row", style: { gap: 4 } }, l.source !== "local" ? import_react11.default.createElement(Tag, { tone: "blue" }, l.source) : null, import_react11.default.createElement(Button, { size: "sm", variant: "ghost", onClick: () => setEditing(l) }, "编辑"))))), editing ? import_react11.default.createElement(LibraryModal, { item: editing, onClose: () => setEditing(null), onSave: async (body, id) => {
    if (id)
      await run(() => api.update("libraryItems", id, body));
    else
      await run(() => api.create("libraryItems", body));
    setEditing(null);
  } }) : null, importing ? import_react11.default.createElement(ImportModal, { onClose: () => setImporting(false), onImport: async (title, content, source) => {
    await run(() => api.create("libraryItems", { title, content, source }), { successMsg: "已导入" });
    setImporting(false);
  } }) : null);
}
function LibraryModal({ item, onSave, onClose }) {
  const [l, setL] = import_react11.default.useState(() => ({ title: item.title || "", content: item.content || "", authScope: item.authScope || "private", tags: (item.tags || []).join(",") }));
  return import_react11.default.createElement(Modal, { title: item.id ? "编辑资料" : "新建资料", onClose, footer: [import_react11.default.createElement(Button, { key: "c", variant: "ghost", onClick: onClose }, "取消"), import_react11.default.createElement(Button, { key: "o", variant: "primary", onClick: () => onSave({ ...l, tags: l.tags ? l.tags.split(/[,，]/).map((s) => s.trim()).filter(Boolean) : [] }, item.id) }, "保存")] }, import_react11.default.createElement(Field, { label: "标题" }, import_react11.default.createElement(Input, { autoFocus: true, value: l.title, onChange: (e) => setL({ ...l, title: e.target.value }), style: { width: "100%" } })), import_react11.default.createElement(Field, { label: "授权范围" }, import_react11.default.createElement(Select, { value: l.authScope, onChange: (e) => setL({ ...l, authScope: e.target.value }), options: [["private", "私人（默认不发给外部模型）"], ["public", "可引用"]].map(([v, label]) => ({ value: v, label })) })), import_react11.default.createElement(Field, { label: "内容" }, import_react11.default.createElement(Textarea, { rows: 8, value: l.content, onChange: (e) => setL({ ...l, content: e.target.value }) })));
}
function ImportModal({ onImport, onClose }) {
  const [title, setTitle] = import_react11.default.useState("");
  const [content, setContent] = import_react11.default.useState("");
  const [source, setSource] = import_react11.default.useState("local");
  return import_react11.default.createElement(Modal, { title: "导入 Markdown / 笔记", onClose, footer: [import_react11.default.createElement(Button, { key: "c", variant: "ghost", onClick: onClose }, "取消"), import_react11.default.createElement(Button, { key: "o", variant: "primary", onClick: () => onImport(title || content.slice(0, 30) || "未命名", content, source) }, "导入")] }, import_react11.default.createElement(Field, { label: "标题" }, import_react11.default.createElement(Input, { autoFocus: true, value: title, onChange: (e) => setTitle(e.target.value), style: { width: "100%" } })), import_react11.default.createElement(Field, { label: "来源" }, import_react11.default.createElement(Select, { value: source, onChange: (e) => setSource(e.target.value), options: [["local", "本地"], ["manual", "手动粘贴"], ["browser", "浏览器收藏"]].map(([v, l]) => ({ value: v, label: l })) })), import_react11.default.createElement(Field, { label: "Markdown 内容" }, import_react11.default.createElement(Textarea, { rows: 10, value: content, onChange: (e) => setContent(e.target.value), placeholder: "粘贴 Markdown 正文…" })));
}
function StyleList() {
  const { state, run } = useWorkbench();
  const [editing, setEditing] = import_react11.default.useState(null);
  const styles = state?.styles || [];
  return import_react11.default.createElement("div", null, import_react11.default.createElement(Button, { size: "sm", icon: "plus", onClick: () => setEditing({ name: "", description: "", samples: [] }), style: { marginBottom: 12 } }, "新建风格档案"), styles.length === 0 ? import_react11.default.createElement(Empty, { hint: "从你指定的样本提取词汇、句式、结构与节奏。" }) : import_react11.default.createElement("div", { className: "pwb-grid cols-2" }, styles.map((s) => import_react11.default.createElement("div", { key: s.id, className: "pwb-card" }, import_react11.default.createElement("div", { className: "pwb-row", style: { justifyContent: "space-between" } }, import_react11.default.createElement("div", { style: { fontWeight: 600, fontSize: 15 } }, s.name), import_react11.default.createElement(Tag, { tone: s.status === "confirmed" ? "green" : "gray" }, s.status === "confirmed" ? "已确认" : "草稿")), import_react11.default.createElement("div", { style: { fontSize: 13, color: "var(--pwb-muted)", margin: "6px 0" } }, s.description), import_react11.default.createElement(Button, { size: "sm", variant: "ghost", onClick: () => setEditing(s) }, "编辑")))), editing ? import_react11.default.createElement(StyleModal, { style: editing, onClose: () => setEditing(null), onSave: async (body, id) => {
    if (id)
      await run(() => api.update("styles", id, body));
    else
      await run(() => api.create("styles", body));
    setEditing(null);
  } }) : null);
}
function StyleModal({ style, onSave, onClose }) {
  const [s, setS] = import_react11.default.useState(() => ({ name: style.name || "", description: style.description || "", samples: (style.samples || []).join(`
`), vocabulary: (style.profile?.vocabulary || []).join(","), sentence: style.profile?.sentence || "", voice: style.profile?.voice || "", banned: (style.profile?.banned || []).join(",") }));
  return import_react11.default.createElement(Modal, { title: style.id ? "编辑风格" : "新建风格", onClose, width: 620, footer: [import_react11.default.createElement(Button, { key: "c", variant: "ghost", onClick: onClose }, "取消"), import_react11.default.createElement(Button, { key: "o", variant: "primary", onClick: () => onSave({ name: s.name, description: s.description, samples: s.samples.split(`
`).filter(Boolean), profile: { vocabulary: s.vocabulary ? s.vocabulary.split(/[,，]/).map((x) => x.trim()).filter(Boolean) : [], sentence: s.sentence, voice: s.voice, banned: s.banned ? s.banned.split(/[,，]/).map((x) => x.trim()).filter(Boolean) : [] } }, style.id) }, "保存")] }, import_react11.default.createElement(Field, { label: "名称" }, import_react11.default.createElement(Input, { autoFocus: true, value: s.name, onChange: (e) => setS({ ...s, name: e.target.value }), style: { width: "100%" } })), import_react11.default.createElement(Field, { label: "描述" }, import_react11.default.createElement(Input, { value: s.description, onChange: (e) => setS({ ...s, description: e.target.value }) })), import_react11.default.createElement(Field, { label: "样本（每行一段）" }, import_react11.default.createElement(Textarea, { rows: 4, value: s.samples, onChange: (e) => setS({ ...s, samples: e.target.value }) })), import_react11.default.createElement(Field, { label: "常用词汇（逗号分隔）" }, import_react11.default.createElement(Input, { value: s.vocabulary, onChange: (e) => setS({ ...s, vocabulary: e.target.value }) })), import_react11.default.createElement(Field, { label: "句式" }, import_react11.default.createElement(Input, { value: s.sentence, onChange: (e) => setS({ ...s, sentence: e.target.value }) })), import_react11.default.createElement(Field, { label: "禁用表达（逗号分隔）" }, import_react11.default.createElement(Input, { value: s.banned, onChange: (e) => setS({ ...s, banned: e.target.value }) })));
}
function LabView() {
  const { state, run } = useWorkbench();
  const [editing, setEditing] = import_react11.default.useState(null);
  const labs = state?.labs || [];
  const plan = async (lab) => {
    const days = ["验证问题与假设", "寻找 5 位目标用户访谈", "搭建最小可用版本/落地页", "获取第一批反馈", "分析反馈并修正", "做一次小规模推广", "复盘并决定继续或放弃"];
    if (!confirm("将创建 7 天的验证任务（可复用目标与日程），确认？"))
      return;
    for (let i = 0;i < 7; i++)
      await run(() => api.create("tasks", { title: `【${lab.title}】第 ${i + 1} 天：${days[i]}`, due: addDaysStr(i + 1) }));
  };
  return import_react11.default.createElement("div", { className: "pwb-section" }, import_react11.default.createElement("h1", { className: "pwb-h1" }, "项目实验室"), import_react11.default.createElement("p", { className: "pwb-sub" }, "记录产品或副业想法、假设与验证；到期对照成功标准记录结果与下一步。"), import_react11.default.createElement(Button, { size: "sm", icon: "plus", onClick: () => setEditing({ title: "", status: "idea" }), style: { marginBottom: 12 } }, "新建实验"), labs.length === 0 ? import_react11.default.createElement(Empty, { hint: "记下一个产品或副业想法。" }) : import_react11.default.createElement("div", { className: "pwb-grid cols-2" }, labs.map((l) => import_react11.default.createElement("div", { key: l.id, className: "pwb-card" }, import_react11.default.createElement("div", { className: "pwb-row", style: { justifyContent: "space-between" } }, import_react11.default.createElement("div", { style: { fontWeight: 600, fontSize: 15 } }, l.title), import_react11.default.createElement(Tag, { tone: l.status === "ended" ? "gray" : l.status === "running" ? "green" : "blue" }, statusLabel(l.status))), import_react11.default.createElement("div", { style: { fontSize: 13, color: "var(--pwb-muted)", margin: "6px 0" } }, l.idea), import_react11.default.createElement("div", { className: "pwb-row", style: { gap: 4 } }, import_react11.default.createElement(Button, { size: "sm", variant: "ghost", onClick: () => setEditing(l) }, "编辑"), import_react11.default.createElement(Button, { size: "sm", variant: "ghost", icon: "spark", onClick: () => plan(l) }, "生成 7 天计划"))))), editing ? import_react11.default.createElement(LabModal, { lab: editing, onClose: () => setEditing(null), onSave: async (body, id) => {
    if (id)
      await run(() => api.update("labs", id, body));
    else
      await run(() => api.create("labs", body));
    setEditing(null);
  } }) : null);
}
function addDaysStr(n) {
  const d = new Date;
  d.setDate(d.getDate() + n);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}
function statusLabel(s) {
  return { idea: "想法", validating: "验证中", running: "进行中", paused: "暂停", ended: "已结束" }[s] || s;
}
function LabModal({ lab, onSave, onClose }) {
  const [l, setL] = import_react11.default.useState(() => ({ title: lab.title || "", idea: lab.idea || "", targetUser: lab.targetUser || "", painPoint: lab.painPoint || "", businessModel: lab.businessModel || "", keyAssumptions: (lab.keyAssumptions || []).join(`
`), successCriteria: lab.successCriteria || "", budget: lab.budget ?? "", actualCost: lab.actualCost ?? "", revenue: lab.revenue ?? "", status: lab.status || "idea", reason: lab.reason || "" }));
  return import_react11.default.createElement(Modal, { title: lab.id ? "编辑实验" : "新建实验", onClose, width: 640, footer: [import_react11.default.createElement(Button, { key: "c", variant: "ghost", onClick: onClose }, "取消"), import_react11.default.createElement(Button, { key: "o", variant: "primary", onClick: () => onSave({ ...l, keyAssumptions: l.keyAssumptions.split(`
`).filter(Boolean), budget: l.budget === "" ? null : +l.budget, actualCost: l.actualCost === "" ? null : +l.actualCost, revenue: l.revenue === "" ? null : +l.revenue }, lab.id) }, "保存")] }, import_react11.default.createElement(Field, { label: "标题" }, import_react11.default.createElement(Input, { autoFocus: true, value: l.title, onChange: (e) => setL({ ...l, title: e.target.value }), style: { width: "100%" } })), import_react11.default.createElement(Field, { label: "想法" }, import_react11.default.createElement(Textarea, { rows: 2, value: l.idea, onChange: (e) => setL({ ...l, idea: e.target.value }) })), import_react11.default.createElement("div", { className: "pwb-field-row" }, import_react11.default.createElement(Field, { label: "目标用户" }, import_react11.default.createElement(Input, { value: l.targetUser, onChange: (e) => setL({ ...l, targetUser: e.target.value }) })), import_react11.default.createElement(Field, { label: "商业模式" }, import_react11.default.createElement(Input, { value: l.businessModel, onChange: (e) => setL({ ...l, businessModel: e.target.value }) }))), import_react11.default.createElement(Field, { label: "关键假设（每行一条）" }, import_react11.default.createElement(Textarea, { rows: 3, value: l.keyAssumptions, onChange: (e) => setL({ ...l, keyAssumptions: e.target.value }) })), import_react11.default.createElement(Field, { label: "成功标准" }, import_react11.default.createElement(Input, { value: l.successCriteria, onChange: (e) => setL({ ...l, successCriteria: e.target.value }) })), import_react11.default.createElement("div", { className: "pwb-field-row" }, import_react11.default.createElement(Field, { label: "预算" }, import_react11.default.createElement(Input, { type: "number", value: l.budget, onChange: (e) => setL({ ...l, budget: e.target.value }) })), import_react11.default.createElement(Field, { label: "实际投入" }, import_react11.default.createElement(Input, { type: "number", value: l.actualCost, onChange: (e) => setL({ ...l, actualCost: e.target.value }) })), import_react11.default.createElement(Field, { label: "收入" }, import_react11.default.createElement(Input, { type: "number", value: l.revenue, onChange: (e) => setL({ ...l, revenue: e.target.value }) })), import_react11.default.createElement(Field, { label: "状态" }, import_react11.default.createElement(Select, { value: l.status, onChange: (e) => setL({ ...l, status: e.target.value }), options: [["idea", "想法"], ["validating", "验证中"], ["running", "进行中"], ["paused", "暂停"], ["ended", "已结束"]].map(([v, label]) => ({ value: v, label })) }))));
}
function DecisionsView() {
  const { state, run } = useWorkbench();
  const [editing, setEditing] = import_react11.default.useState(null);
  const decisions = state?.decisions || [];
  return import_react11.default.createElement("div", { className: "pwb-section" }, import_react11.default.createElement("h1", { className: "pwb-h1" }, "决策记录"), import_react11.default.createElement("p", { className: "pwb-sub" }, "保留当时的判断与后续修订，避免事后改写原始预期。"), import_react11.default.createElement(Button, { size: "sm", icon: "plus", onClick: () => setEditing({ title: "", options: [] }), style: { marginBottom: 12 } }, "新决策"), decisions.length === 0 ? import_react11.default.createElement(Empty, { hint: "记录一个决策及其背景与备选方案。" }) : import_react11.default.createElement("div", { className: "pwb-grid cols-2" }, decisions.map((d) => import_react11.default.createElement("div", { key: d.id, className: "pwb-card" }, import_react11.default.createElement("div", { className: "pwb-row", style: { justifyContent: "space-between" } }, import_react11.default.createElement("div", { style: { fontWeight: 600, fontSize: 15 } }, d.title), d.reviewDate ? import_react11.default.createElement(Tag, { tone: d.reviewDate <= today() ? "apricot" : "blue" }, d.reviewDate <= today() ? "待回顾" : `回顾 ${d.reviewDate}`) : null), import_react11.default.createElement("div", { style: { fontSize: 13, color: "var(--pwb-muted)", margin: "6px 0" } }, d.choice ? `选择：${d.choice}` : (d.background || "").slice(0, 80)), d.result ? import_react11.default.createElement("div", { style: { fontSize: 13, color: "var(--pwb-primary-strong)" } }, `结果：${d.result}`) : null, import_react11.default.createElement(Button, { size: "sm", variant: "ghost", onClick: () => setEditing(d) }, "编辑")))), editing ? import_react11.default.createElement(DecisionModal, { decision: editing, onClose: () => setEditing(null), onSave: async (body, id) => {
    if (id)
      await run(() => api.update("decisions", id, body));
    else
      await run(() => api.create("decisions", body));
    setEditing(null);
  } }) : null);
}
function today() {
  const d = new Date;
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}
function DecisionModal({ decision, onSave, onClose }) {
  const [d, setD] = import_react11.default.useState(() => ({ title: decision.title || "", background: decision.background || "", options: (decision.options || []).map((o) => o.title || o).join(`
`), criteria: decision.criteria || "", choice: decision.choice || "", expectation: decision.expectation || "", risks: decision.risks || "", reviewDate: decision.reviewDate || "", result: decision.result || "", nextSteps: decision.nextSteps || "" }));
  return import_react11.default.createElement(Modal, { title: decision.id ? "编辑决策" : "新决策", onClose, width: 620, footer: [import_react11.default.createElement(Button, { key: "c", variant: "ghost", onClick: onClose }, "取消"), import_react11.default.createElement(Button, { key: "o", variant: "primary", onClick: () => onSave({ ...d, options: d.options.split(`
`).filter(Boolean).map((t) => ({ title: t })), reviewDate: d.reviewDate || null }, decision.id) }, "保存")] }, import_react11.default.createElement(Field, { label: "标题" }, import_react11.default.createElement(Input, { autoFocus: true, value: d.title, onChange: (e) => setD({ ...d, title: e.target.value }), style: { width: "100%" } })), import_react11.default.createElement(Field, { label: "背景" }, import_react11.default.createElement(Textarea, { rows: 2, value: d.background, onChange: (e) => setD({ ...d, background: e.target.value }) })), import_react11.default.createElement(Field, { label: "备选方案（每行一个）" }, import_react11.default.createElement(Textarea, { rows: 3, value: d.options, onChange: (e) => setD({ ...d, options: e.target.value }) })), import_react11.default.createElement("div", { className: "pwb-field-row" }, import_react11.default.createElement(Field, { label: "选择" }, import_react11.default.createElement(Input, { value: d.choice, onChange: (e) => setD({ ...d, choice: e.target.value }) })), import_react11.default.createElement(Field, { label: "回顾日期" }, import_react11.default.createElement(Input, { type: "date", value: d.reviewDate, onChange: (e) => setD({ ...d, reviewDate: e.target.value }) }))), import_react11.default.createElement(Field, { label: "预期" }, import_react11.default.createElement(Input, { value: d.expectation, onChange: (e) => setD({ ...d, expectation: e.target.value }) })), import_react11.default.createElement(Field, { label: "风险" }, import_react11.default.createElement(Input, { value: d.risks, onChange: (e) => setD({ ...d, risks: e.target.value }) })), import_react11.default.createElement(Field, { label: "结果复盘" }, import_react11.default.createElement(Textarea, { rows: 2, value: d.result, onChange: (e) => setD({ ...d, result: e.target.value }) })), import_react11.default.createElement(Field, { label: "下一步" }, import_react11.default.createElement(Input, { value: d.nextSteps, onChange: (e) => setD({ ...d, nextSteps: e.target.value }) })));
}
function IncubatorView() {
  const { state, run, pushToast } = useWorkbench();
  const [editing, setEditing] = import_react11.default.useState(null);
  const incubations = state?.incubations || [];
  const convert = async (i, kind) => {
    if (kind === "topic")
      await run(() => api.create("topics", { title: i.title, coreIdea: i.content, inspirationIds: i.sourceInspirationId ? [i.sourceInspirationId] : [] }), { successMsg: "已转为选题" });
    else if (kind === "task")
      await run(() => api.create("tasks", { title: i.title }), { successMsg: "已转为任务" });
    else if (kind === "lab")
      await run(() => api.create("labs", { title: i.title, idea: i.content }), { successMsg: "已转为实验" });
    await run(() => api.update("incubations", i.id, { status: "converted" }));
  };
  return import_react11.default.createElement("div", { className: "pwb-section" }, import_react11.default.createElement("h1", { className: "pwb-h1" }, "想法孵化器"), import_react11.default.createElement("p", { className: "pwb-sub" }, "暂不执行的灵感转入孵化；新资料出现时推荐相关记录。"), import_react11.default.createElement(Button, { size: "sm", icon: "plus", onClick: () => setEditing({ title: "", content: "" }), style: { marginBottom: 12 } }, "新孵化想法"), incubations.length === 0 ? import_react11.default.createElement(Empty, { hint: "把一个暂不执行的灵感放到这里。" }) : import_react11.default.createElement("div", { className: "pwb-grid cols-2" }, incubations.map((i) => import_react11.default.createElement("div", { key: i.id, className: "pwb-card" }, import_react11.default.createElement("div", { className: "pwb-row", style: { justifyContent: "space-between" } }, import_react11.default.createElement("div", { style: { fontWeight: 600, fontSize: 15 } }, i.title), import_react11.default.createElement(Tag, { tone: i.status === "incubating" ? "purple" : "gray" }, i.status === "incubating" ? "孵化中" : "已转化")), import_react11.default.createElement("div", { style: { fontSize: 13, color: "var(--pwb-muted)", margin: "6px 0" } }, i.content), import_react11.default.createElement("div", { className: "pwb-row", style: { gap: 4, flexWrap: "wrap" } }, i.status === "incubating" ? [["topic", "转选题"], ["task", "转任务"], ["lab", "转实验"]].map(([k, l]) => import_react11.default.createElement(Button, { key: k, size: "sm", variant: "ghost", onClick: () => convert(i, k) }, l)) : null, import_react11.default.createElement(Button, { size: "sm", variant: "ghost", onClick: () => setEditing(i) }, "编辑"))))), editing ? import_react11.default.createElement(IncubationModal, { incubation: editing, onClose: () => setEditing(null), onSave: async (body, id) => {
    if (id)
      await run(() => api.update("incubations", id, body));
    else
      await run(() => api.create("incubations", body));
    setEditing(null);
  } }) : null);
}
function IncubationModal({ incubation, onSave, onClose }) {
  const [i, setI] = import_react11.default.useState(() => ({ title: incubation.title || "", content: incubation.content || "", remindAt: incubation.remindAt || "" }));
  return import_react11.default.createElement(Modal, { title: incubation.id ? "编辑孵化想法" : "新孵化想法", onClose, footer: [import_react11.default.createElement(Button, { key: "c", variant: "ghost", onClick: onClose }, "取消"), import_react11.default.createElement(Button, { key: "o", variant: "primary", onClick: () => onSave({ ...i, remindAt: i.remindAt || null }, incubation.id) }, "保存")] }, import_react11.default.createElement(Field, { label: "标题" }, import_react11.default.createElement(Input, { autoFocus: true, value: i.title, onChange: (e) => setI({ ...i, title: e.target.value }), style: { width: "100%" } })), import_react11.default.createElement(Field, { label: "内容" }, import_react11.default.createElement(Textarea, { rows: 4, value: i.content, onChange: (e) => setI({ ...i, content: e.target.value }) })), import_react11.default.createElement(Field, { label: "稍后提醒" }, import_react11.default.createElement(Input, { type: "date", value: i.remindAt, onChange: (e) => setI({ ...i, remindAt: e.target.value }) })));
}

// src/client/pages/settings.jsx
var import_react12 = __toESM(require("react"), 1);
function SettingsPage() {
  const { state, run, refresh, pushToast } = useWorkbench();
  const s = state?.settings || {};
  const [importData, setImportData] = import_react12.default.useState(null);
  const [backups, setBackups] = import_react12.default.useState([]);
  const [recycle, setRecycle] = import_react12.default.useState(null);
  const [automationEdit, setAutomationEdit] = import_react12.default.useState(null);
  const set = (patch) => run(() => api.saveSettings(patch), { successMsg: "已保存" });
  import_react12.default.useEffect(() => {
    api.backups().then((r) => setBackups(r.items || [])).catch(() => {});
  }, [state]);
  const doBackup = async () => {
    await run(() => api.backup("manual"), { successMsg: "已备份" });
    api.backups().then((r) => setBackups(r.items || []));
  };
  const doRestore = async (name) => {
    if (!confirm(`恢复备份 ${name}？将先自动备份当前数据。`))
      return;
    await run(() => api.restore(name), { successMsg: "已恢复" });
    refresh();
  };
  const doExport = async () => {
    const r = await api.exportData();
    const blob = new Blob([JSON.stringify(r, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "personal-workbench-backup.json";
    a.click();
  };
  const doImport = async () => {
    const res = await run(() => api.importPreview(importData));
    if (res.ok && confirm(`将导入数据（${JSON.stringify(res.res.preview.counts)}），当前数据会自动备份。确认？`)) {
      await run(() => api.importConfirm(importData), { successMsg: "已导入" });
      setImportData(null);
      refresh();
    }
  };
  const automations = state?.automations || [];
  return import_react12.default.createElement("div", { className: "pwb-section" }, import_react12.default.createElement("h1", { className: "pwb-h1" }, "设置"), import_react12.default.createElement("p", { className: "pwb-sub" }, "数据本地优先，可完整备份与恢复；备份不包含凭据。"), import_react12.default.createElement("div", { className: "pwb-card", style: { marginBottom: 12 } }, import_react12.default.createElement("div", { className: "pwb-h2" }, "外观与偏好"), import_react12.default.createElement("div", { className: "pwb-grid cols-2" }, import_react12.default.createElement(SettingRow, { label: "主题" }, import_react12.default.createElement(Select, { value: s.theme || "system", onChange: (e) => set({ theme: e.target.value }), options: [["system", "跟随系统"], ["light", "浅色"], ["dark", "深色"]].map(([v, l]) => ({ value: v, label: l })) })), import_react12.default.createElement(SettingRow, { label: "时区" }, import_react12.default.createElement(Input, { value: s.timezone || "Asia/Shanghai", onChange: (e) => set({ timezone: e.target.value }) })), import_react12.default.createElement(SettingRow, { label: "每周起始日" }, import_react12.default.createElement(Select, { value: String(s.weekStart ?? 1), onChange: (e) => set({ weekStart: +e.target.value }), options: [["1", "周一"], ["0", "周日"]].map(([v, l]) => ({ value: v, label: l })) })), import_react12.default.createElement(SettingRow, { label: "应用内提醒" }, import_react12.default.createElement(Toggle, { checked: s.remindersEnabled !== false, onChange: (v) => set({ remindersEnabled: v }) }))), import_react12.default.createElement("div", { className: "pwb-h3", style: { marginTop: 12 } }, "快捷记录快捷键：Cmd/Ctrl + K（全局，工作台内可用）")), import_react12.default.createElement("div", { className: "pwb-card", style: { marginBottom: 12 } }, import_react12.default.createElement("div", { className: "pwb-h2" }, "AI 上下文与授权"), import_react12.default.createElement("div", { className: "pwb-grid cols-2" }, Object.entries({ includeTasks: "任务", includeEvents: "日程", includeGoals: "目标", includeInspirations: "灵感", includeMaterials: "素材", includeArticles: "稿件" }).map(([k, l]) => import_react12.default.createElement(SettingRow, { key: k, label: `允许 AI 引用${l}` }, import_react12.default.createElement(Toggle, { checked: s.aiContext?.[k] !== false, onChange: (v) => set({ aiContext: { ...s.aiContext || {}, [k]: v } }) }))))), import_react12.default.createElement("div", { className: "pwb-card", style: { marginBottom: 12 } }, import_react12.default.createElement("div", { className: "pwb-row", style: { justifyContent: "space-between" } }, import_react12.default.createElement("div", { className: "pwb-h2", style: { margin: 0 } }, "自动化"), import_react12.default.createElement(Button, { size: "sm", icon: "plus", onClick: () => setAutomationEdit({ name: "", trigger: "daily", instruction: "", outputTo: "log" }) }, "新建")), automations.length === 0 ? import_react12.default.createElement(Empty, { hint: "配置晨间建议、晚间总结、每周复盘等（默认关闭，需手动启用）。" }) : automations.map((a) => import_react12.default.createElement("div", { key: a.id, className: "pwb-item", style: { alignItems: "center" } }, import_react12.default.createElement("div", { style: { flex: 1 } }, import_react12.default.createElement("div", { className: "title" }, a.name), import_react12.default.createElement("div", { style: { fontSize: 12, color: "var(--pwb-muted)" } }, `${triggerLabel(a.trigger)} · ${a.outputTo === "log" ? "写入日志" : "写入收集箱"}`)), import_react12.default.createElement(Toggle, { checked: a.enabled, onChange: (v) => run(() => api.update("automations", a.id, { enabled: v })) }), import_react12.default.createElement(Button, { size: "sm", variant: "ghost", icon: "play", onClick: () => run(() => api.runAutomation(a.id), { successMsg: "已运行" }) }), import_react12.default.createElement(Button, { size: "sm", variant: "ghost", icon: "settings", onClick: () => setAutomationEdit(a) })))), import_react12.default.createElement("div", { className: "pwb-card" }, import_react12.default.createElement("div", { className: "pwb-h2" }, "数据管理"), import_react12.default.createElement("div", { className: "pwb-row", style: { gap: 8, marginBottom: 12 } }, import_react12.default.createElement(Button, { icon: "download", onClick: doBackup }, "立即备份"), import_react12.default.createElement(Button, { icon: "upload", onClick: doExport }, "导出 JSON"), import_react12.default.createElement(Button, { icon: "upload", onClick: () => setImportData("{}") }, "导入 JSON"), import_react12.default.createElement(Button, { icon: "trash", variant: "ghost", onClick: async () => {
    await api.recycle();
    setRecycle("refresh");
  } }, "回收站")), backups.length ? import_react12.default.createElement("div", null, import_react12.default.createElement("div", { className: "pwb-h3" }, "备份列表（最多保留 20 份，自动备份随变更生成）"), backups.slice(0, 10).map((b) => import_react12.default.createElement("div", { key: b.name, className: "pwb-item", style: { alignItems: "center" } }, import_react12.default.createElement("div", { style: { flex: 1, fontSize: 13 } }, b.name), import_react12.default.createElement(Button, { size: "sm", variant: "ghost", icon: "back", onClick: () => doRestore(b.name) }, "恢复")))) : null), importData ? import_react12.default.createElement(ImportModal2, { data: importData, onClose: () => setImportData(null), onImport: doImport, setData: setImportData }) : null, recycle ? import_react12.default.createElement(RecycleModal, { onClose: () => setRecycle(null) }) : null, automationEdit ? import_react12.default.createElement(AutomationModal, { automation: automationEdit, onClose: () => setAutomationEdit(null), onSave: async (body, id) => {
    if (id)
      await run(() => api.update("automations", id, body));
    else
      await run(() => api.create("automations", body));
    setAutomationEdit(null);
  } }) : null);
}
function SettingRow({ label, children }) {
  return import_react12.default.createElement("div", { className: "pwb-row", style: { justifyContent: "space-between" } }, import_react12.default.createElement("span", { style: { fontSize: 14 } }, label), children);
}
function triggerLabel(t) {
  return { daily: "每天", weekly: "每周", monthly: "每月", inbox_reminder: "收集箱提醒", goal_deviation: "目标偏离提醒", decision_review: "决策回顾" }[t] || t;
}
function ImportModal2({ data, setData, onImport, onClose }) {
  const [text, setText] = import_react12.default.useState(data);
  return import_react12.default.createElement(Modal, { title: "导入数据", onClose, footer: [import_react12.default.createElement(Button, { key: "c", variant: "ghost", onClick: onClose }, "取消"), import_react12.default.createElement(Button, { key: "o", variant: "primary", onClick: () => {
    try {
      setData(JSON.parse(text));
      onImport();
    } catch {
      alert("JSON 解析失败");
    }
  } }, "预览并导入")] }, import_react12.default.createElement(Textarea, { rows: 12, value: text, onChange: (e) => setText(e.target.value), placeholder: "粘贴导出的 JSON…" }));
}
function RecycleModal({ onClose }) {
  const { state, run, refresh } = useWorkbench();
  const items = state?.recycle || [];
  return import_react12.default.createElement(Modal, { title: "回收站", onClose, footer: [import_react12.default.createElement(Button, { key: "e", variant: "danger", size: "sm", onClick: async () => {
    if (confirm("清空回收站（永久删除）？")) {
      await run(() => api.emptyRecycle());
      refresh();
    }
  } }, "清空")] }, items.length === 0 ? import_react12.default.createElement(Empty, { hint: "回收站是空的。" }) : items.map((r) => import_react12.default.createElement("div", { key: r.recycleId, className: "pwb-item", style: { alignItems: "center" } }, import_react12.default.createElement("div", { style: { flex: 1 } }, import_react12.default.createElement("div", { className: "title" }, r.object?.title || r.object?.text || r.object?.name || "（无标题）"), import_react12.default.createElement(Tag, { tone: "gray" }, kindLabel(r.kind))), import_react12.default.createElement(Button, { size: "sm", variant: "ghost", onClick: () => run(() => api.restoreRecycled(r.recycleId), { successMsg: "已恢复" }) }, "恢复"), import_react12.default.createElement(Button, { size: "sm", variant: "ghost", icon: "trash", onClick: () => {
    if (confirm("永久删除？"))
      run(() => api.purgeRecycled(r.recycleId));
  } }))));
}
function kindLabel(k) {
  return { tasks: "待办", events: "日程", goals: "目标", inspirations: "灵感", topics: "选题", materials: "素材", articles: "稿件", captures: "收集箱", libraryItems: "资料", styles: "风格", labs: "实验", decisions: "决策", incubations: "孵化", platformPosts: "派生稿", commands: "指令" }[k] || k;
}
function AutomationModal({ automation, onSave, onClose }) {
  const [a, setA] = import_react12.default.useState(() => ({ name: automation.name || "", trigger: automation.trigger || "daily", instruction: automation.instruction || "", outputTo: automation.outputTo || "log", scheduleHour: automation.schedule?.hour ?? 8 }));
  return import_react12.default.createElement(Modal, { title: automation.id ? "编辑自动化" : "新建自动化", onClose, footer: [import_react12.default.createElement(Button, { key: "c", variant: "ghost", onClick: onClose }, "取消"), import_react12.default.createElement(Button, { key: "o", variant: "primary", onClick: () => onSave({ name: a.name, trigger: a.trigger, instruction: a.instruction, outputTo: a.outputTo, schedule: { hour: a.scheduleHour } }, automation.id) }, "保存")] }, import_react12.default.createElement(Field, { label: "名称" }, import_react12.default.createElement(Input, { autoFocus: true, value: a.name, onChange: (e) => setA({ ...a, name: e.target.value }), style: { width: "100%" } })), import_react12.default.createElement("div", { className: "pwb-field-row" }, import_react12.default.createElement(Field, { label: "触发" }, import_react12.default.createElement(Select, { value: a.trigger, onChange: (e) => setA({ ...a, trigger: e.target.value }), options: [["daily", "每天"], ["weekly", "每周"], ["monthly", "每月"], ["inbox_reminder", "收集箱提醒"], ["goal_deviation", "目标偏离提醒"], ["decision_review", "决策回顾"]].map(([v, l]) => ({ value: v, label: l })) })), import_react12.default.createElement(Field, { label: "触发时间（小时）" }, import_react12.default.createElement(Input, { type: "number", value: a.scheduleHour, onChange: (e) => setA({ ...a, scheduleHour: +e.target.value }) })), import_react12.default.createElement(Field, { label: "输出位置" }, import_react12.default.createElement(Select, { value: a.outputTo, onChange: (e) => setA({ ...a, outputTo: e.target.value }), options: [["log", "写入日志"], ["capture", "写入收集箱"]].map(([v, l]) => ({ value: v, label: l })) }))), import_react12.default.createElement(Field, { label: "指令说明" }, import_react12.default.createElement(Textarea, { rows: 2, value: a.instruction, onChange: (e) => setA({ ...a, instruction: e.target.value }) })), import_react12.default.createElement("div", { style: { fontSize: 12, color: "var(--pwb-muted)" } }, "自动化只生成本地草稿；批量修改、删除、外发需另行确认。宿主关闭时无法运行，下次启动补跑当前周期。"));
}

// src/client/App.jsx
var NAV_GROUPS = [
  {
    label: "日常工作",
    items: [
      { id: "today", label: "今天", icon: "today" },
      { id: "inbox", label: "收集箱", icon: "inbox" },
      { id: "calendar", label: "日程与待办", icon: "calendar" }
    ]
  },
  {
    label: "内容创作",
    items: [
      { id: "creation", label: "创作中心", icon: "pen" },
      { id: "contentCalendar", label: "内容日历", icon: "calendar" }
    ]
  },
  {
    label: "目标与复盘",
    items: [
      { id: "goals", label: "目标与计划", icon: "target" },
      { id: "logs", label: "工作日志", icon: "book" },
      { id: "insights", label: "数据洞察", icon: "chart" },
      { id: "commands", label: "快捷指令", icon: "list" }
    ]
  },
  {
    label: "资料与工具",
    items: [
      { id: "library", label: "个人资料库", icon: "library" },
      { id: "lab", label: "项目实验室", icon: "flask" },
      { id: "decisions", label: "决策记录", icon: "decide" },
      { id: "incubator", label: "想法孵化器", icon: "bulb" }
    ]
  }
];
var SETTINGS_ITEM = { id: "settings", label: "设置", icon: "settings" };
var LS_KEY = "dsh-personal-workbench.nav";
var LS_COLLAPSE = "dsh-personal-workbench.navCollapsed";
var KIND_NAV = {
  task: "calendar",
  event: "calendar",
  goal: "goals",
  inspiration: "creation",
  topic: "creation",
  material: "creation",
  article: "creation",
  capture: "inbox",
  log: "logs",
  platformPost: "contentCalendar",
  command: "commands",
  lab: "lab",
  decision: "decisions",
  incubation: "incubator",
  library: "library",
  style: "library",
  aiRun: "today"
};
function WorkbenchSidebarIcon({ size = 16 }) {
  return import_react13.default.createElement(Icon, { name: "dashboard", size });
}
function WorkbenchRoot({ onExit }) {
  return import_react13.default.createElement(import_react13.default.Fragment, null, import_react13.default.createElement("style", null, CSS), import_react13.default.createElement(WorkbenchProvider, null, import_react13.default.createElement(WorkbenchApp, { onExit })));
}
function WorkbenchApp({ onExit }) {
  const { state, loading, aiPanelOpen, setAiPanelOpen } = useWorkbench();
  const [nav, setNav] = import_react13.default.useState(() => localStorage.getItem(LS_KEY) || "today");
  const [pageParams, setPageParams] = import_react13.default.useState(null);
  const [width, setWidth] = import_react13.default.useState(() => window.innerWidth);
  const [navCollapsed, setNavCollapsed] = import_react13.default.useState(() => localStorage.getItem(LS_COLLAPSE) === "1");
  const [drawerOpen, setDrawerOpen] = import_react13.default.useState(false);
  const searchRef = import_react13.default.useRef(null);
  const narrow = width < 900;
  import_react13.default.useEffect(() => {
    const onResize = () => setWidth(window.innerWidth);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);
  const go = import_react13.default.useCallback((id, params) => {
    setNav(id);
    localStorage.setItem(LS_KEY, id);
    setPageParams(params || null);
    setDrawerOpen(false);
  }, []);
  const toggleNav = () => {
    if (narrow)
      setDrawerOpen((v) => !v);
    else
      setNavCollapsed((v) => {
        const next = !v;
        localStorage.setItem(LS_COLLAPSE, next ? "1" : "0");
        return next;
      });
  };
  const theme = state?.settings?.theme || "system";
  const [dark, setDark] = import_react13.default.useState(false);
  import_react13.default.useEffect(() => {
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const compute = () => setDark(theme === "dark" || theme === "system" && mq.matches);
    compute();
    mq.addEventListener("change", compute);
    return () => mq.removeEventListener("change", compute);
  }, [theme]);
  import_react13.default.useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        searchRef.current?.focus();
        searchRef.current?.select?.();
      }
    };
    window.addEventListener("keydown", onKey, true);
    return () => window.removeEventListener("keydown", onKey, true);
  }, []);
  const onSearchNavigate = import_react13.default.useCallback((kind, id) => {
    const target = KIND_NAV[kind] || "today";
    if (kind === "article") {
      localStorage.setItem("pwb.articleId", id);
      localStorage.setItem("pwb.creationTab", "articles");
      go("creation", { tab: "articles", articleId: id });
    } else if (["inspiration", "material", "topic"].includes(kind)) {
      const tab = kind === "topic" ? "topics" : "inspirations";
      localStorage.setItem("pwb.creationTab", tab);
      go("creation", { tab });
    } else if (kind === "style") {
      localStorage.setItem("pwb.libraryTab", "styles");
      go("library", { tab: "styles" });
    } else {
      go(target);
    }
  }, [go]);
  const page = import_react13.default.useMemo(() => {
    switch (nav) {
      case "today":
        return import_react13.default.createElement(TodayPage, { navigate: go });
      case "inbox":
        return import_react13.default.createElement(InboxPage, { navigate: go });
      case "calendar":
        return import_react13.default.createElement(CalendarPage, { navigate: go, params: pageParams });
      case "goals":
        return import_react13.default.createElement(GoalsPage);
      case "creation":
        return import_react13.default.createElement(CreationPage, { params: pageParams, navigate: go });
      case "logs":
        return import_react13.default.createElement(Phase2Page, { mode: "logs" });
      case "insights":
        return import_react13.default.createElement(Phase2Page, { mode: "insights" });
      case "contentCalendar":
        return import_react13.default.createElement(Phase2Page, { mode: "contentCalendar" });
      case "commands":
        return import_react13.default.createElement(Phase2Page, { mode: "commands" });
      case "library":
        return import_react13.default.createElement(Phase3Page, { mode: "library", params: pageParams });
      case "lab":
        return import_react13.default.createElement(Phase3Page, { mode: "lab" });
      case "decisions":
        return import_react13.default.createElement(Phase3Page, { mode: "decisions" });
      case "incubator":
        return import_react13.default.createElement(Phase3Page, { mode: "incubator" });
      case "settings":
        return import_react13.default.createElement(SettingsPage);
      default:
        return import_react13.default.createElement(TodayPage, { navigate: go });
    }
  }, [nav, state, pageParams, go]);
  const navButton = (item) => import_react13.default.createElement("button", {
    key: item.id,
    type: "button",
    className: "pwb-nav-item",
    "data-active": nav === item.id ? "1" : "0",
    "aria-current": nav === item.id ? "page" : undefined,
    title: navCollapsed && !narrow ? item.label : undefined,
    onClick: () => go(item.id)
  }, import_react13.default.createElement(Icon, { name: item.icon, size: 16 }), import_react13.default.createElement("span", { className: "pwb-nav-label" }, item.label));
  const collapsedRail = !narrow && navCollapsed;
  return import_react13.default.createElement("div", { className: "pwb", "data-dark": dark ? "1" : "0" }, import_react13.default.createElement(Topbar, {
    onExit,
    onSearchNavigate,
    searchRef,
    narrow,
    collapsedRail,
    onToggleNav: toggleNav,
    aiPanelOpen,
    setAiPanelOpen
  }), import_react13.default.createElement("div", { className: "pwb-body" }, narrow && drawerOpen ? import_react13.default.createElement("div", { className: "pwb-nav-backdrop", onClick: () => setDrawerOpen(false) }) : null, import_react13.default.createElement("nav", {
    className: "pwb-nav pwb-scroll-thin" + (narrow ? " pwb-nav-drawer" : ""),
    "data-collapsed": collapsedRail ? "1" : "0",
    "data-open": narrow ? drawerOpen ? "1" : "0" : undefined,
    "aria-label": "工作台导航"
  }, import_react13.default.createElement("div", { className: "pwb-nav-scroll pwb-scroll-thin" }, NAV_GROUPS.map((group) => import_react13.default.createElement("div", { key: group.label, className: "pwb-nav-group-wrap" }, import_react13.default.createElement("div", { className: "pwb-nav-group" }, group.label), group.items.map(navButton)))), import_react13.default.createElement("div", { className: "pwb-nav-foot" }, navButton(SETTINGS_ITEM))), import_react13.default.createElement("main", { className: "pwb-main pwb-scroll-thin" }, loading ? import_react13.default.createElement("div", { className: "pwb-empty" }, "加载中…") : page), import_react13.default.createElement(Assistant, { hidden: !aiPanelOpen })));
}
function Topbar({ onExit, onSearchNavigate, searchRef, narrow, collapsedRail, onToggleNav, aiPanelOpen, setAiPanelOpen }) {
  return import_react13.default.createElement("div", { className: "pwb-topbar", "data-window-drag": "" }, import_react13.default.createElement(Button, {
    variant: "ghost",
    size: "sm",
    icon: "menu",
    "aria-label": narrow ? "打开导航" : collapsedRail ? "展开导航" : "折叠导航",
    title: narrow ? undefined : collapsedRail ? "展开导航" : "折叠导航",
    onClick: onToggleNav
  }), import_react13.default.createElement("div", { className: "pwb-logo" }, import_react13.default.createElement("span", { className: "dot" }), "个人工作台"), import_react13.default.createElement(SearchBox, { inputRef: searchRef, onNavigate: onSearchNavigate }), import_react13.default.createElement("div", { className: "pwb-spacer" }), import_react13.default.createElement(Button, { variant: aiPanelOpen ? "primary" : "ghost", size: "sm", icon: "spark", onClick: () => setAiPanelOpen(!aiPanelOpen), "aria-pressed": aiPanelOpen }, "助手"), import_react13.default.createElement(Button, { variant: "ghost", size: "sm", icon: "back", onClick: onExit }, "返回 DSH"));
}
function SearchBox({ inputRef, onNavigate }) {
  const { api } = useWorkbench();
  const [q, setQ] = import_react13.default.useState("");
  const [open, setOpen] = import_react13.default.useState(false);
  const [result, setResult] = import_react13.default.useState(null);
  const [loading, setLoading] = import_react13.default.useState(false);
  const wrapRef = import_react13.default.useRef(null);
  import_react13.default.useEffect(() => {
    if (q.trim().length < 2) {
      setResult(null);
      setLoading(false);
      return;
    }
    setLoading(true);
    const t = setTimeout(async () => {
      try {
        setResult(await api.search(q));
      } catch {
        setResult(null);
      } finally {
        setLoading(false);
      }
    }, 200);
    return () => clearTimeout(t);
  }, [q]);
  import_react13.default.useEffect(() => {
    const onDown = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target))
        setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, []);
  const pick = (it) => {
    setOpen(false);
    setQ("");
    setResult(null);
    onNavigate(it.kind, it.id);
  };
  return import_react13.default.createElement("div", { className: "pwb-search-wrap", ref: wrapRef }, import_react13.default.createElement("div", { className: "pwb-search", "data-window-drag-exclude": "", onClick: () => {
    setOpen(true);
    inputRef.current?.focus();
  } }, import_react13.default.createElement(Icon, { name: "search", size: 15 }), import_react13.default.createElement("input", {
    ref: inputRef,
    className: "pwb-search-input",
    value: q,
    placeholder: "搜索全部模块…",
    "aria-label": "搜索全部模块",
    autoComplete: "off",
    onFocus: () => setOpen(true),
    onChange: (e) => {
      setQ(e.target.value);
      setOpen(true);
    },
    onKeyDown: (e) => {
      if (e.key === "Escape") {
        setOpen(false);
        e.currentTarget.blur();
      }
    }
  }), import_react13.default.createElement("span", { className: "pwb-kbd", "aria-hidden": "true" }, "⌘K")), open && q.trim().length >= 1 ? import_react13.default.createElement("div", { className: "pwb-search-pop", "data-window-drag-exclude": "" }, q.trim().length < 2 ? import_react13.default.createElement("div", { className: "pwb-search-hint" }, "输入至少两个字开始搜索") : loading && !result ? import_react13.default.createElement("div", { className: "pwb-search-hint" }, "搜索中…") : result && result.groups && result.groups.length ? result.groups.map((g) => import_react13.default.createElement("div", { key: g.kind, className: "pwb-search-group" }, import_react13.default.createElement("div", { className: "pwb-search-kind" }, `${kindLabel2(g.kind)} · ${g.count}`), g.items.slice(0, 6).map((it) => import_react13.default.createElement("button", { key: it.id, type: "button", className: "pwb-search-item", onClick: () => pick(it) }, import_react13.default.createElement("div", { className: "pwb-search-item-title" }, it.title || "（无标题）"), it.excerpt ? import_react13.default.createElement("div", { className: "pwb-search-item-sub" }, it.excerpt) : null)))) : import_react13.default.createElement("div", { className: "pwb-search-hint" }, result ? "没有匹配结果" : "搜索中…")) : null);
}
function kindLabel2(k) {
  return { task: "待办", event: "日程", goal: "目标", inspiration: "灵感", topic: "选题", material: "素材", article: "稿件", capture: "收集箱", log: "日志", platformPost: "派生稿", command: "指令", lab: "实验", decision: "决策", incubation: "孵化", library: "资料", style: "风格", aiRun: "AI 记录" }[k] || k;
}

// src/client/index.jsx
var inject = ["slots"];
function apply(ctx) {
  const layout = ctx.get("layout");
  let active = false;
  let prevPanel = null;
  const listeners = new Set;
  const getSnapshot = () => active;
  const subscribe = (fn) => {
    listeners.add(fn);
    return () => listeners.delete(fn);
  };
  const emit = () => {
    for (const fn of listeners)
      fn();
  };
  const readInfo = () => {
    try {
      return layout?.panelInfo?.getSnapshot?.();
    } catch {
      return null;
    }
  };
  const sync = () => {
    const info = readInfo();
    if (!info)
      return;
    const now = info.activePanelId === "personal-workbench";
    if (!now)
      prevPanel = info.activePanelId ?? null;
    if (now !== active) {
      active = now;
      emit();
    }
  };
  let offPanel = null;
  try {
    offPanel = layout?.panelInfo?.subscribe?.(sync);
  } catch {}
  sync();
  const exit = () => {
    try {
      layout.selectPanel(prevPanel ?? null);
    } catch {}
  };
  ctx.effect(() => () => {
    try {
      offPanel?.();
    } catch {}
    try {
      if (readInfo()?.activePanelId === "personal-workbench")
        layout.selectPanel(null);
    } catch {}
  }, "personal-workbench: panel state");
  ctx.slots.inject("main", () => ctx.slots.register({ name: "main", key: "personal-workbench" }, function WorkbenchMainPanel() {
    return null;
  }));
  ctx.slots.inject("sidebar.panellist", () => ctx.slots.register({ name: "sidebar.panellist", id: "personal-workbench", order: 6, label: () => "个人工作台" }, WorkbenchSidebarIcon));
  ctx.slots.inject("shell.overlay", () => ctx.slots.register({ name: "shell.overlay", id: "personal-workbench", order: 60 }, function PortalRoot() {
    const isActive = import_react14.default.useSyncExternalStore(subscribe, getSnapshot);
    if (!isActive)
      return null;
    return import_react_dom.createPortal(import_react14.default.createElement(WorkbenchRoot, { onExit: exit }), document.body);
  }));
}

return module.exports}})