import {
  App,
  applyDocumentTheme,
  applyHostStyleVariables
} from "@modelcontextprotocol/ext-apps";

function svgIcon(name, size = 13, filled = false) {
  const attrs = `width="${size}" height="${size}" viewBox="0 0 24 24" fill="${filled ? "currentColor" : "none"}" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block;flex-shrink:0;vertical-align:middle" aria-hidden="true"`;
  if (name === "pin") {
    return `<svg ${attrs}><path d="M12 17v5"/><path d="M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z"/></svg>`;
  }
  if (name === "crosshair") {
    return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block;flex-shrink:0;vertical-align:middle" aria-hidden="true"><circle cx="12" cy="12" r="7"/><line x1="12" y1="2" x2="12" y2="5"/><line x1="12" y1="19" x2="12" y2="22"/><line x1="2" y1="12" x2="5" y2="12"/><line x1="19" y1="12" x2="22" y2="12"/><circle cx="12" cy="12" r="2" fill="currentColor" stroke="none"/></svg>`;
  }
  if (name === "refresh") {
    return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block;flex-shrink:0;vertical-align:middle" aria-hidden="true"><path d="M21 12a9 9 0 1 1-2.64-6.36"/><polyline points="21 3 21 9 15 9"/></svg>`;
  }
  if (name === "expand") {
    return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block;flex-shrink:0;vertical-align:middle" aria-hidden="true"><polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" y1="3" x2="14" y2="10"/><line x1="3" y1="21" x2="10" y2="14"/></svg>`;
  }
  if (name === "close") {
    return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block;flex-shrink:0;vertical-align:middle" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`;
  }
  if (name === "check") {
    return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block;flex-shrink:0;vertical-align:middle" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>`;
  }
  if (name === "code") {
    return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block;flex-shrink:0;vertical-align:middle" aria-hidden="true"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>`;
  }
  return "";
}

const QUICK_CHIPS = [
  { id: "palette", label: "配色更高级", prompt: "整体配色调整得更克制高级，增强主次层次对比" },
  { id: "cta", label: "主按钮更突出", prompt: "把核心主操作按钮做得更醒目，强化视觉引导与悬停反馈" },
  { id: "spacing", label: "增加留白", prompt: "加大模块与段落之间的留白呼吸感，排版更舒展" },
  { id: "type", label: "强化字号层级", prompt: "拉大主标题与正文的字号和字重反差，让重点一目了然" },
  { id: "radius", label: "圆角更柔和", prompt: "卡片和按钮使用更柔和的圆角与细腻边框阴影" },
  { id: "dark", label: "切换暗色质感", prompt: "调整为高级暗色主题，背景深邃、文字对比清晰" },
  { id: "light", label: "切换浅色通透", prompt: "调整为通透明亮的浅色主题，整体干净轻盈" },
  { id: "motion", label: "增加微交互", prompt: "为按钮、卡片和入场增加克制顺滑的过渡微动效" }
];

const RETRY_DIRS = [
  { id: "bold", title: "更大胆前卫", desc: "强对比撞色、打破常规网格、超大标题", prompt: "整体方向改为【更大胆前卫】：强化色彩与排版反差、打破常规布局、更有视觉冲击力与记忆点。" },
  { id: "minimal", title: "更极简克制", desc: "大面积留白、瑞士排版、去掉多余装饰", prompt: "整体方向改为【更极简克制】：大幅增加留白、精简视觉元素、采用干净利落的排版与克制配色。" },
  { id: "editorial", title: "更精致高级", desc: "杂志编辑感、细腻材质光影、优雅比例", prompt: "整体方向改为【更精致高级】：营造杂志编辑感与轻奢质感、细腻的细线/材质/光影层次与优雅字体搭配。" },
  { id: "warm", title: "更温暖亲和", desc: "柔和暖色调、圆润卡片、轻松舒适氛围", prompt: "整体方向改为【更温暖亲和】：使用温暖自然的色调、圆润友好的组件形态与舒适的阅读体验。" },
  { id: "dark-tech", title: "深色科技感", desc: "暗黑底色、玻璃拟态、精致微光点缀", prompt: "整体方向改为【深色科技感】：采用深邃暗黑主题、微光边界、玻璃拟态层次与高质感现代无衬线排版。" },
  { id: "playful", title: "活泼年轻感", desc: "明快节奏、灵动卡片层次、现代活力", prompt: "整体方向改为【活泼年轻感】：色彩更明快有活力、卡片层次更灵动、交互细节更轻快有趣。" }
];

