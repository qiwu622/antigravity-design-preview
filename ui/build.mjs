import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { build } from "../server/node_modules/esbuild/lib/main.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const outHtml = path.resolve(__dirname, "../server/app.html");

const result = await build({
  entryPoints: [path.join(__dirname, "app.mjs")],
  bundle: true,
  format: "esm",
  minify: true,
  write: false,
  nodePaths: [path.resolve(__dirname, "../server/node_modules")]
});

const bundledJs = result.outputFiles[0].text.replace(/<\/script/gi, "<\\/script");

const css = `
  * { box-sizing: border-box; }
  html, body {
    margin: 0;
    padding: 0;
    background: transparent;
    color: var(--color-text-primary, #f1f5f9);
    font-family: var(--font-sans, system-ui, -apple-system, "Segoe UI", sans-serif);
    font-size: 13px;
  }
  .dp-wrap { position: relative; padding: 4px 0 8px; }
  .dp-empty {
    padding: 28px 20px; text-align: center;
    border-radius: 14px; border: 1px dashed var(--color-border-primary, rgba(148,163,184,0.28));
  }
  .dp-empty-title { font-size: 14px; font-weight: 600; margin-bottom: 6px; }
  .dp-empty-desc { font-size: 12.5px; color: var(--color-text-secondary, #94a3b8); line-height: 1.5; }
  .dp-stage {
    position: relative; width: 100%; height: 340px;
    display: flex; align-items: center; justify-content: center;
    overflow: hidden; user-select: none;
  }
  .dp-slide {
    position: absolute; top: 50%; left: 50%; width: 74%; height: 92%;
    border-radius: 15px; overflow: hidden; background: #0f131c;
    border: 1px solid var(--color-border-primary, rgba(255,255,255,0.14));
    box-shadow: 0 14px 36px rgba(0,0,0,0.34);
    transform-origin: center center;
    transition: transform 340ms cubic-bezier(0.22, 1, 0.36, 1), opacity 280ms ease, filter 280ms ease, border-color 180ms ease;
    cursor: pointer;
  }
  .dp-slide.is-single { width: min(100%, 720px); height: 96%; transform: translate(-50%,-50%) scale(1); z-index: 3; opacity: 1; }
  .dp-slide.is-center { transform: translate(-50%,-50%) scale(1); z-index: 4; opacity: 1; border-color: rgba(114,156,255,0.38); }
  .dp-slide.is-center:hover { border-color: rgba(114,156,255,0.8); }
  .dp-slide.is-left { transform: translate(-112%,-50%) scale(0.84); z-index: 2; opacity: 0.62; filter: brightness(0.78); }
  .dp-slide.is-left:hover { transform: translate(-108%,-50%) scale(0.87); opacity: 0.94; filter: brightness(0.98); }
  .dp-slide.is-right { transform: translate(12%,-50%) scale(0.84); z-index: 2; opacity: 0.62; filter: brightness(0.78); }
  .dp-slide.is-right:hover { transform: translate(8%,-50%) scale(0.87); opacity: 0.94; filter: brightness(0.98); }
  .dp-slide.is-hidden { transform: translate(-50%,-50%) scale(0.74); z-index: 0; opacity: 0; pointer-events: none; }
  .dp-slide-viewport { position: relative; width: 100%; height: 100%; overflow: hidden; background: #ffffff; }
  .dp-scale-inner { position: absolute; top: 0; left: 0; transform-origin: top left; pointer-events: none; }
  .dp-peek-hint {
    position: absolute; inset: 0; z-index: 3; display: flex; align-items: center; padding: 14px;
    background: linear-gradient(90deg, rgba(10,12,18,0.42), rgba(10,12,18,0.1));
    opacity: 0; transition: opacity 150ms ease; pointer-events: none;
  }
  .dp-slide.is-left .dp-peek-hint { justify-content: flex-end; }
  .dp-slide.is-right .dp-peek-hint { justify-content: flex-start; }
  .dp-slide.is-left:hover .dp-peek-hint, .dp-slide.is-right:hover .dp-peek-hint { opacity: 1; }
  .dp-peek-pill {
    padding: 5px 10px; border-radius: 999px; background: rgba(16,20,29,0.84);
    border: 1px solid rgba(255,255,255,0.16); color: #f3f6fc; font-size: 11.5px; font-weight: 500;
    backdrop-filter: blur(8px); max-width: 170px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
  }
  .dp-center-hover {
    position: absolute; inset: 0; z-index: 3;
    background: linear-gradient(180deg, rgba(10,12,18,0) 64%, rgba(10,12,18,0.58) 100%);
    opacity: 0; transition: opacity 150ms ease;
    display: flex; align-items: flex-end; justify-content: space-between; padding: 12px 14px; gap: 8px;
  }
  .dp-slide.is-center:hover .dp-center-hover, .dp-slide.is-single:hover .dp-center-hover { opacity: 1; }
  .dp-hover-btns { display: flex; gap: 6px; }
  .dp-dock { margin-top: 10px; display: flex; align-items: center; justify-content: space-between; gap: 10px; flex-wrap: wrap; position: relative; }
  .dp-pills { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; }
  .dp-pill {
    display: inline-flex; align-items: center; gap: 5px;
    border: 1px solid transparent; background: transparent;
    color: var(--color-text-secondary, #94a3b8); font-size: 12px; font-weight: 500;
    padding: 5px 11px; border-radius: 999px; cursor: pointer; transition: all 140ms ease;
  }
  .dp-pill:hover { color: var(--color-text-primary, #f8fafc); background: var(--color-background-secondary, rgba(148,163,184,0.14)); }
  .dp-pill.is-active {
    color: var(--color-text-primary, #fff);
    background: var(--color-background-secondary, rgba(91,140,255,0.2));
    border-color: rgba(114,156,255,0.42);
  }
  .dp-actions { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; position: relative; }
  .dp-seg {
    display: inline-flex; padding: 2px; gap: 2px; border-radius: 9px;
    background: var(--color-background-secondary, rgba(15,23,42,0.45));
    border: 1px solid var(--color-border-primary, rgba(148,163,184,0.2));
  }
  .dp-seg-btn {
    border: 0; background: transparent; color: var(--color-text-secondary, #94a3b8);
    font-size: 11.5px; padding: 4px 8px; border-radius: 7px; cursor: pointer; white-space: nowrap;
  }
  .dp-seg-btn.is-active { background: var(--color-background-tertiary, rgba(91,140,255,0.24)); color: var(--color-text-primary, #fff); }
  .dp-btn {
    display: inline-flex; align-items: center; justify-content: center; gap: 5px;
    border-radius: 9px; border: 1px solid var(--color-border-primary, rgba(148,163,184,0.24));
    background: var(--color-background-secondary, rgba(30,41,59,0.75));
    color: var(--color-text-primary, #f1f5f9); font-size: 12px; font-weight: 500;
    padding: 5px 10px; cursor: pointer; transition: all 140ms ease; white-space: nowrap;
  }
  .dp-btn:hover { border-color: rgba(114,156,255,0.65); }
  .dp-btn-ghost { border-color: transparent; background: transparent; color: var(--color-text-secondary, #94a3b8); border-radius: 999px; }
  .dp-btn-ghost:hover { color: var(--color-text-primary, #fff); background: var(--color-background-secondary, rgba(148,163,184,0.14)); }
  .dp-btn-primary { border-color: rgba(110,152,255,0.55); background: linear-gradient(135deg, #4c7dff 0%, #6c5ce7 100%); color: #fff; }
  .dp-btn-accent { border-color: rgba(91,140,255,0.45); background: rgba(91,140,255,0.16); color: #8fb4ff; }
  .dp-btn-pinned { border-color: rgba(251,191,36,0.65); background: rgba(245,158,11,0.2); color: #fde68a; }
  .dp-pill.is-pinned { border-color: rgba(251,191,36,0.42); }
  .dp-btn-block { width: 100%; padding: 8px 12px; }
  .dp-popover {
    position: absolute; bottom: calc(100% + 8px); left: 0; right: auto; width: min(380px, 100%); max-width: 100%;
    background: var(--color-background-primary, #131722);
    border: 1px solid rgba(114,156,255,0.38); border-radius: 14px; padding: 12px;
    box-shadow: 0 18px 46px rgba(0,0,0,0.48); z-index: 50;
  }
  .dp-detail .dp-popover { left: auto; right: 0; bottom: auto; top: calc(100% + 8px); width: min(360px, 88vw); }
  .dp-pop-head { display: flex; align-items: center; justify-content: space-between; font-size: 12px; font-weight: 600; margin-bottom: 8px; }
  .dp-icon-close { border: 0; background: transparent; color: inherit; cursor: pointer; display: inline-flex; align-items: center; padding: 2px; }
  .dp-retry-grid { display: grid; grid-template-columns: repeat(2, minmax(0,1fr)); gap: 6px; margin-bottom: 8px; }
  .dp-retry-tile {
    text-align: left; padding: 8px; border-radius: 9px; cursor: pointer;
    border: 1px solid var(--color-border-primary, rgba(148,163,184,0.2));
    background: var(--color-background-secondary, rgba(30,41,59,0.5));
  }
  .dp-retry-tile:hover { border-color: rgba(114,156,255,0.7); background: rgba(91,140,255,0.14); }
  .dp-retry-t { font-size: 12px; font-weight: 600; color: var(--color-text-primary, #f1f5f9); }
  .dp-retry-d { font-size: 10.5px; color: var(--color-text-secondary, #94a3b8); margin-top: 2px; }
  .dp-retry-custom { display: flex; gap: 6px; }
  .dp-input, .dp-textarea {
    width: 100%; border-radius: 9px; padding: 8px 10px; font: inherit; font-size: 12.5px;
    color: var(--color-text-primary, #f1f5f9);
    background: var(--color-background-primary, #0e121b);
    border: 1px solid var(--color-border-primary, rgba(148,163,184,0.22)); outline: none;
  }
  .dp-input:focus, .dp-textarea:focus { border-color: #6f9eff; box-shadow: 0 0 0 3px rgba(91,140,255,0.16); }

  /* Detail & Annotate */
  .dp-detail {
    border-radius: 16px; border: 1px solid var(--color-border-primary, rgba(148,163,184,0.2));
    background: var(--color-background-primary, #111520);
    overflow: hidden; display: grid; grid-template-rows: auto 560px;
  }
  .dp-detail-top {
    display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-wrap: wrap;
    padding: 10px 12px; border-bottom: 1px solid var(--color-border-primary, rgba(148,163,184,0.16));
    background: var(--color-background-secondary, rgba(24,29,40,0.85));
  }
  .dp-detail-body { display: grid; grid-template-columns: minmax(0, 1fr) 310px; min-height: 0; }
  @media (max-width: 780px) {
    .dp-detail { grid-template-rows: auto auto; }
    .dp-detail-body { grid-template-columns: 1fr; }
    .dp-canvas { height: 340px; }
  }
  .dp-canvas {
    padding: 14px; display: flex; align-items: center; justify-content: center; overflow: auto;
    background-color: #0c1018;
    background-image: radial-gradient(rgba(255,255,255,0.08) 1px, transparent 1px);
    background-size: 16px 16px;
  }
  .dp-shell {
    display: flex; flex-direction: column; height: 100%; background: #161b26;
    border: 1px solid rgba(255,255,255,0.14); box-shadow: 0 18px 44px rgba(0,0,0,0.42);
    overflow: hidden; transition: width 200ms ease;
  }
  .dp-shell.is-desktop { width: 100%; border-radius: 11px; }
  .dp-shell.is-tablet { width: min(720px, 100%); border-radius: 16px; }
  .dp-shell.is-mobile { width: min(375px, 100%); border-radius: 26px; border-width: 5px; border-color: #202634; }
  .dp-browser-bar {
    display: flex; align-items: center; justify-content: space-between; gap: 8px;
    padding: 7px 10px; background: #1a1f2c; border-bottom: 1px solid rgba(255,255,255,0.08);
    font-size: 11px; color: #94a3b8; flex-shrink: 0;
  }
  .dp-dots { display: flex; gap: 5px; }
  .dp-dot { width: 8px; height: 8px; border-radius: 50%; }
  .dp-bar-title { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .dp-detail-viewport { flex: 1 1 auto; overflow: auto; background: #fff; }
  .dp-detail-viewport.is-picking { cursor: crosshair; }
  .dp-side {
    display: flex; flex-direction: column; min-height: 0;
    border-left: 1px solid var(--color-border-primary, rgba(148,163,184,0.16));
    background: var(--color-background-secondary, rgba(20,25,35,0.9));
  }
  .dp-side-scroll { flex: 1 1 auto; overflow-y: auto; padding: 12px; display: flex; flex-direction: column; gap: 12px; }
  .dp-sec-label { display: flex; align-items: center; justify-content: space-between; font-size: 11.5px; font-weight: 600; color: var(--color-text-secondary, #94a3b8); margin-bottom: 6px; }
  .dp-link-btn { border: 0; background: transparent; color: #8fb4ff; cursor: pointer; font-size: 11px; }
  .dp-hint-box { padding: 9px 10px; border-radius: 9px; border: 1px dashed var(--color-border-primary, rgba(148,163,184,0.25)); font-size: 11.5px; line-height: 1.5; color: var(--color-text-secondary, #94a3b8); }
  .dp-anno-card { border-radius: 10px; border: 1px solid rgba(114,156,255,0.34); background: rgba(91,140,255,0.08); padding: 8px; margin-bottom: 7px; display: flex; flex-direction: column; gap: 6px; }
  .dp-anno-head { display: flex; justify-content: space-between; font-size: 11.5px; font-weight: 600; color: #a9c5ff; }
  .dp-chips { display: flex; flex-wrap: wrap; gap: 5px; }
  .dp-chip {
    display: inline-flex; align-items: center; gap: 4px;
    border: 1px solid var(--color-border-primary, rgba(148,163,184,0.22));
    background: var(--color-background-primary, #10141e); color: var(--color-text-secondary, #cbd5e1);
    border-radius: 999px; padding: 4px 9px; font-size: 11.5px; cursor: pointer;
  }
  .dp-chip.is-selected { border-color: rgba(114,156,255,0.75); background: rgba(91,140,255,0.22); color: #dbeafe; }
  .dp-side-foot { padding: 10px 12px; border-top: 1px solid var(--color-border-primary, rgba(148,163,184,0.16)); display: flex; flex-direction: column; gap: 6px; }
  .dp-source-box { width: 100%; height: 100%; display: flex; flex-direction: column; background: #0d111a; border-radius: 10px; overflow: hidden; border: 1px solid rgba(255,255,255,0.12); }
  .dp-source-pre { flex: 1 1 auto; margin: 0; padding: 12px; overflow: auto; font: 12px/1.5 ui-monospace, Consolas, monospace; color: #dbeafe; white-space: pre-wrap; word-break: break-word; }
  .dp-toast {
    position: fixed; bottom: 14px; left: 50%; transform: translateX(-50%);
    background: rgba(15, 23, 42, 0.94); color: #f8fafc; border: 1px solid rgba(114,156,255,0.45);
    padding: 7px 14px; border-radius: 999px; font-size: 12px; z-index: 100;
    box-shadow: 0 10px 28px rgba(0,0,0,0.4);
  }
`;

const html = `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width,initial-scale=1" />
<title>Design Preview Gallery</title>
<style>${css}</style>
</head>
<body>
<div id="root"></div>
<script type="module">${bundledJs}</script>
</body>
</html>`;

fs.writeFileSync(outHtml, html, "utf8");
console.log(`Built ${outHtml} (${Math.round(Buffer.byteLength(html) / 1024)} KB)`);
