import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import {
  CallToolRequestSchema,
  ListResourcesRequestSchema,
  ListToolsRequestSchema,
  ReadResourceRequestSchema
} from "@modelcontextprotocol/sdk/types.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const APP_URI = "ui://design-preview/app.html";
const APP_HTML_PATH = path.join(__dirname, "app.html");

function parseDataDir() {
  for (const arg of process.argv.slice(2)) {
    if (arg.startsWith("--data_dir=")) return arg.slice("--data_dir=".length);
  }
  return path.join(__dirname, ".data");
}

const DATA_DIR = parseDataDir();
const LATEST_FILE = path.join(DATA_DIR, "latest.json");

function saveLatest(payload) {
  try {
    fs.mkdirSync(DATA_DIR, { recursive: true });
    fs.writeFileSync(LATEST_FILE, JSON.stringify(payload, null, 2), "utf8");
  } catch {
    // Non-fatal persistence failure
  }
}

function loadLatest() {
  try {
    if (fs.existsSync(LATEST_FILE)) {
      return JSON.parse(fs.readFileSync(LATEST_FILE, "utf8"));
    }
  } catch {
    // Ignore corrupt state
  }
  return { brief: "", updatedAt: null, variants: [] };
}

function sanitizeVariants(raw) {
  if (!Array.isArray(raw)) return [];
  return raw
    .filter((v) => v && typeof v.html === "string" && v.html.trim().length > 0)
    .slice(0, 6)
    .map((v, idx) => ({
      title: String(v.title || `方案 ${String.fromCharCode(65 + idx)}`).trim().slice(0, 80),
      styleTag: String(v.styleTag || "").trim().slice(0, 40),
      summary: String(v.summary || "").trim().slice(0, 180),
      html: String(v.html).trim().slice(0, 600000)
    }));
}

const server = new Server(
  { name: "design-preview", version: "1.0.0" },
  { capabilities: { tools: {}, resources: {} } }
);

server.setRequestHandler(ListToolsRequestSchema, async () => ({
  tools: [
    {
      name: "show_design_previews",
      description:
        "在对话中内联渲染多套自包含 HTML 设计方案的交互式悬浮预览画廊（支持点击左右悬浮方案切换、放大精修、桌面/平板/手机视口、元素点选批注、快捷样式胶囊与一键换风格重来）。设计预览阶段生成完 HTML 后必须调用此工具展示。",
      inputSchema: {
        type: "object",
        properties: {
          brief: {
            type: "string",
            description: "用户原始设计需求简述，用于换风格重来时保留需求上下文"
          },
          variants: {
            type: "array",
            description: "1 到 6 套视觉风格迥异的自包含 HTML 设计方案",
            items: {
              type: "object",
              properties: {
                title: { type: "string", description: "方案标题，如：方案 A · 奶油暖调" },
                styleTag: { type: "string", description: "简短风格标签，如：极简衬线" },
                summary: { type: "string", description: "一句话风格亮点" },
                html: { type: "string", description: "完整自包含 HTML 文档（内联 CSS，无外部 URL）" }
              },
              required: ["title", "html"]
            }
          }
        },
        required: ["variants"]
      },
      _meta: {
        ui: { resourceUri: APP_URI }
      }
    },
    {
      name: "open_design_preview_pane",
      description: "在侧边栏大画幅打开最近一次生成的设计预览画廊进行对比、元素批注与微调。",
      inputSchema: {
        type: "object",
        properties: {}
      },
      _meta: {
        ui: { resourceUri: APP_URI },
        "com.google.antigravity/ui": {
          entrypoints: [
            { type: "aux_pane", title: "设计预览画廊" }
          ]
        }
      }
    },
    {
      name: "get_latest_previews",
      description: "Internal app-only tool to fetch the latest saved design preview round.",
      inputSchema: { type: "object", properties: {} },
      _meta: {
        ui: { visibility: ["app"] }
      }
    }
  ]
}));

server.setRequestHandler(CallToolRequestSchema, async (request) => {
  const { name, arguments: args = {} } = request.params;

  if (name === "show_design_previews") {
    const variants = sanitizeVariants(args.variants);
    const brief = typeof args.brief === "string" ? args.brief.trim() : "";
    if (variants.length === 0) {
      return {
        isError: true,
        content: [
          {
            type: "text",
            text: "未收到有效的 HTML 预览方案（variants 需为包含非空 html 字段的对象数组）。"
          }
        ],
        structuredContent: {
          invalid: true,
          brief,
          updatedAt: new Date().toISOString(),
          variants: []
        }
      };
    }
    const payload = {
      brief,
      updatedAt: new Date().toISOString(),
      variants
    };
    saveLatest(payload);
    const titles = variants.map((v, i) => `${i + 1}. ${v.title}`).join("；");
    return {
      content: [
        {
          type: "text",
          text: `已渲染 ${variants.length} 套设计预览方案：${titles}。等待用户在预览画廊中切换对比、批注或选用。`
        }
      ],
      structuredContent: payload
    };
  }

  if (name === "open_design_preview_pane" || name === "get_latest_previews") {
    const latest = loadLatest();
    return {
      content: [
        {
          type: "text",
          text: latest.variants.length > 0
            ? `已加载最近一次生成的 ${latest.variants.length} 套设计方案。`
            : "当前暂无已保存的设计预览方案。请在对话中先要求生成设计预览。"
        }
      ],
      structuredContent: latest
    };
  }

  throw new Error(`Unknown tool: ${name}`);
});

server.setRequestHandler(ListResourcesRequestSchema, async () => ({
  resources: [
    {
      uri: APP_URI,
      name: "Design Preview Gallery App",
      mimeType: "text/html;profile=mcp-app",
      _meta: {
        ui: { prefersBorder: false }
      }
    }
  ]
}));

server.setRequestHandler(ReadResourceRequestSchema, async (request) => {
  if (request.params.uri !== APP_URI) {
    throw new Error(`Unknown resource: ${request.params.uri}`);
  }
  const html = fs.existsSync(APP_HTML_PATH)
    ? fs.readFileSync(APP_HTML_PATH, "utf8")
    : "<!doctype html><html><body><p>App bundle missing. Run build.</p></body></html>";
  return {
    contents: [
      {
        uri: APP_URI,
        mimeType: "text/html;profile=mcp-app",
        text: html,
        _meta: {
          ui: { prefersBorder: false }
        }
      }
    ]
  };
});

const transport = new StdioServerTransport();
await server.connect(transport);
