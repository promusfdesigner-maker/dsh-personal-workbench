// 个人工作台 · 样式（清新现代极简主义，暖白 + 鼠尾草绿，支持浅/深色）
export const CSS = `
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
`
