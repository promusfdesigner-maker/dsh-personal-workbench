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
var import_react16 = __toESM(require("react"), 1);
var import_react_dom = require("react-dom");

// src/client/App.jsx
var import_react15 = __toESM(require("react"), 1);

// src/client/store.jsx
var import_react = __toESM(require("react"), 1);

// src/client/api.js
var BASE = "/personal-workbench/api";
function qs(query = {}) {
  const p = new URLSearchParams;
  for (const [k, v] of Object.entries(query || {})) {
    if (v === undefined || v === null || v === "")
      continue;
    p.set(k, String(v));
  }
  const s = p.toString();
  return s ? `?${s}` : "";
}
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
  aiChat: (message, context) => req("POST", "/ai/chat", { message, context }),
  quotesToday: (date) => req("GET", "/quotes/today" + qs({ date })),
  quotesNext: (body) => req("POST", "/quotes/next", body || {}),
  quotesLibrary: (query) => req("GET", "/quotes/library" + qs(query)),
  quotesHistory: (query) => req("GET", "/quotes/history" + qs(query)),
  quoteDetail: (id) => req("GET", `/quotes/${encodeURIComponent(id)}/detail`),
  quoteFavorite: (id, favorite) => req("POST", `/quotes/${encodeURIComponent(id)}/favorite`, favorite === undefined ? {} : { favorite }),
  quoteCreate: (body) => req("POST", "/quotes/custom", body),
  quoteUpdate: (id, body) => req("PUT", `/quotes/custom/${encodeURIComponent(id)}`, body),
  quoteDelete: (id) => req("DELETE", `/quotes/custom/${encodeURIComponent(id)}`),
  quotesExport: () => req("GET", "/quotes/export"),
  quotesImportPreview: (payload) => req("POST", "/quotes/import/preview", { payload }),
  quotesImportConfirm: (payload) => req("POST", "/quotes/import/confirm", { payload }),
  reflections: (query) => req("GET", "/reflections" + qs(query)),
  reflectionCreate: (body) => req("POST", "/reflections", body),
  reflectionUpdate: (id, body) => req("PUT", `/reflections/${encodeURIComponent(id)}`, body),
  reflectionDelete: (id) => req("DELETE", `/reflections/${encodeURIComponent(id)}`),
  reflectionDrafts: (quoteId) => req("GET", "/reflection-drafts" + qs({ quoteId })),
  reflectionDraftSave: (body) => req("POST", "/reflection-drafts", body),
  reflectionDraftDelete: (id) => req("DELETE", `/reflection-drafts/${encodeURIComponent(id)}`),
  inspirationFromQuotePreview: (body) => req("POST", "/inspirations/from-quote/preview", body || {}),
  inspirationFromQuote: (body) => req("POST", "/inspirations/from-quote", body || {}),
  inspirationOrigin: (id) => req("GET", `/inspirations/${encodeURIComponent(id)}/origin`),
  inspirationOriginApply: (id, reflectionIds) => req("POST", `/inspirations/${encodeURIComponent(id)}/origin/apply`, { reflectionIds: reflectionIds || [] }),
  aiLetterStatus: (date) => req("GET", "/ai/letter" + qs({ date })),
  aiLetterGenerate: (body) => req("POST", "/ai/letter", body || {}),
  aiLetterRevoke: (body) => req("POST", "/ai/letter/revoke", body || {}),
  aiLetterRestore: (body) => req("POST", "/ai/letter/restore", body || {}),
  aiInterpret: (body) => req("POST", "/ai/interpret", body || {})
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
  import_react.default.useEffect(() => {
    const onClick = (e) => {
      const t = e.target;
      if (!t || !t.closest)
        return;
      const label = t.closest("label.pwb-q-checkrow");
      if (!label)
        return;
      if (t.closest(".pwb-check"))
        return;
      const cb = label.querySelector(".pwb-check");
      if (cb) {
        e.preventDefault();
        cb.click();
      }
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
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
--pwb-border:#E6E1D8;--pwb-border-strong:#D8D2C6;--pwb-hover:#F1EEE7;--pwb-danger:#B3593F;--pwb-task-ink:#4D6278;
--pwb-radius:12px;--pwb-radius-sm:8px;--pwb-shadow:0 1px 2px rgba(41,51,47,.05),0 4px 16px rgba(41,51,47,.06);}
.pwb[data-dark="1"]{--pwb-bg:#1B1D1C;--pwb-surface:#242726;--pwb-primary:#7FA693;--pwb-primary-strong:#96B8A8;
--pwb-blue:#8FA8C4;--pwb-apricot:#D9B28A;--pwb-purple:#A79BB8;--pwb-text:#E8E9E4;--pwb-muted:#A8AEAA;
--pwb-border:#333836;--pwb-border-strong:#424844;--pwb-hover:#2C302E;--pwb-danger:#D07A60;--pwb-task-ink:#AFC3D6;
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
.pwb-month{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:6px;margin-top:8px;align-items:stretch;}
.pwb-month-wd{text-align:center;font-size:12px;font-weight:600;color:var(--pwb-muted);padding:2px 0;letter-spacing:.02em;}
.pwb-day-cell{position:relative;display:flex;flex-direction:column;align-items:stretch;gap:3px;min-height:106px;padding:7px 4px 6px;border:1px solid var(--pwb-border);border-radius:10px;background:var(--pwb-surface);cursor:pointer;text-align:left;transition:background .15s,border-color .15s;min-width:0;overflow:hidden;}
.pwb-day-cell:hover{border-color:var(--pwb-border-strong);background:var(--pwb-hover);}
.pwb-day-cell:focus-visible{outline:2px solid var(--pwb-primary);outline-offset:1px;}
.pwb-day-cell[data-today="1"]{border-color:var(--pwb-primary);}
.pwb-day-cell[data-selected="1"]{background:color-mix(in srgb,var(--pwb-primary) 10%,var(--pwb-surface));}
.pwb-day-head{display:flex;align-items:center;gap:4px;margin-bottom:2px;min-height:20px;}
.pwb-day-num{font-size:14px;font-weight:600;line-height:1.4;color:var(--pwb-text);}
.pwb-day-today-tag{font-size:10px;font-weight:600;color:#fff;background:var(--pwb-primary);border-radius:4px;padding:0 4px;line-height:1.5;}
.pwb-day-line{display:flex;align-items:center;gap:4px;width:100%;min-width:0;font-size:13px;line-height:1.45;padding:1px 2px;border-radius:5px;text-align:left;color:var(--pwb-primary-strong);background:transparent;cursor:pointer;overflow:hidden;white-space:nowrap;}
.pwb-day-line:hover{background:color-mix(in srgb,var(--pwb-primary) 14%,transparent);}
.pwb-day-line[data-kind="event"]{color:var(--pwb-primary-strong);font-weight:600;}
.pwb-day-line[data-kind="task"]{color:var(--pwb-task-ink);font-weight:500;}
.pwb-day-line[data-kind="task"][data-done="1"]{opacity:.72;}
.pwb-day-line[data-kind="task"][data-done="1"] .pwb-day-line-text{text-decoration:line-through;}
.pwb-day-line:focus-visible{outline:2px solid var(--pwb-primary);outline-offset:1px;}
.pwb-day-line-main{display:flex;align-items:center;gap:4px;min-width:0;flex:1 1 auto;}
.pwb-day-mark{flex:0 0 auto;display:inline-block;align-self:center;}
.pwb-day-line[data-kind="event"] .pwb-day-mark{width:5px;height:5px;border-radius:50%;background:currentColor;}
.pwb-day-line[data-kind="task"] .pwb-day-mark{width:8px;height:8px;border:1.5px solid currentColor;border-radius:2px;box-sizing:border-box;}
.pwb-day-line-text{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}
.pwb-day-line-time{flex:0 0 auto;margin-left:0;font-size:12px;font-weight:400;line-height:1.4;color:var(--pwb-muted);}
.pwb-day-more{font-size:12px;font-weight:400;line-height:1.5;color:var(--pwb-muted);padding:0 4px;text-align:left;width:auto;align-self:flex-start;border-radius:4px;}
.pwb-day-more:hover{color:var(--pwb-text);text-decoration:underline;}
.pwb-day-more:focus-visible{outline:2px solid var(--pwb-primary);outline-offset:1px;}
.pwb-day-empty{font-size:12px;font-weight:400;line-height:1.5;color:var(--pwb-muted);padding:0 4px;}
.pwb-month .pwb-day-empty{opacity:0;transition:opacity .12s ease;}
.pwb-month .pwb-day-cell:hover .pwb-day-empty,.pwb-month .pwb-day-cell:focus-visible .pwb-day-empty,.pwb-month .pwb-day-cell:focus-within .pwb-day-empty{opacity:1;}
@media (hover:none){.pwb-month .pwb-day-empty{opacity:1;}}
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

/* ==========================================================================
   每日一言 / 个人感悟 / 灵感池联动（第三轮）
   ========================================================================== */

/* 首页：日期下方与副标题同一行 */
.pwb-today-headmain{flex:1 1 420px;min-width:0;display:flex;flex-direction:column;gap:2px;}
.pwb-today-subrow{display:flex;align-items:baseline;gap:4px 18px;flex-wrap:wrap;min-width:0;margin-bottom:16px;}
.pwb-today-subrow .pwb-today-sub{margin:0;flex:0 0 auto;white-space:nowrap;}

.pwb-dq{display:flex;align-items:flex-start;gap:8px;flex:1 1 300px;min-width:0;max-width:720px;position:relative;}
.pwb-dq-main{flex:1;min-width:0;transition:opacity .13s ease;}
.pwb-dq-main[data-fading="1"]{opacity:0;}
.pwb-dq-quote{display:flex;align-items:baseline;gap:2px 4px;flex-wrap:wrap;min-width:0;line-height:1.7;font-size:15px;}
.pwb-dq-line{display:inline;font-family:"Songti SC","STSong","Noto Serif SC","Source Han Serif SC",SimSun,Georgia,serif;
  font-size:15px;line-height:1.7;color:var(--pwb-text);cursor:pointer;border-radius:4px;overflow-wrap:anywhere;word-break:break-word;outline:none;}
.pwb-dq-line:hover .pwb-dq-text{color:var(--pwb-primary-strong);}
.pwb-dq-line:focus-visible{outline:2px solid var(--pwb-primary);outline-offset:3px;}
.pwb-dq-line.is-clamped{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;}
.pwb-dq-text{font-family:inherit;font-size:inherit;}
.pwb-dq-sig{font-size:12.5px;color:var(--pwb-muted);white-space:nowrap;margin-left:4px;font-family:-apple-system,BlinkMacSystemFont,"PingFang SC","Microsoft YaHei",sans-serif;}
.pwb-dq-toggle{font-size:12px;white-space:nowrap;flex-shrink:0;align-self:center;}
.pwb-dq-actions{display:flex;align-items:center;justify-content:flex-end;gap:0;width:104px;flex-shrink:0;height:30px;
  opacity:0;pointer-events:none;transition:opacity .15s ease;}
.pwb-dq:hover .pwb-dq-actions,.pwb-dq:focus-within .pwb-dq-actions{opacity:1;pointer-events:auto;}
.pwb-dq-actions .pwb-btn{color:var(--pwb-muted);}
.pwb-dq-actions .pwb-btn:hover{color:var(--pwb-text);}
.pwb-dq-ai{margin-top:3px;display:flex;align-items:baseline;gap:6px;flex-wrap:wrap;font-size:13px;line-height:1.7;color:var(--pwb-muted);padding-left:2px;}
.pwb-dq-ai-label{display:inline-flex;align-items:center;gap:3px;font-size:11px;line-height:1.6;color:var(--pwb-primary-strong);
  border:1px solid color-mix(in srgb,var(--pwb-primary) 40%,transparent);border-radius:999px;padding:0 6px;white-space:nowrap;flex-shrink:0;}
.pwb-dq-ai-text{color:var(--pwb-muted);overflow-wrap:anywhere;white-space:pre-wrap;}
.pwb-dq-ai-model{font-size:11px;opacity:.75;}
.pwb-dq-restore{display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-top:3px;font-size:12px;color:var(--pwb-muted);}
.pwb-dq-empty{font-size:13px;color:var(--pwb-muted);align-items:center;flex-wrap:wrap;gap:6px;}

/* 通用小元素 */
.pwb-q-tiny{font-size:12px;color:var(--pwb-muted);line-height:1.6;}
.pwb-q-row{display:flex;align-items:center;flex-wrap:wrap;min-width:0;}
.pwb-q-h{font-size:14px;font-weight:650;display:inline-flex;align-items:center;gap:5px;color:var(--pwb-text);}
.pwb-q-linkbtn{font-size:13px;color:var(--pwb-primary-strong);text-decoration:underline;text-underline-offset:2px;cursor:pointer;background:none;border:none;padding:0;line-height:1.6;text-align:left;}
.pwb-q-linkbtn:hover{color:var(--pwb-primary);}
.pwb-q-linkbtn:disabled{opacity:.55;cursor:not-allowed;text-decoration:none;}
.pwb-q-linkbtn:focus-visible{outline:2px solid var(--pwb-primary);outline-offset:2px;border-radius:3px;}
.pwb-q-loading{padding:22px;text-align:center;color:var(--pwb-muted);font-size:13px;}
.pwb-q-banner{background:color-mix(in srgb,var(--pwb-primary) 9%,transparent);border:1px solid color-mix(in srgb,var(--pwb-primary) 32%,transparent);
  border-radius:8px;padding:7px 10px;font-size:13px;line-height:1.65;margin:8px 0;display:flex;gap:6px 8px;align-items:center;flex-wrap:wrap;color:var(--pwb-text);}
.pwb-q-banner.pwb-q-notice{background:color-mix(in srgb,var(--pwb-apricot) 12%,transparent);border-color:color-mix(in srgb,var(--pwb-apricot) 50%,transparent);}
.pwb-q-sectionhead{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin:16px 0 6px;}
.pwb-q-tags{display:flex;align-items:center;gap:4px;flex-wrap:wrap;margin-top:6px;}
.pwb-q-srclink{font-size:12px;word-break:break-all;}
.pwb-q-empty{padding:26px 16px;text-align:center;display:flex;flex-direction:column;align-items:center;gap:6px;border:1px dashed var(--pwb-border);border-radius:12px;background:var(--pwb-bg);margin-top:8px;}
.pwb-q-emptybig{font-size:15px;font-weight:600;color:var(--pwb-text);}
.pwb-q-statpill{display:inline-flex;align-items:center;gap:2px;font-size:12px;padding:1px 8px;border-radius:999px;background:var(--pwb-hover);color:var(--pwb-muted);}
.pwb-q-statpill strong{color:var(--pwb-text);font-weight:650;}
.pwb-q-statadd strong{color:var(--pwb-primary-strong);}
.pwb-q-statwarn strong{color:#9A6B35;}
.pwb[data-dark="1"] .pwb-q-statwarn strong{color:#E0B98F;}
.pwb-q-staterr strong{color:var(--pwb-danger);}

/* 右侧详情抽屉 */
.pwb-q-drawer-mask{position:fixed;inset:0;z-index:2147482050;background:rgba(0,0,0,.38);display:flex;justify-content:flex-end;}
.pwb-q-drawer{width:min(600px,100vw);height:100%;background:var(--pwb-surface);color:var(--pwb-text);border-left:1px solid var(--pwb-border);
  box-shadow:-10px 0 44px rgba(0,0,0,.25);display:flex;flex-direction:column;outline:none;animation:pwb-q-slide .2s ease;min-width:0;}
@keyframes pwb-q-slide{from{transform:translateX(26px);opacity:.55}to{transform:none;opacity:1}}
.pwb-q-drawer-head{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px 16px;border-bottom:1px solid var(--pwb-border);flex-shrink:0;}
.pwb-q-drawer-title{display:inline-flex;align-items:center;gap:6px;font-size:13px;font-weight:600;color:var(--pwb-muted);letter-spacing:.04em;}
.pwb-q-drawer-body{flex:1;overflow-y:auto;padding:16px 20px 48px;min-height:0;overscroll-behavior:contain;}
.pwb-q-detail-quote{padding-bottom:4px;}
.pwb-q-bigquote{margin:0;font-family:"Songti SC","STSong","Noto Serif SC","Source Han Serif SC",SimSun,Georgia,serif;font-size:21px;line-height:1.85;font-weight:500;color:var(--pwb-text);overflow-wrap:anywhere;white-space:pre-wrap;}
.pwb-q-detail-sig{margin-top:8px;text-align:right;font-size:13px;color:var(--pwb-muted);}
.pwb-q-meta{display:flex;align-items:center;gap:4px 12px;flex-wrap:wrap;font-size:12px;color:var(--pwb-muted);margin-top:8px;}
.pwb-q-detail-actions{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin:12px 0 6px;}
.pwb-q-copybox{display:inline-flex;align-items:center;gap:4px;flex-wrap:wrap;margin-left:auto;}
.pwb-q-copybox select{font-size:12px;padding:4px 6px;height:30px;max-width:170px;}
.pwb-q-copynote{margin-top:2px;}
.pwb-q-priorbar{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-top:10px;}
.pwb-q-priorlist,.pwb-q-prior{border:1px dashed var(--pwb-border-strong);border-radius:8px;padding:8px 10px;margin:6px 0;background:var(--pwb-bg);max-height:260px;overflow-y:auto;}
.pwb-q-prioritem{padding:5px 0;border-bottom:1px dashed var(--pwb-border);}
.pwb-q-prioritem:last-child{border-bottom:0;}
.pwb-q-priortext{font-size:13px;line-height:1.75;white-space:pre-wrap;overflow-wrap:anywhere;color:var(--pwb-text);}
.pwb-q-draftbar{display:flex;align-items:center;gap:8px;flex-wrap:wrap;border:1px solid var(--pwb-border-strong);border-radius:10px;padding:8px 10px;margin:8px 0;background:var(--pwb-bg);}
.pwb-q-draftbar-main{flex:1;min-width:160px;}
.pwb-q-emptyline{font-size:13px;color:var(--pwb-muted);padding:8px 2px;border:1px dashed var(--pwb-border);border-radius:8px;text-align:center;}
.pwb-q-refcard{border:1px solid var(--pwb-border);border-radius:10px;padding:9px 11px;margin-bottom:8px;background:var(--pwb-bg);min-width:0;}
.pwb-q-refcard-head{display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:3px;}
.pwb-q-reftext{font-size:14px;line-height:1.8;white-space:pre-wrap;overflow-wrap:anywhere;color:var(--pwb-text);}
.pwb-q-reflinks{display:flex;align-items:center;gap:4px 8px;flex-wrap:wrap;margin-top:6px;}
.pwb-q-delbody .pwb-q-priortext{margin:6px 0;}

/* 感悟编辑器 */
.pwb-q-editor{border:1px solid var(--pwb-border-strong);border-radius:12px;padding:0 12px 12px;margin:12px 0;background:var(--pwb-surface);}
.pwb-q-editormodal{max-height:74vh;overflow-y:auto;padding-right:2px;}
.pwb-q-editor-sticky{position:sticky;top:0;z-index:3;background:var(--pwb-surface);padding:10px 0 8px;border-bottom:1px solid var(--pwb-border);margin-bottom:8px;}
.pwb-q-editor-label{font-size:12px;color:var(--pwb-muted);margin-bottom:2px;letter-spacing:.02em;}
.pwb-q-editor-quote{margin:0;font-family:"Songti SC","STSong","Noto Serif SC",SimSun,Georgia,serif;font-size:14px;line-height:1.7;color:var(--pwb-text);overflow-wrap:anywhere;}
.pwb-q-editor-quote-sig{font-size:12px;color:var(--pwb-muted);white-space:nowrap;}
.pwb-q-editor-prior{margin:2px 0 6px;}
.pwb-q-editor-tools{display:flex;align-items:center;justify-content:space-between;gap:6px 10px;flex-wrap:wrap;margin-bottom:4px;}
.pwb-q-draftbadge{font-size:11px;line-height:1.6;border:1px solid var(--pwb-border-strong);border-radius:999px;padding:0 7px;color:var(--pwb-muted);white-space:nowrap;}
.pwb-q-draftstate{font-size:12px;color:var(--pwb-muted);}
.pwb-q-draftstate[data-state="saving"]{color:var(--pwb-muted);}
.pwb-q-draftstate[data-state="saved"],.pwb-q-draftstate[data-state="restored"]{color:var(--pwb-primary-strong);}
.pwb-q-draftstate[data-state="error"]{color:var(--pwb-danger);}
.pwb-q-editor-textarea{width:100%;min-height:120px;font-size:15px;line-height:1.85;padding:10px 12px;margin-top:2px;background:var(--pwb-surface);}
.pwb-q-editor-actions{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-top:10px;}

/* AI 解读 */
.pwb-q-interp{border-top:1px solid var(--pwb-border);margin-top:18px;padding-top:10px;}
.pwb-q-interpbox{border:1px dashed var(--pwb-border-strong);border-radius:10px;padding:10px;margin-top:8px;background:var(--pwb-bg);}
.pwb-q-sendpreview{margin-bottom:2px;}
.pwb-q-previewquote{font-family:"Songti SC","STSong","Noto Serif SC",SimSun,Georgia,serif;font-size:14px;line-height:1.75;padding:7px 10px;border-radius:8px;background:var(--pwb-surface);border:1px solid var(--pwb-border);overflow-wrap:anywhere;}
.pwb-q-checkrow{display:flex;align-items:flex-start;gap:7px;cursor:pointer;font-size:13px;line-height:1.65;margin:3px 0;min-width:0;}
.pwb-q-checkrow .pwb-check{margin-top:2px;flex-shrink:0;width:17px;height:17px;}
.pwb-q-checktext{min-width:0;overflow-wrap:anywhere;}
.pwb-q-matlist{max-height:180px;overflow-y:auto;}
.pwb-q-airesult{margin-top:10px;border:1px solid var(--pwb-border);border-left:3px solid var(--pwb-purple);border-radius:8px;padding:10px 12px;background:var(--pwb-surface);}
.pwb-q-airesult-head{display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:6px;}
.pwb-q-airesult-text{white-space:pre-wrap;font-size:14px;line-height:1.85;overflow-wrap:anywhere;}
.pwb-q-sentdetail{margin-top:6px;}

/* 转为灵感 */
.pwb-q-convert-grid{display:grid;gap:12px;}
.pwb-q-fieldlike{margin-bottom:10px;min-width:0;}
.pwb-q-tagedit{display:flex;align-items:center;gap:5px;flex-wrap:wrap;border:1px solid var(--pwb-border);border-radius:8px;padding:5px 6px;background:var(--pwb-surface);}
.pwb-q-tagedit input{flex:1;min-width:100px;border:none;background:transparent;padding:3px 4px;font-size:13px;}
.pwb-q-tagedit input:focus{box-shadow:none;}
.pwb-q-tagchip{display:inline-flex;align-items:center;gap:3px;font-size:12px;border-radius:999px;padding:1px 3px 1px 8px;background:color-mix(in srgb,var(--pwb-purple) 16%,transparent);color:var(--pwb-text);}
.pwb-q-tagchip button{font-size:13px;line-height:1;padding:2px 4px;border-radius:999px;color:var(--pwb-muted);}
.pwb-q-tagchip button:hover{background:var(--pwb-hover);color:var(--pwb-text);}
.pwb-q-thought{font-size:13px;line-height:1.75;white-space:pre-wrap;background:var(--pwb-bg);border-left:2px solid var(--pwb-border-strong);padding:6px 10px;border-radius:0 6px 6px 0;margin:4px 0;overflow-wrap:anywhere;}
.pwb-q-dup{border-color:color-mix(in srgb,var(--pwb-apricot) 60%,transparent);background:color-mix(in srgb,var(--pwb-apricot) 13%,transparent);}
.pwb-q-dones{text-align:center;padding:16px 8px 6px;display:flex;flex-direction:column;align-items:center;gap:6px;}
.pwb-q-doneicon{width:44px;height:44px;border-radius:50%;background:color-mix(in srgb,var(--pwb-primary) 16%,transparent);color:var(--pwb-primary-strong);display:flex;align-items:center;justify-content:center;margin-bottom:2px;}
.pwb-q-donetitle{font-size:16px;font-weight:600;color:var(--pwb-text);overflow-wrap:anywhere;}

/* 灵感详情 / 来源追溯 */
.pwb-q-origin{border-top:1px solid var(--pwb-border);margin-top:14px;padding-top:2px;}
.pwb-q-origin-grid{display:grid;grid-template-columns:1fr 1fr;gap:10px;}
.pwb-q-origin-block{margin:8px 0;min-width:0;}
.pwb-q-origin-quote{font-family:"Songti SC","STSong","Noto Serif SC",SimSun,Georgia,serif;font-size:15px;line-height:1.8;margin:4px 0;overflow-wrap:anywhere;white-space:pre-wrap;}
.pwb-q-origin-ref{border:1px solid var(--pwb-border);border-radius:8px;padding:8px 10px;margin-bottom:8px;background:var(--pwb-bg);}
.pwb-q-diff{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:6px 0;}
.pwb-q-diffcol{background:var(--pwb-surface);border:1px solid var(--pwb-border);border-radius:6px;padding:6px 8px;min-width:0;}
.pwb-q-originmini{display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:6px;}
.pwb-q-insp-titlebtn{display:block;text-align:left;font-weight:600;font-size:15px;color:var(--pwb-text);cursor:pointer;background:none;border:none;padding:0;overflow-wrap:anywhere;line-height:1.5;}
.pwb-q-insp-titlebtn:hover{color:var(--pwb-primary-strong);}
.pwb-q-insp-titlebtn:focus-visible{outline:2px solid var(--pwb-primary);outline-offset:2px;border-radius:4px;}
.pwb-q-inspcontent{white-space:pre-wrap;font-size:14px;line-height:1.8;background:var(--pwb-bg);border-radius:8px;padding:10px 12px;overflow-wrap:anywhere;}
.pwb-q-sourcetrace{border:1px solid var(--pwb-border);border-radius:10px;padding:8px 10px;background:var(--pwb-bg);}
.pwb-q-st-head{display:flex;align-items:center;gap:5px;font-size:13px;font-weight:650;margin-bottom:2px;color:var(--pwb-text);}
.pwb-q-st-item{border-top:1px dashed var(--pwb-border);margin-top:6px;padding-top:6px;}
.pwb-q-st-title{font-size:13px;font-weight:600;margin-bottom:3px;overflow-wrap:anywhere;}
.pwb-q-st-label{font-size:11px;color:var(--pwb-muted);letter-spacing:.02em;margin-bottom:2px;display:flex;align-items:center;gap:4px;flex-wrap:wrap;}
.pwb-q-st-quote{font-family:"Songti SC","STSong","Noto Serif SC",SimSun,Georgia,serif;font-size:13px;line-height:1.7;overflow-wrap:anywhere;}
.pwb-q-st-thought{font-size:12px;line-height:1.7;white-space:pre-wrap;background:var(--pwb-surface);border-radius:5px;padding:4px 6px;margin-bottom:3px;overflow-wrap:anywhere;}

/* 资料库：每日一言 / 我的感悟 */
.pwb-q-library{min-width:0;}
.pwb-q-subtabs{display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:10px;}
.pwb-q-statsline{display:flex;align-items:center;justify-content:space-between;gap:4px 10px;flex-wrap:wrap;font-size:12px;color:var(--pwb-muted);margin-bottom:8px;}
.pwb-q-filterbar{display:flex;align-items:center;gap:6px;flex-wrap:wrap;background:var(--pwb-bg);border:1px solid var(--pwb-border);border-radius:10px;padding:8px 10px;margin-bottom:10px;}
.pwb-q-filters{display:flex;gap:6px;flex-wrap:wrap;align-items:center;}
.pwb-q-filters input,.pwb-q-filters select{font-size:13px;padding:5px 8px;height:32px;max-width:100%;}
.pwb-q-list{min-width:0;}
.pwb-q-item{display:flex;align-items:flex-start;gap:10px;border:1px solid var(--pwb-border);border-radius:10px;padding:10px 12px;background:var(--pwb-surface);margin-bottom:8px;min-width:0;}
.pwb-q-item-main{flex:1;min-width:0;}
.pwb-q-itemtext{display:block;width:100%;text-align:left;font-family:"Songti SC","STSong","Noto Serif SC","Source Han Serif SC",SimSun,Georgia,serif;font-size:15px;line-height:1.75;color:var(--pwb-text);cursor:pointer;overflow-wrap:anywhere;padding:0;white-space:pre-wrap;}
.pwb-q-itemtext:hover{color:var(--pwb-primary-strong);}
.pwb-q-itemtext:focus-visible{outline:2px solid var(--pwb-primary);outline-offset:2px;border-radius:4px;}
.pwb-q-itemmeta{display:flex;align-items:center;gap:4px 10px;flex-wrap:wrap;margin-top:4px;min-width:0;}
.pwb-q-sig{font-size:13px;color:var(--pwb-muted);}
.pwb-q-itemactions{display:flex;align-items:center;justify-content:flex-end;gap:2px;flex-wrap:wrap;max-width:300px;flex-shrink:0;}
.pwb-q-todaycard{border:1px solid var(--pwb-border);border-radius:12px;padding:14px 16px;background:var(--pwb-surface);box-shadow:var(--pwb-shadow);}
.pwb-q-todayquote{display:block;text-align:left;font-family:"Songti SC","STSong","Noto Serif SC","Source Han Serif SC",SimSun,Georgia,serif;font-size:20px;line-height:1.85;margin:8px 0 2px;width:100%;cursor:pointer;white-space:pre-wrap;overflow-wrap:anywhere;color:var(--pwb-text);}
.pwb-q-todayquote:hover{color:var(--pwb-primary-strong);}
.pwb-q-todayquote:focus-visible{outline:2px solid var(--pwb-primary);outline-offset:2px;border-radius:4px;}
.pwb-q-todayai{margin-top:8px;padding:8px 10px;border-radius:8px;background:var(--pwb-bg);border:1px dashed var(--pwb-border-strong);}
.pwb-qrefl-item{align-items:flex-start;}
.pwb-q-reflcheck{padding-top:3px;flex-shrink:0;}
.pwb-q-reflquote{display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:3px;}
.pwb-q-linkquotebtn{font-family:"Songti SC","STSong","Noto Serif SC",SimSun,Georgia,serif;font-size:14px;line-height:1.7;color:var(--pwb-muted);text-align:left;cursor:pointer;overflow-wrap:anywhere;background:none;border:none;padding:0;}
.pwb-q-linkquotebtn:hover{color:var(--pwb-primary-strong);text-decoration:underline;}
.pwb-q-linkquotebtn:focus-visible{outline:2px solid var(--pwb-primary);outline-offset:2px;border-radius:4px;}
.pwb-q-reflcontent{font-size:14.5px;line-height:1.8;margin:2px 0;}

/* 表单与设置 */
.pwb-q-topicpick{display:flex;align-items:center;gap:5px;flex-wrap:wrap;}
.pwb-q-topicchip{font-size:12px;line-height:1.5;padding:3px 9px;border-radius:999px;border:1px solid var(--pwb-border-strong);background:var(--pwb-surface);color:var(--pwb-muted);cursor:pointer;}
.pwb-q-topicchip:hover{border-color:var(--pwb-primary);color:var(--pwb-text);}
.pwb-q-topicchip[data-on="1"]{background:color-mix(in srgb,var(--pwb-primary) 16%,transparent);border-color:var(--pwb-primary);color:var(--pwb-primary-strong);font-weight:550;}
.pwb-q-topicchip:focus-visible{outline:2px solid var(--pwb-primary);outline-offset:2px;}
.pwb-q-settings{display:flex;flex-direction:column;gap:2px;}
.pwb-q-setrow{display:flex;align-items:center;justify-content:space-between;gap:8px 14px;flex-wrap:wrap;padding:8px 0;border-bottom:1px solid var(--pwb-border);}
.pwb-q-setrow:last-child{border-bottom:0;}
.pwb-q-setrow.is-stacked{flex-direction:column;align-items:stretch;gap:6px;}
.pwb-q-setrow.is-stacked .pwb-q-setlabel{flex:0 0 auto;}
.pwb-q-setrow.is-stacked .pwb-q-setcontrol{flex:0 0 auto;}
.pwb-q-setlabel{flex:1 1 240px;min-width:0;}
.pwb-q-setlabel-main{font-size:14px;font-weight:550;color:var(--pwb-text);}
.pwb-q-setcontrol{flex:0 1 auto;min-width:0;}
.pwb-q-setrow.is-stacked .pwb-q-setcontrol{flex:1 1 auto;}
.pwb-q-setchecks{display:flex;flex-direction:column;gap:5px;}
.pwb-q-srcrow{align-items:flex-start;padding:3px 0;}
.pwb-q-aiexplain{background:var(--pwb-bg);border:1px solid var(--pwb-border);border-radius:8px;padding:8px 10px;font-size:13px;line-height:1.7;margin:6px 0;}
.pwb-q-privatebox{border:1px dashed color-mix(in srgb,var(--pwb-apricot) 70%,var(--pwb-border-strong));background:color-mix(in srgb,var(--pwb-apricot) 9%,transparent);border-radius:8px;padding:8px 10px;margin:6px 0;font-size:13px;line-height:1.7;}
.pwb-q-aistatus{border-top:1px dashed var(--pwb-border);margin-top:6px;padding-top:8px;}
.pwb-q-settingsummary{display:flex;align-items:center;gap:8px;flex-wrap:wrap;padding-top:8px;border-top:1px dashed var(--pwb-border);}
.pwb-q-tzmanual{border:1px dashed var(--pwb-border-strong);border-radius:8px;padding:8px 10px;background:var(--pwb-bg);margin-top:6px;}

/* 导入预览 */
.pwb-q-importpreview{margin-top:10px;border:1px solid var(--pwb-border);border-radius:10px;padding:10px;background:var(--pwb-bg);}
.pwb-q-importsummary{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px;}
.pwb-q-importdetail{max-height:260px;overflow-y:auto;}
.pwb-q-importgroup{margin-bottom:8px;}
.pwb-q-importrow{display:flex;align-items:center;gap:6px;flex-wrap:wrap;padding:3px 0;border-bottom:1px dashed var(--pwb-border);font-size:12px;}
.pwb-q-importtext{overflow-wrap:anywhere;min-width:0;}
.pwb-q-importresult{font-size:14px;line-height:1.8;}

/* 响应式 */
@media (max-width:900px){
  .pwb-q-drawer{width:100vw;border-left:none;}
  .pwb-q-drawer-body{padding:14px 14px 44px;}
  .pwb-q-origin-grid{grid-template-columns:1fr;}
  .pwb-q-diff{grid-template-columns:1fr;}
  .pwb-q-item{flex-wrap:wrap;}
  .pwb-q-itemactions{max-width:none;width:100%;justify-content:flex-start;}
  .pwb-q-copybox{margin-left:0;}
}
@media (max-width:760px){
  .pwb-today-subrow{align-items:flex-start;gap:2px 10px;}
  .pwb-today-subrow .pwb-today-sub{width:100%;white-space:normal;}
  .pwb-dq{flex-basis:100%;gap:4px;}
  .pwb-dq-actions{opacity:1;pointer-events:auto;width:auto;flex-shrink:0;}
  .pwb-dq-actions .pwb-btn{width:28px;min-width:28px;height:28px;}
  .pwb-q-editor-actions .pwb-btn{flex:1 1 auto;}
  .pwb-q-bigquote{font-size:19px;}
  .pwb-q-todayquote{font-size:18px;}
  .pwb-q-filters > *{flex:1 1 120px;}
}
@media (max-width:480px){
  .pwb-dq{flex-wrap:wrap;}
  .pwb-dq-actions{width:100%;justify-content:flex-start;}
}

/* 较窄窗口：月历格变窄，时间/状态换到标题下一行，优先保证标题不早早截断 */
@media (max-width:1200px){
  .pwb-day-line{flex-wrap:wrap;row-gap:0;}
  .pwb-day-line-main{flex:1 1 0;}
  .pwb-day-line-time{flex:0 0 100%;margin-left:9px;font-size:11.5px;line-height:1.35;}
}

/* 尊重减少动态效果 */
@media (prefers-reduced-motion: reduce){
  .pwb-q-drawer{animation:none !important;}
  .pwb-dq-main{transition:none !important;}
  .pwb-q-drawer *{scroll-behavior:auto !important;}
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
  refresh: "M20 11a8 8 0 10-2.3 6.4 M20 4v7h-7",
  copy: "M9 9h11v12H9z M5 15H4V3h11v2",
  heart: "M12 20.5S4 15.5 4 9.8A4.4 4.4 0 0112 7a4.4 4.4 0 018 2.8c0 5.7-8 10.7-8 10.7z",
  link: "M10 13a5 5 0 007.1 0l2-2a5 5 0 00-7.1-7.1l-1 1 M14 11a5 5 0 00-7.1 0l-2 2a5 5 0 007.1 7.1l1-1",
  quote: "M7 7h4v4c0 3-1.5 5-4 6 M15 7h4v4c0 3-1.5 5-4 6",
  more: "M5 12h.01 M12 12h.01 M19 12h.01"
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
var import_react4 = __toESM(require("react"), 1);

// src/client/quotes.jsx
var import_react3 = __toESM(require("react"), 1);
var h = import_react3.default.createElement;
var TOPIC_LABEL = {
  growth: "励志成长",
  wisdom: "人生智慧",
  philosophy: "哲学思考",
  psychology: "心理学",
  eastern: "东方智慧",
  history: "历史名言",
  literature: "文学经典",
  business: "创业与商业",
  efficiency: "时间与效率",
  healing: "温暖治愈"
};
var TOPIC_KEYS = Object.keys(TOPIC_LABEL);
var pad2 = (n) => String(n).padStart(2, "0");
function fmtDateTime(iso) {
  if (!iso)
    return "";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime()))
    return String(iso).replace("T", " ").slice(0, 16);
  return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())} ${pad2(d.getHours())}:${pad2(d.getMinutes())}`;
}
function fmtDay(iso) {
  if (!iso)
    return "";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime()))
    return String(iso).slice(0, 10);
  return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
}
function fmtTime(iso) {
  if (!iso)
    return "";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime()))
    return "";
  return `${pad2(d.getHours())}:${pad2(d.getMinutes())}`;
}
function quoteSignature(q) {
  if (!q)
    return "";
  const raw = String(q.signature || "").replace(/^——\s*/, "").trim();
  if (raw)
    return raw;
  const a = String(q.author || "").trim();
  const w = String(q.work || "").replace(/^[《〈]|[》〉]$/g, "").trim();
  if (a && w)
    return `${a}《${w}》`;
  return a || (w ? `《${w}》` : "");
}
function signatureDisplay(q) {
  const s = quoteSignature(q);
  return s ? `—— ${s}` : "";
}
function homeSignature(q, settings) {
  if (!q)
    return "";
  if (settings && settings.showAuthor === false)
    return "";
  if (settings && settings.showSource === false)
    return String(q.author || "").trim();
  return quoteSignature(q);
}
function quoteTypeLabel(q) {
  return q?.type === "custom" ? "个人语录" : "公版典籍";
}
function quoteIdOf(q) {
  return q?.quoteId || q?.id || "";
}
function copyTextOfQuote(q, mode = "full") {
  const text = String(q?.text || "");
  if (mode === "body")
    return text;
  const sig = quoteSignature(q);
  return sig ? `${text}
—— ${sig}` : text;
}
async function writeClipboard(text) {
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {}
  try {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.top = "-1000px";
    ta.style.left = "-1000px";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.focus();
    ta.select();
    let ok = false;
    try {
      ok = document.execCommand("copy");
    } catch {
      ok = false;
    }
    document.body.removeChild(ta);
    return ok;
  } catch {
    return false;
  }
}
function goQuotesLibrary(navigate, action) {
  try {
    localStorage.setItem("pwb.libraryTab", "quotes");
    if (action === "add")
      localStorage.setItem("pwb.quotesAdd", "1");
  } catch {}
  navigate?.("library", { tab: "quotes" });
}
function goSettingsDaily(navigate) {
  try {
    localStorage.setItem("pwb.settingsFocus", "dailyQuote");
  } catch {}
  navigate?.("settings");
}
function focusInspiration(navigate, id) {
  if (!id)
    return;
  try {
    localStorage.setItem("pwb.inspirationFocus", id);
    localStorage.setItem("pwb.creationTab", "inspirations");
  } catch {}
  navigate?.("creation", { tab: "inspirations" });
}
function truncate(s, n = 70) {
  const t = String(s || "").replace(/\s+/g, " ").trim();
  return t.length > n ? t.slice(0, n) + "…" : t;
}
function focusableIn(root) {
  if (!root)
    return [];
  return [...root.querySelectorAll('a[href],button:not([disabled]),textarea:not([disabled]),input:not([disabled]),select:not([disabled]),[tabindex]:not([tabindex="-1"])')].filter((el) => el.offsetParent !== null || el === document.activeElement);
}
function DailyQuoteBar({ dq, setDq, reloadQuote, navigate, onOpen, onWrite, onQuoteChanged }) {
  const { state, pushToast, refresh } = useWorkbench();
  const [fading, setFading] = import_react3.default.useState(false);
  const [busy, setBusy] = import_react3.default.useState(false);
  const [fav, setFav] = import_react3.default.useState(false);
  const [expanded, setExpanded] = import_react3.default.useState(false);
  const [letterDone, setLetterDone] = import_react3.default.useState(false);
  const [letterBusy, setLetterBusy] = import_react3.default.useState(false);
  const [letterCheck, setLetterCheck] = import_react3.default.useState(0);
  const quote = dq?.quote || null;
  const quoteId = quoteIdOf(quote);
  const text = String(quote?.text || "");
  const dqs = dq?.settings || state && state.settings && state.settings.dailyQuote || {};
  const sig = homeSignature(quote, dqs);
  const aiCfg = state?.settings?.aiLetter || null;
  const aiKey = JSON.stringify(aiCfg || null);
  const ai = import_react3.default.useMemo(() => {
    try {
      return JSON.parse(aiKey) || null;
    } catch {
      return null;
    }
  }, [aiKey]);
  import_react3.default.useEffect(() => {
    setFav(!!dq?.quoteDetail?.favorite);
    setExpanded(false);
  }, [quoteId, dq?.date]);
  import_react3.default.useEffect(() => {
    if (!dq?.enabled || !quoteId) {
      setLetterDone(false);
      return;
    }
    if (!ai || ai.enabled !== true) {
      setLetterDone(false);
      return;
    }
    const hasSource = ["goals", "tasks", "logs", "journal"].some((k) => ai.sources && ai.sources[k] === true);
    if (!hasSource) {
      setLetterDone(false);
      return;
    }
    let cancelled = false;
    (async () => {
      try {
        const st = await api.aiLetterStatus(dq.date);
        if (cancelled)
          return;
        const done = !!(st && st.status === "done" && st.letter && st.letter.text);
        setLetterDone(done);
        if (dq.manual)
          return;
        if (done) {
          if (dq.engine !== "ai" || !dq.aiLetter || !dq.aiLetter.text)
            reloadQuote?.();
          return;
        }
        if (!st || st.status !== "idle")
          return;
        let key = "pwb.dailyQuote.aiAuto." + dq.date;
        let stamp = "";
        try {
          stamp = localStorage.getItem(key) || "";
        } catch {}
        const mine = aiKey + "|" + dq.date;
        if (stamp === mine)
          return;
        try {
          localStorage.setItem(key, mine);
        } catch {}
        const generationId = "lg_" + Date.now().toString(36) + "_" + Math.random().toString(36).slice(2, 8);
        const r = await api.aiLetterGenerate({ date: dq.date, generationId });
        if (cancelled)
          return;
        if (r && r.letter && r.letter.text && (r.status === "done" || r.ok))
          reloadQuote?.();
      } catch {}
    })();
    return () => {
      cancelled = true;
    };
  }, [dq?.date, dq?.manual, dq?.engine, dq?.aiLetter && dq.aiLetter.id, dq?.enabled, quoteId, aiKey, letterCheck]);
  import_react3.default.useEffect(() => {
    const check = () => {
      if (document.hidden)
        return;
      reloadQuote?.();
    };
    const onVis = () => {
      if (!document.hidden)
        reloadQuote?.();
    };
    window.addEventListener("focus", check);
    document.addEventListener("visibilitychange", onVis);
    const timer = setInterval(check, 60000);
    return () => {
      window.removeEventListener("focus", check);
      document.removeEventListener("visibilitychange", onVis);
      clearInterval(timer);
    };
  }, [reloadQuote]);
  if (!dq)
    return null;
  const settingsDisabled = state?.settings?.dailyQuote && state.settings.dailyQuote.enabled === false;
  if (dq.enabled === false || settingsDisabled)
    return null;
  const openDrawer = () => onOpen?.(quoteId);
  const btnStop = (fn) => (e) => {
    e.stopPropagation();
    fn(e);
  };
  const switchNext = async (e) => {
    e?.stopPropagation?.();
    if (busy)
      return;
    setBusy(true);
    setFading(true);
    try {
      const t0 = Date.now();
      const res = await api.quotesNext({});
      const wait = Math.max(0, 130 - (Date.now() - t0));
      if (wait)
        await new Promise((r) => setTimeout(r, wait));
      if (res && res.quote) {
        setDq(res);
        setExpanded(false);
        onQuoteChanged?.(res);
        try {
          localStorage.removeItem("pwb.dailyQuote.aiAuto." + res.date);
        } catch {}
      } else
        pushToast("暂时没有可切换的语录", "info");
    } catch (err) {
      pushToast(err.message || "换一句失败", "error");
    }
    setFading(false);
    setBusy(false);
  };
  const toggleFav = async () => {
    if (!quoteId)
      return;
    try {
      const r = await api.quoteFavorite(quoteId, !fav);
      setFav(!!r.favorite);
      pushToast(r.favorite ? "已收藏" : "已取消收藏", "success");
      onQuoteChanged?.();
      refresh(true);
    } catch (err) {
      pushToast(err.message || "收藏失败", "error");
    }
  };
  const doCopy = async () => {
    const ok = await writeClipboard(copyTextOfQuote(quote, "full"));
    pushToast(ok ? "已复制" : "复制失败，请打开详情手动复制", ok ? "success" : "error");
  };
  const restoreLetter = async () => {
    if (letterBusy)
      return;
    setLetterBusy(true);
    try {
      await api.aiLetterRestore({ date: dq.date });
      pushToast("已换回 AI 寄语", "success");
      await reloadQuote?.();
    } catch (err) {
      pushToast(err.message || "换回失败", "error");
    }
    setLetterBusy(false);
  };
  if (!quote) {
    return h("div", { className: "pwb-dq pwb-dq-empty", "data-pwb": "daily-quote-empty" }, h("span", null, "今天还没有可展示的语录（当前偏好没有候选）。"), h("button", { type: "button", className: "pwb-q-linkbtn", "data-pwb": "dq-adjust", onClick: () => goSettingsDaily(navigate) }, "调整偏好"), h("button", { type: "button", className: "pwb-q-linkbtn", "data-pwb": "dq-add", onClick: () => goQuotesLibrary(navigate, "add") }, "添加语录"));
  }
  const longText = text.length > 68 || text.split(`
`).length > 2;
  const clamped = longText && !expanded;
  const aiText = dq.engine === "ai" && dq.aiLetter && dq.aiLetter.text ? String(dq.aiLetter.text) : "";
  const showRestore = !!dq.manual && letterDone;
  return h("div", { className: "pwb-dq" + (aiText ? " has-ai" : ""), "data-pwb": "daily-quote", "data-manual": dq.manual ? "1" : "0", "data-engine": dq.engine || "local" }, h("div", { className: "pwb-dq-main", "data-fading": fading ? "1" : "0" }, h("div", { className: "pwb-dq-quote" }, h("div", {
    className: "pwb-dq-line" + (clamped ? " is-clamped" : ""),
    role: "button",
    tabIndex: 0,
    "aria-label": "查看语录详情：" + text,
    title: "查看语录详情",
    "data-pwb": "dq-text",
    onClick: openDrawer,
    onKeyDown: (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openDrawer();
      }
    }
  }, h("span", { className: "pwb-dq-text" }, "“" + text + "”"), sig ? h("span", { className: "pwb-dq-sig" }, "—— " + sig) : null), longText ? h("button", {
    type: "button",
    className: "pwb-q-linkbtn pwb-dq-toggle",
    "aria-expanded": expanded ? "true" : "false",
    onClick: (e) => {
      e.stopPropagation();
      setExpanded((v) => !v);
    }
  }, expanded ? "收起" : "展开全文") : null), aiText ? h("div", { className: "pwb-dq-ai", "data-pwb": "dq-ai-letter" }, h("span", { className: "pwb-dq-ai-label" }, h(Icon, { name: "spark", size: 11 }), "AI 寄语"), h("span", { className: "pwb-dq-ai-text" }, aiText), dq.aiLetter && dq.aiLetter.model ? h("span", { className: "pwb-dq-ai-model" }, dq.aiLetter.model) : null) : null, showRestore ? h("div", { className: "pwb-dq-restore" }, h("span", null, "今天已生成过 AI 寄语。"), h("button", { type: "button", className: "pwb-q-linkbtn", "data-pwb": "dq-restore", onClick: restoreLetter, disabled: letterBusy }, letterBusy ? "换回中…" : "换回 AI 寄语")) : null), h("div", { className: "pwb-dq-actions", "data-pwb": "dq-actions" }, h(Button, { size: "sm", variant: "ghost", icon: "refresh", "aria-label": "换一句", title: "换一句", "data-pwb": "dq-next", onClick: switchNext, disabled: busy }), h(Button, { size: "sm", variant: "ghost", icon: "heart", "aria-label": fav ? "取消收藏" : "收藏", title: fav ? "取消收藏" : "收藏", "data-pwb": "dq-fav", onClick: toggleFav, style: fav ? { color: "var(--pwb-danger)" } : undefined }), h(Button, { size: "sm", variant: "ghost", icon: "copy", "aria-label": "复制语录", title: "复制语录（正文 + 作者 + 作品）", "data-pwb": "dq-copy", onClick: doCopy }), h(Button, { size: "sm", variant: "ghost", icon: "pen", "aria-label": "写感悟", title: "写感悟", "data-pwb": "dq-write", onClick: (e) => {
    e.stopPropagation();
    onWrite?.(quoteId);
  } })));
}
function QuoteDrawer({ quoteId, quoteSnapshot: snapProp, startWriting, onClose, navigate, onQuoteChanged, showPrior, onWriteAnother }) {
  const { state, pushToast, refresh, aiStatus } = useWorkbench();
  const [detail, setDetail] = import_react3.default.useState(null);
  const [loading, setLoading] = import_react3.default.useState(true);
  const [loadErr, setLoadErr] = import_react3.default.useState("");
  const [snapshotOnly, setSnapshotOnly] = import_react3.default.useState(false);
  const [favorite, setFavorite] = import_react3.default.useState(false);
  const [copyMode, setCopyMode] = import_react3.default.useState("full");
  const [mode, setMode] = import_react3.default.useState(startWriting ? "write" : "view");
  const [editingId, setEditingId] = import_react3.default.useState(null);
  const [confirmDel, setConfirmDel] = import_react3.default.useState(null);
  const [convert, setConvert] = import_react3.default.useState(null);
  const [notice, setNotice] = import_react3.default.useState(null);
  const [priorOpen, setPriorOpen] = import_react3.default.useState(!!showPrior);
  const [reloadKey, setReloadKey] = import_react3.default.useState(0);
  const [histOpen, setHistOpen] = import_react3.default.useState(false);
  const [draftDel, setDraftDel] = import_react3.default.useState(null);
  const sheetRef = import_react3.default.useRef(null);
  const closeRef = import_react3.default.useRef(onClose);
  closeRef.current = onClose;
  const snapText = snapProp && snapProp.text ? snapProp.text : "";
  const load = import_react3.default.useCallback(async () => {
    setLoading(true);
    setLoadErr("");
    let det = null;
    let snapOnly = false;
    try {
      det = await api.quoteDetail(quoteId);
    } catch (err) {
      if (snapText) {
        try {
          const [rr, dr] = await Promise.all([api.reflections({ quoteId }), api.reflectionDrafts(quoteId)]);
          det = { quote: snapProp, favorite: false, hidden: false, reflections: rr.items || [], drafts: dr.items || [], history: [], quoteExists: false };
          snapOnly = true;
        } catch {
          setLoadErr(err.message || "加载失败");
        }
      } else
        setLoadErr(err.message || "加载失败");
    }
    if (det) {
      const q = det.quote || snapProp || {};
      setDetail({ ...det, quote: q });
      setFavorite(!!det.favorite);
      setSnapshotOnly(snapOnly || det.quoteExists === false);
    }
    setLoading(false);
  }, [quoteId, snapText]);
  import_react3.default.useEffect(() => {
    load();
  }, [load, reloadKey]);
  import_react3.default.useEffect(() => {
    const previous = document.activeElement;
    const onKey = (e) => {
      if (document.querySelector(".pwb-modal-mask"))
        return;
      if (e.key === "Escape") {
        e.stopPropagation();
        e.preventDefault();
        closeRef.current?.();
        return;
      }
      if (e.key === "Tab") {
        const root = sheetRef.current;
        if (!root)
          return;
        const els = focusableIn(root);
        if (!els.length) {
          e.preventDefault();
          root.focus();
          return;
        }
        const first = els[0];
        const last = els[els.length - 1];
        if (e.shiftKey && (document.activeElement === first || document.activeElement === root)) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey, true);
    const t = setTimeout(() => {
      const root = sheetRef.current;
      if (!root)
        return;
      if (root.contains(document.activeElement))
        return;
      if (mode === "write" || mode === "edit") {
        const ta = root.querySelector("textarea");
        if (ta) {
          try {
            ta.focus();
          } catch {}
          return;
        }
      }
      try {
        root.focus();
      } catch {}
    }, 40);
    return () => {
      document.removeEventListener("keydown", onKey, true);
      clearTimeout(t);
      if (previous && previous.focus && document.contains(previous)) {
        try {
          previous.focus();
        } catch {}
      }
    };
  }, []);
  import_react3.default.useEffect(() => {
    if (mode !== "write" && mode !== "edit")
      return;
    const t = setTimeout(() => {
      const root = sheetRef.current;
      const ta = root && root.querySelector("textarea");
      if (ta && !root.contains(document.activeElement)) {
        try {
          ta.focus();
        } catch {}
      }
    }, 30);
    return () => clearTimeout(t);
  }, [mode, editingId]);
  const reload = () => setReloadKey((k) => k + 1);
  const changed = () => {
    onQuoteChanged?.();
  };
  const quote = detail?.quote || snapProp || {};
  const qid = quoteIdOf(quote) || quoteId;
  const sig = quoteSignature(quote);
  const reflections = (detail && detail.reflections || []).slice().sort((a, b) => String(a.createdAt || "").localeCompare(String(b.createdAt || "")));
  const drafts = detail && detail.drafts || [];
  const newDraft = drafts.find((d) => !d.editingReflectionId);
  const history = detail && detail.history || [];
  const materials = state?.materials || [];
  const openInspiration = (id) => {
    if (!id)
      return;
    closeRef.current?.();
    focusInspiration(navigate, id);
  };
  const toggleFav = async () => {
    if (snapshotOnly) {
      pushToast("原语录已删除，无法收藏快照", "info");
      return;
    }
    try {
      const r = await api.quoteFavorite(qid, !favorite);
      setFavorite(!!r.favorite);
      pushToast(r.favorite ? "已收藏" : "已取消收藏", "success");
      changed();
      refresh(true);
    } catch (err) {
      pushToast(err.message || "收藏失败", "error");
    }
  };
  const doCopy = async () => {
    const ok = await writeClipboard(copyTextOfQuote(quote, copyMode));
    pushToast(ok ? copyMode === "body" ? "已复制正文" : "已复制（正文 + 作者 + 作品）" : "复制失败，请手动选择文本复制", ok ? "success" : "error");
  };
  const startEdit = (r) => {
    setEditingId(r.id);
    setMode("edit");
    setPriorOpen(false);
  };
  const startWrite = () => {
    setEditingId(null);
    setMode("write");
    setPriorOpen(false);
  };
  const afterSaved = () => {
    setMode("view");
    setEditingId(null);
    reload();
    changed();
    refresh(true);
  };
  const doDeleteReflection = async () => {
    const r = confirmDel;
    setConfirmDel(null);
    if (!r)
      return;
    try {
      const res = await api.reflectionDelete(r.id);
      pushToast("已删除感悟", "success");
      if (res && Array.isArray(res.linked) && res.linked.length) {
        setNotice({ linked: res.linked });
        pushToast("相关灵感副本保留", "info");
      }
      if (editingId === r.id) {
        setMode("view");
        setEditingId(null);
      }
      reload();
      changed();
      refresh(true);
    } catch (err) {
      pushToast(err.message || "删除失败", "error");
    }
  };
  const discardDraft = async (d) => {
    try {
      await api.reflectionDraftDelete(d.id);
      pushToast("已丢弃草稿", "success");
      reload();
    } catch (err) {
      pushToast(err.message || "丢弃失败", "error");
    }
    setDraftDel(null);
  };
  const resumeDraft = (d) => {
    if (d.editingReflectionId) {
      setEditingId(d.editingReflectionId);
      setMode("edit");
    } else {
      setEditingId(null);
      setMode("write");
    }
  };
  const onConverted = () => {
    reload();
    changed();
    refresh(true);
  };
  const onConvertContinue = () => {
    setConvert(null);
    setEditingId(null);
    setMode("write");
  };
  const drawer = h("div", {
    className: "pwb-q-drawer-mask",
    "data-window-drag-exclude": "",
    onMouseDown: (e) => {
      if (e.target === e.currentTarget)
        closeRef.current?.();
    }
  }, h("aside", {
    className: "pwb-q-drawer",
    role: "dialog",
    "aria-modal": "true",
    "aria-label": "语录详情",
    tabIndex: -1,
    ref: sheetRef,
    "data-pwb": "quote-drawer"
  }, h("div", { className: "pwb-q-drawer-head" }, h("div", { className: "pwb-q-drawer-title" }, h(Icon, { name: "quote", size: 15 }), "每日一言"), h("div", { className: "pwb-q-row", style: { gap: 6 } }, h(Button, { size: "sm", variant: "ghost", "aria-label": favorite ? "取消收藏" : "收藏", title: favorite ? "取消收藏" : "收藏", icon: "heart", onClick: toggleFav, style: favorite ? { color: "var(--pwb-danger)" } : undefined }, favorite ? "已收藏" : "收藏"), h(Button, { size: "sm", variant: "ghost", icon: "close", "aria-label": "关闭详情", title: "关闭（Esc）", "data-pwb": "drawer-close", onClick: () => closeRef.current?.() }))), h("div", { className: "pwb-q-drawer-body pwb-scroll-thin" }, loading && !detail ? h("div", { className: "pwb-q-loading" }, "加载中…") : null, loadErr && !detail ? h("div", { className: "pwb-form-error" }, loadErr) : null, detail ? h(import_react3.default.Fragment, null, snapshotOnly ? h("div", { className: "pwb-q-banner" }, "原语录已删除，以下为记录时保存的原文快照；你的感悟仍可查看和编辑。") : null, h("div", { className: "pwb-q-detail-quote" }, h("blockquote", { className: "pwb-q-bigquote" }, "“" + quote.text + "”"), sig ? h("div", { className: "pwb-q-detail-sig" }, "—— " + sig) : null, h("div", { className: "pwb-q-tags" }, h(Tag, { tone: quote.type === "custom" ? "blue" : "green" }, quoteTypeLabel(quote)), (quote.topics || []).map((t) => h(Tag, { key: t, tone: "purple" }, TOPIC_LABEL[t] || t))), h("div", { className: "pwb-q-meta" }, quote.author ? h("span", null, "作者：" + quote.author) : null, quote.work ? h("span", null, "作品：《" + String(quote.work).replace(/^[《〈]|[》〉]$/g, "") + "》") : null, quote.section ? h("span", null, "篇章：" + quote.section) : null, quote.sourceUrl ? h("a", { href: quote.sourceUrl, target: "_blank", rel: "noreferrer noopener", className: "pwb-q-srclink" }, "查看来源 ↗") : null)), h("div", { className: "pwb-q-detail-actions" }, h(Button, { variant: "primary", icon: "pen", "data-pwb": "drawer-write", onClick: startWrite }, "写感悟"), h(Button, { icon: "spark", "data-pwb": "drawer-convert", onClick: () => setConvert({ reflectionIds: [] }) }, "转为灵感"), h("div", { className: "pwb-q-copybox" }, h("select", { value: copyMode, onChange: (e) => setCopyMode(e.target.value), "aria-label": "复制内容范围", "data-pwb": "drawer-copy-mode" }, h("option", { value: "full" }, "正文 + 作者 + 作品"), h("option", { value: "body" }, "仅复制正文")), h(Button, { icon: "copy", "data-pwb": "drawer-copy", onClick: doCopy }, "复制"))), h("div", { className: "pwb-q-tiny pwb-q-copynote" }, "复制仅包含语录与出处，不会夹带任何个人感悟。"), notice ? h("div", { className: "pwb-q-banner pwb-q-notice" }, h("span", null, notice.linked ? "相关灵感副本仍保留：" : ""), (notice.linked || []).map((l) => h("button", { key: l.id, type: "button", className: "pwb-q-linkbtn", onClick: () => openInspiration(l.id) }, l.title || "查看灵感")), h("button", { type: "button", className: "pwb-q-linkbtn", "aria-label": "关闭提示", onClick: () => setNotice(null) }, "知道了")) : null, reflections.length ? h("div", { className: "pwb-q-priorbar" }, h("button", { type: "button", className: "pwb-q-linkbtn", "data-pwb": "drawer-prior", "aria-expanded": priorOpen ? "true" : "false", onClick: () => setPriorOpen((v) => !v) }, (priorOpen ? "收起此前的感悟" : "回看此前的感悟") + `（${reflections.length}）`), h("span", { className: "pwb-q-tiny" }, "同一句可以写下多条；默认新增一条，编辑请点选已有记录。")) : null, priorOpen && reflections.length ? h("div", { className: "pwb-q-priorlist" }, reflections.map((r) => h("div", { key: r.id, className: "pwb-q-prioritem" }, h("div", { className: "pwb-q-tiny" }, fmtDateTime(r.createdAt) + (r.updatedAt && r.updatedAt !== r.createdAt ? " · 最后修改 " + fmtDateTime(r.updatedAt) : "")), h("div", { className: "pwb-q-priortext" }, r.content)))) : null, newDraft && mode === "view" ? h("div", { className: "pwb-q-draftbar" }, h("div", { className: "pwb-q-draftbar-main" }, h("strong", null, "有未完成的草稿"), h("span", { className: "pwb-q-tiny" }, " · 草稿保存于 " + fmtDateTime(newDraft.updatedAt)), h("div", { className: "pwb-q-priortext" }, truncate(newDraft.content, 120))), h(Button, { size: "sm", icon: "pen", onClick: () => resumeDraft(newDraft) }, "继续写"), h(Button, { size: "sm", variant: "ghost", onClick: () => setDraftDel(newDraft) }, "丢弃")) : null, mode === "write" || mode === "edit" ? h(ReflectionEditor, {
    key: (mode === "edit" ? editingId || "edit" : "new") + ":" + qid,
    quoteId: qid,
    quote,
    editing: mode === "edit" ? reflections.find((r) => r.id === editingId) || null : null,
    priorReflections: reflections,
    onSaved: afterSaved,
    onSavedAndConvert: (refl) => {
      setMode("view");
      setEditingId(null);
      reload();
      changed();
      setConvert({ reflectionIds: [refl.id], savedByEditor: true });
    },
    onCancel: () => {
      setMode("view");
      setEditingId(null);
    }
  }) : null, h("div", { className: "pwb-q-sectionhead" }, h("div", { className: "pwb-q-h" }, "我的感悟 · 正式记录"), h("span", { className: "pwb-q-tiny" }, reflections.length ? `共 ${reflections.length} 条` : "")), reflections.length === 0 ? h("div", { className: "pwb-q-emptyline" }, mode === "write" ? "写下第一条感悟吧；保存后会出现在这里。" : "还没有正式感悟。点「写感悟」写下此刻想到的。") : h("div", { className: "pwb-q-reflist" }, reflections.map((r) => h(ReflectionCard, {
    key: r.id,
    r,
    isEditing: mode === "edit" && editingId === r.id,
    onEdit: () => startEdit(r),
    onDelete: () => setConfirmDel(r),
    onConvert: () => setConvert({ reflectionIds: [r.id] }),
    onOpenInspiration: openInspiration
  }))), h(InterpretPanel, { quoteId: qid, quote, reflections, materials, aiAvailable: !!(aiStatus && aiStatus.available) }), history.length ? h("div", { className: "pwb-q-history" }, h("button", { type: "button", className: "pwb-q-linkbtn", "aria-expanded": histOpen ? "true" : "false", onClick: () => setHistOpen((v) => !v) }, (histOpen ? "收起展示记录" : "展示记录") + `（${history.length}）`), histOpen ? h("div", { className: "pwb-q-histlist" }, history.slice(0, 40).map((it, i) => h("div", { key: (it.id || it.shownAt || i) + ":" + i, className: "pwb-q-histrow" }, h("span", { className: "pwb-q-tiny" }, (it.date || "") + " " + fmtTime(it.shownAt || it.createdAt || "")), h(Tag, { tone: it.engine === "ai" ? "purple" : "gray" }, it.engine === "ai" ? "AI 寄语" : "本地语录"), it.manual ? h(Tag, { tone: "apricot" }, "手动换句") : null, it.aiText ? h("div", { className: "pwb-q-aihist" }, it.aiText) : null)), history.length > 40 ? h("div", { className: "pwb-q-tiny" }, "仅显示最近 40 条。") : null) : null) : null) : null)));
  return h(import_react3.default.Fragment, null, drawer, confirmDel ? h(ConfirmDeleteReflection, {
    reflection: confirmDel,
    onCancel: () => setConfirmDel(null),
    onConfirm: doDeleteReflection
  }) : null, draftDel ? h(Modal, {
    title: "丢弃草稿？",
    onClose: () => setDraftDel(null),
    width: 420,
    footer: [
      h(Button, { key: "c", variant: "ghost", onClick: () => setDraftDel(null) }, "取消"),
      h(Button, { key: "d", variant: "danger", onClick: () => discardDraft(draftDel) }, "丢弃草稿")
    ]
  }, h("div", { className: "pwb-q-tiny" }, "丢弃后这段输入不会成为正式记录。正式感悟不受影响。")) : null, convert ? h(ConvertModal, {
    quoteId: qid,
    quote,
    reflectionIds: convert.reflectionIds || [],
    savedByEditor: !!convert.savedByEditor,
    onClose: () => setConvert(null),
    onConverted,
    onContinue: onConvertContinue,
    navigate
  }) : null);
}
function ReflectionCard({ r, isEditing, onEdit, onDelete, onConvert, onOpenInspiration }) {
  const linked = r.inspirations || [];
  return h("div", { className: "pwb-q-refcard", "data-pwb": "reflection-card", "data-ref-id": r.id }, h("div", { className: "pwb-q-refcard-head" }, h("span", { className: "pwb-q-tiny" }, "记录于 " + fmtDateTime(r.createdAt)), r.updatedAt && r.updatedAt !== r.createdAt ? h("span", { className: "pwb-q-tiny" }, " · 最后修改 " + fmtDateTime(r.updatedAt)) : null, isEditing ? h(Tag, { tone: "apricot" }, "正在编辑") : null, r.draft ? h(Tag, { tone: "blue" }, "有编辑草稿") : null), h("div", { className: "pwb-q-reftext" }, r.content), linked.length ? h("div", { className: "pwb-q-reflinks" }, h("span", { className: "pwb-q-tiny" }, "已转入灵感："), linked.map((i) => h("button", { key: i.id, type: "button", className: "pwb-q-linkbtn", onClick: () => onOpenInspiration(i.id) }, i.title || "查看灵感"))) : null, h("div", { className: "pwb-q-row", style: { gap: 4, marginTop: 6 } }, h(Button, { size: "sm", variant: "ghost", icon: "pen", onClick: onEdit }, "编辑"), h(Button, { size: "sm", variant: "ghost", icon: "spark", onClick: onConvert }, "转为灵感"), h(Button, { size: "sm", variant: "ghost", icon: "trash", onClick: onDelete }, "删除")));
}
function ConfirmDeleteReflection({ reflection, onConfirm, onCancel }) {
  const linked = reflection.inspirations || [];
  return h(Modal, {
    title: "删除这条感悟？",
    onClose: onCancel,
    width: 460,
    footer: [
      h(Button, { key: "c", variant: "ghost", onClick: onCancel }, "取消"),
      h(Button, { key: "d", variant: "danger", icon: "trash", onClick: onConfirm }, "确认删除")
    ]
  }, h("div", { className: "pwb-q-delbody" }, h("div", { className: "pwb-q-tiny" }, "记录于 " + fmtDateTime(reflection.createdAt)), h("div", { className: "pwb-q-priortext" }, truncate(reflection.content, 160)), linked.length ? h("div", { className: "pwb-q-banner" }, `这条感悟已转入灵感池（${linked.map((i) => i.title || "灵感").join("、")}）。删除感悟后，相关灵感副本仍会保留，不会一起删除。`) : h("div", { className: "pwb-q-tiny" }, "删除后可在设置 → 回收站恢复（若回收站机制保留）。")));
}
function InterpretPanel({ quoteId, quote, reflections, materials, aiAvailable }) {
  const { pushToast } = useWorkbench();
  const [open, setOpen] = import_react3.default.useState(false);
  const [picked, setPicked] = import_react3.default.useState([]);
  const [matPicked, setMatPicked] = import_react3.default.useState([]);
  const [busy, setBusy] = import_react3.default.useState(false);
  const [result, setResult] = import_react3.default.useState(null);
  const [error, setError] = import_react3.default.useState("");
  const [sent, setSent] = import_react3.default.useState(null);
  const toggle = (id) => {
    setPicked((s) => s.includes(id) ? s.filter((x) => x !== id) : [...s, id]);
    setResult(null);
    setError("");
  };
  const toggleMat = (id) => {
    setMatPicked((s) => s.includes(id) ? s.filter((x) => x !== id) : [...s, id]);
    setResult(null);
    setError("");
  };
  const run = async () => {
    if (busy)
      return;
    setBusy(true);
    setError("");
    setResult(null);
    try {
      const body = { quoteId, reflectionIds: picked, materialIds: matPicked };
      const res = await api.aiInterpret(body);
      if (res && res.ok) {
        setResult({ text: res.text || "", engine: res.engine || "model", model: res.model || null });
        setSent(body);
      } else {
        setError(res && res.error || "AI 解读暂不可用，未写入任何记录。");
      }
    } catch (err) {
      setError(err.message || "AI 解读失败，原始记录未受影响。");
    }
    setBusy(false);
  };
  return h("div", { className: "pwb-q-interp", "data-pwb": "interpret-panel" }, h("div", { className: "pwb-q-sectionhead" }, h("div", { className: "pwb-q-h" }, h(Icon, { name: "spark", size: 14 }), "AI 解读"), h(Button, { size: "sm", variant: "ghost", "data-pwb": "interpret-toggle", onClick: () => setOpen((v) => !v), "aria-expanded": open ? "true" : "false" }, open ? "收起" : "请 DSH 解读")), h("div", { className: "pwb-q-tiny" }, "发送前先确认将使用的内容；默认只发送这条语录，不读取其他日记，也不包含未勾选的感悟。"), open ? h("div", { className: "pwb-q-interpbox" }, !aiAvailable ? h("div", { className: "pwb-q-banner" }, "当前没有可用模型。点击「解读」不会发送任何内容，会明确提示未发送；你仍可继续本地记录。") : null, h("div", { className: "pwb-q-sendpreview" }, h("div", { className: "pwb-q-st-label" }, "将发送 · 语录"), h("div", { className: "pwb-q-previewquote" }, "“" + quote.text + "”", h("span", { className: "pwb-q-tiny" }, " " + signatureDisplay(quote))), h("div", { className: "pwb-q-st-label", style: { marginTop: 8 } }, "可选 · 你的感悟（默认不勾选）"), reflections.length === 0 ? h("div", { className: "pwb-q-tiny" }, "这条语录还没有感悟。") : reflections.map((r) => h("label", { key: r.id, className: "pwb-q-checkrow" }, h(Checkbox, { checked: picked.includes(r.id), onChange: () => toggle(r.id) }), h("span", { className: "pwb-q-checktext" }, truncate(r.content, 96) + "（" + fmtDay(r.createdAt) + "）"))), materials.length ? h(import_react3.default.Fragment, null, h("div", { className: "pwb-q-st-label", style: { marginTop: 8 } }, "可选 · 其他材料（默认不勾选）"), h("div", { className: "pwb-q-matlist" }, materials.slice(0, 30).map((m) => h("label", { key: m.id, className: "pwb-q-checkrow" }, h(Checkbox, { checked: matPicked.includes(m.id), onChange: () => toggleMat(m.id) }), h("span", { className: "pwb-q-checktext" }, m.title || "未命名材料"))))) : h("div", { className: "pwb-q-tiny", style: { marginTop: 8 } }, "未选择任何其他材料；不会读取工作日志或私人日记。")), h("div", { className: "pwb-q-row", style: { gap: 8, marginTop: 10 } }, h(Button, { variant: "primary", icon: "spark", onClick: run, disabled: busy, "data-pwb": "interpret-run" }, busy ? "解读中…" : "解读"), h("span", { className: "pwb-q-tiny" }, `将发送 ${1 + picked.length + matPicked.length} 项`)), error ? h("div", { className: "pwb-form-error", style: { marginTop: 10 } }, error, h("div", { style: { marginTop: 6 } }, h(Button, { size: "sm", variant: "ghost", icon: "refresh", onClick: run, disabled: busy }, "重试解读"))) : null, result ? h("div", { className: "pwb-q-airesult", "data-pwb": "interpret-result" }, h("div", { className: "pwb-q-airesult-head" }, h("strong", null, "AI 分析"), h(Tag, { tone: "purple" }, "AI 分析，仅供参考，不是事实/诊断"), result.model ? h("span", { className: "pwb-q-tiny" }, result.model) : null), h("div", { className: "pwb-q-airesult-text" }, result.text), sent ? h("details", { className: "pwb-q-sentdetail" }, h("summary", { className: "pwb-q-tiny" }, "查看本次发送内容"), h("div", { className: "pwb-q-tiny" }, "语录 1 条 · 感悟 " + (sent.reflectionIds || []).length + " 条 · 其他材料 " + (sent.materialIds || []).length + " 项；未发送日记。")) : null, h("div", { className: "pwb-q-tiny", style: { marginTop: 6 } }, "以上为模型生成的分析视角，不是事实认定或心理诊断；原始语录与你的感悟未被修改。")) : null) : null);
}
function ReflectionEditor({ quoteId, quote, editing, priorReflections, onSaved, onSavedAndConvert, onCancel }) {
  const { pushToast } = useWorkbench();
  const qid = quoteId || editing?.quoteId || quoteIdOf(quote);
  const [content, setContent] = import_react3.default.useState(() => editing && editing.content || "");
  const [draftId, setDraftId] = import_react3.default.useState(null);
  const [draftAt, setDraftAt] = import_react3.default.useState(null);
  const [draftState, setDraftState] = import_react3.default.useState("idle");
  const [draftErr, setDraftErr] = import_react3.default.useState("");
  const [saving, setSaving] = import_react3.default.useState(false);
  const [saveErr, setSaveErr] = import_react3.default.useState("");
  const [showPrior, setShowPrior] = import_react3.default.useState(false);
  const taRef = import_react3.default.useRef(null);
  const timerRef = import_react3.default.useRef(null);
  const contentRef = import_react3.default.useRef(content);
  const draftIdRef = import_react3.default.useRef(null);
  const seqRef = import_react3.default.useRef(0);
  const savedRef = import_react3.default.useRef(false);
  const clientKeyRef = import_react3.default.useRef("rf-" + qid + "-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 8));
  const flushRef = import_react3.default.useRef(() => {});
  const quoteForDraft = editing?.quote || quote || null;
  import_react3.default.useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const r = await api.reflectionDrafts(qid);
        if (cancelled)
          return;
        const d = (r.items || []).find((x) => editing && editing.id ? x.editingReflectionId === editing.id : !x.editingReflectionId);
        if (d && d.content) {
          setContent(d.content);
          contentRef.current = d.content;
          setDraftId(d.id);
          draftIdRef.current = d.id;
          setDraftAt(d.updatedAt || null);
          setDraftState("restored");
        }
      } catch {}
    })();
    return () => {
      cancelled = true;
    };
  }, []);
  import_react3.default.useEffect(() => {
    const ta = taRef.current;
    if (!ta)
      return;
    const t = setTimeout(() => {
      try {
        ta.focus();
        const len = ta.value.length;
        ta.setSelectionRange(len, len);
      } catch {}
    }, 20);
    return () => clearTimeout(t);
  }, []);
  const persistDraft = async (value, seq) => {
    try {
      if (!value.trim()) {
        if (draftIdRef.current) {
          const id = draftIdRef.current;
          draftIdRef.current = null;
          setDraftId(null);
          try {
            await api.reflectionDraftDelete(id);
          } catch {}
        }
        if (seq === seqRef.current) {
          setDraftState("idle");
          setDraftAt(null);
          setDraftErr("");
        }
        return;
      }
      if (seq === seqRef.current)
        setDraftState("saving");
      const body = {
        id: draftIdRef.current || undefined,
        quoteId: qid,
        content: value,
        editingReflectionId: editing && editing.id ? editing.id : undefined,
        quote: quoteForDraft,
        clientUpdatedAt: new Date().toISOString()
      };
      let res;
      try {
        res = await api.reflectionDraftSave(body);
      } catch (err) {
        if (draftIdRef.current) {
          draftIdRef.current = null;
          setDraftId(null);
          res = await api.reflectionDraftSave({ ...body, id: undefined });
        } else
          throw err;
      }
      if (seq !== seqRef.current)
        return;
      if (res && res.draft) {
        draftIdRef.current = res.draft.id;
        setDraftId(res.draft.id);
        setDraftAt(res.draft.updatedAt || new Date().toISOString());
        setDraftState("saved");
        setDraftErr("");
      } else {
        draftIdRef.current = null;
        setDraftId(null);
        setDraftState("idle");
        setDraftAt(null);
      }
    } catch (err) {
      if (seq === seqRef.current) {
        setDraftState("error");
        setDraftErr(err.message || "");
      }
    }
  };
  const scheduleDraft = (value) => {
    const seq = ++seqRef.current;
    setDraftState("saving");
    if (timerRef.current)
      clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      timerRef.current = null;
      persistDraft(value, seq);
    }, 600);
  };
  flushRef.current = () => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    if (savedRef.current)
      return;
    const value = contentRef.current;
    if (!value.trim())
      return;
    api.reflectionDraftSave({
      id: draftIdRef.current || undefined,
      quoteId: qid,
      content: value,
      editingReflectionId: editing && editing.id ? editing.id : undefined,
      quote: quoteForDraft,
      clientUpdatedAt: new Date().toISOString()
    }).catch(() => {});
  };
  import_react3.default.useEffect(() => () => {
    flushRef.current();
  }, []);
  const onChange = (e) => {
    const v = e.target.value;
    setContent(v);
    contentRef.current = v;
    setSaveErr("");
    scheduleDraft(v);
  };
  const doSave = async () => {
    const text = contentRef.current.trim();
    if (!text) {
      pushToast("感悟内容不能为空", "error");
      return null;
    }
    if (saving)
      return null;
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    setSaving(true);
    setSaveErr("");
    try {
      let res;
      if (editing && editing.id) {
        res = await api.reflectionUpdate(editing.id, { content: text });
        if (draftIdRef.current) {
          const did = draftIdRef.current;
          draftIdRef.current = null;
          setDraftId(null);
          try {
            await api.reflectionDraftDelete(did);
          } catch {}
        }
      } else {
        res = await api.reflectionCreate({
          quoteId: qid,
          content: text,
          clientKey: clientKeyRef.current,
          draftId: draftIdRef.current || undefined,
          quote: quoteForDraft
        });
      }
      savedRef.current = true;
      contentRef.current = res.reflection && res.reflection.content || text;
      setContent(contentRef.current);
      setDraftState("idle");
      setDraftAt(null);
      setDraftErr("");
      draftIdRef.current = null;
      setDraftId(null);
      setSaving(false);
      pushToast(editing && editing.id ? "感悟已更新" : "感悟已保存", "success");
      return res.reflection || null;
    } catch (err) {
      setSaving(false);
      setSaveErr(err.message || "保存失败，输入已保留，请重试");
      pushToast(err.message || "保存失败，输入已保留", "error");
      return null;
    }
  };
  const saveOnly = async () => {
    const r = await doSave();
    if (r)
      onSaved?.(r);
  };
  const saveAndConvert = async () => {
    const r = await doSave();
    if (r)
      onSavedAndConvert?.(r);
  };
  const cancel = () => {
    flushRef.current();
    onCancel?.();
  };
  const draftText = draftState === "saving" ? "草稿保存中…" : draftState === "saved" ? "草稿已保存 " + (fmtTime(draftAt) || "") : draftState === "restored" ? "已恢复草稿 " + (fmtTime(draftAt) || "") : draftState === "error" ? "草稿保存失败，输入已保留" : "输入后会自动保存草稿";
  const prior = priorReflections || [];
  return h("section", { className: "pwb-q-editor", "data-pwb": "reflection-editor", "data-editing": editing && editing.id ? editing.id : "" }, h("div", { className: "pwb-q-editor-sticky" }, h("div", { className: "pwb-q-editor-label" }, editing && editing.id ? "编辑感悟" : "写下此刻的感悟"), h("blockquote", { className: "pwb-q-editor-quote" }, "“" + (quote && quote.text || "") + "”", quoteSignature(quote) ? h("span", { className: "pwb-q-editor-quote-sig" }, " —— " + quoteSignature(quote)) : null), editing && editing.id ? h("div", { className: "pwb-q-tiny" }, "记录于 " + fmtDateTime(editing.createdAt) + (editing.updatedAt ? " · 最后修改 " + fmtDateTime(editing.updatedAt) : "")) : null), prior.length ? h("div", { className: "pwb-q-editor-prior" }, h("button", { type: "button", className: "pwb-q-linkbtn", "aria-expanded": showPrior ? "true" : "false", onClick: () => setShowPrior((v) => !v) }, (showPrior ? "收起" : "回看此前的感悟") + `（${prior.length}）`), showPrior ? h("div", { className: "pwb-q-prior" }, prior.map((r) => h("div", { key: r.id, className: "pwb-q-prioritem" }, h("div", { className: "pwb-q-tiny" }, fmtDateTime(r.createdAt)), h("div", { className: "pwb-q-priortext" }, r.content)))) : null) : null, h("div", { className: "pwb-q-editor-tools" }, h("span", { className: "pwb-q-draftbadge" }, "草稿 · 未保存为正式记录"), h("span", { className: "pwb-q-draftstate", "data-state": draftState, role: "status", "aria-live": "polite", "data-pwb": "draft-state" }, draftText)), h("textarea", {
    ref: taRef,
    className: "pwb-q-editor-textarea",
    value: content,
    autoFocus: true,
    rows: 5,
    placeholder: "这句话让你想到了什么？",
    "aria-label": "感悟内容",
    "data-pwb": "reflection-input",
    onChange,
    onKeyDown: (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
        e.preventDefault();
        saveOnly();
      }
    }
  }), saveErr ? h("div", { className: "pwb-form-error", "data-pwb": "reflection-save-error" }, saveErr + "（输入已保留，可直接重试）") : null, h("div", { className: "pwb-q-editor-actions" }, h(Button, { variant: "primary", icon: "check", "data-pwb": "reflection-save", onClick: saveOnly, disabled: saving || !content.trim() }, saving ? "保存中…" : "保存感悟"), h(Button, { icon: "spark", "data-pwb": "reflection-save-convert", onClick: saveAndConvert, disabled: saving || !content.trim() }, "保存并转为灵感"), h("div", { style: { flex: 1 } }), h(Button, { variant: "ghost", onClick: cancel }, "收起")), h("div", { className: "pwb-q-tiny" }, "只点击「保存感悟」不会创建灵感，也不会调用 AI。可以稍后再从感悟里转入灵感。"));
}
function ReflectionEditorModal({ quoteId, quote, editing, onClose, onSaved, navigate }) {
  const [convert, setConvert] = import_react3.default.useState(null);
  const { pushToast, refresh } = useWorkbench();
  const q = quote || editing?.quote || null;
  const qid = quoteId || editing?.quoteId || quoteIdOf(q);
  if (convert) {
    return h(ConvertModal, {
      quoteId: qid,
      quote: q,
      reflectionIds: convert.reflectionIds,
      savedByEditor: true,
      onClose,
      onConverted: () => {
        refresh(true);
      },
      onContinue: onClose,
      navigate
    });
  }
  return h(Modal, { title: editing && editing.id ? "编辑感悟" : "写感悟", onClose, width: 640 }, h("div", { className: "pwb-q-editormodal" }, h(ReflectionEditor, {
    quoteId: qid,
    quote: q,
    editing: editing || null,
    onSaved: (r) => {
      onSaved?.(r);
      onClose?.();
    },
    onSavedAndConvert: (r) => {
      onSaved?.(r);
      setConvert({ reflectionIds: [r.id] });
    },
    onCancel: onClose
  })));
}
function ConvertModal({ quoteId, quote, reflectionIds = [], savedByEditor, onClose, onConverted, onContinue, navigate }) {
  const { state, pushToast, refresh } = useWorkbench();
  const [loading, setLoading] = import_react3.default.useState(true);
  const [preview, setPreview] = import_react3.default.useState(null);
  const [loadErr, setLoadErr] = import_react3.default.useState("");
  const [sel, setSel] = import_react3.default.useState(() => reflectionIds.slice());
  const [title, setTitle] = import_react3.default.useState("");
  const [content, setContent] = import_react3.default.useState("");
  const [tags, setTags] = import_react3.default.useState([]);
  const [tagInput, setTagInput] = import_react3.default.useState("");
  const [busy, setBusy] = import_react3.default.useState(false);
  const [err, setErr] = import_react3.default.useState("");
  const [conflict, setConflict] = import_react3.default.useState(null);
  const [done, setDone] = import_react3.default.useState(null);
  const [reloadKey, setReloadKey] = import_react3.default.useState(0);
  const idemRef = import_react3.default.useRef(null);
  const dirtyRef = import_react3.default.useRef(false);
  const selRef = import_react3.default.useRef(sel);
  selRef.current = sel;
  const qid = quoteId || quoteIdOf(quote);
  const q = quote || preview && preview.quote || {};
  const loadPreview = import_react3.default.useCallback(async (ids, { keepDirty = false, silent = false } = {}) => {
    if (!silent)
      setLoading(true);
    setLoadErr("");
    try {
      const p = await api.inspirationFromQuotePreview({ quoteId: qid, reflectionIds: ids });
      setPreview(p);
      if (!keepDirty) {
        setTitle(p.defaults && p.defaults.title || "");
        setContent(p.defaults && p.defaults.content || "");
        setTags(p.defaults && p.defaults.tags || []);
        dirtyRef.current = false;
      }
      if (!silent)
        setLoading(false);
      return p;
    } catch (e) {
      setLoadErr(e.message || "加载转入预览失败");
      if (!silent)
        setLoading(false);
      return null;
    }
  }, [qid]);
  import_react3.default.useEffect(() => {
    loadPreview(selRef.current, {});
  }, [reloadKey, loadPreview]);
  const existing = import_react3.default.useMemo(() => {
    const list = state?.inspirations || [];
    const key = sel.slice().sort().join(",");
    return list.find((i) => i.origin === "daily-quote" && (i.quoteId === qid || i.sourceQuote && i.sourceQuote.quoteId === qid) && (i.sourceReflections || []).map((r) => r.id).sort().join(",") === key) || null;
  }, [state?.inspirations, sel, qid]);
  const dup = conflict || (preview && preview.alreadyConverted ? existing || { id: null } : null);
  const existingId = conflict ? conflict.id : existing && existing.id;
  const toggleSel = async (id) => {
    const next = sel.includes(id) ? sel.filter((x) => x !== id) : [...sel, id];
    setSel(next);
    setConflict(null);
    setErr("");
    await loadPreview(next, { keepDirty: dirtyRef.current, silent: true });
  };
  const addTag = () => {
    const t = tagInput.trim().replace(/[,，]/g, "");
    if (!t)
      return;
    if (!tags.includes(t))
      setTags([...tags, t]);
    setTagInput("");
  };
  const submit = async (force = false) => {
    if (busy)
      return;
    if (!String(title).trim()) {
      setErr("请填写标题");
      return;
    }
    if (!idemRef.current)
      idemRef.current = `insp-${qid}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
    setBusy(true);
    setErr("");
    try {
      const body = {
        quoteId: qid,
        reflectionIds: sel,
        idempotencyKey: idemRef.current,
        title: String(title).trim(),
        content,
        tags
      };
      if (force)
        body.allowDuplicate = true;
      const res = await api.inspirationFromQuote(body);
      if (res && res.ok === false && res.code === "ALREADY_CONVERTED") {
        setConflict(res.existing || { id: null, title: "" });
        setBusy(false);
        return;
      }
      if (res && res.ok === false) {
        setErr((savedByEditor ? "感悟已保存，灵感创建失败" : "灵感创建失败") + (res.error ? "：" + res.error : "") + "。可只重试转入，不会重复保存感悟。");
        setBusy(false);
        return;
      }
      const insp = res && (res.inspiration || { id: res.inspirationId }) || {};
      setDone(insp);
      pushToast("已加入灵感池", "success");
      try {
        if (insp.id)
          localStorage.setItem("pwb.inspirationFocus", insp.id);
      } catch {}
      await refresh(true);
      onConverted?.(insp);
      setBusy(false);
    } catch (e) {
      setErr((savedByEditor ? "感悟已保存，灵感创建失败" : "灵感创建失败") + (e && e.message ? "：" + e.message : "") + "。可只重试转入，不会重复保存感悟。");
      setBusy(false);
    }
  };
  const openExisting = () => {
    const id = existingId;
    if (!id) {
      pushToast("找不到已有灵感，请前往创作中心查找", "info");
      return;
    }
    onClose?.();
    focusInspiration(navigate, id);
  };
  if (done) {
    return h(Modal, {
      title: "已加入灵感池",
      onClose,
      width: 560,
      footer: [
        h(Button, { key: "cont", variant: "ghost", onClick: () => {
          if (onContinue)
            onContinue();
          else
            onClose?.();
        } }, "继续记录"),
        h(Button, { key: "view", variant: "primary", icon: "arrowRight", onClick: () => {
          onClose?.();
          focusInspiration(navigate, done.id);
        } }, "查看灵感")
      ]
    }, h("div", { className: "pwb-q-dones" }, h("div", { className: "pwb-q-doneicon" }, h(Icon, { name: "check", size: 22 })), h("div", { className: "pwb-q-donetitle" }, done.title || title || "未命名灵感"), h("div", { className: "pwb-q-tiny" }, (savedByEditor ? "感悟已保存，并" : "") + "已把原句" + (sel.length ? `与 ${sel.length} 条感悟` : "") + "转成灵感，保留了引用出处与来源快照。"), h("div", { className: "pwb-q-tiny" }, "后续可以到「创作中心 → 灵感池」继续生成选题、大纲与初稿；修改原感悟不会自动覆盖这条灵感。")));
  }
  const avail = preview && preview.available || [];
  const pickedRefs = sel.map((id) => avail.find((a) => a.id === id)).filter(Boolean);
  const footer = dup ? [
    existingId ? h(Button, { key: "open", icon: "arrowRight", onClick: openExisting, "data-pwb": "convert-open-existing" }, "打开已有灵感") : null,
    h(Button, { key: "new", variant: "primary", icon: "plus", onClick: () => submit(true), disabled: busy, "data-pwb": "convert-force" }, busy ? "创建中…" : "仍要另建一条"),
    h(Button, { key: "c", variant: "ghost", onClick: onClose }, "取消")
  ].filter(Boolean) : [
    h(Button, { key: "c", variant: "ghost", onClick: onClose }, "取消"),
    h(Button, { key: "ok", variant: "primary", icon: "check", onClick: () => submit(false), disabled: busy || loading || !!loadErr, "data-pwb": "convert-submit" }, busy ? "正在转入…" : "转入灵感池")
  ];
  return h(Modal, { title: "转为灵感", onClose, width: 720, footer }, loading ? h("div", { className: "pwb-q-loading" }, "正在准备转入预览…") : null, loadErr ? h("div", null, h("div", { className: "pwb-form-error" }, loadErr), h(Button, { icon: "refresh", onClick: () => setReloadKey((k) => k + 1) }, "重新加载")) : null, !loading && !loadErr && preview ? h("div", { className: "pwb-q-convert", "data-pwb": "convert-modal" }, savedByEditor ? h("div", { className: "pwb-q-banner" }, "感悟已保存。确认后只转入所选内容，不会重复保存感悟；即使转入失败，感悟也不会丢失。") : null, h("div", { className: "pwb-q-convert-grid" }, h("div", { className: "pwb-q-convert-main" }, h("div", { className: "pwb-q-st-label" }, "引用出处（将随灵感保存，与「我的思考」分开）"), h("div", { className: "pwb-q-previewquote" }, "“" + (q.text || "") + "”", quoteSignature(q) ? h("div", { className: "pwb-q-tiny" }, "—— " + quoteSignature(q)) : null, h("div", { className: "pwb-q-tags" }, h(Tag, { tone: q.type === "custom" ? "blue" : "green" }, quoteTypeLabel(q)), (q.topics || []).map((t) => h(Tag, { key: t, tone: "purple" }, TOPIC_LABEL[t] || t)))), h(Field, { label: "标题（可改）" }, h(Input, { value: title, onChange: (e) => {
    setTitle(e.target.value);
    dirtyRef.current = true;
  }, "data-pwb": "convert-title", style: { width: "100%" } })), h(Field, { label: "正文（可改；来源于勾选的感悟）" }, h(Textarea, { rows: 4, value: content, onChange: (e) => {
    setContent(e.target.value);
    dirtyRef.current = true;
  }, "data-pwb": "convert-content", placeholder: "可留空，或在这里补充你想写入灵感的正文…" })), h("div", { className: "pwb-q-fieldlike" }, h("div", { className: "pwb-q-st-label" }, "标签（沿用语录分类，可增删）"), h("div", { className: "pwb-q-tagedit" }, tags.map((t) => h("span", { key: t, className: "pwb-q-tagchip" }, t, h("button", { type: "button", "aria-label": "移除标签 " + t, onClick: () => setTags(tags.filter((x) => x !== t)) }, "×"))), h("input", { value: tagInput, onChange: (e) => setTagInput(e.target.value), placeholder: "添加标签…", "aria-label": "添加标签", onKeyDown: (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      addTag();
    }
  } }), h(Button, { size: "sm", variant: "ghost", onClick: addTag, disabled: !tagInput.trim() }, "添加"))), h("div", { className: "pwb-q-fieldlike" }, h("div", { className: "pwb-q-st-label" }, "勾选带入的感悟（只带明确选中的；可不选）"), avail.length === 0 ? h("div", { className: "pwb-q-tiny" }, "这条语录还没有正式感悟；本次只转入原句，不附带任何个人记录。") : avail.map((r) => h("label", { key: r.id, className: "pwb-q-checkrow" }, h(Checkbox, { checked: sel.includes(r.id), onChange: () => toggleSel(r.id) }), h("span", { className: "pwb-q-checktext" }, truncate(r.content, 110) + "（" + fmtDay(r.createdAt) + "）"), r.converted ? h(Tag, { tone: "gray" }, "已转入") : null))), h("div", { className: "pwb-q-fieldlike" }, h("div", { className: "pwb-q-st-label" }, "我的思考（摘自所选感悟，与引用分开保存）"), pickedRefs.length ? pickedRefs.map((r) => h("div", { key: r.id, className: "pwb-q-thought" }, "「" + r.content + "」", h("div", { className: "pwb-q-tiny" }, "—— 记录于 " + fmtDay(r.createdAt)))) : h("div", { className: "pwb-q-tiny" }, "未选择感悟：不附带任何个人记录。")))), dup ? h("div", { className: "pwb-q-banner pwb-q-dup", "data-pwb": "convert-dup" }, h("strong", null, "这组内容已经转入过灵感池" + (conflict && conflict.title ? "：" + conflict.title : "")), h("div", { className: "pwb-q-tiny" }, "可以打开已有灵感继续编辑，或明确选择再另建一条。")) : null, err ? h("div", { className: "pwb-form-error", "data-pwb": "convert-error" }, err, h("div", { style: { marginTop: 6 } }, h(Button, { size: "sm", variant: "ghost", icon: "refresh", onClick: () => submit(false), disabled: busy, "data-pwb": "convert-retry" }, "只重试转入"))) : null, h("div", { className: "pwb-q-tiny" }, "只带入上面明确勾选的内容；不会附加其他私人记录。转入后灵感独立编辑，之后修改感悟不会自动覆盖它。")) : null);
}
function OriginPanel({ inspiration, onApplied }) {
  const { pushToast, refresh } = useWorkbench();
  const [origin, setOrigin] = import_react3.default.useState(null);
  const [loading, setLoading] = import_react3.default.useState(true);
  const [err, setErr] = import_react3.default.useState("");
  const [checked, setChecked] = import_react3.default.useState([]);
  const [busy, setBusy] = import_react3.default.useState(false);
  const id = inspiration && inspiration.id;
  const load = import_react3.default.useCallback(async () => {
    if (!id)
      return;
    setLoading(true);
    setErr("");
    try {
      setOrigin(await api.inspirationOrigin(id));
    } catch (e) {
      setErr(e.message || "加载来源失败");
    }
    setLoading(false);
  }, [id]);
  import_react3.default.useEffect(() => {
    load();
  }, [load]);
  const toggle = (rid) => setChecked((s) => s.includes(rid) ? s.filter((x) => x !== rid) : [...s, rid]);
  const apply = async () => {
    if (!checked.length || busy)
      return;
    setBusy(true);
    try {
      const r = await api.inspirationOriginApply(id, checked);
      if (r && r.origin)
        setOrigin(r.origin);
      setChecked([]);
      pushToast("已应用所选感悟的更新", "success");
      await refresh(true);
      onApplied?.();
      const fresh = await api.inspirationOrigin(id);
      setOrigin(fresh);
    } catch (e) {
      pushToast(e.message || "应用更新失败", "error");
    }
    setBusy(false);
  };
  if (loading)
    return h("div", { className: "pwb-q-origin", "data-pwb": "origin-panel" }, h("div", { className: "pwb-q-loading" }, "正在读取来源…"));
  if (err)
    return h("div", { className: "pwb-q-origin", "data-pwb": "origin-panel" }, h("div", { className: "pwb-q-sectionhead" }, h("div", { className: "pwb-q-h" }, h(Icon, { name: "link", size: 14 }), "来源追溯")), h("div", { className: "pwb-form-error" }, err, " ", h(Button, { size: "sm", variant: "ghost", icon: "refresh", onClick: load }, "重试")));
  if (!origin)
    return null;
  const sq = origin.sourceQuote;
  const refs = origin.reflections || [];
  const qs = origin.quoteStatus;
  const hasChanged = refs.some((r) => r.status === "changed");
  return h("div", { className: "pwb-q-origin", "data-pwb": "origin-panel" }, h("div", { className: "pwb-q-sectionhead" }, h("div", { className: "pwb-q-h" }, h(Icon, { name: "link", size: 14 }), "来源追溯"), h(Button, { size: "sm", variant: "ghost", icon: "refresh", onClick: load }, "刷新")), h("div", { className: "pwb-q-origin-grid" }, h("div", { className: "pwb-q-origin-block" }, h("div", { className: "pwb-q-st-label" }, "引用原句（转入时快照）"), sq ? h(import_react3.default.Fragment, null, h("div", { className: "pwb-q-origin-quote" }, "“" + sq.text + "”"), h("div", { className: "pwb-q-tiny" }, signatureDisplay(sq)), h("div", { className: "pwb-q-tags" }, h(Tag, { tone: sq.type === "custom" ? "blue" : "green" }, quoteTypeLabel(sq)), (sq.topics || []).slice(0, 6).map((t) => h(Tag, { key: t, tone: "purple" }, TOPIC_LABEL[t] || t))), sq.sourceUrl ? h("a", { href: sq.sourceUrl, target: "_blank", rel: "noreferrer noopener", className: "pwb-q-srclink" }, "查看来源 ↗") : null, qs === "changed" ? h("div", { className: "pwb-q-banner", style: { marginTop: 8 } }, "当前原语录内容已有变化；灵感保留的是转入时快照，不会自动覆盖。") : qs === "snapshot-only" ? h("div", { className: "pwb-q-banner", style: { marginTop: 8 } }, "原语录已删除或隐藏，转入时快照已保留。") : qs === "none" ? h("div", { className: "pwb-q-tiny", style: { marginTop: 8 } }, "当前未找到原语录；快照仍保留。") : h("div", { className: "pwb-q-tiny", style: { marginTop: 8 } }, "与当前原语录一致。")) : h("div", { className: "pwb-q-tiny" }, "没有保存原句快照。")), h("div", { className: "pwb-q-origin-block" }, h("div", { className: "pwb-q-st-label" }, "我的思考（转入时原话，与引用分开）"), inspiration && inspiration.myThoughts ? h("div", { className: "pwb-q-thought" }, inspiration.myThoughts) : h("div", { className: "pwb-q-tiny" }, "转入时没有附带个人感悟。"), h("div", { className: "pwb-q-tiny", style: { marginTop: 6 } }, "这里的个人思考与上方引用原文分开保存；AI 生成的正文是独立内容。"))), h("div", { className: "pwb-q-origin-block" }, h("div", { className: "pwb-q-st-label" }, "来源感悟（转入时快照）" + (refs.length ? ` · ${refs.length} 条` : "")), refs.length === 0 ? h("div", { className: "pwb-q-tiny" }, "这条灵感只转入了原句，没有带入感悟。") : refs.map((r) => h("div", { key: r.id, className: "pwb-q-origin-ref", "data-status": r.status }, h("div", { className: "pwb-q-row", style: { gap: 6 } }, h(Tag, { tone: r.status === "same" ? "green" : r.status === "changed" ? "apricot" : "gray" }, r.status === "same" ? "与当前一致" : r.status === "changed" ? "当前已修改" : "源感悟已删除"), h("span", { className: "pwb-q-tiny" }, "记录于 " + fmtDateTime(r.createdAt))), r.status === "changed" ? h("div", { className: "pwb-q-diff" }, h("div", { className: "pwb-q-diffcol" }, h("div", { className: "pwb-q-st-label" }, "快照（转入时）"), h("div", { className: "pwb-q-priortext" }, r.snapshotText)), h("div", { className: "pwb-q-diffcol" }, h("div", { className: "pwb-q-st-label" }, "当前（感悟里）"), h("div", { className: "pwb-q-priortext" }, r.currentText || ""))) : h("div", { className: "pwb-q-priortext" }, r.snapshotText || r.currentText || ""), r.status === "changed" ? h("label", { className: "pwb-q-checkrow" }, h(Checkbox, { checked: checked.includes(r.id), onChange: () => toggle(r.id) }), h("span", { className: "pwb-q-checktext" }, "应用更新：把这条感悟来源的最新内容更新到灵感（仅在你确认后）")) : null, r.status === "deleted" ? h("div", { className: "pwb-q-tiny" }, "源感悟已删除；快照已保留" + (r.recycled ? "（在回收站中，可恢复后再应用更新）" : "") + "。") : null)), hasChanged ? h("div", { className: "pwb-q-row", style: { gap: 8, marginTop: 8 } }, h(Button, { variant: "primary", size: "sm", icon: "check", disabled: !checked.length || busy, onClick: apply, "data-pwb": "origin-apply" }, busy ? "应用中…" : `应用所选更新（${checked.length}）`), h("span", { className: "pwb-q-tiny" }, "修改感悟不会自动覆盖灵感；应用更新只更新所选感悟的来源快照，已改写的灵感正文不会被覆盖。")) : null));
}
function InspirationDetail({ inspiration, onClose, onEdit, navigate }) {
  const origin = inspiration.origin === "daily-quote" || !!inspiration.sourceQuote;
  const myThoughts = inspiration.myThoughts || "";
  return h(Modal, {
    title: inspiration.title || "灵感详情",
    onClose,
    width: 760,
    footer: [
      onEdit ? h(Button, { key: "e", icon: "pen", onClick: () => onEdit(inspiration) }, "编辑灵感") : null,
      h(Button, { key: "c", variant: "ghost", onClick: onClose }, "关闭")
    ].filter(Boolean)
  }, h("div", { className: "pwb-q-inspdetail", "data-pwb": "inspiration-detail" }, h("div", { className: "pwb-q-row", style: { gap: 6 } }, h(Tag, { tone: "purple" }, "灵感"), origin ? h(Tag, { tone: "green" }, "来自每日一言") : null, inspiration.tags && inspiration.tags.length ? inspiration.tags.map((t) => h(Tag, { key: t, tone: "blue" }, t)) : null, h("span", { className: "pwb-q-tiny", style: { marginLeft: "auto" } }, (inspiration.createdAt || "").slice(0, 10))), h("div", { className: "pwb-q-fieldlike" }, h("div", { className: "pwb-q-st-label" }, "正文"), h("div", { className: "pwb-q-inspcontent" }, inspiration.content || "（暂无正文）")), inspiration.source ? h("div", { className: "pwb-q-tiny" }, "来源：" + inspiration.source) : null, inspiration.sourceUrl ? h("a", { href: inspiration.sourceUrl, target: "_blank", rel: "noreferrer noopener", className: "pwb-q-srclink" }, "查看来源链接 ↗") : null, origin ? h(OriginPanel, { inspiration }) : myThoughts ? h("div", { className: "pwb-q-fieldlike" }, h("div", { className: "pwb-q-st-label" }, "我的思考"), h("div", { className: "pwb-q-thought" }, myThoughts)) : null));
}
function SourceTrace({ sourceContext }) {
  const list = Array.isArray(sourceContext) ? sourceContext.filter(Boolean) : [];
  if (!list.length)
    return null;
  return h("div", { className: "pwb-q-sourcetrace", "data-pwb": "source-trace" }, h("div", { className: "pwb-q-st-head" }, h(Icon, { name: "link", size: 13 }), "来源追溯"), h("div", { className: "pwb-q-tiny" }, "以下原句与你的感悟是写作依据，与 AI 生成的分析分开显示；确认写入后会保留与灵感的来源关联。"), list.map((it) => h("div", { key: it.inspirationId || it.title, className: "pwb-q-st-item" }, h("div", { className: "pwb-q-st-title" }, it.title || "未命名灵感"), it.sourceQuote ? h("div", { className: "pwb-q-st-block" }, h("div", { className: "pwb-q-st-label" }, "语录原文"), h("div", { className: "pwb-q-st-quote" }, "“" + it.sourceQuote.text + "”"), h("div", { className: "pwb-q-tiny" }, signatureDisplay(it.sourceQuote))) : null, it.sourceReflections && it.sourceReflections.length || it.myThoughts ? h("div", { className: "pwb-q-st-block" }, h("div", { className: "pwb-q-st-label" }, "你的感悟（非 AI 分析）"), (it.sourceReflections || []).map((r) => h("div", { key: r.id, className: "pwb-q-st-thought" }, "「" + r.content + "」", h("span", { className: "pwb-q-tiny" }, " " + fmtDay(r.createdAt)))), !it.sourceReflections || !it.sourceReflections.length ? it.myThoughts ? h("div", { className: "pwb-q-st-thought" }, it.myThoughts) : null : null) : null)));
}

// src/client/Assistant.jsx
function Assistant({ hidden }) {
  const { aiStatus, proposal, setProposal, api, run, refresh, pushToast } = useWorkbench();
  return import_react4.default.createElement("div", { className: "pwb-ai", "data-hidden": hidden ? "1" : "0" }, import_react4.default.createElement("div", { style: { padding: 12, borderBottom: "1px solid var(--pwb-border)", display: "flex", alignItems: "center", gap: 8 } }, import_react4.default.createElement(Icon, { name: "spark", size: 16 }), import_react4.default.createElement("span", { style: { fontWeight: 600, fontSize: 14 } }, "DSH 助手"), import_react4.default.createElement("div", { style: { flex: 1 } }), import_react4.default.createElement(Tag, { tone: aiStatus.available ? "green" : "gray" }, aiStatus.available ? aiStatus.model ? "模型可用" : "模型可用" : "离线")), proposal ? import_react4.default.createElement(ProposalPanel, { proposal, setProposal, api, run, refresh, pushToast }) : import_react4.default.createElement(ChatPanel, { api }));
}
function ProposalPanel({ proposal, setProposal, api, run, refresh, pushToast }) {
  const [selected, setSelected] = import_react4.default.useState(() => (proposal.items || []).map(() => true));
  const [items, setItems] = import_react4.default.useState(() => (proposal.items || []).map((it) => ({ ...it })));
  const [busy, setBusy] = import_react4.default.useState(false);
  const [result, setResult] = import_react4.default.useState(null);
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
  return import_react4.default.createElement("div", { className: "pwb-col", style: { flex: 1, overflowY: "auto", padding: 12, gap: 10 } }, import_react4.default.createElement("div", { style: { fontSize: 13, color: "var(--pwb-muted)" } }, import_react4.default.createElement("div", null, "引擎：" + (proposal.engine === "model" ? "模型" : "离线规则")), import_react4.default.createElement("div", { style: { fontSize: 12 } }, "逐项勾选，确认后才会写入；写入后可撤销。")), import_react4.default.createElement(SourceTrace, { sourceContext: proposal.sourceContext }), import_react4.default.createElement("div", { className: "pwb-q-tiny", "data-pwb": "proposal-ai-label" }, "以下为 AI/离线规则生成的提案（不是事实或诊断）；确认写入后才会保存，并保留来源关联。"), items.map((it, i) => import_react4.default.createElement("div", { key: i, className: "pwb-card", style: { padding: 10, display: "flex", gap: 8, alignItems: "flex-start" } }, import_react4.default.createElement(Checkbox, { checked: selected[i], onChange: () => toggle(i) }), import_react4.default.createElement("div", { style: { flex: 1, display: "flex", flexDirection: "column", gap: 4 } }, import_react4.default.createElement(Tag, { tone: it.type === "event" ? "blue" : it.type === "inspiration" ? "purple" : it.type === "material" ? "apricot" : it.type === "milestone" ? "apricot" : "green" }, typeLabel(it.type)), it.title !== undefined || it.kind === "milestone" ? import_react4.default.createElement(Input, { value: it.title ?? it.name ?? "", onChange: (e) => edit(i, { title: e.target.value }), style: { width: "100%" } }) : import_react4.default.createElement(Textarea, { value: it.content ?? "", onChange: (e) => edit(i, { content: e.target.value }), rows: 2 }), it.type === "event" && (it.startDate || it.needsConfirm) ? import_react4.default.createElement("div", { style: { fontSize: 12, color: "var(--pwb-muted)" } }, `${it.startDate || "日期待定"} ${it.allDay ? "全天" : it.startTime || ""}${it.needsConfirm ? " · 时间待确认" : ""}`) : null))), result ? import_react4.default.createElement("div", { className: "pwb-card", style: { padding: 10, background: "color-mix(in srgb,var(--pwb-primary) 10%,transparent)" } }, import_react4.default.createElement("div", { style: { fontSize: 13 } }, "已应用" + (result.created?.length ? `，共 ${result.created.length} 项` : "")), import_react4.default.createElement(Button, { size: "sm", variant: "ghost", icon: "back", onClick: undo, style: { marginTop: 6 } }, "撤销"), import_react4.default.createElement(Button, { size: "sm", variant: "ghost", onClick: () => {
    setResult(null);
    setProposal(null);
  }, style: { marginLeft: 8 } }, "关闭")) : import_react4.default.createElement("div", { className: "pwb-row" }, import_react4.default.createElement(Button, { variant: "ghost", onClick: () => setProposal(null) }, "取消"), import_react4.default.createElement(Button, { variant: "primary", icon: "check", onClick: apply, disabled: busy || !selected.some(Boolean) }, "确认应用")));
}
function typeLabel(t) {
  return { task: "待办", event: "日程", inspiration: "灵感", material: "素材", topic: "选题", milestone: "里程碑" }[t] || t;
}
function ChatPanel({ api }) {
  const { state, aiPanelOpen, setAiPanelOpen } = useWorkbench();
  const [msgs, setMsgs] = import_react4.default.useState([]);
  const [input, setInput] = import_react4.default.useState("");
  const [busy, setBusy] = import_react4.default.useState(false);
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
  return import_react4.default.createElement("div", { className: "pwb-chat" }, import_react4.default.createElement("div", { className: "pwb-chat-msgs pwb-scroll-thin" }, msgs.length === 0 ? import_react4.default.createElement("div", { style: { color: "var(--pwb-muted)", fontSize: 13, padding: 12 } }, "在这里向 DSH 助手提问；涉及写入的操作会先展示候选，由你确认后再执行。") : msgs.map((m, i) => import_react4.default.createElement("div", { key: i, className: "pwb-msg " + m.role }, m.text)), busy ? import_react4.default.createElement("div", { className: "pwb-msg ai" }, "…") : null), import_react4.default.createElement("div", { className: "pwb-chat-input" }, import_react4.default.createElement("textarea", { value: input, onChange: (e) => setInput(e.target.value), placeholder: "输入问题…", onKeyDown: (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      send();
    }
  } }), import_react4.default.createElement(Button, { variant: "primary", icon: "send", onClick: send, disabled: busy || !input.trim() })));
}

// src/client/pages/today.jsx
var import_react6 = __toESM(require("react"), 1);

// src/client/editors.jsx
var import_react5 = __toESM(require("react"), 1);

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
var MONTH_WEEKDAYS = ["一", "二", "三", "四", "五", "六", "日"];
var daysInMonth = (k) => new Date(parseKey(monthStart(k)).getFullYear(), parseKey(monthStart(k)).getMonth() + 1, 0).getDate();
var monthGrid = (k) => {
  const start = monthStart(k);
  const lead = (parseKey(start).getDay() + 6) % 7;
  const cells = Array.from({ length: lead }, () => null);
  for (let d = 1;d <= daysInMonth(k); d++)
    cells.push(addDays(start, d - 1));
  while (cells.length % 7 !== 0)
    cells.push(null);
  return cells;
};
var shiftMonthKey = (anchor, selectedDate, n) => {
  const cur = monthStart(anchor);
  const day = selectedDate && monthStart(selectedDate) === cur ? +selectedDate.slice(8, 10) : +anchor.slice(8, 10);
  const target = new Date(+anchor.slice(0, 4), +anchor.slice(5, 7) - 1 + n, 1);
  const last = new Date(target.getFullYear(), target.getMonth() + 1, 0).getDate();
  return fmtKey(new Date(target.getFullYear(), target.getMonth(), Math.min(day || 1, last)));
};

// src/client/editors.jsx
function TaskModal({ task = {}, defaultDate, onClose, onSaved, onDeleted }) {
  const { run, state } = useWorkbench();
  const isNew = !task.id;
  const [f, setF] = import_react5.default.useState(() => ({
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
  const [busy, setBusy] = import_react5.default.useState(false);
  const [err, setErr] = import_react5.default.useState("");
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
  return import_react5.default.createElement(Modal, {
    title: isNew ? "新建待办" : "编辑待办",
    onClose,
    width: 560,
    footer: [
      !isNew ? import_react5.default.createElement(Button, { key: "d", variant: "ghost", icon: "trash", onClick: remove, style: { marginRight: "auto", color: "var(--pwb-danger)" } }, "删除") : null,
      import_react5.default.createElement(Button, { key: "c", variant: "ghost", onClick: onClose }, "取消"),
      import_react5.default.createElement(Button, { key: "o", variant: "primary", icon: "check", onClick: save, disabled: busy }, busy ? "保存中…" : "保存")
    ]
  }, err ? import_react5.default.createElement("div", { className: "pwb-form-error" }, err) : null, import_react5.default.createElement(Field, { label: "标题" }, import_react5.default.createElement(Input, { autoFocus: true, value: f.title, onChange: (e) => setF({ ...f, title: e.target.value }), placeholder: "要做的事…", style: { width: "100%" } })), import_react5.default.createElement("div", { className: "pwb-field-row" }, import_react5.default.createElement(Field, { label: "截止日期" }, import_react5.default.createElement(Input, { type: "date", value: f.due, onChange: (e) => setF({ ...f, due: e.target.value }) })), import_react5.default.createElement(Field, { label: "预计耗时（分钟）" }, import_react5.default.createElement(Input, { type: "number", min: 0, value: f.estimateMin, onChange: (e) => setF({ ...f, estimateMin: e.target.value }) }))), import_react5.default.createElement("div", { className: "pwb-field-row" }, import_react5.default.createElement(Field, { label: "优先级" }, import_react5.default.createElement(Select, { value: String(f.priority), onChange: (e) => setF({ ...f, priority: +e.target.value }), options: [["0", "无"], ["1", "低"], ["2", "中"], ["3", "高"]].map(([value, label]) => ({ value, label })) })), import_react5.default.createElement(Field, { label: "状态" }, import_react5.default.createElement(Select, { value: f.status, onChange: (e) => setF({ ...f, status: e.target.value }), options: [["todo", "未开始"], ["doing", "进行中"], ["done", "已完成"], ["cancelled", "已取消"]].map(([value, label]) => ({ value, label })) }))), import_react5.default.createElement(Field, { label: "标签（逗号分隔）" }, import_react5.default.createElement(Input, { value: f.tags, onChange: (e) => setF({ ...f, tags: e.target.value }) })), goals.length > 0 && import_react5.default.createElement(Field, { label: "关联目标（用于计算目标进度）" }, import_react5.default.createElement("div", { className: "pwb-row", style: { gap: 10 } }, goals.map((g) => {
    const on = (f.goalIds || []).includes(g.id);
    const toggle = (v) => setF((x) => ({ ...x, goalIds: v ? [...new Set([...x.goalIds || [], g.id])] : (x.goalIds || []).filter((id) => id !== g.id) }));
    return import_react5.default.createElement("label", { key: g.id, className: "pwb-row", style: { gap: 6, cursor: "pointer", fontSize: 14 }, onClick: () => toggle(!on) }, import_react5.default.createElement(Checkbox, { checked: on, onChange: (v) => toggle(v) }), import_react5.default.createElement("span", null, g.title));
  }))), import_react5.default.createElement(Field, { label: "说明" }, import_react5.default.createElement(Textarea, { value: f.notes, onChange: (e) => setF({ ...f, notes: e.target.value }), rows: 3 })));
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
  const init = import_react5.default.useMemo(() => {
    const startDate = occurrenceDate;
    const allDay = !!event.allDay;
    const startTime = event.startTime || "09:00";
    const endTime = event.endTime || addMinutes(startTime, 60);
    const endDate = event.endDate || startDate;
    const rec = isRecurring ? JSON.parse(JSON.stringify(event.recurrence)) : null;
    return { startDate, endDate, startTime, endTime, allDay, rec };
  }, [event.id]);
  const [f, setF] = import_react5.default.useState(() => ({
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
  const [busy, setBusy] = import_react5.default.useState(false);
  const [err, setErr] = import_react5.default.useState("");
  const set = (patch) => setF((x) => ({ ...x, ...patch }));
  import_react5.default.useEffect(() => {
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
  const timeRow = !f.allDay ? import_react5.default.createElement("div", { className: "pwb-field-row" }, import_react5.default.createElement(Field, { label: "开始时间" }, import_react5.default.createElement(Input, { type: "time", value: f.startTime, onChange: (e) => set({ startTime: e.target.value }) })), import_react5.default.createElement(Field, { label: "结束时间" }, import_react5.default.createElement(Input, { type: "time", value: f.endTime, onChange: (e) => set({ endTime: e.target.value }) })), import_react5.default.createElement(Field, { label: "结束日期" }, import_react5.default.createElement(Input, { type: "date", value: f.endDate, onChange: (e) => set({ endDate: e.target.value }) }))) : null;
  return import_react5.default.createElement(Modal, {
    title: isNew ? "新建日程" : "编辑日程",
    onClose,
    width: 600,
    footer: [
      !isNew ? import_react5.default.createElement(Button, { key: "d", variant: "ghost", icon: "trash", onClick: remove, style: { marginRight: "auto", color: "var(--pwb-danger)" } }, isRecurring ? "删除整个系列" : "删除") : null,
      import_react5.default.createElement(Button, { key: "c", variant: "ghost", onClick: onClose }, "取消"),
      import_react5.default.createElement(Button, { key: "o", variant: "primary", icon: "check", onClick: save, disabled: busy }, busy ? "保存中…" : "保存")
    ]
  }, err ? import_react5.default.createElement("div", { className: "pwb-form-error" }, err) : null, import_react5.default.createElement(Field, { label: "标题" }, import_react5.default.createElement(Input, { autoFocus: true, value: f.title, onChange: (e) => set({ title: e.target.value }), placeholder: "日程内容…", style: { width: "100%" } })), import_react5.default.createElement("div", { className: "pwb-field-row" }, import_react5.default.createElement(Field, { label: "日期" }, import_react5.default.createElement(Input, { type: "date", value: f.startDate, onChange: (e) => set({ startDate: e.target.value, endDate: f.endDate === f.startDate ? e.target.value : f.endDate }) })), import_react5.default.createElement(Field, { label: "全天" }, import_react5.default.createElement("div", { style: { paddingTop: 6 } }, import_react5.default.createElement(Checkbox, { checked: f.allDay, onChange: (v) => set({ allDay: v }) })))), timeRow, import_react5.default.createElement("div", { className: "pwb-field-row" }, import_react5.default.createElement(Field, { label: "重复" }, import_react5.default.createElement(Select, {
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
  })), import_react5.default.createElement(Field, { label: "提醒" }, import_react5.default.createElement(Select, { value: String(f.reminder), onChange: (e) => set({ reminder: +e.target.value }), options: REMINDER_OPTIONS.map(([value, label]) => ({ value, label })) }))), f.freq !== "none" && import_react5.default.createElement("div", { className: "pwb-recur-box" }, import_react5.default.createElement("div", { className: "pwb-field-row" }, import_react5.default.createElement(Field, { label: "间隔" }, import_react5.default.createElement(Input, { type: "number", min: 1, value: f.interval, onChange: (e) => set({ interval: +e.target.value }) })), f.freq === "monthly" ? import_react5.default.createElement(Field, { label: "每月几日" }, import_react5.default.createElement(Input, { type: "number", min: 1, max: 31, value: f.monthDay, onChange: (e) => set({ monthDay: +e.target.value }) })) : null, import_react5.default.createElement(Field, { label: "结束" }, import_react5.default.createElement(Select, { value: f.endType, onChange: (e) => set({ endType: e.target.value }), options: [["never", "永不结束"], ["until", "直到某天"], ["count", "重复次数"]].map(([value, label]) => ({ value, label })) })), f.endType === "until" ? import_react5.default.createElement(Field, { label: "结束日期" }, import_react5.default.createElement(Input, { type: "date", value: f.endUntil, onChange: (e) => set({ endUntil: e.target.value }) })) : null, f.endType === "count" ? import_react5.default.createElement(Field, { label: "次数" }, import_react5.default.createElement(Input, { type: "number", min: 1, value: f.endCount, onChange: (e) => set({ endCount: +e.target.value }) })) : null), f.freq === "weekly" && import_react5.default.createElement(Field, { label: "每周几" }, import_react5.default.createElement("div", { className: "pwb-row", style: { gap: 4 } }, WEEKDAY_NAMES.map(([n, wd]) => {
    const on = (f.weekdays || []).includes(wd);
    return import_react5.default.createElement(Button, { key: wd, size: "sm", variant: on ? "primary" : "ghost", onClick: () => set({ weekdays: on ? f.weekdays.filter((x) => x !== wd) : [...f.weekdays || [], wd] }) }, n);
  })))), isRecurring && import_react5.default.createElement(Field, { label: "改动范围" }, import_react5.default.createElement(Select, { value: f.mode, onChange: (e) => set({ mode: e.target.value }), options: [{ value: "this", label: "仅本次" }, { value: "series", label: "整个系列" }] })), import_react5.default.createElement(Field, { label: "备注" }, import_react5.default.createElement(Textarea, { value: f.notes, onChange: (e) => set({ notes: e.target.value }), rows: 2 })));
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
  const [g, setG] = import_react5.default.useState(() => ({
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
  const [busy, setBusy] = import_react5.default.useState(false);
  const [err, setErr] = import_react5.default.useState("");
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
  return import_react5.default.createElement(Modal, {
    title: goal.id ? "编辑目标" : "新建目标",
    onClose,
    width: 640,
    footer: [
      import_react5.default.createElement(Button, { key: "c", variant: "ghost", onClick: onClose }, "取消"),
      import_react5.default.createElement(Button, { key: "o", variant: "primary", icon: "check", onClick: save, disabled: busy }, busy ? "保存中…" : "保存")
    ]
  }, err ? import_react5.default.createElement("div", { className: "pwb-form-error" }, err) : null, live.id && import_react5.default.createElement("div", { className: "pwb-goal-progress" }, import_react5.default.createElement("div", { className: "pwb-row", style: { justifyContent: "space-between" } }, import_react5.default.createElement("span", { style: { fontSize: 13, color: "var(--pwb-muted)" } }, "当前进度"), import_react5.default.createElement(Tag, { tone: "green" }, { numeric: "数值型", task: "任务型", milestone: "里程碑型", habit: "习惯型", manual: "手动型" }[live.progressType] || "")), import_react5.default.createElement(Progress, { percent: progress?.percent, label: progress?.label || "待设置" }), live.progressType === "numeric" && import_react5.default.createElement("div", { className: "pwb-row", style: { marginTop: 6 } }, import_react5.default.createElement(Button, { size: "sm", icon: "plus", onClick: () => run(() => api.goalValue(live.id, { current: (live.numeric?.current || 0) + 1 })) }, "当前值 +1"), import_react5.default.createElement("span", { style: { fontSize: 12, color: "var(--pwb-muted)" } }, `目标 ${live.numeric?.target ?? 0} ${live.numeric?.unit || ""}`)), live.progressType === "habit" && import_react5.default.createElement("div", { className: "pwb-row", style: { marginTop: 6 } }, import_react5.default.createElement(Button, { size: "sm", icon: "check", onClick: () => run(() => api.checkin(live.id, {}), { successMsg: "已打卡" }) }, "打卡 +1"), import_react5.default.createElement("span", { style: { fontSize: 12, color: "var(--pwb-muted)" } }, `每${{ day: "天", week: "周", month: "月" }[live.habit?.period] || "天"} ${live.habit?.targetPerPeriod ?? 0} 次`)), live.progressType === "task" && import_react5.default.createElement("div", { style: { marginTop: 8 } }, tasks.length === 0 ? import_react5.default.createElement("div", { className: "pwb-hint" }, "还没有关联任务。可在「日程与待办」创建任务并关联该目标。") : tasks.map((t) => import_react5.default.createElement("div", { key: t.id, className: "pwb-row", style: { justifyContent: "space-between", padding: "4px 0" } }, import_react5.default.createElement("div", { className: "pwb-row", style: { gap: 8 } }, import_react5.default.createElement(Checkbox, { checked: t.status === "done", onChange: (v) => run(() => v ? api.completeTask(t.id) : api.reopenTask(t.id)) }), import_react5.default.createElement("span", { style: { fontSize: 14, textDecoration: t.status === "done" ? "line-through" : "none" } }, t.title))))), live.progressType === "milestone" && (live.milestones || []).length > 0 && import_react5.default.createElement("div", { style: { marginTop: 8 } }, live.milestones.map((m) => import_react5.default.createElement("div", { key: m.id, className: "pwb-row", style: { justifyContent: "space-between", padding: "3px 0" } }, import_react5.default.createElement("div", { className: "pwb-row", style: { gap: 8 } }, import_react5.default.createElement(Checkbox, { checked: !!m.done, onChange: (v) => run(() => api.milestone(live.id, { milestoneId: m.id, done: v })) }), import_react5.default.createElement("span", { style: { fontSize: 14 } }, m.title)), import_react5.default.createElement("span", { style: { fontSize: 12, color: "var(--pwb-muted)" } }, `权重 ${m.weight}`))))), import_react5.default.createElement(Field, { label: "标题" }, import_react5.default.createElement(Input, { autoFocus: true, value: g.title, onChange: (e) => set({ title: e.target.value }), style: { width: "100%" } })), import_react5.default.createElement("div", { className: "pwb-field-row" }, import_react5.default.createElement(Field, { label: "层级" }, import_react5.default.createElement(Select, { value: g.horizon, onChange: (e) => set({ horizon: e.target.value }), options: [["", "不指定"], ...HORIZONS.map(([value, label]) => ({ value, label }))] })), import_react5.default.createElement(Field, { label: "期限" }, import_react5.default.createElement(Input, { type: "date", value: g.due, onChange: (e) => set({ due: e.target.value }) })), import_react5.default.createElement(Field, { label: "状态" }, import_react5.default.createElement(Select, { value: g.status, onChange: (e) => set({ status: e.target.value }), options: GOAL_STATUS.map(([value, label]) => ({ value, label })) }))), import_react5.default.createElement(Field, { label: "进度类型" }, import_react5.default.createElement(Select, { value: g.progressType, onChange: (e) => set({ progressType: e.target.value }), options: PROGRESS_TYPES.map(([value, label]) => ({ value, label })) })), g.progressType === "numeric" && import_react5.default.createElement("div", { className: "pwb-field-row" }, import_react5.default.createElement(Field, { label: "当前值" }, import_react5.default.createElement(Input, { type: "number", value: g.current, onChange: (e) => set({ current: +e.target.value }) })), import_react5.default.createElement(Field, { label: "目标值" }, import_react5.default.createElement(Input, { type: "number", value: g.target, onChange: (e) => set({ target: +e.target.value }) })), import_react5.default.createElement(Field, { label: "单位" }, import_react5.default.createElement(Input, { value: g.unit, onChange: (e) => set({ unit: e.target.value }) }))), g.progressType === "habit" && import_react5.default.createElement("div", { className: "pwb-field-row" }, import_react5.default.createElement(Field, { label: "每周期次数" }, import_react5.default.createElement(Input, { type: "number", value: g.habitTarget, onChange: (e) => set({ habitTarget: +e.target.value }) })), import_react5.default.createElement(Field, { label: "周期" }, import_react5.default.createElement(Select, { value: g.habitPeriod, onChange: (e) => set({ habitPeriod: e.target.value }), options: [["day", "每天"], ["week", "每周"], ["month", "每月"]].map(([value, label]) => ({ value, label })) }))), g.progressType === "manual" && import_react5.default.createElement(Field, { label: "手动进度 %" }, import_react5.default.createElement(Input, { type: "number", min: 0, max: 100, value: g.manualPercent, onChange: (e) => set({ manualPercent: +e.target.value }) })), g.progressType === "milestone" && import_react5.default.createElement(Field, { label: "里程碑" }, import_react5.default.createElement("div", { className: "pwb-col" }, g.milestones.map((m, i) => import_react5.default.createElement("div", { key: m.id || i, className: "pwb-row", style: { gap: 6 } }, import_react5.default.createElement(Checkbox, { checked: !!m.done, onChange: (v) => milestoneToggle(i, m, v) }), import_react5.default.createElement(Input, { value: m.title, placeholder: "里程碑标题", onChange: (e) => set({ milestones: g.milestones.map((x, j) => j === i ? { ...x, title: e.target.value } : x) }), style: { flex: 1 } }), import_react5.default.createElement(Input, { type: "number", min: 0.1, value: m.weight, title: "权重", onChange: (e) => set({ milestones: g.milestones.map((x, j) => j === i ? { ...x, weight: +e.target.value } : x) }), style: { width: 70 } }), import_react5.default.createElement(Button, { size: "sm", variant: "ghost", icon: "close", "aria-label": "移除里程碑", onClick: () => set({ milestones: g.milestones.filter((_, j) => j !== i) }) }))), import_react5.default.createElement(Button, { size: "sm", icon: "plus", onClick: () => set({ milestones: [...g.milestones, { id: "", title: "", weight: 1, done: false }] }), style: { alignSelf: "flex-start" } }, "添加里程碑"))), import_react5.default.createElement(Field, { label: "描述" }, import_react5.default.createElement(Textarea, { value: g.description, onChange: (e) => set({ description: e.target.value }), rows: 2 })), import_react5.default.createElement(Field, { label: "下一步" }, import_react5.default.createElement(Input, { value: g.nextStep, onChange: (e) => set({ nextStep: e.target.value }) })));
}
function ArticleCreateModal({ onClose, onCreated }) {
  const { run } = useWorkbench();
  const [title, setTitle] = import_react5.default.useState("");
  const [busy, setBusy] = import_react5.default.useState(false);
  const create = async () => {
    if (!title.trim())
      return;
    setBusy(true);
    const r = await run(() => api.create("articles", { title: title.trim() }), { successMsg: "稿件已创建" });
    setBusy(false);
    if (r.ok && r.res?.id)
      onCreated?.(r.res);
  };
  return import_react5.default.createElement(Modal, {
    title: "新建稿件",
    onClose,
    width: 460,
    footer: [
      import_react5.default.createElement(Button, { key: "c", variant: "ghost", onClick: onClose }, "取消"),
      import_react5.default.createElement(Button, { key: "o", variant: "primary", icon: "plus", onClick: create, disabled: busy || !title.trim() }, "创建并开始写作")
    ]
  }, import_react5.default.createElement(Field, { label: "稿件标题" }, import_react5.default.createElement(Input, { autoFocus: true, value: title, onChange: (e) => setTitle(e.target.value), placeholder: "给稿件起个标题…", style: { width: "100%" }, onKeyDown: (e) => {
    if (e.key === "Enter")
      create();
  } })));
}
function ArticlePickerModal({ onClose, onPick, onNew }) {
  const { state } = useWorkbench();
  const articles = (state?.articles || []).slice().sort((a, b) => (b.updatedAt || "").localeCompare(a.updatedAt || ""));
  return import_react5.default.createElement(Modal, {
    title: "打开已有稿件",
    onClose,
    width: 520,
    footer: [import_react5.default.createElement(Button, { key: "n", variant: "primary", icon: "plus", onClick: onNew }, "新建稿件")]
  }, articles.length === 0 ? import_react5.default.createElement(Empty, { hint: "还没有稿件。新建一篇开始写作。" }) : articles.map((a) => import_react5.default.createElement("button", {
    key: a.id,
    type: "button",
    className: "pwb-pick-row",
    onClick: () => onPick?.(a)
  }, import_react5.default.createElement("span", { style: { flex: 1, textAlign: "left" } }, a.title || "未命名"), import_react5.default.createElement("span", { style: { fontSize: 12, color: "var(--pwb-muted)" } }, "最近编辑 " + (a.updatedAt || "").slice(0, 10)))));
}
function CaptureModal({ capture, onClose, onSaved }) {
  const { run } = useWorkbench();
  const [f, setF] = import_react5.default.useState(() => ({ text: capture.text || "", source: capture.source || "manual", status: capture.status || "unprocessed" }));
  const [busy, setBusy] = import_react5.default.useState(false);
  const save = async () => {
    if (!f.text.trim())
      return;
    setBusy(true);
    const r = await run(() => api.update("captures", capture.id, { text: f.text.trim(), source: f.source, status: f.status }));
    setBusy(false);
    if (r.ok)
      onSaved?.();
  };
  return import_react5.default.createElement(Modal, {
    title: "编辑记录",
    onClose,
    width: 520,
    footer: [
      import_react5.default.createElement(Button, { key: "c", variant: "ghost", onClick: onClose }, "取消"),
      import_react5.default.createElement(Button, { key: "o", variant: "primary", icon: "check", onClick: save, disabled: busy }, "保存")
    ]
  }, import_react5.default.createElement(Field, { label: "内容" }, import_react5.default.createElement(Textarea, { autoFocus: true, value: f.text, onChange: (e) => setF({ ...f, text: e.target.value }), rows: 4 })), import_react5.default.createElement("div", { className: "pwb-field-row" }, import_react5.default.createElement(Field, { label: "来源" }, import_react5.default.createElement(Input, { value: f.source, onChange: (e) => setF({ ...f, source: e.target.value }) })), import_react5.default.createElement(Field, { label: "状态" }, import_react5.default.createElement(Select, { value: f.status, onChange: (e) => setF({ ...f, status: e.target.value }), options: [["unprocessed", "未整理"], ["processed", "已处理"], ["archived", "已归档"]].map(([value, label]) => ({ value, label })) }))));
}
function RescheduleModal({ task, onClose, onSaved }) {
  const { run } = useWorkbench();
  const [due, setDue] = import_react5.default.useState(task.due || todayKey());
  const [busy, setBusy] = import_react5.default.useState(false);
  const save = async () => {
    setBusy(true);
    const r = await run(() => api.update("tasks", task.id, { due: due || null }), { successMsg: "已重新排期" });
    setBusy(false);
    if (r.ok)
      onSaved?.();
  };
  return import_react5.default.createElement(Modal, {
    title: "重新排期",
    onClose,
    width: 400,
    footer: [
      import_react5.default.createElement(Button, { key: "c", variant: "ghost", onClick: onClose }, "取消"),
      import_react5.default.createElement(Button, { key: "o", variant: "primary", icon: "check", onClick: save, disabled: busy }, "保存")
    ]
  }, import_react5.default.createElement("div", { style: { fontSize: 14, marginBottom: 10 } }, task.title), import_react5.default.createElement(Field, { label: "新的截止日期" }, import_react5.default.createElement(Input, { type: "date", autoFocus: true, value: due, onChange: (e) => setDue(e.target.value) })));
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
  const [today, setToday] = import_react6.default.useState(null);
  const [quoteDq, setQuoteDq] = import_react6.default.useState(null);
  const [drawer, setDrawer] = import_react6.default.useState(null);
  const [focusOpen, setFocusOpen] = import_react6.default.useState(false);
  const [note, setNote] = import_react6.default.useState("");
  const [layoutOpen, setLayoutOpen] = import_react6.default.useState(false);
  const [editingTask, setEditingTask] = import_react6.default.useState(null);
  const [editingEvent, setEditingEvent] = import_react6.default.useState(null);
  const [editingGoal, setEditingGoal] = import_react6.default.useState(null);
  const [reschedule, setReschedule] = import_react6.default.useState(null);
  const [newArticleOpen, setNewArticleOpen] = import_react6.default.useState(false);
  const [articlePickerOpen, setArticlePickerOpen] = import_react6.default.useState(false);
  const reloadToday = import_react6.default.useCallback(async () => {
    try {
      setToday(await api.today());
    } catch {}
  }, []);
  const todayDateRef = import_react6.default.useRef(null);
  todayDateRef.current = today?.date || null;
  const loadQuote = import_react6.default.useCallback(async () => {
    try {
      const r = await api.quotesToday();
      setQuoteDq(r);
      if (r && r.date && todayDateRef.current && r.date !== todayDateRef.current)
        reloadToday();
      return r;
    } catch {
      return null;
    }
  }, [reloadToday]);
  import_react6.default.useEffect(() => {
    reloadToday();
  }, [state, reloadToday]);
  import_react6.default.useEffect(() => {
    loadQuote();
  }, [today?.date, state?.settings?.dailyQuote?.enabled, loadQuote]);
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
    return import_react6.default.createElement("div", { className: "pwb-empty" }, "加载中…");
  const allArticles = state?.articles || [];
  const layout = normalizeLayout(state?.settings?.homeModules);
  const visible = layout.filter((m) => !m.hidden);
  const moduleNode = (id) => {
    switch (id) {
      case "today3":
        return import_react6.default.createElement(Today3Module, { today, onPick: () => setFocusOpen(true), onOpenTask: (t) => setEditingTask(t), onComplete: (t) => act(() => api.completeTask(t.id)), onRemove: (t) => act(() => api.setFocusToday(today.focus.filter((x) => x.id !== t.id).map((x) => x.id))) });
      case "todayTasks":
        return import_react6.default.createElement(TodayTasksModule, { today, onNew: () => setEditingTask({}), onOpen: (t) => setEditingTask(t), onToggle: (t) => act(() => t.status === "done" ? api.reopenTask(t.id) : api.completeTask(t.id)), onAll: () => navigate("calendar") });
      case "timeline":
        return import_react6.default.createElement(TimelineModule, { today, onNew: () => setEditingEvent({ startDate: today.date }), onOpen: (e) => setEditingEvent(e) });
      case "carryover":
        return import_react6.default.createElement(CarryoverModule, { today, onOpen: (t) => setEditingTask(t), onComplete: (t) => act(() => api.completeTask(t.id)), onMoveToday: (t) => act(() => api.update("tasks", t.id, { due: today.date }), { successMsg: "已移到今天" }), onReschedule: (t) => setReschedule(t), onCancel: (t) => act(() => api.update("tasks", t.id, { status: "cancelled" }), { successMsg: "已取消" }), onAll: () => navigate("calendar") });
      case "continue":
        return import_react6.default.createElement(ContinueModule, { today, allArticles, onNew: () => setNewArticleOpen(true), onPick: () => setArticlePickerOpen(true), onOpen: openArticle });
      case "goals":
        return import_react6.default.createElement(GoalsModule, { today, onNew: () => setEditingGoal({}), onOpen: (g) => setEditingGoal(g), onAll: () => navigate("goals") });
      case "quickNote":
        return import_react6.default.createElement("div", { key: "quickNote", className: "pwb-module pwb-quicknote-module", "data-module": "quickNote" }, import_react6.default.createElement("div", { className: "pwb-quicknote" }, import_react6.default.createElement(Input, { value: note, onChange: (e) => setNote(e.target.value), placeholder: "快速记录：想到什么先记下来，稍后整理…", style: { flex: 1 }, "aria-label": "快速记录", onKeyDown: (e) => {
          if (e.key === "Enter")
            quickNote();
        } }), import_react6.default.createElement(Button, { variant: "primary", icon: "plus", onClick: quickNote, disabled: !note.trim() }, "记下")));
      default:
        return null;
    }
  };
  return import_react6.default.createElement("div", { className: "pwb-section" }, import_react6.default.createElement("div", { className: "pwb-page-head" }, import_react6.default.createElement("div", { className: "pwb-today-headmain" }, import_react6.default.createElement("h1", { className: "pwb-h1" }, formatCn(today.date)), import_react6.default.createElement("div", { className: "pwb-today-subrow" }, import_react6.default.createElement("p", { className: "pwb-sub pwb-today-sub" }, weekdayLabel(today.date) + " · " + (today.overdue.length ? `${today.overdue.length} 项已逾期` : "一切就绪")), import_react6.default.createElement(DailyQuoteBar, {
    dq: quoteDq,
    setDq: setQuoteDq,
    reloadQuote: loadQuote,
    navigate,
    onOpen: (id) => setDrawer({ quoteId: id, quote: quoteDq?.quote || null, startWriting: false }),
    onWrite: (id) => setDrawer({ quoteId: id || quoteDq?.quote?.quoteId || quoteDq?.quote?.id, quote: quoteDq?.quote || null, startWriting: true }),
    onQuoteChanged: () => {
      loadQuote();
    }
  }))), import_react6.default.createElement("div", { className: "pwb-actions" }, import_react6.default.createElement(Button, { variant: "ghost", size: "sm", icon: "layout", onClick: () => setLayoutOpen(true) }, "布局"), import_react6.default.createElement(Button, { variant: "primary", icon: "target", onClick: () => setFocusOpen(true) }, "今天三件事"))), import_react6.default.createElement("div", { className: "pwb-modules" }, visible.map((m) => moduleNode(m.id))), focusOpen ? import_react6.default.createElement(FocusPicker, { onClose: () => setFocusOpen(false), onSave: saveFocus, current: today.focus.map((t) => t.id) }) : null, layoutOpen ? import_react6.default.createElement(LayoutModal, { layout, onClose: () => setLayoutOpen(false), onSave: async (next) => {
    await run(() => api.saveSettings({ homeModules: next.map((m, i) => ({ id: m.id, hidden: !!m.hidden, order: i })) }), { successMsg: "已保存布局" });
    setLayoutOpen(false);
  } }) : null, drawer ? import_react6.default.createElement(QuoteDrawer, {
    key: (drawer.quoteId || "q") + ":" + (drawer.startWriting ? "write" : "view"),
    quoteId: drawer.quoteId,
    quoteSnapshot: drawer.quote || quoteDq?.quote || null,
    startWriting: !!drawer.startWriting,
    navigate,
    onClose: () => setDrawer(null),
    onQuoteChanged: () => {
      loadQuote();
      reloadToday();
    }
  }) : null, editingTask ? import_react6.default.createElement(TaskModal, { task: editingTask, defaultDate: editingTask.id ? undefined : today.date, onClose: () => setEditingTask(null), onSaved: () => {
    setEditingTask(null);
    reloadToday();
  } }) : null, editingEvent ? import_react6.default.createElement(EventModal, { event: editingEvent, defaultDate: today.date, onClose: () => setEditingEvent(null), onSaved: () => {
    setEditingEvent(null);
    reloadToday();
  } }) : null, editingGoal ? import_react6.default.createElement(GoalModal, { goal: editingGoal, onClose: () => setEditingGoal(null), onSaved: () => {
    setEditingGoal(null);
    reloadToday();
  } }) : null, reschedule ? import_react6.default.createElement(RescheduleModal, { task: reschedule, onClose: () => setReschedule(null), onSaved: () => {
    setReschedule(null);
    reloadToday();
  } }) : null, newArticleOpen ? import_react6.default.createElement(ArticleCreateModal, { onClose: () => setNewArticleOpen(false), onCreated: (a) => {
    setNewArticleOpen(false);
    openArticle(a);
  } }) : null, articlePickerOpen ? import_react6.default.createElement(ArticlePickerModal, { onClose: () => setArticlePickerOpen(false), onPick: (a) => {
    setArticlePickerOpen(false);
    openArticle(a);
  }, onNew: () => {
    setArticlePickerOpen(false);
    setNewArticleOpen(true);
  } }) : null);
}
function ModuleHead({ icon, title, children }) {
  return import_react6.default.createElement("div", { className: "pwb-module-head" }, import_react6.default.createElement("div", { className: "pwb-module-title" }, import_react6.default.createElement(Icon, { name: icon, size: 15 }), import_react6.default.createElement("span", null, title)), children ? import_react6.default.createElement("div", { className: "pwb-module-actions" }, children) : null);
}
function EmptyRow({ text }) {
  return import_react6.default.createElement("div", { className: "pwb-module-empty" }, import_react6.default.createElement("span", null, text));
}
function Today3Module({ today, onPick, onOpenTask, onComplete, onRemove }) {
  return import_react6.default.createElement("section", { className: "pwb-module", "data-module": "today3" }, import_react6.default.createElement(ModuleHead, { icon: "target", title: "今天三件事" }, import_react6.default.createElement(Button, { size: "sm", variant: "ghost", onClick: onPick }, today.focus.length ? "更换" : "选择")), today.focus.length === 0 ? import_react6.default.createElement(EmptyRow, { text: "从待办中选出最多三件重点任务。" }) : today.focus.map((t, i) => import_react6.default.createElement("div", { key: t.id, className: "pwb-focus-row" }, import_react6.default.createElement("span", { className: "pwb-focus-index" }, i + 1), import_react6.default.createElement(Checkbox, { checked: false, onChange: () => onComplete(t) }), import_react6.default.createElement("button", { type: "button", className: "pwb-item-title-btn", style: { flex: 1 }, onClick: () => onOpenTask(t) }, t.title), import_react6.default.createElement(Button, { size: "sm", variant: "ghost", icon: "close", "aria-label": "移出今天三件事", onClick: () => onRemove(t) }))));
}
function TodayTasksModule({ today, onNew, onOpen, onToggle, onAll }) {
  return import_react6.default.createElement("section", { className: "pwb-module", "data-module": "todayTasks" }, import_react6.default.createElement(ModuleHead, { icon: "list", title: "今日待办" }, import_react6.default.createElement(Button, { size: "sm", variant: "ghost", onClick: onAll }, "全部待办"), import_react6.default.createElement(Button, { size: "sm", icon: "plus", onClick: onNew }, "新增待办")), today.todaysTasks.length === 0 ? import_react6.default.createElement(EmptyRow, { text: "今天没有到期的待办。" }) : today.todaysTasks.map((t) => import_react6.default.createElement("div", { key: t.id, className: "pwb-focus-row" }, import_react6.default.createElement(Checkbox, { checked: t.status === "done", onChange: () => onToggle(t) }), import_react6.default.createElement("button", { type: "button", className: "pwb-item-title-btn", style: { flex: 1, textDecoration: t.status === "done" ? "line-through" : "none", color: t.status === "done" ? "var(--pwb-muted)" : undefined }, onClick: () => onOpen(t) }, t.title), t.estimateMin ? import_react6.default.createElement("span", { style: { fontSize: 12, color: "var(--pwb-muted)" } }, `预计 ${t.estimateMin} 分钟`) : null)));
}
function TimelineModule({ today, onNew, onOpen }) {
  return import_react6.default.createElement("section", { className: "pwb-module", "data-module": "timeline" }, import_react6.default.createElement(ModuleHead, { icon: "clock", title: "接下来的日程" }, import_react6.default.createElement(Button, { size: "sm", icon: "plus", onClick: onNew }, "新增日程")), today.events.length === 0 ? import_react6.default.createElement(EmptyRow, { text: "今天没有安排。" }) : import_react6.default.createElement("div", { className: "pwb-timeline" }, today.events.slice(0, 12).map((e) => import_react6.default.createElement("button", { key: e.instanceId, type: "button", className: "pwb-tl", onClick: () => onOpen(e) }, import_react6.default.createElement("span", { className: "pwb-tl-time" }, e.allDay ? "全天" : e.startTime), import_react6.default.createElement("span", { className: "pwb-tl-main" }, import_react6.default.createElement("span", { className: "pwb-tl-title" }, e.title), e.recurrence?.freq ? import_react6.default.createElement(Tag, { tone: "purple" }, "重复") : null, e.reminder ? import_react6.default.createElement(Tag, { tone: "blue" }, "提醒") : null)))));
}
function CarryoverModule({ today, onOpen, onComplete, onMoveToday, onReschedule, onCancel, onAll }) {
  return import_react6.default.createElement("section", { className: "pwb-module", "data-module": "carryover" }, import_react6.default.createElement(ModuleHead, { icon: "list", title: "昨日遗留" }, import_react6.default.createElement(Button, { size: "sm", variant: "ghost", onClick: onAll }, "查看全部待办")), today.carryover.length === 0 ? import_react6.default.createElement(EmptyRow, { text: "没有遗留任务。" }) : today.carryover.map((t) => import_react6.default.createElement("div", { key: t.id, className: "pwb-item", style: { alignItems: "center", flexWrap: "wrap" } }, import_react6.default.createElement("div", { className: "pwb-item-main" }, import_react6.default.createElement("button", { type: "button", className: "pwb-item-title-btn", onClick: () => onOpen(t) }, t.title), import_react6.default.createElement("div", { style: { fontSize: 12, color: "var(--pwb-muted)" } }, `原定 ${t.due || "无日期"}`)), import_react6.default.createElement("div", { className: "pwb-actions", style: { gap: 4 } }, import_react6.default.createElement(Button, { size: "sm", variant: "ghost", icon: "check", onClick: () => onComplete(t) }, "完成"), import_react6.default.createElement(Button, { size: "sm", variant: "ghost", onClick: () => onMoveToday(t) }, "移到今天"), import_react6.default.createElement(Button, { size: "sm", variant: "ghost", onClick: () => onReschedule(t) }, "重新排期"), import_react6.default.createElement(Button, { size: "sm", variant: "ghost", onClick: () => onCancel(t) }, "取消")))));
}
function ContinueModule({ today, allArticles, onNew, onPick, onOpen }) {
  const recent = today.recentArticles;
  return import_react6.default.createElement("section", { className: "pwb-module", "data-module": "continue" }, import_react6.default.createElement(ModuleHead, { icon: "pen", title: "继续上次工作" }, import_react6.default.createElement(Button, { size: "sm", variant: "ghost", onClick: onPick }, "打开已有稿件"), import_react6.default.createElement(Button, { size: "sm", icon: "plus", onClick: onNew }, "新建稿件")), recent.length === 0 ? import_react6.default.createElement(EmptyRow, { text: allArticles.length ? "还没有最近编辑的稿件。" : "还没有稿件，新建一篇开始写作。" }) : recent.map((a) => import_react6.default.createElement("button", { key: a.id, type: "button", className: "pwb-item clickable", style: { alignItems: "center", width: "100%", textAlign: "left" }, onClick: () => onOpen(a) }, import_react6.default.createElement("span", { className: "pwb-item-main" }, import_react6.default.createElement("span", { className: "title", style: { display: "block" } }, a.title || "未命名"), import_react6.default.createElement("span", { style: { display: "block", fontSize: 12, color: "var(--pwb-muted)" } }, "最近编辑 " + (a.updatedAt || "").slice(0, 10))), import_react6.default.createElement(Icon, { name: "arrowRight", size: 14 }))));
}
function GoalsModule({ today, onNew, onOpen, onAll }) {
  const goals = today.goalSummaries;
  return import_react6.default.createElement("section", { className: "pwb-module", "data-module": "goals" }, import_react6.default.createElement(ModuleHead, { icon: "target", title: "目标摘要" }, goals.length > 6 ? import_react6.default.createElement(Button, { size: "sm", variant: "ghost", onClick: onAll }, "查看全部") : null, import_react6.default.createElement(Button, { size: "sm", icon: "plus", onClick: onNew }, "新建目标")), goals.length === 0 ? import_react6.default.createElement(EmptyRow, { text: "还没有目标。" }) : goals.slice(0, 6).map((g) => import_react6.default.createElement("button", { key: g.id, type: "button", className: "pwb-goal-mini", onClick: () => onOpen(g) }, import_react6.default.createElement("div", { className: "pwb-row", style: { justifyContent: "space-between", gap: 8 } }, import_react6.default.createElement("span", { className: "pwb-goal-mini-title" }, g.title), import_react6.default.createElement("span", { style: { fontSize: 12, color: "var(--pwb-muted)", whiteSpace: "nowrap" } }, g.progress?.label || "待设置")), import_react6.default.createElement("div", { className: "pwb-goal-mini-meta" }, import_react6.default.createElement("div", { style: { flex: 1 } }, import_react6.default.createElement(ProgressBar, { percent: g.progress?.percent })), g.nextStep ? import_react6.default.createElement("span", { className: "pwb-goal-mini-next" }, "下一步：" + g.nextStep) : null))));
}
function ProgressBar({ percent }) {
  const p = percent == null ? 0 : Math.min(100, Math.max(0, percent));
  return import_react6.default.createElement("div", { className: "pwb-bar" }, import_react6.default.createElement("i", { style: { width: `${p}%` } }));
}
function FocusPicker({ current, onSave, onClose }) {
  const { state } = useWorkbench();
  const [sel, setSel] = import_react6.default.useState(() => [...current]);
  const todos = (state?.tasks || []).filter((t) => t.status !== "done" && t.status !== "cancelled" && !t.archivedAt);
  const toggle = (id) => setSel((s) => s.includes(id) ? s.filter((x) => x !== id) : s.length < 3 ? [...s, id] : s);
  return import_react6.default.createElement(Modal, {
    title: "选择今天三件事",
    onClose,
    width: 520,
    footer: [
      import_react6.default.createElement(Button, { key: "c", variant: "ghost", onClick: onClose }, "取消"),
      import_react6.default.createElement(Button, { key: "o", variant: "primary", icon: "check", onClick: () => onSave(sel) }, `确定（${sel.length}/3）`)
    ]
  }, import_react6.default.createElement("div", { style: { maxHeight: 380, overflowY: "auto" } }, todos.length === 0 ? import_react6.default.createElement(Empty, { hint: "暂无待办，先去「日程与待办」创建一个。" }) : todos.map((t) => import_react6.default.createElement("button", { key: t.id, type: "button", className: "pwb-pick-row", onClick: () => toggle(t.id) }, import_react6.default.createElement("span", { style: { flex: 1, textAlign: "left" } }, t.title), import_react6.default.createElement(Checkbox, { checked: sel.includes(t.id), onChange: () => toggle(t.id) })))));
}
function LayoutModal({ layout, onClose, onSave }) {
  const { state, run } = useWorkbench();
  const [rows, setRows] = import_react6.default.useState(() => layout.map((m) => ({ ...m })));
  const [busy, setBusy] = import_react6.default.useState(false);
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
  return import_react6.default.createElement(Modal, {
    title: "首页布局",
    onClose,
    width: 480,
    footer: [
      import_react6.default.createElement(Button, { key: "r", variant: "ghost", onClick: reset, style: { marginRight: "auto" } }, "恢复默认"),
      import_react6.default.createElement(Button, { key: "c", variant: "ghost", onClick: onClose }, "取消"),
      import_react6.default.createElement(Button, { key: "o", variant: "primary", icon: "check", onClick: submit, disabled: busy }, "保存布局")
    ]
  }, import_react6.default.createElement("div", { style: { fontSize: 13, color: "var(--pwb-muted)", marginBottom: 8 } }, "调整首页模块的顺序，或隐藏暂时不用的模块。"), import_react6.default.createElement("div", { className: "pwb-layout-row", style: { marginBottom: 6 } }, import_react6.default.createElement("span", { className: "pwb-layout-label" }, "显示每日一言（日期下方）"), import_react6.default.createElement(Toggle, {
    checked: state?.settings?.dailyQuote?.enabled !== false,
    onChange: (v) => run(() => api.saveSettings({ dailyQuote: { enabled: v } }), { successMsg: v ? "已显示每日一言" : "已隐藏每日一言（记录保留）" })
  })), import_react6.default.createElement("div", { style: { fontSize: 12, color: "var(--pwb-muted)", margin: "0 0 10px" } }, "与设置 → 每日一言共用同一开关；关闭后首页不占位，历史与感悟全部保留。"), rows.map((m, i) => import_react6.default.createElement("div", { key: m.id, className: "pwb-layout-row", "data-hidden": m.hidden ? "1" : "0" }, import_react6.default.createElement("span", { className: "pwb-layout-label" }, MODULE_LABEL[m.id] || m.id), import_react6.default.createElement(Button, { size: "sm", variant: "ghost", icon: "up", "aria-label": `上移${MODULE_LABEL[m.id] || ""}`, onClick: () => move(i, -1), disabled: i === 0 }), import_react6.default.createElement(Button, { size: "sm", variant: "ghost", icon: "down", "aria-label": `下移${MODULE_LABEL[m.id] || ""}`, onClick: () => move(i, 1), disabled: i === rows.length - 1 }), import_react6.default.createElement(Button, { size: "sm", variant: "ghost", icon: m.hidden ? "eyeOff" : "eye", "aria-label": m.hidden ? `显示${MODULE_LABEL[m.id] || ""}` : `隐藏${MODULE_LABEL[m.id] || ""}`, onClick: () => toggleHidden(i) }))));
}

// src/client/pages/inbox.jsx
var import_react7 = __toESM(require("react"), 1);
function InboxPage() {
  const { state, run, refresh } = useWorkbench();
  const [filter, setFilter] = import_react7.default.useState("unprocessed");
  const [text, setText] = import_react7.default.useState("");
  const [active, setActive] = import_react7.default.useState(null);
  const [selected, setSelected] = import_react7.default.useState([]);
  const [items, setItems] = import_react7.default.useState([]);
  const [editing, setEditing] = import_react7.default.useState(null);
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
  return import_react7.default.createElement("div", { className: "pwb-section" }, import_react7.default.createElement("div", { className: "pwb-page-head" }, import_react7.default.createElement("div", null, import_react7.default.createElement("h1", { className: "pwb-h1" }, "收集箱"), import_react7.default.createElement("p", { className: "pwb-sub" }, "先记录，再异步整理。可拆成待办、日程、灵感或素材；点击记录文字可编辑。"))), import_react7.default.createElement("div", { className: "pwb-card", style: { marginBottom: 16 } }, import_react7.default.createElement("div", { className: "pwb-row", style: { gap: 8 } }, import_react7.default.createElement(Textarea, { value: text, onChange: (e) => setText(e.target.value), placeholder: "记录文字、链接或想法…（例如：明天下午三点去银行，研究 AI 出海工具，失业焦虑可以写篇文章）", rows: 2, style: { flex: 1 } }), import_react7.default.createElement(Button, { variant: "primary", icon: "plus", onClick: quickAdd, disabled: !text.trim() }, "记录"))), import_react7.default.createElement("div", { className: "pwb-row", style: { marginBottom: 12, gap: 6 } }, [["unprocessed", "未整理"], ["processed", "已处理"], ["archived", "已归档"], ["all", "全部"]].map(([k, l]) => import_react7.default.createElement(Button, { key: k, size: "sm", variant: filter === k ? "primary" : "ghost", onClick: () => setFilter(k) }, l))), captures.length === 0 ? import_react7.default.createElement(Empty, { title: "这里很干净", hint: "用上面的输入框记录一条灵感或待办。" }) : captures.map((c) => import_react7.default.createElement("div", { key: c.id, className: "pwb-item" }, import_react7.default.createElement("div", { style: { flex: 1, minWidth: 0 } }, import_react7.default.createElement("button", { type: "button", className: "pwb-item-title-btn", style: { whiteSpace: "pre-wrap" }, title: "点击编辑记录", onClick: () => setEditing(c) }, c.text), import_react7.default.createElement("div", { className: "pwb-row", style: { gap: 6, marginTop: 4 } }, c.link ? import_react7.default.createElement(Tag, { tone: "blue" }, "链接") : null, import_react7.default.createElement("span", { style: { fontSize: 12, color: "var(--pwb-muted)" } }, (c.createdAt || "").slice(0, 10)), c.derivedIds?.length ? import_react7.default.createElement(Tag, { tone: "green" }, `已派生 ${c.derivedIds.length} 项`) : null)), c.status === "unprocessed" ? import_react7.default.createElement(Button, { size: "sm", variant: "primary", icon: "spark", onClick: () => startSplit(c) }, "整理") : c.status === "processed" ? import_react7.default.createElement(Button, { size: "sm", variant: "ghost", icon: "back", onClick: () => run(() => api.undoCapture(c.id), { successMsg: "已撤销" }) }, "撤销") : null)), active ? import_react7.default.createElement(Modal, {
    title: "拆分预览",
    onClose: () => setActive(null),
    width: 620,
    footer: [
      import_react7.default.createElement(Button, { key: "c", variant: "ghost", onClick: () => setActive(null) }, "取消"),
      import_react7.default.createElement(Button, { key: "o", variant: "primary", icon: "check", onClick: apply, disabled: !selected.some(Boolean) }, "确认创建")
    ]
  }, import_react7.default.createElement("div", { style: { fontSize: 13, color: "var(--pwb-muted)", marginBottom: 8 } }, "引擎：" + (active.engine === "model" ? "模型" : "离线规则") + " · 可逐项修改或取消，确认后才会写入。"), items.map((it, i) => import_react7.default.createElement("div", { key: i, className: "pwb-item", style: { alignItems: "center" } }, import_react7.default.createElement(Checkbox, { checked: selected[i], onChange: () => setSelected((s) => s.map((v, j) => j === i ? !v : v)) }), import_react7.default.createElement("div", { style: { flex: 1, display: "flex", flexDirection: "column", gap: 4 } }, import_react7.default.createElement(Tag, { tone: it.type === "event" ? "blue" : it.type === "inspiration" ? "purple" : "green" }, { task: "待办", event: "日程", inspiration: "灵感", material: "素材" }[it.type] || it.type), it.type === "inspiration" || it.type === "material" ? import_react7.default.createElement(Textarea, { rows: 2, value: it.content || "", onChange: (e) => setItems((arr) => arr.map((x, j) => j === i ? { ...x, content: e.target.value } : x)) }) : import_react7.default.createElement(Input, { value: it.title || "", onChange: (e) => setItems((arr) => arr.map((x, j) => j === i ? { ...x, title: e.target.value } : x)) }), it.type === "event" ? import_react7.default.createElement("div", { style: { fontSize: 12, color: "var(--pwb-muted)" } }, `${it.startDate || "日期待定"} ${it.allDay ? "全天" : it.startTime || ""}${it.needsConfirm ? " · 待确认" : ""}`) : null)))) : null, editing ? import_react7.default.createElement(CaptureModal, { capture: editing, onClose: () => setEditing(null), onSaved: () => setEditing(null) }) : null);
}

// src/client/pages/calendar.jsx
var import_react8 = __toESM(require("react"), 1);
function CalendarPage({ navigate }) {
  const { state, run, refresh } = useWorkbench();
  const [view, setView] = import_react8.default.useState("list");
  const [anchor, setAnchor] = import_react8.default.useState(() => todayKey());
  const [selectedDate, setSelectedDate] = import_react8.default.useState(() => todayKey());
  const [rangeEvents, setRangeEvents] = import_react8.default.useState([]);
  const [editingTask, setEditingTask] = import_react8.default.useState(null);
  const [editingEvent, setEditingEvent] = import_react8.default.useState(null);
  const [dayDetail, setDayDetail] = import_react8.default.useState(null);
  const [lastDeleted, setLastDeleted] = import_react8.default.useState(null);
  const rangeSeq = import_react8.default.useRef(0);
  const rangeKeyRef = import_react8.default.useRef("");
  const anchorRef = import_react8.default.useRef(anchor);
  const selectedRef = import_react8.default.useRef(selectedDate);
  import_react8.default.useEffect(() => {
    anchorRef.current = anchor;
  }, [anchor]);
  import_react8.default.useEffect(() => {
    selectedRef.current = selectedDate;
  }, [selectedDate]);
  const loadRange = import_react8.default.useCallback(async () => {
    const seq = ++rangeSeq.current;
    if (view === "list")
      return;
    const from = view === "day" ? anchor : view === "week" ? weekStart(anchor) : monthStart(anchor);
    const to = view === "day" ? anchor : view === "week" ? addDays(from, 6) : monthEnd(anchor);
    const key = `${view}:${from}:${to}`;
    if (rangeKeyRef.current !== key) {
      rangeKeyRef.current = key;
      setRangeEvents([]);
    }
    try {
      const r = await api.eventsRange(from, to);
      if (seq !== rangeSeq.current)
        return;
      setRangeEvents(r.items || []);
    } catch {
      if (seq === rangeSeq.current)
        setRangeEvents([]);
    }
  }, [view, anchor]);
  import_react8.default.useEffect(() => {
    loadRange();
  }, [loadRange, state]);
  const moveRange = (direction) => {
    if (view === "month") {
      const next = shiftMonthKey(anchorRef.current, selectedRef.current, direction);
      anchorRef.current = next;
      selectedRef.current = next;
      setAnchor(next);
      setSelectedDate(next);
      return;
    }
    const step = view === "week" ? 7 * direction : direction;
    const next = addDays(anchorRef.current, step);
    anchorRef.current = next;
    selectedRef.current = next;
    setAnchor(next);
    setSelectedDate(next);
  };
  const goToday = () => {
    const t = todayKey();
    anchorRef.current = t;
    selectedRef.current = t;
    setAnchor(t);
    setSelectedDate(t);
  };
  const tasks = (state?.tasks || []).filter((t) => !t.archivedAt);
  const byDate = import_react8.default.useMemo(() => {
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
    selectedRef.current = d;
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
  return import_react8.default.createElement("div", { className: "pwb-section" }, import_react8.default.createElement("div", { className: "pwb-page-head" }, import_react8.default.createElement("div", null, import_react8.default.createElement("h1", { className: "pwb-h1" }, "日程与待办"), import_react8.default.createElement("p", { className: "pwb-sub" }, "截止时间与执行时间分开保存；移动日程不会改变任务截止日期。")), import_react8.default.createElement("div", { className: "pwb-actions" }, [["list", "列表"], ["day", "日"], ["week", "周"], ["month", "月"]].map(([v, l]) => import_react8.default.createElement(Button, { key: v, size: "sm", variant: view === v ? "primary" : "ghost", onClick: () => setView(v), "aria-pressed": view === v }, l)), import_react8.default.createElement(Button, { variant: "primary", size: "sm", icon: "plus", onClick: () => startNewTask(view === "list" ? todayKey() : view === "month" ? selectedDate : anchor) }, "新增待办"), import_react8.default.createElement(Button, { size: "sm", icon: "plus", onClick: () => startNewEvent(view === "list" ? todayKey() : view === "month" ? selectedDate : anchor) }, "新增日程"))), lastDeleted ? import_react8.default.createElement("div", { className: "pwb-undo-bar", role: "status" }, import_react8.default.createElement("span", null, `已删除「${String(lastDeleted.title || "").slice(0, 24)}」`), import_react8.default.createElement("div", { className: "pwb-actions", style: { gap: 6 } }, import_react8.default.createElement(Button, { size: "sm", icon: "undo", onClick: undoDelete }, "撤销"), import_react8.default.createElement(Button, { size: "sm", variant: "ghost", onClick: () => setLastDeleted(null) }, "关闭"))) : null, view !== "list" && import_react8.default.createElement("div", { className: "pwb-toolbar" }, import_react8.default.createElement("div", { className: "pwb-toolbar-group", role: "group", "aria-label": "浏览日期" }, import_react8.default.createElement(Button, { size: "sm", variant: "ghost", icon: "back", "aria-label": view === "month" ? "上个月" : view === "week" ? "上一周" : "前一天", title: view === "month" ? "上个月" : view === "week" ? "上一周" : "前一天", "data-pwb": "calendar-prev", onClick: () => moveRange(-1) }), import_react8.default.createElement("span", { style: { fontWeight: 600, minWidth: 150, textAlign: "center" }, "aria-live": "polite", "data-pwb": "calendar-title" }, anchorLabel(anchor, view)), import_react8.default.createElement(Button, { size: "sm", variant: "ghost", icon: "arrowRight", "aria-label": view === "month" ? "下个月" : view === "week" ? "下一周" : "后一天", title: view === "month" ? "下个月" : view === "week" ? "下一周" : "后一天", "data-pwb": "calendar-next", onClick: () => moveRange(1) }), import_react8.default.createElement(Button, { size: "sm", variant: "ghost", onClick: goToday, title: "回到当前年月并定位今天", "data-pwb": "calendar-today" }, "今天"))), view === "list" ? import_react8.default.createElement(ListView, { tasks, events: state?.events || [], onEditTask: setEditingTask, onEditEvent: (e) => setEditingEvent({ ...e, instanceDate: e.recurrence ? e.startDate : undefined }), onNewEvent: () => startNewEvent(todayKey()), onNewTask: () => startNewTask(todayKey()) }) : view === "month" ? import_react8.default.createElement(MonthView, { anchor, byDate, selectedDate, today: todayKey(), onOpenDay: openDay, onOpenEvent: openEvent, onOpenTask: openTask }) : view === "week" ? import_react8.default.createElement(WeekView, { anchor, byDate, today: todayKey(), selectedDate, onOpenDay: openDay, onOpenEvent: openEvent, onOpenTask: openTask, onAdd: (d) => startNewEvent(d) }) : import_react8.default.createElement(DayAgenda, { date: anchor, events: byDate.get(anchor)?.events || [], tasks: byDate.get(anchor)?.tasks || [], onOpenEvent: openEvent, onOpenTask: openTask, onAddEvent: () => startNewEvent(anchor), onAddTask: () => startNewTask(anchor) }), dayDetail ? import_react8.default.createElement(Modal, {
    title: `${formatCn(dayDetail)} ${weekdayLabel(dayDetail)}${dayDetail === todayKey() ? " · 今天" : ""}`,
    onClose: () => setDayDetail(null),
    width: 560,
    footer: [
      import_react8.default.createElement(Button, { key: "c", variant: "ghost", onClick: () => setDayDetail(null) }, "关闭"),
      import_react8.default.createElement(Button, { key: "t", icon: "plus", onClick: () => {
        setDayDetail(null);
        startNewTask(dayDetail);
      } }, "新增待办"),
      import_react8.default.createElement(Button, { key: "e", variant: "primary", icon: "plus", onClick: () => {
        setDayDetail(null);
        startNewEvent(dayDetail);
      } }, "新增日程")
    ]
  }, import_react8.default.createElement(DayAgenda, { date: dayDetail, events: byDate.get(dayDetail)?.events || [], tasks: byDate.get(dayDetail)?.tasks || [], onOpenEvent: openEvent, onOpenTask: openTask, onAddEvent: () => startNewEvent(dayDetail), onAddTask: () => startNewTask(dayDetail), hideHeading: true })) : null, editingTask ? import_react8.default.createElement(TaskModal, { task: editingTask, defaultDate: editingTask.id ? undefined : editingTask.due || anchor, onClose: () => setEditingTask(null), onSaved: onTaskSaved, onDeleted: (res) => onDeleted("tasks", res, editingTask.title) }) : null, editingEvent ? import_react8.default.createElement(EventModal, { event: editingEvent, defaultDate: anchor, onClose: () => setEditingEvent(null), onSaved: onEventSaved, onDeleted: (res) => onDeleted("events", res, editingEvent.title) }) : null);
}
function ListView({ tasks, events, onEditTask, onEditEvent, onNewEvent, onNewTask }) {
  const { run } = useWorkbench();
  const [filter, setFilter] = import_react8.default.useState("open");
  const today = todayKey();
  const shown = tasks.filter((t) => filter === "open" ? t.status === "todo" || t.status === "doing" : filter === "done" ? t.status === "done" : filter === "overdue" ? t.due && t.due < today && t.status !== "done" && t.status !== "cancelled" : true);
  const sortedEvents = events.slice().sort((a, b) => (a.startDate + (a.startTime || "")).localeCompare(b.startDate + (b.startTime || "")));
  return import_react8.default.createElement("div", { className: "pwb-grid cols-2", style: { marginTop: 8 } }, import_react8.default.createElement("div", { className: "pwb-card" }, import_react8.default.createElement("div", { className: "pwb-row", style: { justifyContent: "space-between", marginBottom: 8 } }, import_react8.default.createElement("div", { className: "pwb-row", style: { gap: 8 } }, import_react8.default.createElement("div", { className: "pwb-h2", style: { margin: 0 } }, "待办"), import_react8.default.createElement(Button, { size: "sm", variant: "ghost", icon: "plus", onClick: onNewTask }, "新增")), import_react8.default.createElement("div", { className: "pwb-actions", style: { gap: 4 } }, [["open", "进行中"], ["done", "已完成"], ["overdue", "逾期"], ["all", "全部"]].map(([k, l]) => import_react8.default.createElement(Button, { key: k, size: "sm", variant: filter === k ? "primary" : "ghost", onClick: () => setFilter(k) }, l)))), shown.map((t) => import_react8.default.createElement("div", { key: t.id, className: "pwb-item", "data-done": t.status === "done" ? "1" : "0", style: { alignItems: "center" } }, import_react8.default.createElement(Checkbox, { checked: t.status === "done", onChange: () => run(() => t.status === "done" ? api.reopenTask(t.id) : api.completeTask(t.id)) }), import_react8.default.createElement("div", { className: "pwb-item-main" }, import_react8.default.createElement("button", { type: "button", className: "pwb-item-title-btn", onClick: () => onEditTask(t) }, t.title), import_react8.default.createElement("div", { className: "pwb-row", style: { gap: 6, marginTop: 2 } }, t.due ? import_react8.default.createElement(Tag, { tone: "blue" }, `截止 ${t.due}`) : null, t.status === "cancelled" ? import_react8.default.createElement(Tag, { tone: "gray" }, "已取消") : null, t.priority > 1 ? import_react8.default.createElement(Tag, { tone: "apricot" }, "重要") : null, t.estimateMin ? import_react8.default.createElement("span", { style: { fontSize: 12, color: "var(--pwb-muted)" } }, `预计 ${t.estimateMin}m`) : null)))), shown.length === 0 ? import_react8.default.createElement(Empty, { hint: filter === "open" ? "没有进行中的待办。" : "没有匹配的待办。" }) : null), import_react8.default.createElement("div", { className: "pwb-card" }, import_react8.default.createElement("div", { className: "pwb-row", style: { justifyContent: "space-between", marginBottom: 8 } }, import_react8.default.createElement("div", { className: "pwb-h2", style: { margin: 0 } }, "日程"), import_react8.default.createElement(Button, { size: "sm", icon: "plus", onClick: onNewEvent }, "新增")), sortedEvents.length === 0 ? import_react8.default.createElement(Empty, { hint: "没有日程。" }) : sortedEvents.map((e) => import_react8.default.createElement("div", { key: e.id, className: "pwb-item", style: { alignItems: "center" } }, import_react8.default.createElement("div", { className: "pwb-item-main" }, import_react8.default.createElement("button", { type: "button", className: "pwb-item-title-btn", onClick: () => onEditEvent(e) }, e.title || "未命名日程"), import_react8.default.createElement("div", { className: "pwb-row", style: { gap: 6, marginTop: 2 } }, import_react8.default.createElement("span", { style: { fontSize: 12, color: "var(--pwb-muted)" } }, `${e.startDate} ${e.allDay ? "全天" : e.startTime || ""}`), e.recurrence?.freq ? import_react8.default.createElement(Tag, { tone: "purple" }, "重复") : null))))));
}
function MonthView({ anchor, byDate, selectedDate, today, onOpenDay, onOpenEvent, onOpenTask }) {
  const cells = monthGrid(anchor);
  const [expanded, setExpanded] = import_react8.default.useState(() => new Set);
  import_react8.default.useEffect(() => {
    setExpanded(new Set);
  }, [anchor]);
  const toggleExpand = (e, d) => {
    e.stopPropagation();
    setExpanded((prev) => {
      const next = new Set(prev);
      if (next.has(d))
        next.delete(d);
      else
        next.add(d);
      return next;
    });
  };
  return import_react8.default.createElement("div", { className: "pwb-month", role: "grid", "aria-label": anchorLabel(anchor, "month") }, MONTH_WEEKDAYS.map((w) => import_react8.default.createElement("div", { key: w, className: "pwb-month-wd", role: "columnheader" }, w)), cells.map((d, i) => {
    if (!d)
      return import_react8.default.createElement("div", { key: "x" + i, "aria-hidden": "true" });
    const day = byDate.get(d) || { events: [], tasks: [] };
    const items = [
      ...day.events.map((e) => ({ kind: "event", id: e.instanceId || e.id, title: e.title || "未命名日程", time: e.allDay ? "全天" : e.startTime || "", done: false, ref: e })),
      ...day.tasks.map((t) => ({ kind: "task", id: t.id, title: t.title || "未命名待办", time: t.status === "done" ? "已完成" : "", done: t.status === "done", ref: t }))
    ];
    const isOpen = expanded.has(d);
    const shown = isOpen ? items : items.slice(0, 2);
    const rest = items.length - shown.length;
    return import_react8.default.createElement("div", {
      key: d,
      className: "pwb-day-cell",
      role: "button",
      tabIndex: 0,
      "data-today": d === today ? "1" : "0",
      "data-selected": d === selectedDate ? "1" : "0",
      "data-empty": items.length === 0 ? "1" : "0",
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
    }, import_react8.default.createElement("div", { className: "pwb-day-head" }, import_react8.default.createElement("span", { className: "pwb-day-num" }, +d.slice(8)), d === today ? import_react8.default.createElement("span", { className: "pwb-day-today-tag" }, "今天") : null), shown.map((it) => import_react8.default.createElement(DayLine, { key: it.kind + ":" + it.id, it, onOpen: () => it.kind === "event" ? onOpenEvent(it.ref) : onOpenTask(it.ref) })), rest > 0 ? import_react8.default.createElement("button", {
      type: "button",
      className: "pwb-day-more",
      "data-pwb": "day-more",
      "aria-label": `${d} 还有 ${rest} 项，展开查看`,
      title: `展开其余 ${rest} 项`,
      onClick: (e) => toggleExpand(e, d)
    }, `还有 ${rest} 项`) : null, isOpen && items.length > 2 ? import_react8.default.createElement("button", {
      type: "button",
      className: "pwb-day-more",
      "data-pwb": "day-collapse",
      "aria-label": `${d} 收起更多事项`,
      title: "收起",
      onClick: (e) => toggleExpand(e, d)
    }, "收起") : null, items.length === 0 ? import_react8.default.createElement("div", { className: "pwb-day-empty", "data-pwb": "day-empty-hint", "aria-hidden": "true" }, "＋ 新增") : null);
  }));
}
function DayLine({ it, onOpen }) {
  const title = `${it.title}${it.time ? " · " + it.time : ""}`;
  return import_react8.default.createElement("button", {
    type: "button",
    className: "pwb-day-line",
    "data-kind": it.kind,
    "data-done": it.done ? "1" : "0",
    title,
    onClick: (e) => {
      e.stopPropagation();
      onOpen();
    }
  }, import_react8.default.createElement("span", { className: "pwb-day-line-main" }, import_react8.default.createElement("span", { className: "pwb-day-mark", "aria-hidden": "true" }), import_react8.default.createElement("span", { className: "pwb-day-line-text" }, it.title)), it.time ? import_react8.default.createElement("span", { className: "pwb-day-line-time" }, it.time) : null);
}
function WeekView({ anchor, byDate, today, selectedDate, onOpenDay, onOpenEvent, onOpenTask, onAdd }) {
  const days = Array.from({ length: 7 }, (_, i) => addDays(weekStart(anchor), i));
  return import_react8.default.createElement("div", { className: "pwb-week", style: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(130px, 1fr))", gap: 8, marginTop: 8 } }, days.map((d) => {
    const day = byDate.get(d) || { events: [], tasks: [] };
    const items = [
      ...day.events.map((e) => ({ kind: "event", id: e.instanceId || e.id, title: e.title || "未命名日程", time: e.allDay ? "全天" : e.startTime || "", ref: e })),
      ...day.tasks.map((t) => ({ kind: "task", id: t.id, title: t.title || "未命名待办", time: t.status === "done" ? "已完成" : "", done: t.status === "done", ref: t }))
    ];
    return import_react8.default.createElement("div", { key: d, className: "pwb-card", "data-today": d === today ? "1" : "0", style: { padding: 10, minHeight: 140, borderColor: d === today ? "var(--pwb-primary)" : undefined } }, import_react8.default.createElement("div", { className: "pwb-row", style: { justifyContent: "space-between", gap: 4, marginBottom: 6 } }, import_react8.default.createElement("button", { type: "button", className: "pwb-item-title-btn", style: { fontSize: 13, fontWeight: 600 }, onClick: () => onOpenDay(d) }, `${d.slice(5)} ${weekdayLabel(d)}${d === today ? " · 今天" : ""}`), import_react8.default.createElement(Button, { size: "sm", variant: "ghost", icon: "plus", "aria-label": `${d} 新增日程`, onClick: () => onAdd(d) })), items.map((it) => import_react8.default.createElement(DayLine, { key: it.kind + ":" + it.id, it, onOpen: () => it.kind === "event" ? onOpenEvent(it.ref) : onOpenTask(it.ref) })), items.length === 0 ? import_react8.default.createElement("div", { className: "pwb-day-empty" }, "暂无安排") : null);
  }));
}
function DayAgenda({ date, events, tasks, onOpenEvent, onOpenTask, onAddEvent, onAddTask, hideHeading }) {
  return import_react8.default.createElement("div", { className: "pwb-day-agenda", style: { marginTop: hideHeading ? 0 : 8 } }, !hideHeading && import_react8.default.createElement("div", { className: "pwb-card" }, import_react8.default.createElement("div", { className: "pwb-row", style: { justifyContent: "space-between", gap: 8, marginBottom: 8 } }, import_react8.default.createElement("div", { className: "pwb-row", style: { gap: 8 } }, import_react8.default.createElement("div", { className: "pwb-h2", style: { margin: 0 } }, `${formatCn(date)} ${weekdayLabel(date)}`), date === todayKey() ? import_react8.default.createElement(Tag, { tone: "green" }, "今天") : null), import_react8.default.createElement("div", { className: "pwb-actions", style: { gap: 6 } }, import_react8.default.createElement(Button, { size: "sm", icon: "plus", onClick: onAddEvent }, "新增日程"), import_react8.default.createElement(Button, { size: "sm", icon: "plus", onClick: onAddTask }, "新增待办"))), import_react8.default.createElement(DayAgendaBody, { events, tasks, onOpenEvent, onOpenTask })), hideHeading && import_react8.default.createElement(DayAgendaBody, { events, tasks, onOpenEvent, onOpenTask }));
}
function DayAgendaBody({ events, tasks, onOpenEvent, onOpenTask }) {
  const { run } = useWorkbench();
  return import_react8.default.createElement(import_react8.default.Fragment, null, import_react8.default.createElement("div", { className: "pwb-day-detail-section" }, import_react8.default.createElement("div", { className: "pwb-h3" }, `日程（${events.length}）`), events.length === 0 ? import_react8.default.createElement("div", { className: "pwb-hint" }, "这一天没有日程。") : events.map((e) => import_react8.default.createElement("button", { key: e.instanceId || e.id, type: "button", className: "pwb-day-detail-row", onClick: () => onOpenEvent(e) }, import_react8.default.createElement("span", { style: { fontSize: 13, color: "var(--pwb-muted)", width: 46, flexShrink: 0 } }, e.allDay ? "全天" : e.startTime || ""), import_react8.default.createElement("span", { style: { flex: 1, minWidth: 0, fontSize: 14 } }, e.title || "未命名日程"), e.recurrence?.freq ? import_react8.default.createElement(Tag, { tone: "purple" }, "重复") : null, import_react8.default.createElement(Icon, { name: "chevron", size: 13 })))), import_react8.default.createElement("div", { className: "pwb-day-detail-section" }, import_react8.default.createElement("div", { className: "pwb-h3" }, `待办（${tasks.length}）`), tasks.length === 0 ? import_react8.default.createElement("div", { className: "pwb-hint" }, "这一天没有到期待办。") : tasks.map((t) => import_react8.default.createElement("div", { key: t.id, className: "pwb-day-detail-row" }, import_react8.default.createElement(Checkbox, { checked: t.status === "done", onChange: () => run(() => t.status === "done" ? api.reopenTask(t.id) : api.completeTask(t.id)) }), import_react8.default.createElement("button", { type: "button", className: "pwb-item-title-btn", style: { flex: 1, textDecoration: t.status === "done" ? "line-through" : "none" }, onClick: () => onOpenTask(t) }, t.title), import_react8.default.createElement(Icon, { name: "chevron", size: 13 })))));
}

// src/client/pages/goals.jsx
var import_react9 = __toESM(require("react"), 1);
var HORIZON = { vision: "长期愿景", year: "年度目标", quarter: "季度目标", project: "项目/里程碑", milestone: "里程碑" };
var STATUS = { active: "进行中", paused: "已暂停", done: "已完成", archived: "已归档" };
function GoalsPage() {
  const { state, run, setProposal, setAiPanelOpen } = useWorkbench();
  const [editing, setEditing] = import_react9.default.useState(null);
  const goals = state?.goals || [];
  const tree = buildTree(goals);
  const breakdown = async (g) => {
    const res = await run(() => api.aiBreakdown(g.id));
    if (res.ok && res.res.items) {
      setProposal({ runId: res.res.run.id, operation: "goalBreakdown", items: res.res.items, engine: res.res.engine });
      setAiPanelOpen(true);
    }
  };
  return import_react9.default.createElement("div", { className: "pwb-section" }, import_react9.default.createElement("div", { className: "pwb-page-head" }, import_react9.default.createElement("div", null, import_react9.default.createElement("h1", { className: "pwb-h1" }, "目标与计划"), import_react9.default.createElement("p", { className: "pwb-sub" }, "从长期愿景到任务，支持跳过层级。进度实时回算，撤销完成自动回退。")), import_react9.default.createElement(Button, { variant: "primary", icon: "plus", onClick: () => setEditing({ title: "", progressType: "task" }) }, "新建目标")), goals.length === 0 ? import_react9.default.createElement(Empty, { title: "还没有目标", hint: "创建一个目标，再把任务关联上去。" }, import_react9.default.createElement(Button, { variant: "primary", icon: "plus", style: { marginTop: 12 }, onClick: () => setEditing({ title: "", progressType: "task" }) }, "新建目标")) : import_react9.default.createElement("div", { className: "pwb-grid", style: { marginTop: 8 } }, tree.map((node) => import_react9.default.createElement(GoalCard, {
    key: node.g.id,
    node,
    depth: 0,
    onEdit: setEditing,
    onBreakdown: breakdown,
    onCheckin: (g) => run(() => api.checkin(g.id, {}), { successMsg: "已打卡" }),
    onMilestone: (g, m, done) => run(() => api.milestone(g.id, { milestoneId: m.id, done })),
    onValue: (g, v) => run(() => api.goalValue(g.id, { current: v }))
  }))), editing ? import_react9.default.createElement(GoalModal, { goal: editing, onClose: () => setEditing(null), onSaved: () => setEditing(null) }) : null);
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
  return import_react9.default.createElement("div", { className: "pwb-card", style: { marginLeft: depth * 16, marginBottom: 8 } }, import_react9.default.createElement("div", { className: "pwb-row", style: { justifyContent: "space-between" } }, import_react9.default.createElement("div", { className: "pwb-row", style: { gap: 8, minWidth: 0 } }, import_react9.default.createElement(Icon, { name: "target", size: 16 }), import_react9.default.createElement("button", { type: "button", className: "pwb-item-title-btn", style: { fontWeight: 600, fontSize: 15, width: "auto" }, onClick: () => onEdit(g) }, g.title), g.horizon ? import_react9.default.createElement(Tag, { tone }, HORIZON[g.horizon] || g.horizon) : null, g.status !== "active" ? import_react9.default.createElement(Tag, { tone: "gray" }, STATUS[g.status] || g.status) : null), import_react9.default.createElement("div", { className: "pwb-actions", style: { gap: 4 } }, import_react9.default.createElement(Button, { size: "sm", variant: "ghost", icon: "spark", onClick: () => onBreakdown(g) }, "拆解"), import_react9.default.createElement(Button, { size: "sm", variant: "ghost", icon: "settings", "aria-label": `编辑目标 ${g.title}`, onClick: () => onEdit(g) }))), import_react9.default.createElement(Progress, { percent: pct, label: g.progress?.label }), g.progressType === "numeric" && import_react9.default.createElement("div", { className: "pwb-row", style: { marginTop: 8, gap: 6 } }, import_react9.default.createElement(Input, { type: "number", defaultValue: g.numeric?.current ?? 0, style: { width: 90 }, "aria-label": "当前值", onBlur: (e) => {
    if (+e.target.value !== (g.numeric?.current ?? 0))
      onValue(g, +e.target.value);
  } }), import_react9.default.createElement("span", { style: { fontSize: 13, color: "var(--pwb-muted)" } }, `/ ${g.numeric?.target ?? 0} ${g.numeric?.unit || ""}`)), g.progressType === "habit" && import_react9.default.createElement("div", { className: "pwb-row", style: { marginTop: 8 } }, import_react9.default.createElement(Button, { size: "sm", icon: "check", onClick: () => onCheckin(g) }, "打卡"), import_react9.default.createElement("span", { style: { fontSize: 13, color: "var(--pwb-muted)" } }, `目标 ${g.habit?.targetPerPeriod ?? 0} 次/周期`)), g.progressType === "milestone" && (g.milestones || []).length > 0 && import_react9.default.createElement("div", { className: "pwb-col", style: { marginTop: 8, gap: 4 } }, g.milestones.map((m) => import_react9.default.createElement("div", { key: m.id, className: "pwb-row", style: { justifyContent: "space-between" } }, import_react9.default.createElement("div", { className: "pwb-row", style: { gap: 8 } }, import_react9.default.createElement(Checkbox, { checked: !!m.done, onChange: (v) => onMilestone(g, m, v) }), import_react9.default.createElement("span", { style: { fontSize: 14, textDecoration: m.done ? "line-through" : "none", color: m.done ? "var(--pwb-muted)" : undefined } }, m.title)), import_react9.default.createElement("span", { style: { fontSize: 12, color: "var(--pwb-muted)" } }, `权重 ${m.weight}`)))), g.nextStep ? import_react9.default.createElement("div", { style: { fontSize: 13, color: "var(--pwb-muted)", marginTop: 6 } }, "下一步：" + g.nextStep) : null);
}

// src/client/pages/creation.jsx
var import_react10 = __toESM(require("react"), 1);
var TOPIC_COLS = [["planned", "待策划"], ["collecting", "素材收集"], ["writing", "写作中"], ["to_publish", "待发布"], ["published", "已发布"]];
function CreationPage({ params, navigate }) {
  const { refresh, pushToast } = useWorkbench();
  const [tab, setTab] = import_react10.default.useState(() => params?.tab || localStorage.getItem("pwb.creationTab") || "inspirations");
  const startArticleFromTopic = import_react10.default.useCallback(async (topic, title) => {
    try {
      const res = await api.create("articles", { title: title || topic.title || "未命名稿件", topicId: topic.id });
      if (!res || !res.id)
        throw new Error("创建稿件失败");
      await refresh(true);
      localStorage.setItem("pwb.articleId", res.id);
      localStorage.setItem("pwb.creationTab", "articles");
      setTab("articles");
      pushToast("已从选题新建稿件，并保留来源关联", "success");
    } catch (err) {
      pushToast(err.message || "创建稿件失败", "error");
    }
  }, [refresh, pushToast]);
  import_react10.default.useEffect(() => {
    if (params?.tab) {
      setTab(params.tab);
      localStorage.setItem("pwb.creationTab", params.tab);
    }
  }, [params?.tab, params?.articleId]);
  const switchTab = (k) => {
    setTab(k);
    localStorage.setItem("pwb.creationTab", k);
  };
  return import_react10.default.createElement("div", { className: "pwb-section" }, import_react10.default.createElement("div", { className: "pwb-page-head" }, import_react10.default.createElement("div", null, import_react10.default.createElement("h1", { className: "pwb-h1" }, "创作中心"), import_react10.default.createElement("p", { className: "pwb-sub" }, "灵感 → 选题 → 策划与素材 → 大纲 → 写作 → 待发布 → 已发布 → 复盘。"))), import_react10.default.createElement("div", { className: "pwb-row", style: { gap: 6, marginBottom: 12 } }, [["inspirations", "灵感池"], ["topics", "选题看板"], ["articles", "写作"]].map(([k, l]) => import_react10.default.createElement(Button, { key: k, size: "sm", variant: tab === k ? "primary" : "ghost", onClick: () => switchTab(k), "aria-pressed": tab === k }, l))), tab === "inspirations" ? import_react10.default.createElement(InspirationsView, { navigate }) : tab === "topics" ? import_react10.default.createElement(TopicsView, { onWrite: startArticleFromTopic }) : import_react10.default.createElement(ArticlesView, { initialArticleId: params?.articleId }));
}
function InspirationsView({ navigate }) {
  const { state, run, setProposal, setAiPanelOpen, refresh } = useWorkbench();
  const [selected, setSelected] = import_react10.default.useState([]);
  const [filter, setFilter] = import_react10.default.useState("");
  const [editing, setEditing] = import_react10.default.useState(null);
  const [detailId, setDetailId] = import_react10.default.useState(null);
  const inspirations = (state?.inspirations || []).filter((i) => i.status !== "archived");
  const shown = inspirations.filter((i) => !filter || (i.tags || []).includes(filter) || (i.source || "").includes(filter));
  const detailInsp = detailId ? inspirations.find((i) => i.id === detailId) || null : null;
  import_react10.default.useEffect(() => {
    let id = null;
    try {
      id = localStorage.getItem("pwb.inspirationFocus");
      if (id)
        localStorage.removeItem("pwb.inspirationFocus");
    } catch {}
    if (!id)
      return;
    const target = (state?.inspirations || []).find((i) => i.id === id);
    if (!target)
      return;
    setDetailId(id);
    setTimeout(() => {
      const el = document.getElementById("pwb-insp-" + id);
      if (el && el.scrollIntoView)
        el.scrollIntoView({ block: "center" });
    }, 100);
  }, []);
  const genTopics = async () => {
    if (!selected.length)
      return;
    const res = await run(() => api.aiTopics(selected));
    if (res.ok && res.res.items) {
      const sc = res.res.sourceContext || res.res.run && res.res.run.context && res.res.run.context.sourceContext || [];
      setProposal({ runId: res.res.run.id, operation: "createTopics", items: res.res.items, engine: res.res.engine, sourceContext: sc });
      setAiPanelOpen(true);
    }
  };
  return import_react10.default.createElement("div", null, import_react10.default.createElement("div", { className: "pwb-row", style: { marginBottom: 12, gap: 8 } }, import_react10.default.createElement(Input, { value: filter, onChange: (e) => setFilter(e.target.value), placeholder: "按标签或来源筛选…", style: { width: 200 } }), import_react10.default.createElement(Button, { size: "sm", icon: "plus", onClick: () => setEditing({ title: "", content: "" }) }, "新灵感"), import_react10.default.createElement("div", { style: { flex: 1 } }), import_react10.default.createElement(Button, { variant: "primary", size: "sm", icon: "spark", disabled: !selected.length, onClick: genTopics }, `提炼选题（${selected.length}）`)), shown.length === 0 ? import_react10.default.createElement(Empty, { title: "还没有灵感", hint: "在收集箱记录，或直接新建一条灵感。" }) : import_react10.default.createElement("div", { className: "pwb-grid cols-2" }, shown.map((i) => import_react10.default.createElement("div", { key: i.id, id: "pwb-insp-" + i.id, className: "pwb-card", style: { position: "relative" }, "data-origin": i.origin || "" }, import_react10.default.createElement("div", { style: { position: "absolute", top: 12, left: 12 } }, import_react10.default.createElement(Checkbox, { checked: selected.includes(i.id), onChange: () => setSelected((s) => s.includes(i.id) ? s.filter((x) => x !== i.id) : [...s, i.id]) })), import_react10.default.createElement("div", { style: { paddingLeft: 28 } }, import_react10.default.createElement("button", { type: "button", className: "pwb-q-insp-titlebtn", style: { fontWeight: 600, fontSize: 15, marginBottom: 4 }, onClick: () => setDetailId(i.id), title: "查看灵感详情与来源追溯" }, i.title || "（无标题）"), import_react10.default.createElement("div", { style: { fontSize: 14, color: "var(--pwb-muted)", marginBottom: 8, whiteSpace: "pre-wrap" } }, (i.content || "").slice(0, 160)), i.origin === "daily-quote" || i.sourceQuote ? import_react10.default.createElement("div", { className: "pwb-q-originmini" }, import_react10.default.createElement(Tag, { tone: "green" }, "来自每日一言"), i.sourceQuote ? import_react10.default.createElement("span", { className: "pwb-q-tiny" }, "“" + String(i.sourceQuote.text || "").slice(0, 36) + ((i.sourceQuote.text || "").length > 36 ? "…" : "") + "”") : null) : null, import_react10.default.createElement("div", { className: "pwb-row", style: { gap: 4 } }, (i.tags || []).slice(0, 4).map((t) => import_react10.default.createElement(Tag, { key: t, tone: "purple" }, t)), i.source ? import_react10.default.createElement(Tag, { tone: "blue" }, i.source) : null, import_react10.default.createElement("span", { style: { marginLeft: "auto", fontSize: 12, color: "var(--pwb-muted)" } }, (i.createdAt || "").slice(0, 10))), import_react10.default.createElement(Button, { size: "sm", variant: "ghost", icon: "link", onClick: () => setDetailId(i.id), style: { marginTop: 6 } }, i.origin === "daily-quote" || i.sourceQuote ? "详情 / 来源" : "详情"), import_react10.default.createElement(Button, { size: "sm", variant: "ghost", icon: "settings", onClick: () => setEditing(i), style: { marginTop: 6 } }, "编辑"))))), editing ? import_react10.default.createElement(InspirationModal, { inspiration: editing, onClose: () => setEditing(null), onSave: async (body, id) => {
    if (id)
      await run(() => api.update("inspirations", id, body));
    else
      await run(() => api.create("inspirations", body));
    setEditing(null);
  } }) : null, detailInsp ? import_react10.default.createElement(InspirationDetail, {
    inspiration: detailInsp,
    onClose: () => setDetailId(null),
    navigate,
    onEdit: (insp) => {
      setDetailId(null);
      setEditing(insp);
    }
  }) : null);
}
function InspirationModal({ inspiration, onSave, onClose }) {
  const [i, setI] = import_react10.default.useState(() => ({ title: inspiration.title || "", content: inspiration.content || "", source: inspiration.source || "", tags: (inspiration.tags || []).join(","), myThoughts: inspiration.myThoughts || "" }));
  return import_react10.default.createElement(Modal, { title: inspiration.id ? "编辑灵感" : "新灵感", onClose, footer: [import_react10.default.createElement(Button, { key: "c", variant: "ghost", onClick: onClose }, "取消"), import_react10.default.createElement(Button, { key: "o", variant: "primary", onClick: () => onSave({ ...i, tags: i.tags ? i.tags.split(/[,，]/).map((s) => s.trim()).filter(Boolean) : [] }, inspiration.id) }, "保存")] }, import_react10.default.createElement(Field, { label: "标题" }, import_react10.default.createElement(Input, { autoFocus: true, value: i.title, onChange: (e) => setI({ ...i, title: e.target.value }), style: { width: "100%" } })), import_react10.default.createElement(Field, { label: "原文 / 想法" }, import_react10.default.createElement(Textarea, { rows: 4, value: i.content, onChange: (e) => setI({ ...i, content: e.target.value }) })), import_react10.default.createElement("div", { className: "pwb-field-row" }, import_react10.default.createElement(Field, { label: "来源" }, import_react10.default.createElement(Input, { value: i.source, onChange: (e) => setI({ ...i, source: e.target.value }) })), import_react10.default.createElement(Field, { label: "标签" }, import_react10.default.createElement(Input, { value: i.tags, onChange: (e) => setI({ ...i, tags: e.target.value }) }))), import_react10.default.createElement(Field, { label: "我的想法" }, import_react10.default.createElement(Textarea, { rows: 2, value: i.myThoughts, onChange: (e) => setI({ ...i, myThoughts: e.target.value }) })));
}
function TopicsView({ onWrite }) {
  const { state, run } = useWorkbench();
  const [editing, setEditing] = import_react10.default.useState(null);
  const topics = state?.topics || [];
  const drag = (e, id) => e.dataTransfer.setData("text/plain", id);
  const drop = async (e, status) => {
    e.preventDefault();
    const id = e.dataTransfer.getData("text/plain");
    await run(() => api.act("topics", id, "status", { status }));
  };
  return import_react10.default.createElement("div", null, import_react10.default.createElement(Button, { size: "sm", icon: "plus", onClick: () => setEditing({ title: "", status: "planned" }), style: { marginBottom: 12 } }, "新选题"), import_react10.default.createElement("div", { className: "pwb-kanban" }, TOPIC_COLS.map(([status, label]) => import_react10.default.createElement("div", { key: status, className: "pwb-kcol", onDragOver: (e) => e.preventDefault(), onDrop: (e) => drop(e, status) }, import_react10.default.createElement("h4", null, `${label}（${topics.filter((t) => t.status === status).length}）`), topics.filter((t) => t.status === status).map((t) => import_react10.default.createElement("div", { key: t.id, className: "pwb-card", style: { padding: 10, marginBottom: 8, cursor: "grab" }, draggable: true, onDragStart: (e) => drag(e, t.id), onClick: () => setEditing(t) }, import_react10.default.createElement("div", { style: { fontWeight: 600, fontSize: 14, marginBottom: 4 } }, t.title || "（无标题）"), t.platform ? import_react10.default.createElement(Tag, { tone: "blue" }, t.platform) : null, t.plannedPublishAt ? import_react10.default.createElement("div", { style: { fontSize: 12, color: "var(--pwb-muted)", marginTop: 4 } }, `计划 ${t.plannedPublishAt}`) : null, t.published?.url ? import_react10.default.createElement("a", { href: t.published.url, style: { fontSize: 12 } }, "查看发布") : null))))), editing ? import_react10.default.createElement(TopicModal, { topic: editing, onClose: () => setEditing(null), onSave: async (body, id) => {
    if (id)
      await run(() => api.update("topics", id, body));
    else
      await run(() => api.create("topics", body));
    setEditing(null);
  }, onWrite, onPublish: (id, pub) => run(() => api.act("topics", id, "publish", pub), { successMsg: "已登记发布" }) }) : null);
}
function TopicModal({ topic, onSave, onClose, onPublish, onWrite }) {
  const [t, setT] = import_react10.default.useState(() => ({ title: topic.title || "", direction: topic.direction || "", audience: topic.audience || "", painPoint: topic.painPoint || "", coreIdea: topic.coreIdea || "", platform: topic.platform || "", format: topic.format || "", plannedPublishAt: topic.plannedPublishAt || "" }));
  const [pubUrl, setPubUrl] = import_react10.default.useState(topic.published?.url || "");
  return import_react10.default.createElement(Modal, { title: topic.id ? "选题详情" : "新选题", onClose, width: 620, footer: [
    topic.id && onWrite ? import_react10.default.createElement(Button, { key: "w", size: "sm", icon: "pen", onClick: async () => {
      await onSave({ ...t, plannedPublishAt: t.plannedPublishAt || null }, topic.id);
      onWrite({ ...topic, ...t }, t.title);
    } }, "写文章") : null,
    topic.id && topic.status !== "published" ? import_react10.default.createElement(Button, { key: "p", size: "sm", icon: "send", onClick: () => {
      if (confirm("发布前请检查：选题或后续稿件中是否含有个人感悟、日记等私人内容？"))
        onPublish(topic.id, { platform: t.platform, url: pubUrl });
    } }, "登记发布") : null,
    import_react10.default.createElement(Button, { key: "c", variant: "ghost", onClick: onClose }, "关闭"),
    import_react10.default.createElement(Button, { key: "o", variant: "primary", onClick: () => onSave({ ...t, plannedPublishAt: t.plannedPublishAt || null }, topic.id) }, "保存")
  ] }, import_react10.default.createElement(Field, { label: "标题" }, import_react10.default.createElement(Input, { autoFocus: true, value: t.title, onChange: (e) => setT({ ...t, title: e.target.value }), style: { width: "100%" } })), import_react10.default.createElement("div", { className: "pwb-field-row" }, import_react10.default.createElement(Field, { label: "平台" }, import_react10.default.createElement(Input, { value: t.platform, onChange: (e) => setT({ ...t, platform: e.target.value }), placeholder: "公众号 / 知乎 / 小红书…" })), import_react10.default.createElement(Field, { label: "形式" }, import_react10.default.createElement(Input, { value: t.format, onChange: (e) => setT({ ...t, format: e.target.value }), placeholder: "长文 / 笔记 / 口播…" })), import_react10.default.createElement(Field, { label: "计划发布" }, import_react10.default.createElement(Input, { type: "date", value: t.plannedPublishAt, onChange: (e) => setT({ ...t, plannedPublishAt: e.target.value }) }))), import_react10.default.createElement(Field, { label: "核心观点" }, import_react10.default.createElement(Textarea, { rows: 2, value: t.coreIdea, onChange: (e) => setT({ ...t, coreIdea: e.target.value }) })), import_react10.default.createElement(Field, { label: "目标读者 / 痛点" }, import_react10.default.createElement("div", { className: "pwb-field-row" }, import_react10.default.createElement(Input, { value: t.audience, placeholder: "目标读者", onChange: (e) => setT({ ...t, audience: e.target.value }) }), import_react10.default.createElement(Input, { value: t.painPoint, placeholder: "读者痛点", onChange: (e) => setT({ ...t, painPoint: e.target.value }) }))));
}
function ArticlesView({ initialArticleId }) {
  const { state, run } = useWorkbench();
  const [articleId, setArticleId] = import_react10.default.useState(() => initialArticleId || localStorage.getItem("pwb.articleId") || null);
  import_react10.default.useEffect(() => {
    if (initialArticleId)
      setArticleId(initialArticleId);
  }, [initialArticleId]);
  const [newTitle, setNewTitle] = import_react10.default.useState("");
  const articles = (state?.articles || []).slice().sort((a, b) => (b.updatedAt || "").localeCompare(a.updatedAt || ""));
  const article = articles.find((a) => a.id === articleId) || null;
  import_react10.default.useEffect(() => {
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
  return import_react10.default.createElement("div", { style: { display: "flex", gap: 12, height: "calc(100vh - 150px)" } }, import_react10.default.createElement("div", { className: "pwb-card", style: { width: 220, flexShrink: 0, overflowY: "auto" } }, import_react10.default.createElement("div", { className: "pwb-row", style: { gap: 6, marginBottom: 8 } }, import_react10.default.createElement(Input, { value: newTitle, onChange: (e) => setNewTitle(e.target.value), placeholder: "新稿件标题", style: { flex: 1 } }), import_react10.default.createElement(Button, { size: "sm", icon: "plus", onClick: createArticle })), articles.map((a) => import_react10.default.createElement("div", { key: a.id, className: "pwb-nav-item", "data-active": a.id === articleId ? "1" : "0", onClick: () => setArticleId(a.id) }, import_react10.default.createElement(Icon, { name: "pen", size: 14 }), import_react10.default.createElement("span", null, a.title || "未命名")))), article ? import_react10.default.createElement(Editor, { article, key: article.id }) : import_react10.default.createElement(Empty, { title: "选择或新建稿件", hint: "在左侧选择稿件，或输入标题新建。" }));
}
function Editor({ article }) {
  const { state, run, refresh, setProposal, setAiPanelOpen } = useWorkbench();
  const [content, setContent] = import_react10.default.useState(article.content || "");
  const [title, setTitle] = import_react10.default.useState(article.title || "");
  const [saved, setSaved] = import_react10.default.useState(true);
  const [traceOpen, setTraceOpen] = import_react10.default.useState(false);
  const topic = (state?.topics || []).find((t) => t.id === article.topicId) || null;
  const sourceContext = topic ? (topic.inspirationIds || []).map((id) => (state?.inspirations || []).find((i) => i.id === id)).filter(Boolean).map((i) => ({ inspirationId: i.id, title: i.title, sourceQuote: i.sourceQuote || null, sourceReflections: i.sourceReflections || [], myThoughts: i.myThoughts || "" })) : [];
  const [versionOpen, setVersionOpen] = import_react10.default.useState(false);
  const [rewrite, setRewrite] = import_react10.default.useState(null);
  const textareaRef = import_react10.default.useRef(null);
  const saveTimer = import_react10.default.useRef(null);
  import_react10.default.useEffect(() => {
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
      const sc = res.res.run && res.res.run.context && res.res.run.context.sourceContext || res.res.sourceContext || [];
      setProposal({ runId: res.res.run.id, operation: "createOutline", items: res.res.items, engine: res.res.engine, sourceContext: sc });
      setAiPanelOpen(true);
    }
  };
  const genDraft = async () => {
    const res = await run(() => api.aiDraft(article.id));
    if (res.ok && res.res.run) {
      const sc = res.res.run && res.res.run.context && res.res.run.context.sourceContext || [];
      setProposal({ runId: res.res.run.id, operation: "generateDraft", items: [{ content: res.res.content }], engine: res.res.engine, sourceContext: sc });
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
    if (!confirm("导出前请检查：正文中是否包含个人感悟、日记等私人内容？确认后继续导出。"))
      return;
    const r = await api.exportArticle(article.id);
    const blob = new Blob([fmt === "md" ? r.markdown : r.html], { type: "text/" + (fmt === "md" ? "markdown" : "html") });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `${title || "稿件"}.${fmt === "md" ? "md" : "html"}`;
    a.click();
  };
  const words = (content.match(/[\u4e00-\u9fa5]/g) || []).length + (content.replace(/[\u4e00-\u9fa5]/g, " ").match(/[A-Za-z0-9]+/g) || []).length;
  const outline = article.outline || [];
  return import_react10.default.createElement("div", { className: "pwb-card", style: { flex: 1, display: "flex", flexDirection: "column", minWidth: 0 } }, import_react10.default.createElement("div", { className: "pwb-row", style: { justifyContent: "space-between", borderBottom: "1px solid var(--pwb-border)", paddingBottom: 8, marginBottom: 8 } }, import_react10.default.createElement(Input, { value: title, onChange: (e) => onTitle(e.target.value), style: { border: "none", fontWeight: 600, fontSize: 17, flex: 1, boxShadow: "none" } }), import_react10.default.createElement("div", { className: "pwb-row", style: { gap: 4 } }, import_react10.default.createElement("span", { style: { fontSize: 12, color: "var(--pwb-muted)" } }, saved ? "已保存" : "保存中…"), article.topicId ? import_react10.default.createElement(Button, { size: "sm", variant: traceOpen ? "primary" : "ghost", icon: "link", onClick: () => setTraceOpen((v) => !v), "data-pwb": "article-trace-toggle" }, "来源追溯") : null, import_react10.default.createElement(Button, { size: "sm", variant: "ghost", icon: "spark", onClick: genOutline }, "大纲"), import_react10.default.createElement(Button, { size: "sm", variant: "ghost", icon: "spark", onClick: genDraft }, "初稿"), import_react10.default.createElement(Button, { size: "sm", variant: "ghost", icon: "clock", onClick: () => setVersionOpen(true) }, "版本"), import_react10.default.createElement(Button, { size: "sm", variant: "ghost", icon: "download", onClick: () => doExport("md") }, "导出"))), traceOpen && article.topicId ? import_react10.default.createElement("div", { className: "pwb-q-tracewrap", "data-pwb": "article-source-trace", style: { padding: "8px 10px", borderBottom: "1px solid var(--pwb-border)" } }, import_react10.default.createElement(SourceTrace, { sourceContext }), sourceContext.length ? null : import_react10.default.createElement("div", { className: "pwb-q-tiny" }, "这个选题还没有关联来源灵感。")) : null, import_react10.default.createElement("div", { className: "pwb-editor", style: { flex: 1, minHeight: 0 } }, outline.length ? import_react10.default.createElement("div", { className: "pwb-editor-outline" }, import_react10.default.createElement("div", { className: "pwb-h3" }, "大纲"), outline.map((o, i) => import_react10.default.createElement("div", { key: i, style: { paddingLeft: (o.level - 1) * 12, fontSize: 13, padding: "3px 0", color: "var(--pwb-muted)" } }, o.text))) : null, import_react10.default.createElement("textarea", { ref: textareaRef, value: content, onChange: (e) => onContent(e.target.value), placeholder: "开始写作…（Markdown）" })), import_react10.default.createElement("div", { className: "pwb-row", style: { gap: 8, borderTop: "1px solid var(--pwb-border)", paddingTop: 8 } }, import_react10.default.createElement("span", { style: { fontSize: 12, color: "var(--pwb-muted)" } }, `${words} 字 · 约 ${Math.max(1, Math.round(words / 400))} 分钟阅读`), import_react10.default.createElement("span", { style: { fontSize: 12, color: "var(--pwb-muted)" } }, "导出/发布前请检查正文中的私人内容"), import_react10.default.createElement("div", { style: { flex: 1 } }), ["润色", "扩写", "精简", "重写", "举例"].map((op) => import_react10.default.createElement(Button, { key: op, size: "sm", variant: "ghost", onClick: () => startRewrite(op) }, op))), versionOpen ? import_react10.default.createElement(VersionModal, { article, onClose: () => setVersionOpen(false), onRestore: async (vid) => {
    await run(() => api.restoreVersion(article.id, vid), { successMsg: "已恢复" });
    setContent(article.content);
    setVersionOpen(false);
    refresh();
  }, onSave: async (name) => {
    await run(() => api.version(article.id, { name, content }));
    setVersionOpen(false);
  } }) : null, rewrite ? import_react10.default.createElement(RewriteModal, { rewrite, onClose: () => setRewrite(null), onAccept: acceptRewrite, onRetry: () => startRewrite(rewrite.instruction) }) : null);
}
function VersionModal({ article, onClose, onRestore, onSave }) {
  const [name, setName] = import_react10.default.useState("");
  return import_react10.default.createElement(Modal, { title: "版本历史", onClose, footer: [
    import_react10.default.createElement(Input, { key: "n", value: name, placeholder: "新版本名", onChange: (e) => setName(e.target.value), style: { flex: 1 } }),
    import_react10.default.createElement(Button, { key: "s", variant: "primary", size: "sm", onClick: () => onSave(name || `版本 ${article.versions.length + 1}`) }, "保存当前为版本")
  ] }, (article.versions || []).slice().reverse().map((v) => import_react10.default.createElement("div", { key: v.id, className: "pwb-item", style: { alignItems: "center" } }, import_react10.default.createElement("div", { style: { flex: 1 } }, import_react10.default.createElement("div", { className: "title" }, v.name), import_react10.default.createElement("div", { style: { fontSize: 12, color: "var(--pwb-muted)" } }, (v.createdAt || "").slice(0, 16))), import_react10.default.createElement(Button, { size: "sm", variant: "ghost", icon: "back", onClick: () => onRestore(v.id) }, "恢复"))));
}
function RewriteModal({ rewrite, onClose, onAccept, onRetry }) {
  return import_react10.default.createElement(Modal, { title: "改写对比", onClose, width: 620, footer: [
    import_react10.default.createElement(Button, { key: "r", variant: "ghost", icon: "spark", onClick: onRetry }, "重新生成"),
    import_react10.default.createElement(Button, { key: "c", variant: "ghost", onClick: onClose }, "拒绝"),
    import_react10.default.createElement(Button, { key: "a", variant: "primary", icon: "check", onClick: onAccept }, "接受")
  ] }, import_react10.default.createElement("div", { style: { fontSize: 12, color: "var(--pwb-muted)", marginBottom: 8 } }, `指令：${rewrite.instruction} · 引擎：${rewrite.engine === "model" ? "模型" : "离线"}`), import_react10.default.createElement(Field, { label: "原文" }, import_react10.default.createElement("div", { style: { background: "var(--pwb-hover)", borderRadius: 8, padding: 10, fontSize: 14, whiteSpace: "pre-wrap" } }, rewrite.selection)), import_react10.default.createElement(Field, { label: "改写后" }, import_react10.default.createElement("div", { style: { background: "color-mix(in srgb,var(--pwb-primary) 8%,transparent)", borderRadius: 8, padding: 10, fontSize: 14, whiteSpace: "pre-wrap" } }, rewrite.result)));
}

// src/client/pages/phase2.jsx
var import_react11 = __toESM(require("react"), 1);
var fmtKey2 = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
var addDays2 = (k, n) => {
  const d = new Date(k + "T00:00:00");
  d.setDate(d.getDate() + n);
  return fmtKey2(d);
};
var todayKey2 = () => fmtKey2(new Date);
function Phase2Page({ mode }) {
  if (mode === "logs")
    return import_react11.default.createElement(LogsView);
  if (mode === "insights")
    return import_react11.default.createElement(InsightsView);
  if (mode === "contentCalendar")
    return import_react11.default.createElement(ContentCalendarView);
  return import_react11.default.createElement(CommandsView);
}
function LogsView() {
  const { state, run } = useWorkbench();
  const [date, setDate] = import_react11.default.useState(todayKey2());
  const log = (state?.logs || []).find((l) => l.date === date);
  const [form, setForm] = import_react11.default.useState({ summary: "", feelings: "", problems: "", insights: "", reflection: "", tomorrow: "" });
  const [focus, setFocus] = import_react11.default.useState(null);
  const [elapsed, setElapsed] = import_react11.default.useState(0);
  import_react11.default.useEffect(() => {
    setForm({ summary: log?.summary || "", feelings: log?.feelings || "", problems: log?.problems || "", insights: log?.insights || "", reflection: log?.reflection || "", tomorrow: log?.tomorrow || "" });
  }, [date, log?.id]);
  const activeFocus = (state?.focusSessions || []).find((s) => s.status === "running" || s.status === "paused") || null;
  import_react11.default.useEffect(() => {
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
  return import_react11.default.createElement("div", { className: "pwb-section" }, import_react11.default.createElement("div", { className: "pwb-page-head" }, import_react11.default.createElement("div", null, import_react11.default.createElement("h1", { className: "pwb-h1" }, "工作日志"), import_react11.default.createElement("p", { className: "pwb-sub" }, "每日汇总任务、时间、创作、灵感与目标进展；重新生成不会覆盖你的手写内容。"))), import_react11.default.createElement(FocusCard, { focus: activeFocus, elapsed, setFocus, run }), import_react11.default.createElement("div", { className: "pwb-toolbar", style: { marginTop: 12 } }, import_react11.default.createElement("div", { className: "pwb-toolbar-group" }, import_react11.default.createElement(Button, { size: "sm", variant: "ghost", icon: "back", "aria-label": "前一天", onClick: () => setDate(addDays2(date, -1)) }), import_react11.default.createElement(Input, { type: "date", value: date, onChange: (e) => setDate(e.target.value), "aria-label": "日志日期" }), import_react11.default.createElement(Button, { size: "sm", variant: "ghost", icon: "chevron", "aria-label": "后一天", onClick: () => setDate(addDays2(date, 1)) }), import_react11.default.createElement(Button, { size: "sm", variant: "ghost", onClick: () => setDate(todayKey2()) }, "今天")), import_react11.default.createElement("div", { className: "pwb-toolbar-group" }, import_react11.default.createElement(Button, { size: "sm", icon: "spark", onClick: genReview }, "生成复盘"), import_react11.default.createElement(Button, { size: "sm", variant: "primary", icon: "check", onClick: save }, "保存"))), import_react11.default.createElement("div", { className: "pwb-grid", style: { gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))" } }, [["summary", "今日汇总（客观）", 4], ["feelings", "感受", 2], ["problems", "问题", 2], ["insights", "新认识", 2], ["reflection", "个人反思", 2], ["tomorrow", "明日重点", 2]].map(([k, label, rows]) => import_react11.default.createElement(Field, { key: k, label }, import_react11.default.createElement(Textarea, { rows, value: form[k], onChange: (e) => setForm({ ...form, [k]: e.target.value }) })))));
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
  const [title, setTitle] = import_react11.default.useState("");
  const start = () => run(() => api.focusStart({ title: title || "专注" }));
  const mm = String(Math.floor(elapsed / 60)).padStart(2, "0");
  const ss = String(elapsed % 60).padStart(2, "0");
  return import_react11.default.createElement("div", { className: "pwb-card", style: { background: "color-mix(in srgb,var(--pwb-primary) 8%,var(--pwb-surface))" } }, import_react11.default.createElement("div", { className: "pwb-row", style: { justifyContent: "space-between" } }, import_react11.default.createElement("div", { className: "pwb-h2", style: { margin: 0, display: "flex", gap: 6, alignItems: "center" } }, import_react11.default.createElement(Icon, { name: "clock", size: 16 }), "专注模式"), focus ? import_react11.default.createElement(Tag, { tone: focus.status === "running" ? "green" : "gray" }, focus.status === "running" ? "进行中" : "已暂停") : null), focus ? import_react11.default.createElement("div", { style: { textAlign: "center", padding: "18px 0" } }, import_react11.default.createElement("div", { style: { fontSize: 44, fontVariantNumeric: "tabular-nums", fontWeight: 650 } }, `${mm}:${ss}`), import_react11.default.createElement("div", { style: { color: "var(--pwb-muted)", fontSize: 14, marginBottom: 12 } }, focus.title || "专注"), import_react11.default.createElement("div", { className: "pwb-row", style: { justifyContent: "center", gap: 8 } }, focus.status === "running" ? import_react11.default.createElement(Button, { icon: "pause", onClick: () => run(() => api.focusPause(focus.id)) }, "暂停") : import_react11.default.createElement(Button, { icon: "play", onClick: () => run(() => api.focusResume(focus.id)) }, "继续"), import_react11.default.createElement(Button, { variant: "primary", icon: "stop", onClick: () => run(() => api.focusEnd(focus.id, {}), { successMsg: "已结束，实际耗时已计入" }) }, "结束"))) : import_react11.default.createElement("div", { className: "pwb-row", style: { marginTop: 8, gap: 8 } }, import_react11.default.createElement(Input, { value: title, onChange: (e) => setTitle(e.target.value), placeholder: "专注什么？", style: { flex: 1 } }), import_react11.default.createElement(Button, { variant: "primary", icon: "play", onClick: start }, "开始专注")));
}
function InsightsView() {
  const { run, api: a } = useWorkbench();
  const [range, setRange] = import_react11.default.useState(null);
  const [longTerm, setLongTerm] = import_react11.default.useState(null);
  const [platform, setPlatform] = import_react11.default.useState(null);
  const [from, setFrom] = import_react11.default.useState(addDays2(todayKey2(), -6));
  const [to, setTo] = import_react11.default.useState(todayKey2());
  import_react11.default.useEffect(() => {
    a.insightsRange(from, to).then(setRange).catch(() => {});
    a.insights(90).then(setLongTerm).catch(() => {});
    a.platformStats().then((r) => setPlatform(r.items)).catch(() => {});
  }, [from, to]);
  return import_react11.default.createElement("div", { className: "pwb-section" }, import_react11.default.createElement("h1", { className: "pwb-h1" }, "数据洞察"), import_react11.default.createElement("p", { className: "pwb-sub" }, "客观记录与 AI 推断、行动建议分开；缺失数据标记为未知。"), import_react11.default.createElement("div", { className: "pwb-row", style: { gap: 8, marginBottom: 12 } }, import_react11.default.createElement(Input, { type: "date", value: from, onChange: (e) => setFrom(e.target.value) }), import_react11.default.createElement("span", null, "至"), import_react11.default.createElement(Input, { type: "date", value: to, onChange: (e) => setTo(e.target.value) })), import_react11.default.createElement("div", { className: "pwb-grid cols-3" }, import_react11.default.createElement(StatCard, { label: "任务完成率", value: range ? range.taskRate != null ? `${range.taskRate}%` : "—" : "—", sub: range ? `${range.taskDone}/${range.taskTotal}` : "" }), import_react11.default.createElement(StatCard, { label: "实际投入", value: range ? `${range.actualMin}m` : "—", sub: "来自专注计时" }), import_react11.default.createElement(StatCard, { label: "习惯达成率", value: range?.habitRate != null ? `${range.habitRate}%` : "—", sub: range ? `${range.habitGoals} 个习惯目标` : "" }), import_react11.default.createElement(StatCard, { label: "产出稿件", value: range ? String(range.articles) : "—", sub: "本周期" }), import_react11.default.createElement(StatCard, { label: "新增灵感", value: range ? String(range.inspirations) : "—", sub: "本周期" }), import_react11.default.createElement(StatCard, { label: "长期任务完成率（90 天）", value: longTerm ? longTerm.taskRate != null ? `${longTerm.taskRate}%` : "—" : "—", sub: longTerm && longTerm.insufficient ? "数据不足" : "" })), platform && platform.length ? import_react11.default.createElement("div", { className: "pwb-card", style: { marginTop: 12 } }, import_react11.default.createElement("div", { className: "pwb-h2" }, "平台数据（空值=未采集，0=真实为零）"), import_react11.default.createElement("table", { style: { width: "100%", borderCollapse: "collapse", fontSize: 13 } }, import_react11.default.createElement("thead", null, import_react11.default.createElement("tr", null, ["稿件", "平台", "阅读", "点赞", "收藏", "评论", "分享", "涨粉"].map((h) => import_react11.default.createElement("th", { key: h, style: { textAlign: "left", padding: 6, borderBottom: "1px solid var(--pwb-border)", color: "var(--pwb-muted)" } }, h)))), import_react11.default.createElement("tbody", null, platform.map((p) => import_react11.default.createElement("tr", { key: p.id }, [p.title, p.platform, val(p.views), val(p.likes), val(p.favorites), val(p.comments), val(p.shares), val(p.followers)].map((v, i) => import_react11.default.createElement("td", { key: i, style: { padding: 6, borderBottom: "1px solid var(--pwb-border)" } }, v))))))) : null);
}
function val(v) {
  return v == null ? "—" : String(v);
}
function StatCard({ label, value, sub }) {
  return import_react11.default.createElement("div", { className: "pwb-card", style: { textAlign: "center" } }, import_react11.default.createElement("div", { style: { fontSize: 28, fontWeight: 650, color: "var(--pwb-primary-strong)" } }, value), import_react11.default.createElement("div", { style: { fontSize: 13, color: "var(--pwb-muted)" } }, label), sub ? import_react11.default.createElement("div", { style: { fontSize: 12, color: "var(--pwb-muted)" } }, sub) : null);
}
function ContentCalendarView() {
  const { state, run } = useWorkbench();
  const [editing, setEditing] = import_react11.default.useState(null);
  const posts = state?.platformPosts || [];
  const articles = state?.articles || [];
  return import_react11.default.createElement("div", { className: "pwb-section" }, import_react11.default.createElement("h1", { className: "pwb-h1" }, "内容日历"), import_react11.default.createElement("p", { className: "pwb-sub" }, "从原稿派生多平台版本，各版本独立编辑与登记发布；原稿改变不会覆盖派生稿。"), import_react11.default.createElement("div", { className: "pwb-row", style: { gap: 8, marginBottom: 12 } }, import_react11.default.createElement(Button, { size: "sm", icon: "plus", onClick: () => setEditing({ title: "", platform: "公众号", format: "长文", content: "" }) }, "新派生稿")), posts.length === 0 ? import_react11.default.createElement(Empty, { hint: "先写好一篇稿件，再派生平台版本。" }) : import_react11.default.createElement("div", { className: "pwb-grid cols-2" }, posts.map((p) => import_react11.default.createElement("div", { key: p.id, className: "pwb-card" }, import_react11.default.createElement("div", { className: "pwb-row", style: { justifyContent: "space-between" } }, import_react11.default.createElement("div", { style: { fontWeight: 600, fontSize: 15 } }, p.title || "（无标题）"), import_react11.default.createElement(Tag, { tone: p.status === "published" ? "green" : "blue" }, p.platform)), import_react11.default.createElement("div", { style: { fontSize: 13, color: "var(--pwb-muted)", margin: "4px 0" } }, `计划 ${p.plannedPublishAt || "未排期"} · ${p.status === "published" ? "已发布" : "草稿"}`), import_react11.default.createElement("div", { className: "pwb-row", style: { gap: 4 } }, import_react11.default.createElement(Button, { size: "sm", variant: "ghost", onClick: () => setEditing(p) }, "编辑"), import_react11.default.createElement(Button, { size: "sm", variant: "ghost", icon: "send", onClick: () => {
    const url = prompt("发布链接（可留空）");
    run(() => api.publishPost(p.id, { url }));
  } }, "登记发布"))))), editing ? import_react11.default.createElement(PostModal, { post: editing, articles, onClose: () => setEditing(null), onSave: async (body, id) => {
    if (id)
      await run(() => api.update("platformPosts", id, body));
    else
      await run(() => api.create("platformPosts", body));
    setEditing(null);
  }, onMetrics: (id, m) => run(() => api.recordMetrics(id, m), { successMsg: "已记录指标" }) }) : null);
}
function PostModal({ post, articles, onSave, onClose, onMetrics }) {
  const [p, setP] = import_react11.default.useState(() => ({ title: post.title || "", platform: post.platform || "公众号", format: post.format || "长文", content: post.content || "", plannedPublishAt: post.plannedPublishAt || "", sourceArticleId: post.sourceArticleId || "" }));
  const [m, setM] = import_react11.default.useState(() => ({ views: post.metrics?.views ?? "", likes: post.metrics?.likes ?? "", favorites: post.metrics?.favorites ?? "", comments: post.metrics?.comments ?? "", shares: post.metrics?.shares ?? "", followers: post.metrics?.followers ?? "" }));
  const importArticle = (id) => {
    const a = articles.find((x) => x.id === id);
    if (a)
      setP({ ...p, title: a.title, content: a.content, sourceArticleId: id });
  };
  return import_react11.default.createElement(Modal, { title: post.id ? "派生稿" : "新派生稿", onClose, width: 640, footer: [
    post.id ? import_react11.default.createElement(Button, { key: "m", size: "sm", icon: "chart", onClick: () => onMetrics(post.id, Object.fromEntries(Object.entries(m).map(([k, v]) => [k, v === "" ? null : +v]))) }, "记录指标") : null,
    import_react11.default.createElement(Button, { key: "c", variant: "ghost", onClick: onClose }, "取消"),
    import_react11.default.createElement(Button, { key: "o", variant: "primary", onClick: () => onSave({ ...p, plannedPublishAt: p.plannedPublishAt || null, sourceArticleId: p.sourceArticleId || null }, post.id) }, "保存")
  ] }, import_react11.default.createElement(Field, { label: "从稿件派生" }, import_react11.default.createElement(Select, { value: p.sourceArticleId || "", onChange: (e) => importArticle(e.target.value), options: [["", "不派生"], ...articles.map((a) => ({ value: a.id, label: a.title || "未命名" }))] })), import_react11.default.createElement("div", { className: "pwb-field-row" }, import_react11.default.createElement(Field, { label: "标题" }, import_react11.default.createElement(Input, { autoFocus: true, value: p.title, onChange: (e) => setP({ ...p, title: e.target.value }) })), import_react11.default.createElement(Field, { label: "平台" }, import_react11.default.createElement(Input, { value: p.platform, onChange: (e) => setP({ ...p, platform: e.target.value }) })), import_react11.default.createElement(Field, { label: "计划发布" }, import_react11.default.createElement(Input, { type: "date", value: p.plannedPublishAt, onChange: (e) => setP({ ...p, plannedPublishAt: e.target.value }) }))), import_react11.default.createElement(Field, { label: "内容" }, import_react11.default.createElement(Textarea, { rows: 6, value: p.content, onChange: (e) => setP({ ...p, content: e.target.value }) })), post.id && import_react11.default.createElement("div", { className: "pwb-grid cols-3", style: { marginTop: 4 } }, [["views", "阅读"], ["likes", "点赞"], ["favorites", "收藏"], ["comments", "评论"], ["shares", "分享"], ["followers", "涨粉"]].map(([k, l]) => import_react11.default.createElement(Field, { key: k, label: `${l}（空=未采集）` }, import_react11.default.createElement(Input, { type: "number", value: m[k], onChange: (e) => setM({ ...m, [k]: e.target.value }) })))));
}
function CommandsView() {
  const { state, run, pushToast } = useWorkbench();
  const [editing, setEditing] = import_react11.default.useState(null);
  const commands = state?.commands || [];
  return import_react11.default.createElement("div", { className: "pwb-section" }, import_react11.default.createElement("h1", { className: "pwb-h1" }, "快捷指令"), import_react11.default.createElement("p", { className: "pwb-sub" }, "把常用请求保存为可编辑指令，设置适用对象、变量与输出位置。"), import_react11.default.createElement(Button, { size: "sm", icon: "plus", onClick: () => setEditing({ name: "", prompt: "", variables: [], applyTo: "selection", outputTo: "chat" }), style: { marginBottom: 12 } }, "新指令"), commands.length === 0 ? import_react11.default.createElement(Empty, { hint: "例如：提出反方观点、检查 AI 腔、拆成七天行动计划。" }) : import_react11.default.createElement("div", { className: "pwb-grid cols-2" }, commands.map((c) => import_react11.default.createElement("div", { key: c.id, className: "pwb-card" }, import_react11.default.createElement("div", { className: "pwb-row", style: { justifyContent: "space-between" } }, import_react11.default.createElement("div", { style: { fontWeight: 600, fontSize: 15 } }, c.name), import_react11.default.createElement(Tag, { tone: c.enabled ? "green" : "gray" }, c.enabled ? "启用" : "停用")), import_react11.default.createElement("div", { style: { fontSize: 13, color: "var(--pwb-muted)", margin: "6px 0", whiteSpace: "pre-wrap" } }, c.prompt), import_react11.default.createElement("div", { className: "pwb-row", style: { gap: 4 } }, import_react11.default.createElement(Button, { size: "sm", variant: "ghost", onClick: () => setEditing(c) }, "编辑"), import_react11.default.createElement(Button, { size: "sm", variant: "ghost", icon: "play", onClick: () => pushToast("指令已复制：" + c.prompt, "info") }, "运行"))))), editing ? import_react11.default.createElement(CommandModal, { command: editing, onClose: () => setEditing(null), onSave: async (body, id) => {
    if (id)
      await run(() => api.update("commands", id, body));
    else
      await run(() => api.create("commands", body));
    setEditing(null);
  } }) : null);
}
function CommandModal({ command, onSave, onClose }) {
  const [c, setC] = import_react11.default.useState(() => ({ name: command.name || "", prompt: command.prompt || "", variables: (command.variables || []).join(","), applyTo: command.applyTo || "selection", outputTo: command.outputTo || "chat" }));
  return import_react11.default.createElement(Modal, { title: command.id ? "编辑指令" : "新指令", onClose, footer: [import_react11.default.createElement(Button, { key: "c", variant: "ghost", onClick: onClose }, "取消"), import_react11.default.createElement(Button, { key: "o", variant: "primary", onClick: () => onSave({ ...c, variables: c.variables ? c.variables.split(/[,，]/).map((s) => s.trim()).filter(Boolean) : [] }, command.id) }, "保存")] }, import_react11.default.createElement(Field, { label: "名称" }, import_react11.default.createElement(Input, { autoFocus: true, value: c.name, onChange: (e) => setC({ ...c, name: e.target.value }), style: { width: "100%" } })), import_react11.default.createElement(Field, { label: "指令（用 {变量} 作为占位）" }, import_react11.default.createElement(Textarea, { rows: 3, value: c.prompt, onChange: (e) => setC({ ...c, prompt: e.target.value }) })), import_react11.default.createElement("div", { className: "pwb-field-row" }, import_react11.default.createElement(Field, { label: "适用对象" }, import_react11.default.createElement(Select, { value: c.applyTo, onChange: (e) => setC({ ...c, applyTo: e.target.value }), options: [["selection", "选中文字"], ["object", "当前对象"], ["global", "全局"]].map(([v, l]) => ({ value: v, label: l })) })), import_react11.default.createElement(Field, { label: "输出位置" }, import_react11.default.createElement(Select, { value: c.outputTo, onChange: (e) => setC({ ...c, outputTo: e.target.value }), options: [["chat", "助手对话"], ["article", "稿件"], ["log", "日志"]].map(([v, l]) => ({ value: v, label: l })) }))), import_react11.default.createElement(Field, { label: "变量（逗号分隔）" }, import_react11.default.createElement(Input, { value: c.variables, onChange: (e) => setC({ ...c, variables: e.target.value }) })));
}

// src/client/pages/phase3.jsx
var import_react13 = __toESM(require("react"), 1);

// src/client/quote-library.jsx
var import_react12 = __toESM(require("react"), 1);
var h2 = import_react12.default.createElement;
function errorText(e) {
  return e && e.message || "操作失败";
}
var QUOTE_SUBS = [["today", "今日"], ["favorite", "收藏"], ["custom", "我的语录"], ["history", "历史"], ["all", "全部"]];
function QuotesLibrary({ navigate }) {
  const { state, pushToast, refresh } = useWorkbench();
  const [sub, setSub] = import_react12.default.useState("today");
  const [q, setQ] = import_react12.default.useState("");
  const [author, setAuthor] = import_react12.default.useState("");
  const [topic, setTopic] = import_react12.default.useState("");
  const [date, setDate] = import_react12.default.useState("");
  const [favFilter, setFavFilter] = import_react12.default.useState("");
  const [hasRef, setHasRef] = import_react12.default.useState("");
  const [converted, setConverted] = import_react12.default.useState("");
  const [engine, setEngine] = import_react12.default.useState("");
  const [sort, setSort] = import_react12.default.useState("");
  const [data, setData] = import_react12.default.useState(null);
  const [today, setToday] = import_react12.default.useState(null);
  const [meta, setMeta] = import_react12.default.useState(null);
  const [loading, setLoading] = import_react12.default.useState(false);
  const [err, setErr] = import_react12.default.useState("");
  const [reloadKey, setReloadKey] = import_react12.default.useState(0);
  const [drawer, setDrawer] = import_react12.default.useState(null);
  const [form, setForm] = import_react12.default.useState(null);
  const [importOpen, setImportOpen] = import_react12.default.useState(false);
  const [delQuote, setDelQuote] = import_react12.default.useState(null);
  const [convert, setConvert] = import_react12.default.useState(null);
  const bump = import_react12.default.useCallback(() => setReloadKey((k) => k + 1), []);
  import_react12.default.useEffect(() => {
    let add = false;
    try {
      add = localStorage.getItem("pwb.quotesAdd") === "1";
      if (add)
        localStorage.removeItem("pwb.quotesAdd");
    } catch {}
    if (add) {
      setForm({});
      setSub("custom");
    }
  }, []);
  import_react12.default.useEffect(() => {
    let cancelled = false;
    api.quotesLibrary({}).then((r) => {
      if (!cancelled)
        setMeta(r);
    }).catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [reloadKey]);
  import_react12.default.useEffect(() => {
    let cancelled = false;
    const delay = sub === "today" || sub === "history" ? 0 : q ? 260 : 0;
    const t = setTimeout(async () => {
      setLoading(true);
      setErr("");
      try {
        if (sub === "today") {
          const r = await api.quotesToday();
          if (!cancelled) {
            setToday(r);
            setData(null);
          }
        } else if (sub === "history") {
          const r = await api.quotesHistory({ q: q.trim() || undefined, date: date || undefined, engine: engine || undefined });
          if (!cancelled)
            setData(r);
        } else {
          const query = {};
          if (sub === "favorite")
            query.scope = "favorite";
          if (sub === "custom")
            query.custom = "1";
          if (q.trim())
            query.q = q.trim();
          if (author.trim())
            query.author = author.trim();
          if (topic)
            query.topic = topic;
          if (date)
            query.date = date;
          if (favFilter === "1" && sub !== "favorite")
            query.favorite = "1";
          if (hasRef)
            query.hasReflection = hasRef;
          if (converted)
            query.converted = converted;
          if (sort)
            query.sort = sort;
          const r = await api.quotesLibrary(query);
          if (sub !== "favorite" && favFilter === "0")
            r.items = (r.items || []).filter((x) => !x.favorite);
          if (!cancelled)
            setData(r);
        }
      } catch (e) {
        if (!cancelled)
          setErr(errorText(e));
      }
      if (!cancelled)
        setLoading(false);
    }, delay);
    return () => {
      cancelled = true;
      clearTimeout(t);
    };
  }, [sub, q, author, topic, date, favFilter, hasRef, converted, engine, sort, reloadKey]);
  const overview = meta && meta.overview;
  const stats = meta && meta.stats;
  const noCandidates = overview && overview.hasCandidates === false;
  const switchSub = (k) => {
    setSub(k);
    setErr("");
    if (k === "history") {
      setFavFilter("");
      setHasRef("");
      setConverted("");
      setAuthor("");
      setTopic("");
      setSort("");
    } else {
      setEngine("");
      if (k !== "all") {
        setFavFilter("");
      }
      setHasRef("");
      setConverted("");
      setAuthor("");
      setTopic("");
      setDate("");
      setSort("");
    }
    setQ("");
  };
  const clearFilters = () => {
    setQ("");
    setAuthor("");
    setTopic("");
    setDate("");
    setFavFilter("");
    setHasRef("");
    setConverted("");
    setEngine("");
    setSort("");
  };
  const toggleFavItem = async (x) => {
    try {
      const r = await api.quoteFavorite(x.id, !x.favorite);
      pushToast(r.favorite ? "已收藏" : "已取消收藏", "success");
      await refresh(true);
      bump();
    } catch (e) {
      pushToast(errorText(e), "error");
    }
  };
  const copyItem = async (x) => {
    const ok = await writeClipboard(copyTextOfQuote(x, "full"));
    pushToast(ok ? "已复制（正文 + 作者 + 作品）" : "复制失败，请打开详情手动复制", ok ? "success" : "error");
  };
  const openDetail = (qid, snap, extra) => setDrawer({ quoteId: qid, quote: snap || null, ...extra || {} });
  const doExport = async () => {
    try {
      const r = await api.quotesExport();
      const blob = new Blob([JSON.stringify(r, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `personal-workbench-quotes-${fmtDay(new Date().toISOString())}.json`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => {
        try {
          URL.revokeObjectURL(url);
        } catch {}
      }, 1500);
      pushToast("已导出语录 JSON（不含私人感悟）", "success");
    } catch (e) {
      pushToast(errorText(e), "error");
    }
  };
  const doDeleteQuote = async () => {
    const x = delQuote;
    setDelQuote(null);
    if (!x)
      return;
    try {
      const r = await api.quoteDelete(x.id);
      pushToast(r.message || "已删除", "success");
      await refresh(true);
      bump();
    } catch (e) {
      pushToast(errorText(e), "error");
    }
  };
  const doNext = async () => {
    try {
      const r = await api.quotesNext({});
      setToday(r);
      pushToast("已换一句", "success");
      bump();
    } catch (e) {
      pushToast(errorText(e), "error");
    }
  };
  const listFilters = h2("div", { className: "pwb-q-filters" }, h2("input", { value: q, onChange: (e) => setQ(e.target.value), placeholder: "关键词：正文 / 作者 / 作品…", "aria-label": "关键词搜索", style: { width: 200 } }), sub === "history" ? h2(import_react12.default.Fragment, null, h2("input", { type: "date", value: date, onChange: (e) => setDate(e.target.value), "aria-label": "展示日期" }), h2(Select, { value: engine, onChange: (e) => setEngine(e.target.value), "aria-label": "引擎", options: [{ value: "", label: "全部来源" }, { value: "local", label: "本地语录" }, { value: "ai", label: "AI 寄语" }] })) : h2(import_react12.default.Fragment, null, h2("input", { value: author, onChange: (e) => setAuthor(e.target.value), placeholder: "作者", "aria-label": "作者筛选", style: { width: 110 } }), h2(Select, { value: topic, onChange: (e) => setTopic(e.target.value), "aria-label": "主题筛选", options: [{ value: "", label: "全部主题" }, ...TOPIC_KEYS.map((k) => ({ value: k, label: TOPIC_LABEL[k] }))] }), h2("input", { type: "date", value: date, onChange: (e) => setDate(e.target.value), "aria-label": "展示日期" }), sub === "all" ? h2(Select, { value: favFilter, onChange: (e) => setFavFilter(e.target.value), "aria-label": "收藏筛选", options: [{ value: "", label: "收藏：全部" }, { value: "1", label: "已收藏" }, { value: "0", label: "未收藏" }] }) : null, h2(Select, { value: hasRef, onChange: (e) => setHasRef(e.target.value), "aria-label": "感悟筛选", options: [{ value: "", label: "感悟：全部" }, { value: "1", label: "有感悟" }, { value: "0", label: "无感悟" }] }), h2(Select, { value: converted, onChange: (e) => setConverted(e.target.value), "aria-label": "转入灵感筛选", options: [{ value: "", label: "灵感：全部" }, { value: "1", label: "已转灵感" }, { value: "0", label: "未转灵感" }] }), h2(Select, { value: sort, onChange: (e) => setSort(e.target.value), "aria-label": "排序", options: [{ value: "", label: "默认排序" }, { value: "recent", label: "最近添加" }, { value: "author", label: "按作者" }, { value: "favorite", label: "按收藏时间" }] })), h2(Button, { size: "sm", variant: "ghost", onClick: clearFilters }, "清空筛选"));
  const todayQuote = today && today.quote;
  const todayId = quoteIdOf(todayQuote);
  return h2("div", { className: "pwb-q-library", "data-pwb": "quotes-library" }, h2("div", { className: "pwb-q-subtabs", role: "tablist", "aria-label": "每日一言视图" }, QUOTE_SUBS.map(([k, l]) => h2(Button, {
    key: k,
    size: "sm",
    variant: sub === k ? "primary" : "ghost",
    role: "tab",
    "aria-selected": sub === k ? "true" : "false",
    "data-pwb": "quotes-sub-" + k,
    onClick: () => switchSub(k)
  }, l)), h2("div", { style: { flex: 1 } }), h2(Button, { size: "sm", icon: "plus", "data-pwb": "quotes-add", onClick: () => setForm({}) }, "新增语录"), h2(Button, { size: "sm", icon: "upload", "data-pwb": "quotes-import", onClick: () => setImportOpen(true) }, "导入"), h2(Button, { size: "sm", icon: "download", "data-pwb": "quotes-export", onClick: doExport }, "导出")), stats ? h2("div", { className: "pwb-q-statsline" }, h2("span", null, `共 ${stats.builtin} 条内置 · ${stats.custom} 条个人 · ${stats.favorites} 条收藏 · ${stats.history} 条展示记录`), overview ? h2("span", { className: "pwb-q-tiny" }, `当前每日轮换候选 ${stats.eligible} 条`) : null) : null, noCandidates ? h2("div", { className: "pwb-q-banner pwb-q-nocand", "data-pwb": "quotes-nocandidates" }, h2("span", null, "当前偏好下没有可参与每日轮换的语录。不会自动放宽筛选。"), h2(Button, { size: "sm", icon: "settings", "data-pwb": "quotes-adjust", onClick: () => goSettingsDaily(navigate) }, "调整偏好"), h2(Button, { size: "sm", icon: "plus", "data-pwb": "quotes-add-empty", onClick: () => setForm({}) }, "添加语录")) : null, sub === "today" ? h2(TodayQuotePanel, {
    today,
    loading,
    onOpen: openDetail,
    onWrite: (id) => setDrawer({ quoteId: id, quote: todayQuote, startWriting: true }),
    onConvert: () => setConvert({ quoteId: todayId, quote: todayQuote, reflectionIds: [] }),
    onNext: doNext,
    navigate,
    onRefresh: bump,
    pushToast
  }) : h2(import_react12.default.Fragment, null, h2("div", { className: "pwb-q-filterbar" }, listFilters), err ? h2("div", { className: "pwb-form-error" }, err) : null, loading && !data ? h2("div", { className: "pwb-q-loading" }, "加载中…") : null, data && sub === "history" ? h2(HistoryList, { data, onOpen: openDetail, onWrite: (it) => setDrawer({ quoteId: it.quoteId, quote: it.quote, startWriting: true }), onToggleFav: toggleFavItem, onCopy: copyItem, pushToast }) : null, data && sub !== "history" ? h2(LibraryList, {
    data,
    sub,
    onOpen: openDetail,
    onWrite: (x) => setDrawer({ quoteId: x.id, quote: x, startWriting: true }),
    onFav: toggleFavItem,
    onCopy: copyItem,
    onEdit: (x) => setForm({ quote: x }),
    onDelete: (x) => setDelQuote(x),
    onAdd: () => setForm({}),
    onAdjust: () => goSettingsDaily(navigate)
  }) : null), drawer ? h2(QuoteDrawer, {
    key: (drawer.quoteId || "snap") + ":" + (drawer.startWriting ? "w" : "v"),
    quoteId: drawer.quoteId,
    quoteSnapshot: drawer.quote,
    startWriting: !!drawer.startWriting,
    showPrior: !!drawer.showPrior,
    navigate,
    onClose: () => setDrawer(null),
    onQuoteChanged: bump
  }) : null, form ? h2(QuoteFormModal, { quote: form.quote || null, onClose: () => setForm(null), onDone: () => {
    setForm(null);
    bump();
    refresh(true);
  } }) : null, importOpen ? h2(ImportQuotesModal, { onClose: () => setImportOpen(false), onDone: () => {
    setImportOpen(false);
    bump();
    refresh(true);
  } }) : null, delQuote ? h2(Modal, {
    title: "删除这条个人语录？",
    onClose: () => setDelQuote(null),
    width: 460,
    footer: [
      h2(Button, { key: "c", variant: "ghost", onClick: () => setDelQuote(null) }, "取消"),
      h2(Button, { key: "d", variant: "danger", icon: "trash", "data-pwb": "quote-delete-confirm", onClick: doDeleteQuote }, "确认删除")
    ]
  }, h2("div", null, h2("div", { className: "pwb-q-priortext" }, delQuote.text), h2("div", { className: "pwb-q-tiny", style: { marginTop: 8 } }, "个人语录会移入回收站；已写的感悟、收藏与已转入的灵感副本仍会保留。"))) : null, convert ? h2(ConvertModal, {
    quoteId: convert.quoteId,
    quote: convert.quote,
    reflectionIds: convert.reflectionIds || [],
    onClose: () => setConvert(null),
    onConverted: () => {
      bump();
      refresh(true);
    },
    navigate
  }) : null);
}
function TodayQuotePanel({ today, loading, onOpen, onWrite, onConvert, onNext, navigate, onRefresh, pushToast }) {
  const { refresh } = useWorkbench();
  if (loading && !today)
    return h2("div", { className: "pwb-q-loading" }, "加载中…");
  if (!today)
    return null;
  if (today.enabled === false) {
    return h2("div", { className: "pwb-q-empty" }, h2("div", { className: "pwb-q-emptybig" }, "每日一言当前已关闭"), h2("div", { className: "pwb-q-tiny" }, "可在设置中重新开启；关闭期间记录全部保留。"), h2("div", { className: "pwb-row", style: { justifyContent: "center", gap: 8, marginTop: 10 } }, h2(Button, { variant: "primary", icon: "settings", onClick: () => goSettingsDaily(navigate) }, "去设置开启")));
  }
  const quote = today.quote;
  if (!quote) {
    return h2("div", { className: "pwb-q-empty" }, h2("div", { className: "pwb-q-emptybig" }, "当前偏好下没有可展示的语录"), h2("div", { className: "pwb-q-tiny" }, "不会自动放宽筛选；调整偏好或添加个人语录后再来。"), h2("div", { className: "pwb-row", style: { justifyContent: "center", gap: 8, marginTop: 10 } }, h2(Button, { variant: "primary", icon: "settings", onClick: () => goSettingsDaily(navigate) }, "调整偏好"), h2(Button, { icon: "plus", onClick: () => goQuotesLibrary(navigate, "add") }, "添加语录")));
  }
  const id = quoteIdOf(quote);
  const sig = quoteSignature(quote);
  const aiText = today.engine === "ai" && today.aiLetter && today.aiLetter.text ? today.aiLetter.text : "";
  const toggleFav = async () => {
    try {
      const r = await api.quoteFavorite(id, !(today.quoteDetail && today.quoteDetail.favorite));
      pushToast(r.favorite ? "已收藏" : "已取消收藏", "success");
      await refresh(true);
      onRefresh();
    } catch (e) {
      pushToast(errorText(e), "error");
    }
  };
  const copy = async () => {
    const ok = await writeClipboard(copyTextOfQuote(quote, "full"));
    pushToast(ok ? "已复制（正文 + 作者 + 作品）" : "复制失败，请打开详情手动复制", ok ? "success" : "error");
  };
  return h2("div", { className: "pwb-q-todaypanel" }, h2("div", { className: "pwb-q-todaycard", "data-pwb": "today-quote-card" }, h2("div", { className: "pwb-q-row", style: { gap: 6 } }, h2(Tag, { tone: "green" }, "今日语录"), h2("span", { className: "pwb-q-tiny" }, today.date + (today.manual ? " · 手动切换" : "")), h2("span", { className: "pwb-q-tiny", style: { marginLeft: "auto" } }, today.round ? `本轮 ${today.round.cursor}/${today.round.total}` : "")), h2("button", { type: "button", className: "pwb-q-todayquote", onClick: () => onOpen(id, quote), "data-pwb": "today-quote-text" }, "“" + quote.text + "”"), sig ? h2("div", { className: "pwb-q-detail-sig" }, "—— " + sig) : null, h2("div", { className: "pwb-q-tags" }, h2(Tag, { tone: quote.type === "custom" ? "blue" : "green" }, quoteTypeLabel(quote)), (quote.topics || []).map((t) => h2(Tag, { key: t, tone: "purple" }, TOPIC_LABEL[t] || t))), aiText ? h2("div", { className: "pwb-q-todayai" }, h2("div", { className: "pwb-q-st-label" }, h2(Icon, { name: "spark", size: 12 }), " AI 寄语"), h2("div", { className: "pwb-q-priortext" }, aiText)) : null, h2("div", { className: "pwb-q-row", style: { gap: 6, marginTop: 10 } }, h2(Button, { variant: "primary", icon: "pen", onClick: () => onWrite(id) }, "写感悟"), h2(Button, { icon: "spark", onClick: onConvert }, "转为灵感"), h2(Button, { icon: "heart", onClick: toggleFav }, today.quoteDetail && today.quoteDetail.favorite ? "已收藏" : "收藏"), h2(Button, { icon: "copy", onClick: copy }, "复制"), h2("div", { style: { flex: 1 } }), h2(Button, { size: "sm", icon: "refresh", onClick: onNext }, "换一句"))), h2("div", { className: "pwb-q-tiny", style: { marginTop: 8 } }, "手动换句只从本地库切换，不触发模型；历史中可找回看过的语句。"));
}
function LibraryList({ data, sub, onOpen, onWrite, onFav, onCopy, onEdit, onDelete, onAdd, onAdjust }) {
  const items = data.items || [];
  if (!items.length) {
    return h2("div", { className: "pwb-q-empty" }, h2("div", { className: "pwb-q-emptybig" }, sub === "favorite" ? "还没有收藏的语录" : sub === "custom" ? "还没有个人语录" : "没有符合条件的语录"), h2("div", { className: "pwb-q-tiny" }, "可以换个筛选条件，或添加一条自己的语录（阅读摘抄、座右铭、写给未来自己的话）。"), h2("div", { className: "pwb-row", style: { justifyContent: "center", gap: 8, marginTop: 10 } }, h2(Button, { variant: "primary", icon: "plus", onClick: onAdd }, "添加语录"), h2(Button, { icon: "settings", onClick: onAdjust }, "调整偏好")));
  }
  return h2("div", { className: "pwb-q-list" }, h2("div", { className: "pwb-q-tiny", style: { marginBottom: 6 } }, `共 ${data.total != null ? data.total : items.length} 条`), items.map((x) => h2(QuoteLibraryCard, { key: x.id, item: x, sub, onOpen, onWrite, onFav, onCopy, onEdit, onDelete })));
}
function QuoteLibraryCard({ item: x, sub, onOpen, onWrite, onFav, onCopy, onEdit, onDelete }) {
  const sig = quoteSignature(x);
  return h2("div", { className: "pwb-q-item", "data-pwb": "quote-item", "data-type": x.type || "classic" }, h2("div", { className: "pwb-q-item-main" }, h2("button", { type: "button", className: "pwb-q-itemtext", onClick: () => onOpen(x.id, x) }, "“" + x.text + "”"), h2("div", { className: "pwb-q-itemmeta" }, sig ? h2("span", { className: "pwb-q-sig" }, "—— " + sig) : null, h2(Tag, { tone: x.type === "custom" ? "blue" : "green" }, x.type === "custom" ? "个人语录" : "公版典籍"), (x.topics || []).slice(0, 4).map((t) => h2(Tag, { key: t, tone: "purple" }, TOPIC_LABEL[t] || t)), x.enabled === false ? h2(Tag, { tone: "gray" }, "不参与轮换") : null, x.hidden ? h2(Tag, { tone: "gray" }, "已隐藏") : null, x.sourceUrl ? h2("a", { href: x.sourceUrl, target: "_blank", rel: "noreferrer noopener", className: "pwb-q-srclink" }, "来源 ↗") : null), h2("div", { className: "pwb-q-itemmeta" }, h2("span", { className: "pwb-q-tiny" }, `感悟 ${x.reflectionCount || 0} · 灵感 ${(x.inspirationIds || []).length} · 展示 ${x.shownCount || 0} 次`), x.lastShownAt ? h2("span", { className: "pwb-q-tiny" }, "最近展示 " + fmtDay(x.lastShownAt)) : null)), h2("div", { className: "pwb-q-itemactions" }, h2(Button, { size: "sm", variant: "ghost", icon: "heart", "aria-label": x.favorite ? "取消收藏" : "收藏", title: x.favorite ? "取消收藏" : "收藏", "data-pwb": "quote-fav", onClick: () => onFav(x), style: x.favorite ? { color: "var(--pwb-danger)" } : undefined }, x.favorite ? "已收藏" : "收藏"), h2(Button, { size: "sm", variant: "ghost", icon: "pen", "data-pwb": "quote-write", onClick: () => onWrite(x) }, "写感悟"), h2(Button, { size: "sm", variant: "ghost", icon: "copy", "data-pwb": "quote-copy", onClick: () => onCopy(x) }, "复制"), h2(Button, { size: "sm", variant: "ghost", icon: "eye", "data-pwb": "quote-detail", onClick: () => onOpen(x.id, x) }, "详情"), x.type === "custom" ? h2(Button, { size: "sm", variant: "ghost", icon: "settings", "data-pwb": "quote-edit", onClick: () => onEdit(x) }, "编辑") : null, x.type === "custom" ? h2(Button, { size: "sm", variant: "ghost", icon: "trash", "data-pwb": "quote-delete", onClick: () => onDelete(x) }, "删除") : null));
}
function HistoryList({ data, onOpen, onWrite, onToggleFav, onCopy, pushToast }) {
  const items = data.items || [];
  if (!items.length) {
    return h2("div", { className: "pwb-q-empty" }, h2("div", { className: "pwb-q-emptybig" }, "还没有展示记录"), h2("div", { className: "pwb-q-tiny" }, "每天打开「今天」看到的句子（含 AI 寄语）会记录在这里，包括看过但没收藏的。"));
  }
  return h2("div", { className: "pwb-q-list" }, h2("div", { className: "pwb-q-tiny", style: { marginBottom: 6 } }, `共 ${data.total != null ? data.total : items.length} 条展示记录（最多显示最近 300 条）`), items.map((it, idx) => {
    const q = it.quote || {};
    const sig = quoteSignature(q);
    const qid = it.quoteId || quoteIdOf(q);
    return h2("div", { key: (it.id || qid || idx) + ":" + idx, className: "pwb-q-item", "data-pwb": "history-item" }, h2("div", { className: "pwb-q-item-main" }, h2("div", { className: "pwb-q-itemmeta" }, h2("span", { className: "pwb-q-tiny" }, (it.date || "") + " " + (fmtTime(it.shownAt) || "")), h2(Tag, { tone: it.engine === "ai" ? "purple" : "gray" }, it.engine === "ai" ? "AI 寄语" : "本地语录"), it.manual ? h2(Tag, { tone: "apricot" }, "手动换句") : null, !it.exists ? h2(Tag, { tone: "gray" }, "原句已删除，仅快照") : null), h2("button", { type: "button", className: "pwb-q-itemtext", onClick: () => onOpen(qid, q, { showPrior: true }) }, "“" + (q.text || "（无正文）") + "”"), sig ? h2("div", { className: "pwb-q-itemmeta" }, h2("span", { className: "pwb-q-sig" }, "—— " + sig)) : null, it.aiText ? h2("div", { className: "pwb-q-todayai" }, h2("div", { className: "pwb-q-st-label" }, h2(Icon, { name: "spark", size: 12 }), " AI 寄语"), h2("div", { className: "pwb-q-priortext" }, it.aiText)) : null), h2("div", { className: "pwb-q-itemactions" }, it.exists ? h2(Button, { size: "sm", variant: "ghost", icon: "heart", "data-pwb": "history-fav", onClick: () => onToggleFav({ id: qid, favorite: it.favorite }), style: it.favorite ? { color: "var(--pwb-danger)" } : undefined }, it.favorite ? "已收藏" : "收藏") : null, h2(Button, { size: "sm", variant: "ghost", icon: "eye", "data-pwb": "history-detail", onClick: () => onOpen(qid, q, { showPrior: true }) }, "查看"), h2(Button, { size: "sm", variant: "ghost", icon: "pen", onClick: () => onWrite(it) }, "写感悟"), h2(Button, { size: "sm", variant: "ghost", icon: "copy", onClick: () => onCopy(q) }, "复制")));
  }));
}
function QuoteFormModal({ quote, onClose, onDone }) {
  const { pushToast } = useWorkbench();
  const isEdit = !!(quote && quote.id);
  const [f, setF] = import_react12.default.useState(() => ({
    text: quote && quote.text || "",
    author: quote && quote.author || "",
    work: quote && quote.work || "",
    topics: quote && quote.topics || [],
    sourceUrl: quote && quote.sourceUrl || "",
    enabled: !quote || quote.enabled !== false
  }));
  const [busy, setBusy] = import_react12.default.useState(false);
  const [err, setErr] = import_react12.default.useState("");
  const toggleTopic = (k) => setF((x) => ({ ...x, topics: x.topics.includes(k) ? x.topics.filter((t) => t !== k) : [...x.topics, k] }));
  const submit = async () => {
    if (!f.text.trim()) {
      setErr("语录正文不能为空");
      return;
    }
    setBusy(true);
    setErr("");
    try {
      const body = { text: f.text.trim(), author: f.author.trim(), work: f.work.trim(), topics: f.topics, sourceUrl: f.sourceUrl.trim() || null, enabled: f.enabled };
      if (isEdit)
        await api.quoteUpdate(quote.id, body);
      else
        await api.quoteCreate(body);
      pushToast(isEdit ? "个人语录已更新" : "已添加个人语录", "success");
      onDone?.();
    } catch (e) {
      setErr(errorText(e));
    }
    setBusy(false);
  };
  return h2(Modal, {
    title: isEdit ? "编辑个人语录" : "新增个人语录",
    onClose,
    width: 600,
    footer: [
      h2(Button, { key: "c", variant: "ghost", onClick: onClose }, "取消"),
      h2(Button, { key: "o", variant: "primary", icon: "check", "data-pwb": "quote-form-submit", onClick: submit, disabled: busy || !f.text.trim() }, busy ? "保存中…" : "保存")
    ]
  }, err ? h2("div", { className: "pwb-form-error" }, err) : null, h2(Field, { label: "正文（必填）" }, h2(Textarea, { rows: 3, value: f.text, onChange: (e) => setF({ ...f, text: e.target.value }), placeholder: "例如：阅读摘抄、座右铭、写给未来自己的话…", autoFocus: true, "data-pwb": "quote-form-text" })), h2("div", { className: "pwb-field-row" }, h2(Field, { label: "作者（选填）" }, h2(Input, { value: f.author, onChange: (e) => setF({ ...f, author: e.target.value }), placeholder: "作者" })), h2(Field, { label: "作品 / 出处（选填）" }, h2(Input, { value: f.work, onChange: (e) => setF({ ...f, work: e.target.value }), placeholder: "作品、书名或来源" }))), h2(Field, { label: "来源链接（选填）" }, h2(Input, { value: f.sourceUrl, onChange: (e) => setF({ ...f, sourceUrl: e.target.value }), placeholder: "https://…" })), h2("div", { className: "pwb-field" }, h2("label", null, "主题（选填，可多选）"), h2("div", { className: "pwb-q-topicpick" }, TOPIC_KEYS.map((k) => h2("button", {
    key: k,
    type: "button",
    className: "pwb-q-topicchip",
    "data-on": f.topics.includes(k) ? "1" : "0",
    "aria-pressed": f.topics.includes(k) ? "true" : "false",
    onClick: () => toggleTopic(k)
  }, TOPIC_LABEL[k])))), h2("label", { className: "pwb-q-checkrow", style: { marginTop: 4 } }, h2(Checkbox, { checked: f.enabled, onChange: (v) => setF({ ...f, enabled: v }) }), h2("span", { className: "pwb-q-checktext" }, "参与每日轮换（关闭后只在语录库里可见，不会被抽到）")), h2("div", { className: "pwb-q-tiny", style: { marginTop: 8 } }, "个人语录仅保存在本地工作台；不会上传，也不会进入导出中的私人感悟（导出只含语录与收藏）。"));
}
function ImportQuotesModal({ onClose, onDone }) {
  const { pushToast } = useWorkbench();
  const [text, setText] = import_react12.default.useState("");
  const [preview, setPreview] = import_react12.default.useState(null);
  const [busy, setBusy] = import_react12.default.useState(false);
  const [err, setErr] = import_react12.default.useState("");
  const [result, setResult] = import_react12.default.useState(null);
  const [fileName, setFileName] = import_react12.default.useState("");
  const [payload, setPayload] = import_react12.default.useState(null);
  const parseText = () => {
    try {
      const data = JSON.parse(text);
      setPayload(data);
      return data;
    } catch {
      setErr("JSON 解析失败，请检查粘贴内容或文件内容。");
      return null;
    }
  };
  const doPreview = async () => {
    setErr("");
    setResult(null);
    const data = payload || parseText();
    if (!data)
      return;
    setBusy(true);
    try {
      const p = await api.quotesImportPreview(data);
      setPreview(p);
      setErr("");
    } catch (e) {
      setErr(errorText(e));
      setPreview(null);
    }
    setBusy(false);
  };
  const doConfirm = async () => {
    if (!preview || !payload)
      return;
    setBusy(true);
    setErr("");
    try {
      const r = await api.quotesImportConfirm(payload);
      setResult(r);
      pushToast(`已导入 ${r.imported || 0} 条语录`, "success");
      onDone?.();
    } catch (e) {
      setErr(errorText(e));
    }
    setBusy(false);
  };
  const onFile = async (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file)
      return;
    setFileName(file.name);
    try {
      const t = await file.text();
      setText(t);
      setPayload(null);
      setPreview(null);
      setErr("");
    } catch {
      setErr("读取文件失败");
    }
  };
  const summary = preview && (preview.summary || { total: preview.total, add: (preview.add || []).length, duplicate: (preview.duplicate || []).length, conflict: (preview.conflict || []).length, invalid: (preview.invalid || []).length, favoriteBuiltin: (preview.favoriteBuiltin || []).length });
  const rowText = (r) => r.text || (r.input && typeof r.input === "object" ? r.input.text : "") || (typeof r.input === "string" ? r.input : "") || "（无正文）";
  const detailGroup = (label, tone, arr) => arr && arr.length ? h2("div", { className: "pwb-q-importgroup" }, h2("div", { className: "pwb-q-st-label" }, `${label}（${arr.length}）`), arr.slice(0, 30).map((r, i) => h2("div", { key: i, className: "pwb-q-importrow" }, h2(Tag, { tone }, label), h2("span", { className: "pwb-q-importtext" }, String(rowText(r)).slice(0, 80)), r.reason ? h2("span", { className: "pwb-q-tiny" }, r.reason) : null)), arr.length > 30 ? h2("div", { className: "pwb-q-tiny" }, `仅显示前 30 条（共 ${arr.length} 条）`) : null) : null;
  return h2(Modal, {
    title: "导入语录",
    onClose,
    width: 720,
    footer: result ? [h2(Button, { key: "close", variant: "primary", onClick: onClose }, "完成")] : [
      h2(Button, { key: "c", variant: "ghost", onClick: onClose }, "取消"),
      h2(Button, { key: "p", icon: "eye", "data-pwb": "quotes-import-preview", onClick: doPreview, disabled: busy || !text.trim() }, busy ? "分析中…" : "预览导入"),
      h2(Button, { key: "o", variant: "primary", icon: "check", "data-pwb": "quotes-import-confirm", onClick: doConfirm, disabled: busy || !preview }, "确认导入")
    ]
  }, err ? h2("div", { className: "pwb-form-error" }, err) : null, result ? h2("div", { className: "pwb-q-importresult" }, h2("div", { className: "pwb-q-sectionhead" }, h2("div", { className: "pwb-q-h" }, "导入完成")), h2("div", null, `新增 ${result.imported || 0} 条；恢复收藏 ${result.favoriteBuiltinRestored || 0} 条；跳过重复 ${result.skipped && result.skipped.duplicate || 0}、冲突 ${result.skipped && result.skipped.conflict || 0}、无效 ${result.skipped && result.skipped.invalid || 0}。`), h2("div", { className: "pwb-q-tiny", style: { marginTop: 6 } }, "导入只写入语录库与收藏，不会包含或覆盖私人感悟。")) : h2(import_react12.default.Fragment, null, h2("div", { className: "pwb-q-tiny", style: { marginBottom: 6 } }, "粘贴导出的语录库 JSON，或选择 .json 文件。先预览「新增 / 重复 / 冲突 / 无效」，确认后才会写入；导入不会包含私人感悟。"), h2("div", { className: "pwb-q-row", style: { gap: 8, marginBottom: 8 } }, h2("input", { type: "file", accept: ".json,application/json", onChange: onFile, "aria-label": "选择语录 JSON 文件" }), fileName ? h2("span", { className: "pwb-q-tiny" }, "已选择：" + fileName) : null), h2(Textarea, { rows: 7, value: text, onChange: (e) => {
    setText(e.target.value);
    setPayload(null);
    setPreview(null);
  }, placeholder: "在此粘贴 JSON…", "aria-label": "语录导入 JSON", "data-pwb": "quotes-import-text" }), preview ? h2("div", { className: "pwb-q-importpreview", "data-pwb": "quotes-import-previewbox" }, h2("div", { className: "pwb-q-importsummary" }, h2("span", { className: "pwb-q-statpill" }, "共 ", h2("strong", null, summary.total)), h2("span", { className: "pwb-q-statpill pwb-q-statadd" }, "新增 ", h2("strong", null, summary.add)), h2("span", { className: "pwb-q-statpill" }, "重复 ", h2("strong", null, summary.duplicate)), h2("span", { className: "pwb-q-statpill pwb-q-statwarn" }, "冲突 ", h2("strong", null, summary.conflict)), h2("span", { className: "pwb-q-statpill pwb-q-staterr" }, "无效 ", h2("strong", null, summary.invalid)), h2("span", { className: "pwb-q-statpill" }, "恢复收藏 ", h2("strong", null, summary.favoriteBuiltin))), h2("div", { className: "pwb-q-importdetail" }, detailGroup("新增", "green", (preview.add || []).map((r) => ({ ...r, text: r.text }))), detailGroup("重复", "gray", preview.duplicate), detailGroup("冲突", "apricot", preview.conflict), detailGroup("无效", "purple", preview.invalid), detailGroup("恢复内置收藏", "blue", preview.favoriteBuiltin)), summary.add === 0 && summary.favoriteBuiltin === 0 ? h2("div", { className: "pwb-q-tiny" }, "没有可新增的内容；确认后不会写入任何条目。") : null) : null));
}
function ReflectionsLibrary({ navigate }) {
  const { pushToast, refresh } = useWorkbench();
  const [q, setQ] = import_react12.default.useState("");
  const [date, setDate] = import_react12.default.useState("");
  const [converted, setConverted] = import_react12.default.useState("");
  const [sort, setSort] = import_react12.default.useState("updated");
  const [selected, setSelected] = import_react12.default.useState([]);
  const [data, setData] = import_react12.default.useState(null);
  const [loading, setLoading] = import_react12.default.useState(false);
  const [err, setErr] = import_react12.default.useState("");
  const [reloadKey, setReloadKey] = import_react12.default.useState(0);
  const [drawer, setDrawer] = import_react12.default.useState(null);
  const [editor, setEditor] = import_react12.default.useState(null);
  const [convert, setConvert] = import_react12.default.useState(null);
  const [confirmDel, setConfirmDel] = import_react12.default.useState(null);
  const [notice, setNotice] = import_react12.default.useState(null);
  const bump = import_react12.default.useCallback(() => setReloadKey((k) => k + 1), []);
  import_react12.default.useEffect(() => {
    let cancelled = false;
    const t = setTimeout(async () => {
      setLoading(true);
      setErr("");
      try {
        const r = await api.reflections({ q: q.trim() || undefined, date: date || undefined, converted: converted || undefined, sort });
        if (!cancelled) {
          setData(r);
          setSelected((s) => s.filter((id) => (r.items || []).some((x) => x.id === id)));
        }
      } catch (e) {
        if (!cancelled)
          setErr(errorText(e));
      }
      if (!cancelled)
        setLoading(false);
    }, q ? 260 : 0);
    return () => {
      cancelled = true;
      clearTimeout(t);
    };
  }, [q, date, converted, sort, reloadKey]);
  const items = data && data.items || [];
  const toggle = (id) => setSelected((s) => s.includes(id) ? s.filter((x) => x !== id) : [...s, id]);
  const openQuote = (x) => setDrawer({ quoteId: x.quoteId, quote: x.quote || null, showPrior: true });
  const startEdit = (x) => setEditor({ editing: x, quoteId: x.quoteId, quote: x.quote || null });
  const convertSelected = () => {
    const picked = items.filter((x) => selected.includes(x.id));
    if (!picked.length)
      return;
    const quoteIds = [...new Set(picked.map((x) => x.quoteId))];
    if (quoteIds.length > 1) {
      pushToast("一次只能转入同一句语录下的感悟，请只选择同一句的感悟。", "error");
      return;
    }
    const first = picked[0];
    setConvert({ quoteId: first.quoteId, quote: first.quote || null, reflectionIds: picked.map((x) => x.id) });
  };
  const convertOne = (x) => setConvert({ quoteId: x.quoteId, quote: x.quote || null, reflectionIds: [x.id] });
  const doDelete = async () => {
    const x = confirmDel;
    setConfirmDel(null);
    if (!x)
      return;
    try {
      const res = await api.reflectionDelete(x.id);
      pushToast("已删除感悟", "success");
      if (res && Array.isArray(res.linked) && res.linked.length) {
        setNotice({ linked: res.linked });
        pushToast("相关灵感副本保留", "info");
      }
      setSelected((s) => s.filter((id) => id !== x.id));
      await refresh(true);
      bump();
    } catch (e) {
      pushToast(errorText(e), "error");
    }
  };
  const onSaved = () => {
    bump();
    refresh(true);
  };
  return h2("div", { className: "pwb-q-library", "data-pwb": "reflections-library" }, h2("div", { className: "pwb-q-filterbar" }, h2("input", { value: q, onChange: (e) => setQ(e.target.value), placeholder: "搜索感悟、原句、作者…", "aria-label": "搜索感悟", style: { width: 210 }, "data-pwb": "reflections-search" }), h2("input", { type: "date", value: date, onChange: (e) => setDate(e.target.value), "aria-label": "感悟日期", "data-pwb": "reflections-date" }), h2(Select, { value: converted, onChange: (e) => setConverted(e.target.value), "aria-label": "是否已转灵感", "data-pwb": "reflections-converted", options: [{ value: "", label: "灵感：全部" }, { value: "1", label: "已转灵感" }, { value: "0", label: "未转灵感" }] }), h2(Select, { value: sort, onChange: (e) => setSort(e.target.value), "aria-label": "感悟排序", options: [{ value: "updated", label: "按最后修改" }, { value: "created", label: "按记录时间" }] }), h2(Button, { size: "sm", variant: "ghost", onClick: () => {
    setQ("");
    setDate("");
    setConverted("");
    setSort("updated");
  } }, "清空筛选"), h2("div", { style: { flex: 1 } }), selected.length ? h2(Button, { size: "sm", variant: "ghost", onClick: () => setSelected([]) }, "取消选择") : null, h2(Button, { size: "sm", variant: "primary", icon: "spark", "data-pwb": "reflections-convert", disabled: !selected.length, onClick: convertSelected }, `转为灵感（已选 ${selected.length}）`)), h2("div", { className: "pwb-q-tiny", style: { marginBottom: 8 } }, "未收藏的语录也会显示；点击原句可查看详情，「回看此前的感悟」按时间展示同句的所有记录。多选转入时请选择同一句下的感悟。"), notice ? h2("div", { className: "pwb-q-banner pwb-q-notice", "data-pwb": "reflections-deleted-notice" }, h2("span", null, "感悟已删除；相关灵感副本仍保留："), (notice.linked || []).map((l) => h2("button", { key: l.id, type: "button", className: "pwb-q-linkbtn", onClick: () => focusInspiration(navigate, l.id) }, l.title || "查看灵感")), h2("button", { type: "button", className: "pwb-q-linkbtn", onClick: () => setNotice(null) }, "知道了")) : null, err ? h2("div", { className: "pwb-form-error" }, err) : null, loading && !data ? h2("div", { className: "pwb-q-loading" }, "加载中…") : null, data && items.length === 0 ? h2("div", { className: "pwb-q-empty" }, h2("div", { className: "pwb-q-emptybig" }, q || date || converted ? "没有符合条件的感悟" : "还没有感悟记录"), h2("div", { className: "pwb-q-tiny" }, "在「今天」或「每日一言」里点「写感悟」，这里会汇总所有记录——未收藏的语录也会出现。")) : null, items.length ? h2("div", { className: "pwb-q-list" }, h2("div", { className: "pwb-q-tiny", style: { marginBottom: 6 } }, `共 ${data.total != null ? data.total : items.length} 条感悟`), items.map((x) => h2("div", { key: x.id, className: "pwb-q-item pwb-qrefl-item", "data-pwb": "reflection-row", "data-ref-id": x.id }, h2("div", { className: "pwb-q-reflcheck" }, h2(Checkbox, { checked: selected.includes(x.id), onChange: () => toggle(x.id) })), h2("div", { className: "pwb-q-item-main" }, h2("div", { className: "pwb-q-reflquote" }, h2("button", { type: "button", className: "pwb-q-linkquotebtn", onClick: () => openQuote(x), "data-pwb": "reflection-quote-link" }, "“" + (x.quote && x.quote.text || "（原句快照缺失）") + "”"), signatureDisplay(x.quote) ? h2("span", { className: "pwb-q-tiny" }, signatureDisplay(x.quote)) : null, !x.quoteExists ? h2(Tag, { tone: "gray" }, "原句已删除 · 快照") : null, x.quoteFavorite ? h2(Tag, { tone: "apricot" }, "语录已收藏") : null), h2("div", { className: "pwb-q-reftext pwb-q-reflcontent" }, x.content), h2("div", { className: "pwb-q-itemmeta" }, h2("span", { className: "pwb-q-tiny" }, "记录于 " + fmtDateTime(x.createdAt)), h2("span", { className: "pwb-q-tiny" }, "最后修改 " + fmtDateTime(x.updatedAt)), x.quoteReflectionCount > 1 ? h2("button", { type: "button", className: "pwb-q-linkbtn", "data-pwb": "reflection-prior", onClick: () => openQuote(x) }, "回看此前的感悟（同句 " + x.quoteReflectionCount + " 条）") : null), x.inspirations && x.inspirations.length ? h2("div", { className: "pwb-q-reflinks" }, h2("span", { className: "pwb-q-tiny" }, "已转入灵感："), x.inspirations.map((i) => h2("button", { key: i.id, type: "button", className: "pwb-q-linkbtn", onClick: () => focusInspiration(navigate, i.id) }, i.title || "查看灵感"))) : null), h2("div", { className: "pwb-q-itemactions" }, h2(Button, { size: "sm", variant: "ghost", icon: "pen", "data-pwb": "reflection-edit", onClick: () => startEdit(x) }, "编辑"), h2(Button, { size: "sm", variant: "ghost", icon: "spark", "data-pwb": "reflection-convert", onClick: () => convertOne(x) }, "转为灵感"), h2(Button, { size: "sm", variant: "ghost", icon: "trash", "data-pwb": "reflection-delete", onClick: () => setConfirmDel(x) }, "删除"))))) : null, drawer ? h2(QuoteDrawer, {
    key: (drawer.quoteId || "snap") + ":" + (drawer.showPrior ? "p" : "v"),
    quoteId: drawer.quoteId,
    quoteSnapshot: drawer.quote,
    showPrior: !!drawer.showPrior,
    navigate,
    onClose: () => setDrawer(null),
    onQuoteChanged: () => {
      bump();
      refresh(true);
    }
  }) : null, editor ? h2(ReflectionEditorModal, {
    quoteId: editor.quoteId,
    quote: editor.quote,
    editing: editor.editing,
    onClose: () => setEditor(null),
    onSaved,
    navigate
  }) : null, convert ? h2(ConvertModal, {
    quoteId: convert.quoteId,
    quote: convert.quote,
    reflectionIds: convert.reflectionIds || [],
    onClose: () => setConvert(null),
    onConverted: () => {
      setSelected([]);
      bump();
      refresh(true);
    },
    navigate
  }) : null, confirmDel ? h2(Modal, {
    title: "删除这条感悟？",
    onClose: () => setConfirmDel(null),
    width: 460,
    footer: [
      h2(Button, { key: "c", variant: "ghost", onClick: () => setConfirmDel(null) }, "取消"),
      h2(Button, { key: "d", variant: "danger", icon: "trash", "data-pwb": "reflection-delete-confirm", onClick: doDelete }, "确认删除")
    ]
  }, h2("div", null, h2("div", { className: "pwb-q-tiny" }, "记录于 " + fmtDateTime(confirmDel.createdAt)), h2("div", { className: "pwb-q-priortext", style: { marginTop: 6 } }, confirmDel.content), confirmDel.inspirations && confirmDel.inspirations.length ? h2("div", { className: "pwb-q-banner", style: { marginTop: 10 } }, "这条感悟已转入灵感池（" + confirmDel.inspirations.map((i) => i.title || "灵感").join("、") + "）。删除感悟后，相关灵感副本仍会保留，不会一起删除。") : null)) : null);
}
function SettingsRow({ label, hint, children, stacked }) {
  return h2("div", { className: "pwb-q-setrow" + (stacked ? " is-stacked" : "") }, h2("div", { className: "pwb-q-setlabel" }, h2("div", { className: "pwb-q-setlabel-main" }, label), hint ? h2("div", { className: "pwb-q-tiny" }, hint) : null), h2("div", { className: "pwb-q-setcontrol" }, children));
}
function topicList(state) {
  const arr = state && Array.isArray(state.quoteTopics) && state.quoteTopics.length ? state.quoteTopics : TOPIC_KEYS.map((k) => [k, TOPIC_LABEL[k]]);
  return arr.map(([k, l]) => ({ key: k, label: l }));
}
function DailyQuoteSettings({ navigate }) {
  const { state, run, pushToast } = useWorkbench();
  const d = state && state.settings && state.settings.dailyQuote || {};
  const cur = {
    enabled: d.enabled !== false,
    topics: Array.isArray(d.topics) ? d.topics : [],
    showAuthor: d.showAuthor !== false,
    showSource: d.showSource !== false,
    includeCustom: d.includeCustom !== false,
    includeBuiltin: d.includeBuiltin !== false,
    favoritesOnly: !!d.favoritesOnly
  };
  const [overview, setOverview] = import_react12.default.useState(null);
  const topics = topicList(state);
  const reloadOverview = import_react12.default.useCallback(() => {
    api.quotesLibrary({}).then((r) => setOverview({ ...r.overview || {}, eligible: r.stats ? r.stats.eligible : 0 })).catch(() => {});
  }, []);
  import_react12.default.useEffect(() => {
    reloadOverview();
  }, [d.enabled, d.topics, d.favoritesOnly, d.includeCustom, d.includeBuiltin, reloadOverview]);
  const save = async (patch, msg) => {
    const next = { ...cur, ...patch };
    const r = await run(() => api.saveSettings({ dailyQuote: next }), { successMsg: msg || "每日一言设置已保存" });
    return r;
  };
  const allTopics = cur.topics.length === 0;
  const toggleTopic = (key) => {
    if (allTopics) {
      save({ topics: [key] }, `已限定主题：${TOPIC_LABEL[key]}`);
      return;
    }
    if (cur.topics.includes(key)) {
      const next = cur.topics.filter((k) => k !== key);
      save({ topics: next }, next.length ? "已更新主题" : "已恢复全部主题");
    } else
      save({ topics: [...cur.topics, key] }, "已添加主题");
  };
  const noCandidates = overview && overview.hasCandidates === false;
  return h2("div", { className: "pwb-q-settings", "data-pwb": "settings-daily-quote" }, h2(SettingsRow, { label: "在「今天」显示每日一言", hint: "与首页布局里的开关共用同一设置；关闭后首页不占位，记录全部保留。" }, h2("label", { className: "pwb-q-checkrow" }, h2(Checkbox, { checked: cur.enabled, onChange: (v) => save({ enabled: v }, v ? "已开启每日一言" : "已关闭每日一言（记录保留）") }), h2("span", { className: "pwb-q-checktext" }, cur.enabled ? "已开启" : "已关闭"))), h2(SettingsRow, { label: "主题多选", hint: "不选任何主题 = 全部主题。点选可缩小范围，点「全部主题」恢复；多个主题之间取并集，同一条只入候选一次。", stacked: true }, h2("div", { className: "pwb-q-topicpick" }, h2("button", { type: "button", className: "pwb-q-topicchip pwb-q-topicall", "data-on": allTopics ? "1" : "0", "aria-pressed": allTopics ? "true" : "false", "data-pwb": "dq-topic-all", onClick: () => save({ topics: [] }, "已恢复全部主题") }, "全部主题"), topics.map((t) => {
    const on = allTopics || cur.topics.includes(t.key);
    return h2("button", { key: t.key, type: "button", className: "pwb-q-topicchip", "data-on": on ? "1" : "0", "aria-pressed": on ? "true" : "false", "data-pwb": "dq-topic-" + t.key, onClick: () => toggleTopic(t.key) }, t.label);
  }))), h2(SettingsRow, { label: "显示作者与署名", hint: "关闭后首页不显示「—— 作者」，详情抽屉仍保留完整作者与出处。" }, h2("label", { className: "pwb-q-checkrow" }, h2(Checkbox, { checked: cur.showAuthor, onChange: (v) => save({ showAuthor: v }, "已保存显示设置") }), h2("span", { className: "pwb-q-checktext" }, cur.showAuthor ? "显示" : "隐藏"))), h2(SettingsRow, { label: "显示出处（作品 / 篇章）", hint: "关闭后首页署名只保留作者（仍需开启「显示作者」）；详情里始终有完整出处。" }, h2("label", { className: "pwb-q-checkrow" }, h2(Checkbox, { checked: cur.showSource, onChange: (v) => save({ showSource: v }, "已保存显示设置") }), h2("span", { className: "pwb-q-checktext" }, cur.showSource ? "显示" : "隐藏"))), h2(SettingsRow, { label: "抽签来源", hint: "可任意组合；交集为空时不会放宽筛选，首页和资料库会提示调整偏好或添加语录。", stacked: true }, h2("div", { className: "pwb-q-setchecks" }, h2("label", { className: "pwb-q-checkrow" }, h2(Checkbox, { checked: cur.includeBuiltin, onChange: (v) => save({ includeBuiltin: v }, v ? "已包含内置语录" : "已排除内置语录") }), h2("span", { className: "pwb-q-checktext" }, "内置公版语录")), h2("label", { className: "pwb-q-checkrow" }, h2(Checkbox, { checked: cur.includeCustom, onChange: (v) => save({ includeCustom: v }, v ? "已包含个人语录" : "已排除个人语录") }), h2("span", { className: "pwb-q-checktext" }, "我的个人语录")), h2("label", { className: "pwb-q-checkrow" }, h2(Checkbox, { checked: cur.favoritesOnly, onChange: (v) => save({ favoritesOnly: v }, v ? "已仅从收藏中抽取" : "已取消仅收藏") }), h2("span", { className: "pwb-q-checktext" }, "仅从已收藏的语录中抽取")))), h2("div", { className: "pwb-q-settingsummary" }, overview ? h2("span", { className: "pwb-q-tiny", "data-pwb": "dq-eligible" }, `当前符合条件的候选：${overview.eligible} 条`) : null, noCandidates ? h2("span", { className: "pwb-q-tiny", style: { color: "var(--pwb-danger)" } }, "（当前无候选，不会自动放宽筛选）") : null, h2("div", { style: { flex: 1 } }), h2(Button, { size: "sm", icon: "library", "data-pwb": "dq-open-library", onClick: () => {
    try {
      localStorage.setItem("pwb.libraryTab", "quotes");
    } catch {}
    navigate?.("library", { tab: "quotes" });
  } }, "语录管理与导入导出"), h2(Button, { size: "sm", icon: "plus", "data-pwb": "dq-settings-add", onClick: () => goQuotesLibrary(navigate, "add") }, "添加语录")));
}
var AI_SOURCES = [
  { key: "goals", label: "近期目标", desc: "目标标题、状态、进度与里程碑摘要（最多 8 个目标）" },
  { key: "tasks", label: "任务进展", desc: "近期到期、已完成或未完成的任务标题与状态（最多 14 项）" },
  { key: "logs", label: "工作复盘", desc: "时间范围内的「完成事项」与「明日计划」摘要（最多 14 天）" }
];
var AI_STATUS_LABEL = { idle: "今日尚未生成", pending: "正在生成…", done: "今日已生成", failed: "生成失败（首页回退本地句）", revoked: "已撤回", disabled: "已关闭", "no-source": "未授权来源", manual: "今日已手动换句，不生成" };
function AiLetterSettings() {
  const { state, run, refresh, pushToast } = useWorkbench();
  const a = state && state.settings && state.settings.aiLetter || { enabled: false, sources: {}, rangeDays: 7 };
  const src = a.sources || {};
  const today = state && state.today || "";
  const [rangeDraft, setRangeDraft] = import_react12.default.useState(String(a.rangeDays || 7));
  const [rangeErr, setRangeErr] = import_react12.default.useState("");
  const [ls, setLs] = import_react12.default.useState(null);
  const [lsKey, setLsKey] = import_react12.default.useState(0);
  import_react12.default.useEffect(() => {
    setRangeDraft(String(a.rangeDays || 7));
  }, [a.rangeDays]);
  import_react12.default.useEffect(() => {
    if (!today)
      return;
    let cancelled = false;
    api.aiLetterStatus(today).then((r) => {
      if (!cancelled)
        setLs(r);
    }).catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [today, a.enabled, a.rangeDays, JSON.stringify(src), lsKey]);
  const hasAny = ["goals", "tasks", "logs", "journal"].some((k) => src[k] === true);
  const save = async (next, msg) => {
    const body = {
      enabled: next.enabled === true,
      sources: { goals: next.sources?.goals === true, tasks: next.sources?.tasks === true, logs: next.sources?.logs === true, journal: next.sources?.journal === true },
      rangeDays: Math.max(1, Math.min(30, Math.floor(Number(next.rangeDays) || 7)))
    };
    const r = await run(() => api.saveSettings({ aiLetter: body }), { successMsg: msg });
    setLsKey((k) => k + 1);
    return r;
  };
  const toggleEnabled = (v) => {
    const next = { enabled: v, sources: src, rangeDays: a.rangeDays || 7 };
    const noSrc = !["goals", "tasks", "logs", "journal"].some((k) => src[k] === true);
    save(next, v ? noSrc ? "已开启 AI 寄语；尚未授权来源，不会调用模型" : "已开启 AI 寄语；今日首次展示时会按授权生成" : "已关闭 AI 寄语，并撤回今日已生成/生成中的内容；后续不再生成");
  };
  const toggleSource = (k, v) => {
    const next = { enabled: a.enabled, sources: { ...src, [k]: v }, rangeDays: a.rangeDays || 7 };
    save(next, "已更新授权来源；今日旧寄语已撤回，迟到的响应不会被展示");
  };
  const commitRange = () => {
    const n = Number(rangeDraft);
    if (!Number.isInteger(n) || n < 1 || n > 30) {
      setRangeErr("时间范围需为 1–30 的整数");
      return;
    }
    setRangeErr("");
    if (n === (a.rangeDays || 7))
      return;
    save({ enabled: a.enabled, sources: src, rangeDays: n }, `已更新时间范围（${n} 天）；今日旧寄语已撤回`);
  };
  const revoke = async () => {
    if (!today)
      return;
    try {
      await api.aiLetterRevoke({ date: today });
      pushToast("已撤回今日 AI 寄语", "success");
      await refresh(true);
      setLsKey((k) => k + 1);
    } catch (e) {
      pushToast(errorText(e), "error");
    }
  };
  const canRevoke = ls && (ls.status === "done" || ls.status === "pending");
  const statusLabel = ls ? AI_STATUS_LABEL[ls.status] || ls.status : "读取中…";
  return h2("div", { className: "pwb-q-settings", "data-pwb": "settings-ai-letter" }, h2(SettingsRow, { label: "个性化 AI 寄语（默认关闭）", hint: "开启后，当天首次打开「今天」时会把已授权来源的摘要交给已配置的模型，生成一句当天寄语并缓存；同一天刷新不会反复调用。手动「换一句」不会触发模型。" }, h2("label", { className: "pwb-q-checkrow" }, h2(Checkbox, { checked: a.enabled === true, onChange: toggleEnabled, "data-pwb": "ai-letter-enabled" }), h2("span", { className: "pwb-q-checktext" }, a.enabled === true ? "已开启" : "已关闭"))), h2("div", { className: "pwb-q-aiexplain" }, h2("div", { className: "pwb-q-st-label" }, "会发送哪些内容？"), h2("div", null, "只会发送下面明确勾选的来源摘要；不会发送完整日记正文，也不会发送未勾选的内容。不勾选来源时不会调用模型。"), h2("div", { className: "pwb-q-tiny" }, "模型不可用、超时或授权失效时，首页立即回退到本地语录，不阻塞使用；关闭开关或变更授权会撤回今日寄语，并丢弃迟到的响应。")), h2(SettingsRow, { label: "授权来源（可多选）", stacked: true }, h2("div", { className: "pwb-q-setchecks" }, AI_SOURCES.map((s) => h2("label", { key: s.key, className: "pwb-q-checkrow pwb-q-srcrow" }, h2(Checkbox, { checked: src[s.key] === true, onChange: (v) => toggleSource(s.key, v), "data-pwb": "ai-source-" + s.key }), h2("span", { className: "pwb-q-checktext" }, h2("strong", null, s.label), h2("span", { className: "pwb-q-tiny" }, " · " + s.desc)))))), h2("div", { className: "pwb-q-privatebox" }, h2("label", { className: "pwb-q-checkrow pwb-q-srcrow" }, h2(Checkbox, { checked: src.journal === true, onChange: (v) => toggleSource("journal", v), "data-pwb": "ai-source-journal" }), h2("span", { className: "pwb-q-checktext" }, h2("strong", null, "私人日记（需单独授权，默认不选）"), h2("span", { className: "pwb-q-tiny" }, " · 仅勾选后才会发送工作日志里的感受、卡点、洞察、反思字段。"))), h2("div", { className: "pwb-q-tiny" }, "私人日记属于敏感内容，默认不选；不勾选时不会读取或发送。")), h2(SettingsRow, { label: "时间范围", hint: "1–30 天。修改后今日旧寄语会撤回，下次展示按新范围生成。" }, h2("div", { className: "pwb-q-row", style: { gap: 6 } }, h2("input", { type: "number", min: 1, max: 30, value: rangeDraft, "aria-label": "时间范围（1-30 天）", "data-pwb": "ai-range", style: { width: 76 }, onChange: (e) => {
    setRangeDraft(e.target.value);
    setRangeErr("");
  }, onBlur: commitRange, onKeyDown: (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      commitRange();
    }
  } }), h2("span", { className: "pwb-q-tiny" }, "天"))), rangeErr ? h2("div", { className: "pwb-form-error" }, rangeErr) : null, h2("div", { className: "pwb-q-aistatus" }, h2("div", { className: "pwb-q-row", style: { gap: 6, flexWrap: "wrap" } }, h2("span", { className: "pwb-q-tiny" }, "今日状态："), h2(Tag, { tone: ls && ls.status === "done" ? "green" : ls && ls.status === "pending" ? "blue" : "gray" }, statusLabel), !a.enabled ? h2("span", { className: "pwb-q-tiny" }, "AI 寄语已关闭，不会调用模型。") : null, a.enabled && !hasAny ? h2("span", { className: "pwb-q-tiny", style: { color: "var(--pwb-danger)" } }, "尚未授权任何来源，不会调用模型。") : null), h2("div", { className: "pwb-q-row", style: { gap: 8, marginTop: 8 } }, h2(Button, { size: "sm", icon: "undo", "data-pwb": "ai-letter-revoke", disabled: !canRevoke, onClick: revoke }, "撤回今日寄语"), h2(Button, { size: "sm", variant: "ghost", icon: "refresh", onClick: () => setLsKey((k) => k + 1) }, "刷新状态"), h2("span", { className: "pwb-q-tiny" }, canRevoke ? "撤回会清除今日已生成/生成中的寄语，首页立即回退到本地句。" : "今日暂无可撤回的寄语。"))));
}
var COMMON_TZ = ["Asia/Shanghai", "Asia/Hong_Kong", "Asia/Taipei", "Asia/Tokyo", "Asia/Singapore", "Europe/London", "Europe/Paris", "America/New_York", "America/Los_Angeles", "Australia/Sydney", "UTC"];
function TimezoneSettings() {
  const { state, run, pushToast } = useWorkbench();
  const s = state && state.settings || {};
  const sAuto = s.timezoneAuto === true || !s.timezone;
  const [autoDraft, setAutoDraft] = import_react12.default.useState(sAuto);
  const [draft, setDraft] = import_react12.default.useState(s.timezone || "Asia/Shanghai");
  const [err, setErr] = import_react12.default.useState("");
  const [busy, setBusy] = import_react12.default.useState(false);
  import_react12.default.useEffect(() => {
    setAutoDraft(sAuto);
    setDraft(s.timezone || "Asia/Shanghai");
    setErr("");
  }, [sAuto, s.timezone]);
  const localTz = (() => {
    try {
      return Intl.DateTimeFormat().resolvedOptions().timeZone || "系统时区";
    } catch {
      return "系统时区";
    }
  })();
  const toggleAuto = async (v) => {
    if (v) {
      if (busy)
        return;
      setBusy(true);
      const r = await run(() => api.saveSettings({ timezoneAuto: true }), { successMsg: "已切换为跟随系统时区" });
      setBusy(false);
      if (r.ok) {
        setAutoDraft(true);
        setErr("");
        setDraft(localTz === "系统时区" ? "Asia/Shanghai" : localTz);
      }
    } else {
      setAutoDraft(false);
      setErr("");
      if (!draft || draft === "")
        setDraft(s.timezone || "Asia/Shanghai");
    }
  };
  const saveTz = async () => {
    const tz = String(draft || "").trim();
    if (!tz) {
      setErr("请输入 IANA 时区，例如 Asia/Shanghai");
      return;
    }
    if (busy)
      return;
    setBusy(true);
    setErr("");
    const r = await run(() => api.saveSettings({ timezoneAuto: false, timezone: tz }));
    setBusy(false);
    if (r.ok) {
      pushToast("时区已保存", "success");
      setAutoDraft(false);
    } else
      setErr(r.error || "时区保存失败");
  };
  const tzOptions = [...new Set([s.timezone, ...COMMON_TZ].filter(Boolean))];
  return h2("div", { className: "pwb-q-settings", "data-pwb": "settings-timezone" }, h2(SettingsRow, { label: "跟随系统时区", hint: `当前：${sAuto ? "跟随系统" : s.timezone || "未设置"}（系统时区 ${localTz}）。时区用于计算「每日一言」的自然日切换、展示历史与记录日期。` }, h2("label", { className: "pwb-q-checkrow" }, h2(Checkbox, { checked: autoDraft, onChange: toggleAuto, "data-pwb": "tz-auto" }), h2("span", { className: "pwb-q-checktext" }, autoDraft ? "跟随系统" : "手动指定时区"))), autoDraft ? h2("div", { className: "pwb-q-tiny" }, "跟随系统时，日期按本机当前时区计算；若系统时区变化，自然日也会随之变化。") : h2("div", { className: "pwb-q-tzmanual" }, h2("div", { className: "pwb-q-tiny", style: { marginBottom: 6 } }, "关闭「跟随系统」后，先在这里编辑草稿，点「保存时区」才会生效；无效的 IANA 时区会由服务端返回错误提示。"), h2("div", { className: "pwb-q-row", style: { gap: 8 } }, h2(Select, {
    value: tzOptions.includes(draft) ? draft : "",
    "aria-label": "常用时区",
    "data-pwb": "tz-preset",
    onChange: (e) => {
      if (e.target.value)
        setDraft(e.target.value);
    },
    options: [{ value: "", label: "选择常用时区…" }, ...tzOptions.map((t) => ({ value: t, label: t }))]
  }), h2("input", { value: draft, onChange: (e) => {
    setDraft(e.target.value);
    setErr("");
  }, placeholder: "IANA 时区，如 Asia/Shanghai", "aria-label": "IANA 时区", "data-pwb": "tz-input", style: { width: 220 } }), h2(Button, { variant: "primary", icon: "check", "data-pwb": "tz-save", onClick: saveTz, disabled: busy }, busy ? "保存中…" : "保存时区")), h2("div", { className: "pwb-q-tiny", style: { marginTop: 6 } }, "例如 Asia/Shanghai、Asia/Tokyo、Europe/London、America/New_York、UTC。")), err ? h2("div", { className: "pwb-form-error", style: { marginTop: 8 }, "data-pwb": "tz-error" }, err) : null, h2("div", { className: "pwb-q-tiny", style: { marginTop: 8 } }, "说明：修改时区后，「今天」的日期、每日一言自然日、展示历史与记录日期都会按新时区计算；已保存的感悟与历史不会被改写或删除。"));
}

// src/client/pages/phase3.jsx
function Phase3Page({ mode, params, navigate }) {
  if (mode === "library")
    return import_react13.default.createElement(LibraryView, { initialTab: params?.tab, navigate });
  if (mode === "lab")
    return import_react13.default.createElement(LabView);
  if (mode === "decisions")
    return import_react13.default.createElement(DecisionsView);
  return import_react13.default.createElement(IncubatorView);
}
function LibraryView({ initialTab, navigate }) {
  const [tab, setTab] = import_react13.default.useState(() => initialTab || localStorage.getItem("pwb.libraryTab") || "library");
  import_react13.default.useEffect(() => {
    if (initialTab) {
      setTab(initialTab);
      localStorage.setItem("pwb.libraryTab", initialTab);
    }
  }, [initialTab]);
  const switchTab = (k) => {
    setTab(k);
    localStorage.setItem("pwb.libraryTab", k);
  };
  return import_react13.default.createElement("div", { className: "pwb-section" }, import_react13.default.createElement("h1", { className: "pwb-h1" }, "个人资料库与写作风格"), import_react13.default.createElement("p", { className: "pwb-sub" }, "本地资料、每日一言、个人感悟与写作风格档案；私人日记默认不发给外部模型，引用区分本人记录、外部材料与 AI 推断。"), import_react13.default.createElement("div", { className: "pwb-row", style: { gap: 6, marginBottom: 12 } }, import_react13.default.createElement(Button, { size: "sm", variant: tab === "library" ? "primary" : "ghost", onClick: () => switchTab("library"), "aria-pressed": tab === "library" }, "资料库"), import_react13.default.createElement(Button, { size: "sm", variant: tab === "styles" ? "primary" : "ghost", onClick: () => switchTab("styles"), "aria-pressed": tab === "styles" }, "风格档案"), import_react13.default.createElement(Button, { size: "sm", variant: tab === "quotes" ? "primary" : "ghost", onClick: () => switchTab("quotes"), "aria-pressed": tab === "quotes", "data-pwb": "library-tab-quotes" }, "每日一言"), import_react13.default.createElement(Button, { size: "sm", variant: tab === "reflections" ? "primary" : "ghost", onClick: () => switchTab("reflections"), "aria-pressed": tab === "reflections", "data-pwb": "library-tab-reflections" }, "我的感悟")), tab === "library" ? import_react13.default.createElement(LibraryList2) : tab === "styles" ? import_react13.default.createElement(StyleList) : tab === "quotes" ? import_react13.default.createElement(QuotesLibrary, { navigate }) : import_react13.default.createElement(ReflectionsLibrary, { navigate }));
}
function LibraryList2() {
  const { state, run } = useWorkbench();
  const [editing, setEditing] = import_react13.default.useState(null);
  const [importing, setImporting] = import_react13.default.useState(false);
  const items = state?.libraryItems || [];
  return import_react13.default.createElement("div", null, import_react13.default.createElement("div", { className: "pwb-row", style: { gap: 8, marginBottom: 12 } }, import_react13.default.createElement(Button, { size: "sm", icon: "upload", onClick: () => setImporting(true) }, "导入 Markdown"), import_react13.default.createElement(Button, { size: "sm", icon: "plus", onClick: () => setEditing({ title: "", content: "" }) }, "新建资料")), items.length === 0 ? import_react13.default.createElement(Empty, { hint: "导入本地 Markdown、文章或读书笔记。" }) : import_react13.default.createElement("div", { className: "pwb-grid cols-2" }, items.map((l) => import_react13.default.createElement("div", { key: l.id, className: "pwb-card" }, import_react13.default.createElement("div", { className: "pwb-row", style: { justifyContent: "space-between" } }, import_react13.default.createElement("div", { style: { fontWeight: 600, fontSize: 15 } }, l.title || "（无标题）"), import_react13.default.createElement(Tag, { tone: l.authScope === "private" ? "apricot" : "green" }, l.authScope === "private" ? "私人" : "可引用")), import_react13.default.createElement("div", { style: { fontSize: 13, color: "var(--pwb-muted)", margin: "6px 0", whiteSpace: "pre-wrap" } }, (l.content || "").slice(0, 160)), import_react13.default.createElement("div", { className: "pwb-row", style: { gap: 4 } }, l.source !== "local" ? import_react13.default.createElement(Tag, { tone: "blue" }, l.source) : null, import_react13.default.createElement(Button, { size: "sm", variant: "ghost", onClick: () => setEditing(l) }, "编辑"))))), editing ? import_react13.default.createElement(LibraryModal, { item: editing, onClose: () => setEditing(null), onSave: async (body, id) => {
    if (id)
      await run(() => api.update("libraryItems", id, body));
    else
      await run(() => api.create("libraryItems", body));
    setEditing(null);
  } }) : null, importing ? import_react13.default.createElement(ImportModal, { onClose: () => setImporting(false), onImport: async (title, content, source) => {
    await run(() => api.create("libraryItems", { title, content, source }), { successMsg: "已导入" });
    setImporting(false);
  } }) : null);
}
function LibraryModal({ item, onSave, onClose }) {
  const [l, setL] = import_react13.default.useState(() => ({ title: item.title || "", content: item.content || "", authScope: item.authScope || "private", tags: (item.tags || []).join(",") }));
  return import_react13.default.createElement(Modal, { title: item.id ? "编辑资料" : "新建资料", onClose, footer: [import_react13.default.createElement(Button, { key: "c", variant: "ghost", onClick: onClose }, "取消"), import_react13.default.createElement(Button, { key: "o", variant: "primary", onClick: () => onSave({ ...l, tags: l.tags ? l.tags.split(/[,，]/).map((s) => s.trim()).filter(Boolean) : [] }, item.id) }, "保存")] }, import_react13.default.createElement(Field, { label: "标题" }, import_react13.default.createElement(Input, { autoFocus: true, value: l.title, onChange: (e) => setL({ ...l, title: e.target.value }), style: { width: "100%" } })), import_react13.default.createElement(Field, { label: "授权范围" }, import_react13.default.createElement(Select, { value: l.authScope, onChange: (e) => setL({ ...l, authScope: e.target.value }), options: [["private", "私人（默认不发给外部模型）"], ["public", "可引用"]].map(([v, label]) => ({ value: v, label })) })), import_react13.default.createElement(Field, { label: "内容" }, import_react13.default.createElement(Textarea, { rows: 8, value: l.content, onChange: (e) => setL({ ...l, content: e.target.value }) })));
}
function ImportModal({ onImport, onClose }) {
  const [title, setTitle] = import_react13.default.useState("");
  const [content, setContent] = import_react13.default.useState("");
  const [source, setSource] = import_react13.default.useState("local");
  return import_react13.default.createElement(Modal, { title: "导入 Markdown / 笔记", onClose, footer: [import_react13.default.createElement(Button, { key: "c", variant: "ghost", onClick: onClose }, "取消"), import_react13.default.createElement(Button, { key: "o", variant: "primary", onClick: () => onImport(title || content.slice(0, 30) || "未命名", content, source) }, "导入")] }, import_react13.default.createElement(Field, { label: "标题" }, import_react13.default.createElement(Input, { autoFocus: true, value: title, onChange: (e) => setTitle(e.target.value), style: { width: "100%" } })), import_react13.default.createElement(Field, { label: "来源" }, import_react13.default.createElement(Select, { value: source, onChange: (e) => setSource(e.target.value), options: [["local", "本地"], ["manual", "手动粘贴"], ["browser", "浏览器收藏"]].map(([v, l]) => ({ value: v, label: l })) })), import_react13.default.createElement(Field, { label: "Markdown 内容" }, import_react13.default.createElement(Textarea, { rows: 10, value: content, onChange: (e) => setContent(e.target.value), placeholder: "粘贴 Markdown 正文…" })));
}
function StyleList() {
  const { state, run } = useWorkbench();
  const [editing, setEditing] = import_react13.default.useState(null);
  const styles = state?.styles || [];
  return import_react13.default.createElement("div", null, import_react13.default.createElement(Button, { size: "sm", icon: "plus", onClick: () => setEditing({ name: "", description: "", samples: [] }), style: { marginBottom: 12 } }, "新建风格档案"), styles.length === 0 ? import_react13.default.createElement(Empty, { hint: "从你指定的样本提取词汇、句式、结构与节奏。" }) : import_react13.default.createElement("div", { className: "pwb-grid cols-2" }, styles.map((s) => import_react13.default.createElement("div", { key: s.id, className: "pwb-card" }, import_react13.default.createElement("div", { className: "pwb-row", style: { justifyContent: "space-between" } }, import_react13.default.createElement("div", { style: { fontWeight: 600, fontSize: 15 } }, s.name), import_react13.default.createElement(Tag, { tone: s.status === "confirmed" ? "green" : "gray" }, s.status === "confirmed" ? "已确认" : "草稿")), import_react13.default.createElement("div", { style: { fontSize: 13, color: "var(--pwb-muted)", margin: "6px 0" } }, s.description), import_react13.default.createElement(Button, { size: "sm", variant: "ghost", onClick: () => setEditing(s) }, "编辑")))), editing ? import_react13.default.createElement(StyleModal, { style: editing, onClose: () => setEditing(null), onSave: async (body, id) => {
    if (id)
      await run(() => api.update("styles", id, body));
    else
      await run(() => api.create("styles", body));
    setEditing(null);
  } }) : null);
}
function StyleModal({ style, onSave, onClose }) {
  const [s, setS] = import_react13.default.useState(() => ({ name: style.name || "", description: style.description || "", samples: (style.samples || []).join(`
`), vocabulary: (style.profile?.vocabulary || []).join(","), sentence: style.profile?.sentence || "", voice: style.profile?.voice || "", banned: (style.profile?.banned || []).join(",") }));
  return import_react13.default.createElement(Modal, { title: style.id ? "编辑风格" : "新建风格", onClose, width: 620, footer: [import_react13.default.createElement(Button, { key: "c", variant: "ghost", onClick: onClose }, "取消"), import_react13.default.createElement(Button, { key: "o", variant: "primary", onClick: () => onSave({ name: s.name, description: s.description, samples: s.samples.split(`
`).filter(Boolean), profile: { vocabulary: s.vocabulary ? s.vocabulary.split(/[,，]/).map((x) => x.trim()).filter(Boolean) : [], sentence: s.sentence, voice: s.voice, banned: s.banned ? s.banned.split(/[,，]/).map((x) => x.trim()).filter(Boolean) : [] } }, style.id) }, "保存")] }, import_react13.default.createElement(Field, { label: "名称" }, import_react13.default.createElement(Input, { autoFocus: true, value: s.name, onChange: (e) => setS({ ...s, name: e.target.value }), style: { width: "100%" } })), import_react13.default.createElement(Field, { label: "描述" }, import_react13.default.createElement(Input, { value: s.description, onChange: (e) => setS({ ...s, description: e.target.value }) })), import_react13.default.createElement(Field, { label: "样本（每行一段）" }, import_react13.default.createElement(Textarea, { rows: 4, value: s.samples, onChange: (e) => setS({ ...s, samples: e.target.value }) })), import_react13.default.createElement(Field, { label: "常用词汇（逗号分隔）" }, import_react13.default.createElement(Input, { value: s.vocabulary, onChange: (e) => setS({ ...s, vocabulary: e.target.value }) })), import_react13.default.createElement(Field, { label: "句式" }, import_react13.default.createElement(Input, { value: s.sentence, onChange: (e) => setS({ ...s, sentence: e.target.value }) })), import_react13.default.createElement(Field, { label: "禁用表达（逗号分隔）" }, import_react13.default.createElement(Input, { value: s.banned, onChange: (e) => setS({ ...s, banned: e.target.value }) })));
}
function LabView() {
  const { state, run } = useWorkbench();
  const [editing, setEditing] = import_react13.default.useState(null);
  const labs = state?.labs || [];
  const plan = async (lab) => {
    const days = ["验证问题与假设", "寻找 5 位目标用户访谈", "搭建最小可用版本/落地页", "获取第一批反馈", "分析反馈并修正", "做一次小规模推广", "复盘并决定继续或放弃"];
    if (!confirm("将创建 7 天的验证任务（可复用目标与日程），确认？"))
      return;
    for (let i = 0;i < 7; i++)
      await run(() => api.create("tasks", { title: `【${lab.title}】第 ${i + 1} 天：${days[i]}`, due: addDaysStr(i + 1) }));
  };
  return import_react13.default.createElement("div", { className: "pwb-section" }, import_react13.default.createElement("h1", { className: "pwb-h1" }, "项目实验室"), import_react13.default.createElement("p", { className: "pwb-sub" }, "记录产品或副业想法、假设与验证；到期对照成功标准记录结果与下一步。"), import_react13.default.createElement(Button, { size: "sm", icon: "plus", onClick: () => setEditing({ title: "", status: "idea" }), style: { marginBottom: 12 } }, "新建实验"), labs.length === 0 ? import_react13.default.createElement(Empty, { hint: "记下一个产品或副业想法。" }) : import_react13.default.createElement("div", { className: "pwb-grid cols-2" }, labs.map((l) => import_react13.default.createElement("div", { key: l.id, className: "pwb-card" }, import_react13.default.createElement("div", { className: "pwb-row", style: { justifyContent: "space-between" } }, import_react13.default.createElement("div", { style: { fontWeight: 600, fontSize: 15 } }, l.title), import_react13.default.createElement(Tag, { tone: l.status === "ended" ? "gray" : l.status === "running" ? "green" : "blue" }, statusLabel(l.status))), import_react13.default.createElement("div", { style: { fontSize: 13, color: "var(--pwb-muted)", margin: "6px 0" } }, l.idea), import_react13.default.createElement("div", { className: "pwb-row", style: { gap: 4 } }, import_react13.default.createElement(Button, { size: "sm", variant: "ghost", onClick: () => setEditing(l) }, "编辑"), import_react13.default.createElement(Button, { size: "sm", variant: "ghost", icon: "spark", onClick: () => plan(l) }, "生成 7 天计划"))))), editing ? import_react13.default.createElement(LabModal, { lab: editing, onClose: () => setEditing(null), onSave: async (body, id) => {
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
  const [l, setL] = import_react13.default.useState(() => ({ title: lab.title || "", idea: lab.idea || "", targetUser: lab.targetUser || "", painPoint: lab.painPoint || "", businessModel: lab.businessModel || "", keyAssumptions: (lab.keyAssumptions || []).join(`
`), successCriteria: lab.successCriteria || "", budget: lab.budget ?? "", actualCost: lab.actualCost ?? "", revenue: lab.revenue ?? "", status: lab.status || "idea", reason: lab.reason || "" }));
  return import_react13.default.createElement(Modal, { title: lab.id ? "编辑实验" : "新建实验", onClose, width: 640, footer: [import_react13.default.createElement(Button, { key: "c", variant: "ghost", onClick: onClose }, "取消"), import_react13.default.createElement(Button, { key: "o", variant: "primary", onClick: () => onSave({ ...l, keyAssumptions: l.keyAssumptions.split(`
`).filter(Boolean), budget: l.budget === "" ? null : +l.budget, actualCost: l.actualCost === "" ? null : +l.actualCost, revenue: l.revenue === "" ? null : +l.revenue }, lab.id) }, "保存")] }, import_react13.default.createElement(Field, { label: "标题" }, import_react13.default.createElement(Input, { autoFocus: true, value: l.title, onChange: (e) => setL({ ...l, title: e.target.value }), style: { width: "100%" } })), import_react13.default.createElement(Field, { label: "想法" }, import_react13.default.createElement(Textarea, { rows: 2, value: l.idea, onChange: (e) => setL({ ...l, idea: e.target.value }) })), import_react13.default.createElement("div", { className: "pwb-field-row" }, import_react13.default.createElement(Field, { label: "目标用户" }, import_react13.default.createElement(Input, { value: l.targetUser, onChange: (e) => setL({ ...l, targetUser: e.target.value }) })), import_react13.default.createElement(Field, { label: "商业模式" }, import_react13.default.createElement(Input, { value: l.businessModel, onChange: (e) => setL({ ...l, businessModel: e.target.value }) }))), import_react13.default.createElement(Field, { label: "关键假设（每行一条）" }, import_react13.default.createElement(Textarea, { rows: 3, value: l.keyAssumptions, onChange: (e) => setL({ ...l, keyAssumptions: e.target.value }) })), import_react13.default.createElement(Field, { label: "成功标准" }, import_react13.default.createElement(Input, { value: l.successCriteria, onChange: (e) => setL({ ...l, successCriteria: e.target.value }) })), import_react13.default.createElement("div", { className: "pwb-field-row" }, import_react13.default.createElement(Field, { label: "预算" }, import_react13.default.createElement(Input, { type: "number", value: l.budget, onChange: (e) => setL({ ...l, budget: e.target.value }) })), import_react13.default.createElement(Field, { label: "实际投入" }, import_react13.default.createElement(Input, { type: "number", value: l.actualCost, onChange: (e) => setL({ ...l, actualCost: e.target.value }) })), import_react13.default.createElement(Field, { label: "收入" }, import_react13.default.createElement(Input, { type: "number", value: l.revenue, onChange: (e) => setL({ ...l, revenue: e.target.value }) })), import_react13.default.createElement(Field, { label: "状态" }, import_react13.default.createElement(Select, { value: l.status, onChange: (e) => setL({ ...l, status: e.target.value }), options: [["idea", "想法"], ["validating", "验证中"], ["running", "进行中"], ["paused", "暂停"], ["ended", "已结束"]].map(([v, label]) => ({ value: v, label })) }))));
}
function DecisionsView() {
  const { state, run } = useWorkbench();
  const [editing, setEditing] = import_react13.default.useState(null);
  const decisions = state?.decisions || [];
  return import_react13.default.createElement("div", { className: "pwb-section" }, import_react13.default.createElement("h1", { className: "pwb-h1" }, "决策记录"), import_react13.default.createElement("p", { className: "pwb-sub" }, "保留当时的判断与后续修订，避免事后改写原始预期。"), import_react13.default.createElement(Button, { size: "sm", icon: "plus", onClick: () => setEditing({ title: "", options: [] }), style: { marginBottom: 12 } }, "新决策"), decisions.length === 0 ? import_react13.default.createElement(Empty, { hint: "记录一个决策及其背景与备选方案。" }) : import_react13.default.createElement("div", { className: "pwb-grid cols-2" }, decisions.map((d) => import_react13.default.createElement("div", { key: d.id, className: "pwb-card" }, import_react13.default.createElement("div", { className: "pwb-row", style: { justifyContent: "space-between" } }, import_react13.default.createElement("div", { style: { fontWeight: 600, fontSize: 15 } }, d.title), d.reviewDate ? import_react13.default.createElement(Tag, { tone: d.reviewDate <= today() ? "apricot" : "blue" }, d.reviewDate <= today() ? "待回顾" : `回顾 ${d.reviewDate}`) : null), import_react13.default.createElement("div", { style: { fontSize: 13, color: "var(--pwb-muted)", margin: "6px 0" } }, d.choice ? `选择：${d.choice}` : (d.background || "").slice(0, 80)), d.result ? import_react13.default.createElement("div", { style: { fontSize: 13, color: "var(--pwb-primary-strong)" } }, `结果：${d.result}`) : null, import_react13.default.createElement(Button, { size: "sm", variant: "ghost", onClick: () => setEditing(d) }, "编辑")))), editing ? import_react13.default.createElement(DecisionModal, { decision: editing, onClose: () => setEditing(null), onSave: async (body, id) => {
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
  const [d, setD] = import_react13.default.useState(() => ({ title: decision.title || "", background: decision.background || "", options: (decision.options || []).map((o) => o.title || o).join(`
`), criteria: decision.criteria || "", choice: decision.choice || "", expectation: decision.expectation || "", risks: decision.risks || "", reviewDate: decision.reviewDate || "", result: decision.result || "", nextSteps: decision.nextSteps || "" }));
  return import_react13.default.createElement(Modal, { title: decision.id ? "编辑决策" : "新决策", onClose, width: 620, footer: [import_react13.default.createElement(Button, { key: "c", variant: "ghost", onClick: onClose }, "取消"), import_react13.default.createElement(Button, { key: "o", variant: "primary", onClick: () => onSave({ ...d, options: d.options.split(`
`).filter(Boolean).map((t) => ({ title: t })), reviewDate: d.reviewDate || null }, decision.id) }, "保存")] }, import_react13.default.createElement(Field, { label: "标题" }, import_react13.default.createElement(Input, { autoFocus: true, value: d.title, onChange: (e) => setD({ ...d, title: e.target.value }), style: { width: "100%" } })), import_react13.default.createElement(Field, { label: "背景" }, import_react13.default.createElement(Textarea, { rows: 2, value: d.background, onChange: (e) => setD({ ...d, background: e.target.value }) })), import_react13.default.createElement(Field, { label: "备选方案（每行一个）" }, import_react13.default.createElement(Textarea, { rows: 3, value: d.options, onChange: (e) => setD({ ...d, options: e.target.value }) })), import_react13.default.createElement("div", { className: "pwb-field-row" }, import_react13.default.createElement(Field, { label: "选择" }, import_react13.default.createElement(Input, { value: d.choice, onChange: (e) => setD({ ...d, choice: e.target.value }) })), import_react13.default.createElement(Field, { label: "回顾日期" }, import_react13.default.createElement(Input, { type: "date", value: d.reviewDate, onChange: (e) => setD({ ...d, reviewDate: e.target.value }) }))), import_react13.default.createElement(Field, { label: "预期" }, import_react13.default.createElement(Input, { value: d.expectation, onChange: (e) => setD({ ...d, expectation: e.target.value }) })), import_react13.default.createElement(Field, { label: "风险" }, import_react13.default.createElement(Input, { value: d.risks, onChange: (e) => setD({ ...d, risks: e.target.value }) })), import_react13.default.createElement(Field, { label: "结果复盘" }, import_react13.default.createElement(Textarea, { rows: 2, value: d.result, onChange: (e) => setD({ ...d, result: e.target.value }) })), import_react13.default.createElement(Field, { label: "下一步" }, import_react13.default.createElement(Input, { value: d.nextSteps, onChange: (e) => setD({ ...d, nextSteps: e.target.value }) })));
}
function IncubatorView() {
  const { state, run, pushToast } = useWorkbench();
  const [editing, setEditing] = import_react13.default.useState(null);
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
  return import_react13.default.createElement("div", { className: "pwb-section" }, import_react13.default.createElement("h1", { className: "pwb-h1" }, "想法孵化器"), import_react13.default.createElement("p", { className: "pwb-sub" }, "暂不执行的灵感转入孵化；新资料出现时推荐相关记录。"), import_react13.default.createElement(Button, { size: "sm", icon: "plus", onClick: () => setEditing({ title: "", content: "" }), style: { marginBottom: 12 } }, "新孵化想法"), incubations.length === 0 ? import_react13.default.createElement(Empty, { hint: "把一个暂不执行的灵感放到这里。" }) : import_react13.default.createElement("div", { className: "pwb-grid cols-2" }, incubations.map((i) => import_react13.default.createElement("div", { key: i.id, className: "pwb-card" }, import_react13.default.createElement("div", { className: "pwb-row", style: { justifyContent: "space-between" } }, import_react13.default.createElement("div", { style: { fontWeight: 600, fontSize: 15 } }, i.title), import_react13.default.createElement(Tag, { tone: i.status === "incubating" ? "purple" : "gray" }, i.status === "incubating" ? "孵化中" : "已转化")), import_react13.default.createElement("div", { style: { fontSize: 13, color: "var(--pwb-muted)", margin: "6px 0" } }, i.content), import_react13.default.createElement("div", { className: "pwb-row", style: { gap: 4, flexWrap: "wrap" } }, i.status === "incubating" ? [["topic", "转选题"], ["task", "转任务"], ["lab", "转实验"]].map(([k, l]) => import_react13.default.createElement(Button, { key: k, size: "sm", variant: "ghost", onClick: () => convert(i, k) }, l)) : null, import_react13.default.createElement(Button, { size: "sm", variant: "ghost", onClick: () => setEditing(i) }, "编辑"))))), editing ? import_react13.default.createElement(IncubationModal, { incubation: editing, onClose: () => setEditing(null), onSave: async (body, id) => {
    if (id)
      await run(() => api.update("incubations", id, body));
    else
      await run(() => api.create("incubations", body));
    setEditing(null);
  } }) : null);
}
function IncubationModal({ incubation, onSave, onClose }) {
  const [i, setI] = import_react13.default.useState(() => ({ title: incubation.title || "", content: incubation.content || "", remindAt: incubation.remindAt || "" }));
  return import_react13.default.createElement(Modal, { title: incubation.id ? "编辑孵化想法" : "新孵化想法", onClose, footer: [import_react13.default.createElement(Button, { key: "c", variant: "ghost", onClick: onClose }, "取消"), import_react13.default.createElement(Button, { key: "o", variant: "primary", onClick: () => onSave({ ...i, remindAt: i.remindAt || null }, incubation.id) }, "保存")] }, import_react13.default.createElement(Field, { label: "标题" }, import_react13.default.createElement(Input, { autoFocus: true, value: i.title, onChange: (e) => setI({ ...i, title: e.target.value }), style: { width: "100%" } })), import_react13.default.createElement(Field, { label: "内容" }, import_react13.default.createElement(Textarea, { rows: 4, value: i.content, onChange: (e) => setI({ ...i, content: e.target.value }) })), import_react13.default.createElement(Field, { label: "稍后提醒" }, import_react13.default.createElement(Input, { type: "date", value: i.remindAt, onChange: (e) => setI({ ...i, remindAt: e.target.value }) })));
}

// src/client/pages/settings.jsx
var import_react14 = __toESM(require("react"), 1);
function SettingsPage({ navigate }) {
  const { state, run, refresh, pushToast } = useWorkbench();
  const s = state?.settings || {};
  const [importData, setImportData] = import_react14.default.useState(null);
  const [backups, setBackups] = import_react14.default.useState([]);
  const [recycle, setRecycle] = import_react14.default.useState(null);
  const [automationEdit, setAutomationEdit] = import_react14.default.useState(null);
  const set = (patch) => run(() => api.saveSettings(patch), { successMsg: "已保存" });
  import_react14.default.useEffect(() => {
    api.backups().then((r) => setBackups(r.items || [])).catch(() => {});
  }, [state]);
  import_react14.default.useEffect(() => {
    try {
      const f = localStorage.getItem("pwb.settingsFocus");
      if (!f)
        return;
      localStorage.removeItem("pwb.settingsFocus");
      setTimeout(() => {
        const el = document.getElementById(f === "dailyQuote" ? "pwb-settings-daily" : f);
        if (el && el.scrollIntoView)
          el.scrollIntoView({ block: "start" });
      }, 100);
    } catch {}
  }, []);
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
  return import_react14.default.createElement("div", { className: "pwb-section" }, import_react14.default.createElement("h1", { className: "pwb-h1" }, "设置"), import_react14.default.createElement("p", { className: "pwb-sub" }, "数据本地优先，可完整备份与恢复；备份不包含凭据。"), import_react14.default.createElement("div", { className: "pwb-card", style: { marginBottom: 12 } }, import_react14.default.createElement("div", { className: "pwb-h2" }, "外观与偏好"), import_react14.default.createElement("div", { className: "pwb-grid cols-2" }, import_react14.default.createElement(SettingRow, { label: "主题" }, import_react14.default.createElement(Select, { value: s.theme || "system", onChange: (e) => set({ theme: e.target.value }), options: [["system", "跟随系统"], ["light", "浅色"], ["dark", "深色"]].map(([v, l]) => ({ value: v, label: l })) })), import_react14.default.createElement(SettingRow, { label: "每周起始日" }, import_react14.default.createElement("span", { "data-pwb": "week-start-fixed", style: { fontSize: 13, color: "var(--pwb-muted)" } }, "周一（月历与周视图固定从周一开始）")), import_react14.default.createElement(SettingRow, { label: "应用内提醒" }, import_react14.default.createElement(Toggle, { checked: s.remindersEnabled !== false, onChange: (v) => set({ remindersEnabled: v }) }))), import_react14.default.createElement("div", { className: "pwb-h3", style: { marginTop: 12 } }, "快捷记录快捷键：Cmd/Ctrl + K（全局，工作台内可用）")), import_react14.default.createElement("div", { className: "pwb-card", style: { marginBottom: 12, scrollMarginTop: 12 }, id: "pwb-settings-daily" }, import_react14.default.createElement("div", { className: "pwb-h2" }, "每日一言"), import_react14.default.createElement("p", { className: "pwb-q-tiny", style: { margin: "-2px 0 8px" } }, "首页日期下方的本地每日一言。默认开启；可在此设置显示开关、主题、署名与来源，也可到个人资料库管理语录、导入导出。"), import_react14.default.createElement(DailyQuoteSettings, { navigate })), import_react14.default.createElement("div", { className: "pwb-card", style: { marginBottom: 12, scrollMarginTop: 12 }, id: "pwb-settings-ai-letter" }, import_react14.default.createElement("div", { className: "pwb-h2" }, "AI 寄语"), import_react14.default.createElement("p", { className: "pwb-q-tiny", style: { margin: "-2px 0 8px" } }, "可选的个性化每日寄语，默认关闭。仅在你明确开启并授权来源后才会调用模型；未授权时不读取、不发送。"), import_react14.default.createElement(AiLetterSettings)), import_react14.default.createElement("div", { className: "pwb-card", style: { marginBottom: 12, scrollMarginTop: 12 }, id: "pwb-settings-timezone" }, import_react14.default.createElement("div", { className: "pwb-h2" }, "时区"), import_react14.default.createElement("p", { className: "pwb-q-tiny", style: { margin: "-2px 0 8px" } }, "影响每日一言的自然日切换、展示历史与记录日期。默认跟随系统。"), import_react14.default.createElement(TimezoneSettings)), import_react14.default.createElement("div", { className: "pwb-card", style: { marginBottom: 12 } }, import_react14.default.createElement("div", { className: "pwb-h2" }, "AI 上下文与授权"), import_react14.default.createElement("div", { className: "pwb-grid cols-2" }, Object.entries({ includeTasks: "任务", includeEvents: "日程", includeGoals: "目标", includeInspirations: "灵感", includeMaterials: "素材", includeArticles: "稿件" }).map(([k, l]) => import_react14.default.createElement(SettingRow, { key: k, label: `允许 AI 引用${l}` }, import_react14.default.createElement(Toggle, { checked: s.aiContext?.[k] !== false, onChange: (v) => set({ aiContext: { ...s.aiContext || {}, [k]: v } }) }))))), import_react14.default.createElement("div", { className: "pwb-card", style: { marginBottom: 12 } }, import_react14.default.createElement("div", { className: "pwb-row", style: { justifyContent: "space-between" } }, import_react14.default.createElement("div", { className: "pwb-h2", style: { margin: 0 } }, "自动化"), import_react14.default.createElement(Button, { size: "sm", icon: "plus", onClick: () => setAutomationEdit({ name: "", trigger: "daily", instruction: "", outputTo: "log" }) }, "新建")), automations.length === 0 ? import_react14.default.createElement(Empty, { hint: "配置晨间建议、晚间总结、每周复盘等（默认关闭，需手动启用）。" }) : automations.map((a) => import_react14.default.createElement("div", { key: a.id, className: "pwb-item", style: { alignItems: "center" } }, import_react14.default.createElement("div", { style: { flex: 1 } }, import_react14.default.createElement("div", { className: "title" }, a.name), import_react14.default.createElement("div", { style: { fontSize: 12, color: "var(--pwb-muted)" } }, `${triggerLabel(a.trigger)} · ${a.outputTo === "log" ? "写入日志" : "写入收集箱"}`)), import_react14.default.createElement(Toggle, { checked: a.enabled, onChange: (v) => run(() => api.update("automations", a.id, { enabled: v })) }), import_react14.default.createElement(Button, { size: "sm", variant: "ghost", icon: "play", onClick: () => run(() => api.runAutomation(a.id), { successMsg: "已运行" }) }), import_react14.default.createElement(Button, { size: "sm", variant: "ghost", icon: "settings", onClick: () => setAutomationEdit(a) })))), import_react14.default.createElement("div", { className: "pwb-card" }, import_react14.default.createElement("div", { className: "pwb-h2" }, "数据管理"), import_react14.default.createElement("div", { className: "pwb-row", style: { gap: 8, marginBottom: 12 } }, import_react14.default.createElement(Button, { icon: "download", onClick: doBackup }, "立即备份"), import_react14.default.createElement(Button, { icon: "upload", onClick: doExport }, "导出 JSON"), import_react14.default.createElement(Button, { icon: "upload", onClick: () => setImportData("{}") }, "导入 JSON"), import_react14.default.createElement(Button, { icon: "trash", variant: "ghost", onClick: async () => {
    await api.recycle();
    setRecycle("refresh");
  } }, "回收站")), backups.length ? import_react14.default.createElement("div", null, import_react14.default.createElement("div", { className: "pwb-h3" }, "备份列表（最多保留 20 份，自动备份随变更生成）"), backups.slice(0, 10).map((b) => import_react14.default.createElement("div", { key: b.name, className: "pwb-item", style: { alignItems: "center" } }, import_react14.default.createElement("div", { style: { flex: 1, fontSize: 13 } }, b.name), import_react14.default.createElement(Button, { size: "sm", variant: "ghost", icon: "back", onClick: () => doRestore(b.name) }, "恢复")))) : null), importData ? import_react14.default.createElement(ImportModal2, { data: importData, onClose: () => setImportData(null), onImport: doImport, setData: setImportData }) : null, recycle ? import_react14.default.createElement(RecycleModal, { onClose: () => setRecycle(null) }) : null, automationEdit ? import_react14.default.createElement(AutomationModal, { automation: automationEdit, onClose: () => setAutomationEdit(null), onSave: async (body, id) => {
    if (id)
      await run(() => api.update("automations", id, body));
    else
      await run(() => api.create("automations", body));
    setAutomationEdit(null);
  } }) : null);
}
function SettingRow({ label, children }) {
  return import_react14.default.createElement("div", { className: "pwb-row", style: { justifyContent: "space-between" } }, import_react14.default.createElement("span", { style: { fontSize: 14 } }, label), children);
}
function triggerLabel(t) {
  return { daily: "每天", weekly: "每周", monthly: "每月", inbox_reminder: "收集箱提醒", goal_deviation: "目标偏离提醒", decision_review: "决策回顾" }[t] || t;
}
function ImportModal2({ data, setData, onImport, onClose }) {
  const [text, setText] = import_react14.default.useState(data);
  return import_react14.default.createElement(Modal, { title: "导入数据", onClose, footer: [import_react14.default.createElement(Button, { key: "c", variant: "ghost", onClick: onClose }, "取消"), import_react14.default.createElement(Button, { key: "o", variant: "primary", onClick: () => {
    try {
      setData(JSON.parse(text));
      onImport();
    } catch {
      alert("JSON 解析失败");
    }
  } }, "预览并导入")] }, import_react14.default.createElement(Textarea, { rows: 12, value: text, onChange: (e) => setText(e.target.value), placeholder: "粘贴导出的 JSON…" }));
}
function RecycleModal({ onClose }) {
  const { state, run, refresh } = useWorkbench();
  const items = state?.recycle || [];
  return import_react14.default.createElement(Modal, { title: "回收站", onClose, footer: [import_react14.default.createElement(Button, { key: "e", variant: "danger", size: "sm", onClick: async () => {
    if (confirm("清空回收站（永久删除）？")) {
      await run(() => api.emptyRecycle());
      refresh();
    }
  } }, "清空")] }, items.length === 0 ? import_react14.default.createElement(Empty, { hint: "回收站是空的。" }) : items.map((r) => import_react14.default.createElement("div", { key: r.recycleId, className: "pwb-item", style: { alignItems: "center" } }, import_react14.default.createElement("div", { style: { flex: 1 } }, import_react14.default.createElement("div", { className: "title" }, r.object?.title || r.object?.text || r.object?.name || "（无标题）"), import_react14.default.createElement(Tag, { tone: "gray" }, kindLabel(r.kind))), import_react14.default.createElement(Button, { size: "sm", variant: "ghost", onClick: () => run(() => api.restoreRecycled(r.recycleId), { successMsg: "已恢复" }) }, "恢复"), import_react14.default.createElement(Button, { size: "sm", variant: "ghost", icon: "trash", onClick: () => {
    if (confirm("永久删除？"))
      run(() => api.purgeRecycled(r.recycleId));
  } }))));
}
function kindLabel(k) {
  return { tasks: "待办", events: "日程", goals: "目标", inspirations: "灵感", topics: "选题", materials: "素材", articles: "稿件", captures: "收集箱", libraryItems: "资料", styles: "风格", labs: "实验", decisions: "决策", incubations: "孵化", platformPosts: "派生稿", commands: "指令" }[k] || k;
}
function AutomationModal({ automation, onSave, onClose }) {
  const [a, setA] = import_react14.default.useState(() => ({ name: automation.name || "", trigger: automation.trigger || "daily", instruction: automation.instruction || "", outputTo: automation.outputTo || "log", scheduleHour: automation.schedule?.hour ?? 8 }));
  return import_react14.default.createElement(Modal, { title: automation.id ? "编辑自动化" : "新建自动化", onClose, footer: [import_react14.default.createElement(Button, { key: "c", variant: "ghost", onClick: onClose }, "取消"), import_react14.default.createElement(Button, { key: "o", variant: "primary", onClick: () => onSave({ name: a.name, trigger: a.trigger, instruction: a.instruction, outputTo: a.outputTo, schedule: { hour: a.scheduleHour } }, automation.id) }, "保存")] }, import_react14.default.createElement(Field, { label: "名称" }, import_react14.default.createElement(Input, { autoFocus: true, value: a.name, onChange: (e) => setA({ ...a, name: e.target.value }), style: { width: "100%" } })), import_react14.default.createElement("div", { className: "pwb-field-row" }, import_react14.default.createElement(Field, { label: "触发" }, import_react14.default.createElement(Select, { value: a.trigger, onChange: (e) => setA({ ...a, trigger: e.target.value }), options: [["daily", "每天"], ["weekly", "每周"], ["monthly", "每月"], ["inbox_reminder", "收集箱提醒"], ["goal_deviation", "目标偏离提醒"], ["decision_review", "决策回顾"]].map(([v, l]) => ({ value: v, label: l })) })), import_react14.default.createElement(Field, { label: "触发时间（小时）" }, import_react14.default.createElement(Input, { type: "number", value: a.scheduleHour, onChange: (e) => setA({ ...a, scheduleHour: +e.target.value }) })), import_react14.default.createElement(Field, { label: "输出位置" }, import_react14.default.createElement(Select, { value: a.outputTo, onChange: (e) => setA({ ...a, outputTo: e.target.value }), options: [["log", "写入日志"], ["capture", "写入收集箱"]].map(([v, l]) => ({ value: v, label: l })) }))), import_react14.default.createElement(Field, { label: "指令说明" }, import_react14.default.createElement(Textarea, { rows: 2, value: a.instruction, onChange: (e) => setA({ ...a, instruction: e.target.value }) })), import_react14.default.createElement("div", { style: { fontSize: 12, color: "var(--pwb-muted)" } }, "自动化只生成本地草稿；批量修改、删除、外发需另行确认。宿主关闭时无法运行，下次启动补跑当前周期。"));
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
  return import_react15.default.createElement(Icon, { name: "dashboard", size });
}
function WorkbenchRoot({ onExit }) {
  return import_react15.default.createElement(import_react15.default.Fragment, null, import_react15.default.createElement("style", null, CSS), import_react15.default.createElement(WorkbenchProvider, null, import_react15.default.createElement(WorkbenchApp, { onExit })));
}
function WorkbenchApp({ onExit }) {
  const { state, loading, aiPanelOpen, setAiPanelOpen } = useWorkbench();
  const [nav, setNav] = import_react15.default.useState(() => localStorage.getItem(LS_KEY) || "today");
  const [pageParams, setPageParams] = import_react15.default.useState(null);
  const [width, setWidth] = import_react15.default.useState(() => window.innerWidth);
  const [navCollapsed, setNavCollapsed] = import_react15.default.useState(() => localStorage.getItem(LS_COLLAPSE) === "1");
  const [drawerOpen, setDrawerOpen] = import_react15.default.useState(false);
  const searchRef = import_react15.default.useRef(null);
  const narrow = width < 900;
  import_react15.default.useEffect(() => {
    const onResize = () => setWidth(window.innerWidth);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);
  const go = import_react15.default.useCallback((id, params) => {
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
  const [dark, setDark] = import_react15.default.useState(false);
  import_react15.default.useEffect(() => {
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const compute = () => setDark(theme === "dark" || theme === "system" && mq.matches);
    compute();
    mq.addEventListener("change", compute);
    return () => mq.removeEventListener("change", compute);
  }, [theme]);
  import_react15.default.useEffect(() => {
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
  const onSearchNavigate = import_react15.default.useCallback((kind, id) => {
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
  const page = import_react15.default.useMemo(() => {
    switch (nav) {
      case "today":
        return import_react15.default.createElement(TodayPage, { navigate: go });
      case "inbox":
        return import_react15.default.createElement(InboxPage, { navigate: go });
      case "calendar":
        return import_react15.default.createElement(CalendarPage, { navigate: go, params: pageParams });
      case "goals":
        return import_react15.default.createElement(GoalsPage);
      case "creation":
        return import_react15.default.createElement(CreationPage, { params: pageParams, navigate: go });
      case "logs":
        return import_react15.default.createElement(Phase2Page, { mode: "logs" });
      case "insights":
        return import_react15.default.createElement(Phase2Page, { mode: "insights" });
      case "contentCalendar":
        return import_react15.default.createElement(Phase2Page, { mode: "contentCalendar" });
      case "commands":
        return import_react15.default.createElement(Phase2Page, { mode: "commands" });
      case "library":
        return import_react15.default.createElement(Phase3Page, { mode: "library", params: pageParams, navigate: go });
      case "lab":
        return import_react15.default.createElement(Phase3Page, { mode: "lab" });
      case "decisions":
        return import_react15.default.createElement(Phase3Page, { mode: "decisions" });
      case "incubator":
        return import_react15.default.createElement(Phase3Page, { mode: "incubator" });
      case "settings":
        return import_react15.default.createElement(SettingsPage, { navigate: go });
      default:
        return import_react15.default.createElement(TodayPage, { navigate: go });
    }
  }, [nav, state, pageParams, go]);
  const navButton = (item) => import_react15.default.createElement("button", {
    key: item.id,
    type: "button",
    className: "pwb-nav-item",
    "data-active": nav === item.id ? "1" : "0",
    "aria-current": nav === item.id ? "page" : undefined,
    title: navCollapsed && !narrow ? item.label : undefined,
    onClick: () => go(item.id)
  }, import_react15.default.createElement(Icon, { name: item.icon, size: 16 }), import_react15.default.createElement("span", { className: "pwb-nav-label" }, item.label));
  const collapsedRail = !narrow && navCollapsed;
  return import_react15.default.createElement("div", { className: "pwb", "data-dark": dark ? "1" : "0" }, import_react15.default.createElement(Topbar, {
    onExit,
    onSearchNavigate,
    searchRef,
    narrow,
    collapsedRail,
    onToggleNav: toggleNav,
    aiPanelOpen,
    setAiPanelOpen
  }), import_react15.default.createElement("div", { className: "pwb-body" }, narrow && drawerOpen ? import_react15.default.createElement("div", { className: "pwb-nav-backdrop", onClick: () => setDrawerOpen(false) }) : null, import_react15.default.createElement("nav", {
    className: "pwb-nav pwb-scroll-thin" + (narrow ? " pwb-nav-drawer" : ""),
    "data-collapsed": collapsedRail ? "1" : "0",
    "data-open": narrow ? drawerOpen ? "1" : "0" : undefined,
    "aria-label": "工作台导航"
  }, import_react15.default.createElement("div", { className: "pwb-nav-scroll pwb-scroll-thin" }, NAV_GROUPS.map((group) => import_react15.default.createElement("div", { key: group.label, className: "pwb-nav-group-wrap" }, import_react15.default.createElement("div", { className: "pwb-nav-group" }, group.label), group.items.map(navButton)))), import_react15.default.createElement("div", { className: "pwb-nav-foot" }, navButton(SETTINGS_ITEM))), import_react15.default.createElement("main", { className: "pwb-main pwb-scroll-thin" }, loading ? import_react15.default.createElement("div", { className: "pwb-empty" }, "加载中…") : page), import_react15.default.createElement(Assistant, { hidden: !aiPanelOpen })));
}
function Topbar({ onExit, onSearchNavigate, searchRef, narrow, collapsedRail, onToggleNav, aiPanelOpen, setAiPanelOpen }) {
  return import_react15.default.createElement("div", { className: "pwb-topbar", "data-window-drag": "" }, import_react15.default.createElement(Button, {
    variant: "ghost",
    size: "sm",
    icon: "menu",
    "aria-label": narrow ? "打开导航" : collapsedRail ? "展开导航" : "折叠导航",
    title: narrow ? undefined : collapsedRail ? "展开导航" : "折叠导航",
    onClick: onToggleNav
  }), import_react15.default.createElement("div", { className: "pwb-logo" }, import_react15.default.createElement("span", { className: "dot" }), "个人工作台"), import_react15.default.createElement(SearchBox, { inputRef: searchRef, onNavigate: onSearchNavigate }), import_react15.default.createElement("div", { className: "pwb-spacer" }), import_react15.default.createElement(Button, { variant: aiPanelOpen ? "primary" : "ghost", size: "sm", icon: "spark", onClick: () => setAiPanelOpen(!aiPanelOpen), "aria-pressed": aiPanelOpen }, "助手"), import_react15.default.createElement(Button, { variant: "ghost", size: "sm", icon: "back", onClick: onExit }, "返回 DSH"));
}
function SearchBox({ inputRef, onNavigate }) {
  const { api } = useWorkbench();
  const [q, setQ] = import_react15.default.useState("");
  const [open, setOpen] = import_react15.default.useState(false);
  const [result, setResult] = import_react15.default.useState(null);
  const [loading, setLoading] = import_react15.default.useState(false);
  const wrapRef = import_react15.default.useRef(null);
  import_react15.default.useEffect(() => {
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
  import_react15.default.useEffect(() => {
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
  return import_react15.default.createElement("div", { className: "pwb-search-wrap", ref: wrapRef }, import_react15.default.createElement("div", { className: "pwb-search", "data-window-drag-exclude": "", onClick: () => {
    setOpen(true);
    inputRef.current?.focus();
  } }, import_react15.default.createElement(Icon, { name: "search", size: 15 }), import_react15.default.createElement("input", {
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
  }), import_react15.default.createElement("span", { className: "pwb-kbd", "aria-hidden": "true" }, "⌘K")), open && q.trim().length >= 1 ? import_react15.default.createElement("div", { className: "pwb-search-pop", "data-window-drag-exclude": "" }, q.trim().length < 2 ? import_react15.default.createElement("div", { className: "pwb-search-hint" }, "输入至少两个字开始搜索") : loading && !result ? import_react15.default.createElement("div", { className: "pwb-search-hint" }, "搜索中…") : result && result.groups && result.groups.length ? result.groups.map((g) => import_react15.default.createElement("div", { key: g.kind, className: "pwb-search-group" }, import_react15.default.createElement("div", { className: "pwb-search-kind" }, `${kindLabel2(g.kind)} · ${g.count}`), g.items.slice(0, 6).map((it) => import_react15.default.createElement("button", { key: it.id, type: "button", className: "pwb-search-item", onClick: () => pick(it) }, import_react15.default.createElement("div", { className: "pwb-search-item-title" }, it.title || "（无标题）"), it.excerpt ? import_react15.default.createElement("div", { className: "pwb-search-item-sub" }, it.excerpt) : null)))) : import_react15.default.createElement("div", { className: "pwb-search-hint" }, result ? "没有匹配结果" : "搜索中…")) : null);
}
function kindLabel2(k) {
  return { task: "待办", event: "日程", goal: "目标", inspiration: "灵感", topic: "选题", material: "素材", article: "稿件", capture: "收集箱", log: "日志", platformPost: "派生稿", command: "指令", lab: "实验", decision: "决策", incubation: "孵化", library: "资料", style: "风格", aiRun: "AI 记录" }[k] || k;
}

// src/client/index.jsx
var inject = ["slots", "layout"];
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
    const isActive = import_react16.default.useSyncExternalStore(subscribe, getSnapshot);
    if (!isActive)
      return null;
    return import_react_dom.createPortal(import_react16.default.createElement(WorkbenchRoot, { onExit: exit }), document.body);
  }));
}

return module.exports}})