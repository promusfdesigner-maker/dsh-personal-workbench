// 个人工作台 · 样式（清新现代极简主义，暖白 + 鼠尾草绿，支持浅/深色）
export const CSS = `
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
`