const state = {
  brief: "",
  variants: [],
  activeIdx: 0,
  mode: "carousel", // "carousel" | "detail"
  device: "desktop", // "desktop" | "tablet" | "mobile"
  pickMode: false,
  viewSource: false,
  retryOpen: false,
  annotations: [],
  selectedChips: new Set(),
  pinnedKeys: new Set(),
  extra: "",
  toast: "",
  canMessage: true,
  canContext: true,
  hasToolEvent: false,
  invalid: false
};

const app = new App({ name: "design-preview", version: "1.0.0" }, {});

function showToast(msg) {
  state.toast = msg;
  render();
  window.clearTimeout(showToast._t);
  showToast._t = window.setTimeout(() => {
    state.toast = "";
    render();
  }, 2400);
}

// Safely parse self-contained HTML into Shadow DOM (works under strict MCP App CSP with zero iframe blocking)
function scopeCss(cssText) {
  return String(cssText || "")
    .replace(/@import\b[^;]+;?/gi, "")
    .replace(/(^|[},\s])(html|body|:root)(?=[\s,{:.#\[>~+]|$)/gi, "$1.dp-doc-body");
}

function mountShadowPreview(hostEl, rawHtml, options = {}) {
  const shadow = hostEl.shadowRoot || hostEl.attachShadow({ mode: "open" });
  const key = (options.interactive ? "1:" : "0:") + rawHtml.length + ":" + rawHtml.slice(0, 64);
  if (hostEl.dataset.renderedKey === key && !options.force) return;
  hostEl.dataset.renderedKey = key;

  const doc = new DOMParser().parseFromString(rawHtml, "text/html");
  for (const bad of doc.querySelectorAll("script, iframe, object, embed, base, link[rel='stylesheet'], meta[http-equiv='refresh' i]")) {
    bad.remove();
  }
  const styles = Array.from(doc.querySelectorAll("style"))
    .map((s) => scopeCss(s.textContent || ""))
    .join("\n");

  const bodyAttrs = doc.body?.getAttribute("style") || "";
  const bodyClass = doc.body?.getAttribute("class") || "";
  const bodyInner = doc.body ? doc.body.innerHTML : rawHtml;

  shadow.innerHTML = "";
  const baseStyle = document.createElement("style");
  baseStyle.textContent = `
    :host { display: block; width: 100%; height: 100%; box-sizing: border-box; }
    .dp-doc-body {
      box-sizing: border-box;
      width: 100%;
      min-height: 100%;
      margin: 0;
      background: #ffffff;
      color: #111827;
      font-family: system-ui, -apple-system, "Segoe UI", sans-serif;
      position: relative;
      overflow-x: hidden;
    }
    ${options.interactive ? `
      .dp-doc-body { cursor: inherit; }
      .dp-pick-box {
        position: fixed; pointer-events: none; z-index: 99999;
        border: 2px solid #5b8cff; background: rgba(91,140,255,0.16);
        border-radius: 6px; box-shadow: 0 0 0 1px rgba(255,255,255,0.65) inset;
        display: none;
      }
      .dp-pick-tag {
        position: fixed; pointer-events: none; z-index: 100000;
        background: #141925; color: #f5f7ff; border: 1px solid rgba(91,140,255,0.55);
        font: 600 11px/1.2 system-ui, sans-serif; padding: 4px 8px; border-radius: 6px;
        white-space: nowrap; max-width: 240px; overflow: hidden; text-overflow: ellipsis;
        display: none;
      }
    ` : `
      .dp-doc-body { overflow: hidden !important; pointer-events: none !important; user-select: none !important; }
    `}
    ${styles}
  `;
  shadow.appendChild(baseStyle);

  const wrapper = document.createElement("div");
  wrapper.className = ("dp-doc-body " + bodyClass).trim();
  if (bodyAttrs) wrapper.setAttribute("style", bodyAttrs);
  wrapper.innerHTML = bodyInner;
  shadow.appendChild(wrapper);

  if (options.interactive) {
    const box = document.createElement("div");
    box.className = "dp-pick-box";
    const tag = document.createElement("div");
    tag.className = "dp-pick-tag";
    shadow.appendChild(box);
    shadow.appendChild(tag);

    const roleLabel = (el) => {
      const t = (el.tagName || "").toLowerCase();
      if (t === "button" || (t === "a" && /btn|button/i.test(el.className || ""))) return "按钮";
      if (t === "a") return "链接";
      if (/^h[1-6]$/.test(t)) return "标题";
      if (t === "img" || t === "svg") return "图像";
      if (t === "input" || t === "textarea" || t === "select") return "输入框";
      if (t === "nav" || t === "header") return "导航栏";
      if (t === "footer") return "页脚";
      if (t === "p" || t === "span") return "文案";
      return "区块";
    };
    const selectorOf = (el) => {
      if (!el || el.nodeType !== 1) return "";
      if (el.id) return "#" + el.id;
      let s = el.tagName.toLowerCase();
      if (el.classList?.length) {
        const cls = Array.from(el.classList).filter((c) => c !== "dp-doc-body").slice(0, 2).join(".");
        if (cls) s += "." + cls;
      }
      return s;
    };
    const textOf = (el) => String(el.innerText || el.getAttribute("aria-label") || el.getAttribute("placeholder") || "").replace(/\s+/g, " ").trim().slice(0, 28);
    const hide = () => { box.style.display = "none"; tag.style.display = "none"; };

    wrapper.addEventListener("mousemove", (e) => {
      if (!state.pickMode) { hide(); return; }
      const target = e.composedPath().find((n) => n instanceof Element && n !== wrapper && n !== box && n !== tag && wrapper.contains(n));
      if (!target) { hide(); return; }
      const r = target.getBoundingClientRect();
      box.style.display = "block";
      box.style.left = r.left + "px";
      box.style.top = r.top + "px";
      box.style.width = Math.max(4, r.width) + "px";
      box.style.height = Math.max(4, r.height) + "px";
      const txt = textOf(target);
      tag.textContent = roleLabel(target) + (txt ? " · " + txt : "") + " (" + selectorOf(target) + ")";
      tag.style.display = "block";
      tag.style.left = Math.max(6, Math.min(window.innerWidth - 220, r.left)) + "px";
      tag.style.top = Math.max(6, r.top >= 30 ? r.top - 28 : r.bottom + 6) + "px";
    });

    wrapper.addEventListener("mouseleave", hide);

    wrapper.addEventListener("click", (e) => {
      if (!state.pickMode) return;
      const target = e.composedPath().find((n) => n instanceof Element && n !== wrapper && n !== box && n !== tag && wrapper.contains(n));
      if (!target) return;
      e.preventDefault();
      e.stopPropagation();
      const label = roleLabel(target) + (textOf(target) ? "「" + textOf(target) + "」" : "");
      state.annotations.push({
        id: "a-" + Date.now() + "-" + Math.random().toString(36).slice(2, 6),
        label,
        selector: selectorOf(target),
        note: ""
      });
      render();
      const inputs = document.querySelectorAll(".dp-anno-input");
      inputs[inputs.length - 1]?.focus();
    }, true);
  }
}

function positionFor(idx, activeIdx, count) {
  if (count <= 1) return "single";
  if (idx === activeIdx) return "center";
  if (count === 2) return idx > activeIdx ? "right" : "left";
  const prev = (activeIdx - 1 + count) % count;
  const next = (activeIdx + 1) % count;
  if (idx === prev) return "left";
  if (idx === next) return "right";
  return "hidden";
}

function composeApplyPrompt() {
  const active = state.variants[state.activeIdx] || state.variants[0];
  const lines = [
    `请基于刚才的「${active.title}」预览方案实施到项目里。保留该方案的整体设计与交互，下列补充要求与批注优先：`
  ];
  const validAnnos = state.annotations.filter((a) => a.note.trim());
  if (validAnnos.length > 0) {
    lines.push("\n【页面元素局部批注】");
    validAnnos.forEach((a, i) => {
      lines.push(`${i + 1}. 针对 ${a.label}${a.selector ? " (" + a.selector + ")" : ""}：${a.note.trim()}`);
    });
  }
  const chipPrompts = QUICK_CHIPS.filter((c) => state.selectedChips.has(c.id)).map((c) => c.prompt);
  if (chipPrompts.length > 0) {
    lines.push("\n【快捷样式调整】");
    chipPrompts.forEach((p) => lines.push("- " + p));
  }
  if (state.extra.trim()) {
    lines.push("\n【补充说明】\n" + state.extra.trim());
  }
  return lines.join("\n");
}

function variantKey(v) {
  return String(v?.title || "") + ":" + String(v?.html || "").length;
}

function getKeptVariants() {
  return state.variants.filter((v) => state.pinnedKeys.has(variantKey(v)));
}

function composeRetryPrompt(directionText) {
  const briefLine = state.brief ? `原需求：${state.brief}\n\n` : "";
  const kept = getKeptVariants();
  const targetTotal = Math.max(3, state.variants.length);
  const regenCount = Math.max(1, targetTotal - kept.length);
  if (kept.length > 0) {
    const keptNames = kept.map((v) => `「${v.title}」`).join("、");
    return `${briefLine}请保留用户已锁定的 ${kept.length} 套方案（${keptNames}）原封不动，仅针对其余 ${regenCount} 套方案推翻重绘。${directionText} 请继续保持设计预览模式，先不改项目文件，直接调用 show_design_previews 把已保留的 ${kept.length} 套原样放回并搭配 ${regenCount} 套与它们风格互补的全新方案（共 ${kept.length + regenCount} 套）展示。`;
  }
  return `${briefLine}上一批设计方案的整体风格不太合适，请全部推翻重来。${directionText} 请继续保持设计预览模式，先不改项目文件，直接调用 show_design_previews 输出 3 套全新差异化方案。`;
}

async function sendToConversation(text, successMsg) {
  try {
    if (state.canMessage) {
      await app.sendMessage({ role: "user", content: [{ type: "text", text }] });
      showToast(successMsg);
      return;
    }
  } catch {
    // fallback to clipboard
  }
  try {
    await navigator.clipboard.writeText(text);
    showToast("已复制到剪贴板，请直接粘贴发送");
  } catch {
    showToast("发送不可用，请检查会话状态");
  }
}

async function attachToNextMessage(text) {
  try {
    if (state.canContext) {
      await app.updateModelContext({ content: [{ type: "text", text }] });
      showToast("已附加到下条消息上下文，可直接补充说明后发送");
      return;
    }
  } catch {
    // fallback
  }
  try {
    await navigator.clipboard.writeText(text);
    showToast("已复制到剪贴板");
  } catch {}
}

function escapeHtml(s) {
  return String(s || "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;" }[c]));
}

function syncSlideScales() {
  document.querySelectorAll(".dp-slide-viewport").forEach((vp) => {
    const inner = vp.querySelector(".dp-scale-inner");
    if (!inner) return;
    const rect = vp.getBoundingClientRect();
    if (rect.width <= 20 || rect.height <= 20) return;
    const vw = 1120;
    const scale = Math.max(0.2, Math.min(1, rect.width / vw));
    const vh = Math.max(560, Math.ceil(rect.height / scale) + 2);
    inner.style.width = vw + "px";
    inner.style.height = vh + "px";
    inner.style.transform = `scale(${scale})`;
  });
}

function renderRetryPopoverHtml() {
  if (!state.retryOpen) return "";
  const keptCount = getKeptVariants().length;
  const regenCount = Math.max(0, Math.max(3, state.variants.length) - keptCount);
  const title = keptCount > 0 ? `已保留 ${keptCount} 套，仅重绘其余 ${regenCount} 套新风格` : "换批风格重来（保留原需求）";
  return `
    <div class="dp-popover" data-popover="1">
      <div class="dp-pop-head">
        <span>${escapeHtml(title)}</span>
        <button type="button" class="dp-icon-close" data-action="close-retry" aria-label="关闭">${svgIcon("close", 13)}</button>
      </div>
      <div class="dp-retry-grid">
        ${RETRY_DIRS.map((d) => `
          <button type="button" class="dp-retry-tile" data-action="retry-dir" data-dir="${d.id}">
            <div class="dp-retry-t">${escapeHtml(d.title)}</div>
            <div class="dp-retry-d">${escapeHtml(d.desc)}</div>
          </button>
        `).join("")}
      </div>
      <div class="dp-retry-custom">
        <input class="dp-input" id="dp-custom-retry" placeholder="或输入自定义风格，如：日式复古杂志风" />
        <button type="button" class="dp-btn dp-btn-primary" data-action="retry-custom">重绘</button>
      </div>
    </div>
  `;
}

function render() {
  const root = document.getElementById("root");
  if (!root) return;

  if (state.invalid) {
    root.innerHTML = `
      <div class="dp-empty" style="padding:10px 14px">
        <div class="dp-empty-desc">本次调用未包含有效预览方案，已跳过重复加载。</div>
      </div>
    `;
    return;
  }

  if (!state.variants.length) {
    root.innerHTML = `
      <div class="dp-empty">
        <div class="dp-empty-title">设计预览画廊已就绪</div>
        <div class="dp-empty-desc">在对话中告诉我你要设计的页面（例如：“进入预览模式，为咖啡店首页出 3 套风格方案”），方案会自动呈现在这里。</div>
      </div>
    `;
    return;
  }

  const count = state.variants.length;
  state.activeIdx = Math.min(state.activeIdx, count - 1);
  const active = state.variants[state.activeIdx];

  if (state.mode === "carousel") {
    root.innerHTML = `
      <div class="dp-wrap">
        <div class="dp-stage">
          ${state.variants.map((v, idx) => {
            const pos = positionFor(idx, state.activeIdx, count);
            const isMain = pos === "center" || pos === "single";
            return `
              <div class="dp-slide is-${pos}" data-action="${isMain ? "open-detail" : "select-slide"}" data-idx="${idx}" title="${isMain ? "点击放大精修与元素批注" : "点击切换到「" + escapeHtml(v.title) + "」"}">
                <div class="dp-slide-viewport">
                  <div class="dp-scale-inner" data-shadow-idx="${idx}"></div>
                  ${!isMain ? `<div class="dp-peek-hint"><span class="dp-peek-pill">${escapeHtml(v.title)}</span></div>` : `
                    <div class="dp-center-hover">
                      <span class="dp-peek-pill">${escapeHtml(v.title)}</span>
                      <div class="dp-hover-btns">
                        <button type="button" class="dp-btn ${state.pinnedKeys.has(variantKey(v)) ? "dp-btn-pinned" : ""}" data-action="toggle-pin" data-idx="${idx}">${svgIcon("pin", 12, state.pinnedKeys.has(variantKey(v)))}<span>${state.pinnedKeys.has(variantKey(v)) ? "已保留" : "保留"}</span></button>
                        <button type="button" class="dp-btn" data-action="open-annotate" data-idx="${idx}">${svgIcon("crosshair", 12)}<span>批注</span></button>
                        <button type="button" class="dp-btn dp-btn-primary" data-action="quick-use" data-idx="${idx}">选用</button>
                      </div>
                    </div>
                  `}
                </div>
              </div>
            `;
          }).join("")}
        </div>
        <div class="dp-dock">
          <div class="dp-pills">
            ${state.variants.map((v, idx) => {
              const pinned = state.pinnedKeys.has(variantKey(v));
              return `<button type="button" class="dp-pill ${idx === state.activeIdx ? "is-active" : ""} ${pinned ? "is-pinned" : ""}" data-action="select-slide" data-idx="${idx}">${pinned ? svgIcon("pin", 11, true) : ""}<span>${escapeHtml(v.title)}</span></button>`;
            }).join("")}
          </div>
          <div class="dp-actions">
            <button type="button" class="dp-btn dp-btn-ghost ${state.pinnedKeys.has(variantKey(active)) ? "dp-btn-pinned" : ""}" data-action="toggle-pin" data-idx="${state.activeIdx}">${svgIcon("pin", 12, state.pinnedKeys.has(variantKey(active)))}<span>${state.pinnedKeys.has(variantKey(active)) ? "已保留" : "保留此方案"}</span></button>
            <button type="button" class="dp-btn dp-btn-ghost" data-action="toggle-retry">${svgIcon("refresh", 12)}<span>${getKeptVariants().length > 0 ? `刷新其余 (${Math.max(0, Math.max(3, state.variants.length) - getKeptVariants().length)})` : "换风格"}</span></button>
            <button type="button" class="dp-btn dp-btn-ghost" data-action="open-detail" data-idx="${state.activeIdx}">${svgIcon("expand", 12)}<span>放大批注</span></button>
          </div>
          ${renderRetryPopoverHtml()}
        </div>
        ${state.toast ? `<div class="dp-toast">${escapeHtml(state.toast)}</div>` : ""}
      </div>
    `;

    root.querySelectorAll("[data-shadow-idx]").forEach((el) => {
      const idx = Number(el.getAttribute("data-shadow-idx"));
      const v = state.variants[idx];
      if (v) mountShadowPreview(el, v.html, { interactive: false });
    });
    window.requestAnimationFrame(syncSlideScales);
    return;
  }

  // Detail & Annotate Mode
  root.innerHTML = `
    <div class="dp-detail">
      <div class="dp-detail-top">
        <div class="dp-seg">
          ${state.variants.map((v, idx) => `
            <button type="button" class="dp-seg-btn ${idx === state.activeIdx ? "is-active" : ""}" data-action="select-detail" data-idx="${idx}">${escapeHtml(v.title)}</button>
          `).join("")}
        </div>
        <div class="dp-actions">
          <div class="dp-seg">
            ${[["desktop", "桌面"], ["tablet", "平板"], ["mobile", "手机"]].map(([id, label]) => `
              <button type="button" class="dp-seg-btn ${state.device === id ? "is-active" : ""}" data-action="set-device" data-device="${id}">${label}</button>
            `).join("")}
          </div>
          <button type="button" class="dp-btn ${state.pickMode ? "dp-btn-primary" : ""}" data-action="toggle-pick">${svgIcon("crosshair", 12)}<span>${state.pickMode ? "批注中（点击元素）" : "点选元素批注"}</span></button>
          <button type="button" class="dp-btn ${state.viewSource ? "dp-btn-accent" : ""}" data-action="toggle-source">${state.viewSource ? "返回预览" : `${svgIcon("code", 12)}<span>源码</span>`}</button>
          <button type="button" class="dp-btn dp-btn-accent" data-action="toggle-retry">${svgIcon("refresh", 12)}<span>换风格</span></button>
          <button type="button" class="dp-btn" data-action="back-carousel">收起</button>
          ${renderRetryPopoverHtml()}
        </div>
      </div>

      <div class="dp-detail-body">
        <div class="dp-canvas">
          ${state.viewSource ? `
            <div class="dp-source-box">
              <div class="dp-browser-bar">
                <span>${escapeHtml(active.title)} · ${Math.max(1, Math.round(active.html.length / 1024))} KB</span>
                <button type="button" class="dp-btn dp-btn-accent" data-action="copy-source">复制源码</button>
              </div>
              <pre class="dp-source-pre">${escapeHtml(active.html)}</pre>
            </div>
          ` : `
            <div class="dp-shell is-${state.device}">
              <div class="dp-browser-bar">
                <div class="dp-dots">
                  <span class="dp-dot" style="background:#ff5f57"></span>
                  <span class="dp-dot" style="background:#febc2e"></span>
                  <span class="dp-dot" style="background:#28c840"></span>
                </div>
                <span class="dp-bar-title">${escapeHtml(active.title)}</span>
                <span>${state.pickMode ? "点选页面元素添加批注" : (state.device === "mobile" ? "390px" : state.device === "tablet" ? "768px" : "自适应")}</span>
              </div>
              <div class="dp-detail-viewport ${state.pickMode ? "is-picking" : ""}" id="dp-detail-shadow"></div>
            </div>
          `}
        </div>

        <aside class="dp-side">
          <div class="dp-side-scroll">
            <div>
              <div class="dp-sec-label">
                <span>元素批注 (${state.annotations.length})</span>
                ${state.annotations.length ? `<button type="button" class="dp-link-btn" data-action="clear-annos">清空</button>` : ""}
              </div>
              ${state.annotations.length === 0 ? `
                <div class="dp-hint-box">${state.pickMode ? "已开启批注模式：直接点击左侧预览页中的按钮、标题或区块即可精准定位批注。" : "点击上方「点选元素批注」，可在预览页上直接点选想修改的元素。"}</div>
              ` : state.annotations.map((a, idx) => `
                <div class="dp-anno-card">
                  <div class="dp-anno-head">
                    <span>#${idx + 1} ${escapeHtml(a.label)}</span>
                    <button type="button" class="dp-icon-close" data-action="del-anno" data-id="${a.id}" aria-label="删除批注">${svgIcon("close", 12)}</button>
                  </div>
                  <input class="dp-input dp-anno-input" data-anno-id="${a.id}" value="${escapeHtml(a.note)}" placeholder="写下修改意见，如：放高一点、改成渐变金" />
                </div>
              `).join("")}
            </div>

            <div>
              <div class="dp-sec-label"><span>快捷样式微调（可多选）</span></div>
              <div class="dp-chips">
                ${QUICK_CHIPS.map((c) => `
                  <button type="button" class="dp-chip ${state.selectedChips.has(c.id) ? "is-selected" : ""}" data-action="toggle-chip" data-chip="${c.id}">
                    ${state.selectedChips.has(c.id) ? svgIcon("check", 11) : "+ "}<span>${escapeHtml(c.label)}</span>
                  </button>
                `).join("")}
              </div>
            </div>

            <div>
              <div class="dp-sec-label"><span>补充要求</span></div>
              <textarea class="dp-textarea" id="dp-extra-input" rows="3" placeholder="补充额外细节，例如：保留墨绿主色调，把预约按钮放高一点…">${escapeHtml(state.extra)}</textarea>
            </div>
          </div>

          <div class="dp-side-foot">
            <button type="button" class="dp-btn dp-btn-primary dp-btn-block" data-action="apply-send">选用「${escapeHtml(active.title)}」并立即实施</button>
            <button type="button" class="dp-btn dp-btn-block" data-action="apply-context">附加到下条消息（继续补充）</button>
          </div>
        </aside>
      </div>
      ${state.toast ? `<div class="dp-toast">${escapeHtml(state.toast)}</div>` : ""}
    </div>
  `;

  if (!state.viewSource) {
    const detailShadow = document.getElementById("dp-detail-shadow");
    if (detailShadow) mountShadowPreview(detailShadow, active.html, { interactive: true, force: true });
  }
}

document.addEventListener("click", async (e) => {
  const btn = e.target.closest("[data-action]");
  if (!btn) {
    if (state.retryOpen && !e.target.closest("[data-popover]")) {
      state.retryOpen = false;
      render();
    }
    return;
  }
  const action = btn.getAttribute("data-action");
  const idx = Number(btn.getAttribute("data-idx") || "0");

  if (action === "select-slide") {
    state.activeIdx = idx;
    state.retryOpen = false;
    render();
  } else if (action === "open-detail") {
    state.activeIdx = idx;
    state.mode = "detail";
    state.pickMode = false;
    state.viewSource = false;
    state.retryOpen = false;
    render();
  } else if (action === "open-annotate") {
    e.stopPropagation();
    state.activeIdx = idx;
    state.mode = "detail";
    state.pickMode = true;
    state.viewSource = false;
    state.retryOpen = false;
    render();
  } else if (action === "quick-use") {
    e.stopPropagation();
    state.activeIdx = idx;
    await sendToConversation(composeApplyPrompt(), "已发送选用指令，准备实施");
  } else if (action === "back-carousel") {
    state.mode = "carousel";
    state.pickMode = false;
    state.retryOpen = false;
    render();
  } else if (action === "select-detail") {
    state.activeIdx = idx;
    state.annotations = [];
    render();
  } else if (action === "set-device") {
    state.device = btn.getAttribute("data-device") || "desktop";
    render();
  } else if (action === "toggle-pick") {
    state.viewSource = false;
    state.pickMode = !state.pickMode;
    render();
  } else if (action === "toggle-source") {
    state.viewSource = !state.viewSource;
    render();
  } else if (action === "copy-source") {
    const active = state.variants[state.activeIdx];
    if (active) {
      try {
        await navigator.clipboard.writeText(active.html);
        showToast("源码已复制");
      } catch {}
    }
  } else if (action === "toggle-chip") {
    const cid = btn.getAttribute("data-chip");
    if (state.selectedChips.has(cid)) state.selectedChips.delete(cid);
    else state.selectedChips.add(cid);
    render();
  } else if (action === "del-anno") {
    const id = btn.getAttribute("data-id");
    state.annotations = state.annotations.filter((a) => a.id !== id);
    render();
  } else if (action === "clear-annos") {
    state.annotations = [];
    render();
  } else if (action === "toggle-pin") {
    e.stopPropagation();
    const target = state.variants[idx];
    if (target) {
      const k = variantKey(target);
      if (state.pinnedKeys.has(k)) state.pinnedKeys.delete(k);
      else state.pinnedKeys.add(k);
      render();
    }
  } else if (action === "toggle-retry") {
    e.stopPropagation();
    state.retryOpen = !state.retryOpen;
    render();
  } else if (action === "close-retry") {
    state.retryOpen = false;
    render();
  } else if (action === "retry-dir") {
    const dirId = btn.getAttribute("data-dir");
    const found = RETRY_DIRS.find((d) => d.id === dirId);
    state.retryOpen = false;
    render();
    if (found) await sendToConversation(composeRetryPrompt(found.prompt), "已发送换风格重绘请求");
  } else if (action === "retry-custom") {
    const input = document.getElementById("dp-custom-retry");
    const val = (input?.value || "").trim();
    state.retryOpen = false;
    render();
    const dirText = val
      ? `整体方向改为【${val}】，请据此重新设计三套风格各异的新方案。`
      : "请跳出上一批思路，重新生成三套视觉风格差异更大的全新设计方案。";
    await sendToConversation(composeRetryPrompt(dirText), "已发送换风格重绘请求");
  } else if (action === "apply-send") {
    await sendToConversation(composeApplyPrompt(), "已发送选用与批注指令");
  } else if (action === "apply-context") {
    await attachToNextMessage(composeApplyPrompt());
  }
});

document.addEventListener("input", (e) => {
  if (e.target.id === "dp-extra-input") {
    state.extra = e.target.value;
  } else if (e.target.classList.contains("dp-anno-input")) {
    const id = e.target.getAttribute("data-anno-id");
    const target = state.annotations.find((a) => a.id === id);
    if (target) target.note = e.target.value;
  }
});

window.addEventListener("resize", () => {
  if (state.mode === "carousel") syncSlideScales();
});

function applyPayload(payload) {
  if (!payload) return;
  if (payload.invalid) {
    state.invalid = true;
    state.variants = [];
    render();
    return;
  }
  if (!Array.isArray(payload.variants)) return;
  const valid = payload.variants.filter((v) => v && typeof v.html === "string" && v.html.trim().length > 0);
  if (valid.length === 0) {
    if (state.hasToolEvent) {
      state.invalid = true;
      state.variants = [];
      render();
    }
    return;
  }
  state.invalid = false;
  state.brief = payload.brief || "";
  state.variants = valid;
  state.activeIdx = 0;
  state.annotations = [];
  state.selectedChips.clear();
  state.extra = "";
  render();
}

app.ontoolinput = ({ arguments: args }) => {
  state.hasToolEvent = true;
  if (args && Array.isArray(args.variants)) {
    const valid = args.variants.filter((v) => v && typeof v.html === "string" && v.html.trim().length > 0);
    if (valid.length > 0) {
      applyPayload({ ...args, variants: valid });
    } else {
      state.invalid = true;
      state.variants = [];
      render();
    }
  }
};

app.ontoolresult = (result) => {
  state.hasToolEvent = true;
  if (result?.isError || result?.structuredContent?.invalid) {
    state.invalid = true;
    state.variants = [];
    render();
    return;
  }
  if (result?.structuredContent) {
    applyPayload(result.structuredContent);
  }
};

app.onhostcontextchanged = (ctx) => {
  if (ctx?.theme) applyDocumentTheme(ctx.theme);
  if (ctx?.styles?.variables) applyHostStyleVariables(ctx.styles.variables);
};

async function boot() {
  render();
  try {
    await app.connect();
    const ctx = app.getHostContext();
    if (ctx?.theme) applyDocumentTheme(ctx.theme);
    if (ctx?.styles?.variables) applyHostStyleVariables(ctx.styles.variables);
    const caps = app.getHostCapabilities() || {};
    state.canMessage = caps.message !== false;
    state.canContext = caps.updateModelContext !== false;
    if (!state.hasToolEvent && !state.invalid && state.variants.length === 0) {
      const latest = await app.callServerTool({ name: "get_latest_previews", arguments: {} });
      if (!state.hasToolEvent && !state.invalid && state.variants.length === 0 && latest?.structuredContent?.variants?.length) {
        applyPayload(latest.structuredContent);
      }
    }
  } catch {
    // Allow standalone preview in browser if needed
  }
}

void boot();
