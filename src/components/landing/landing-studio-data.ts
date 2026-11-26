import type { LandingLang } from "./landing-types";

export {
  LANDING_NAV_LINKS,
  LANDING_WORKFLOW_STEPS,
  type LandingNavLink,
  type WorkflowStepItem,
} from "./landing-workflow-data";

export type LandingIconKey =
  | "sparkles"
  | "wand"
  | "calendar"
  | "send"
  | "activity"
  | "layers";

export interface CapabilityCardItem {
  id: string;
  href: string;
  icon: LandingIconKey;
  accent: "amber" | "emerald" | "sky" | "violet";
  tag: string;
  title: string;
  description: string;
  cta: string;
}

export const LANDING_CAPABILITIES: Record<LandingLang, CapabilityCardItem[]> = {
  th: [
    {
      id: "ai-studio",
      href: "/dashboard/ai-studio",
      icon: "sparkles",
      accent: "amber",
      tag: "Gemini • Imagen • Veo",
      title: "AI Content Studio",
      description: "เขียนคอนเทนต์ 3 รูปแบบจากบรีฟเดียว พร้อมสร้างภาพและวิดีโอประกอบจบในหน้าจอเดียว",
      cta: "เปิด AI Studio",
    },
    {
      id: "planner",
      href: "/dashboard/planner",
      icon: "calendar",
      accent: "emerald",
      tag: "Topics • Campaigns • KPI",
      title: "Content Planner",
      description: "วางโครงสร้างหัวข้อ แคมเปญ และสล็อตเวลาโพสต์รายเดือนสำหรับหลายแบรนด์อย่างเป็นระบบ",
      cta: "เปิด Content Planner",
    },
    {
      id: "ai-caption",
      href: "/dashboard/ai-caption",
      icon: "wand",
      accent: "sky",
      tag: "Vision AI • 5 Styles",
      title: "Visual Caption Lab",
      description: "อัปโหลดภาพหรือวิดีโอสินค้า ให้ AI อ่านองค์ประกอบภาพแล้วเขียนแคปชัน 5 อารมณ์ทันที",
      cta: "เปิด Caption Lab",
    },
    {
      id: "multi-post",
      href: "/dashboard/multi-post",
      icon: "send",
      accent: "violet",
      tag: "FB • IG • X • LINE • TT",
      title: "Multi-Channel Publisher",
      description: "เผยแพร่โพสต์เดี่ยว อัลบั้ม หรือวิดีโอไปยังหลายเพจพร้อมกัน พร้อมติดตามคิวใน Monitor",
      cta: "เปิด Publisher",
    },
  ],
  en: [
    {
      id: "ai-studio",
      href: "/dashboard/ai-studio",
      icon: "sparkles",
      accent: "amber",
      tag: "Gemini • Imagen • Veo",
      title: "AI Content Studio",
      description: "Draft three copy styles from one creative prompt and pair them with AI-generated visuals or motion clips.",
      cta: "Open AI Studio",
    },
    {
      id: "planner",
      href: "/dashboard/planner",
      icon: "calendar",
      accent: "emerald",
      tag: "Topics • Campaigns • KPI",
      title: "Content Planner",
      description: "Organize brand topics, campaign goals, and scheduled content slots across multiple workspaces.",
      cta: "Open Planner",
    },
    {
      id: "ai-caption",
      href: "/dashboard/ai-caption",
      icon: "wand",
      accent: "sky",
      tag: "Vision AI • 5 Styles",
      title: "Visual Caption Lab",
      description: "Drop a product image or clip and let Vision AI craft five ready-to-post caption angles in seconds.",
      cta: "Open Caption Lab",
    },
    {
      id: "multi-post",
      href: "/dashboard/multi-post",
      icon: "send",
      accent: "violet",
      tag: "FB • IG • X • LINE • TT",
      title: "Multi-Channel Publisher",
      description: "Dispatch single posts, albums, and reels across connected social accounts with live delivery tracking.",
      cta: "Open Publisher",
    },
  ],
  cn: [
    {
      id: "ai-studio",
      href: "/dashboard/ai-studio",
      icon: "sparkles",
      accent: "amber",
      tag: "Gemini • Imagen • Veo",
      title: "AI 内容工坊",
      description: "一份简报同步生成 3 种文案风格，并搭配 AI 视觉图与短视频素材。",
      cta: "打开内容工坊",
    },
    {
      id: "planner",
      href: "/dashboard/planner",
      icon: "calendar",
      accent: "emerald",
      tag: "主题 • 活动 • 排期",
      title: "内容规划器",
      description: "按品牌管理内容主题、传播活动目标与发布档期，清晰把控全局节奏。",
      cta: "打开规划器",
    },
    {
      id: "ai-caption",
      href: "/dashboard/ai-caption",
      icon: "wand",
      accent: "sky",
      tag: "Vision AI • 5 种语气",
      title: "视觉配文实验室",
      description: "上传产品图片或视频，由 Vision AI 提炼画面亮点并生成 5 种语气文案。",
      cta: "打开配文实验室",
    },
    {
      id: "multi-post",
      href: "/dashboard/multi-post",
      icon: "send",
      accent: "violet",
      tag: "FB • IG • X • LINE • TT",
      title: "全渠道发布中心",
      description: "支持图文、相册与视频贴文跨平台定时分发，并实时监控执行状态。",
      cta: "打开发布中心",
    },
  ],
};
