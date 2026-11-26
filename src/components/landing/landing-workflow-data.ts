import type { LandingLang } from "./landing-types";

export interface LandingNavLink {
  id: string;
  href: string;
  label: string;
}

export interface WorkflowStepItem {
  number: string;
  title: string;
  description: string;
  badge: string;
}

export const LANDING_NAV_LINKS: Record<LandingLang, LandingNavLink[]> = {
  th: [
    { id: "workflow", href: "#workflow", label: "ขั้นตอนทำงาน" },
    { id: "capabilities", href: "#capabilities", label: "ความสามารถ" },
    { id: "showcase", href: "#showcase", label: "ตัวอย่างผลงาน" },
  ],
  en: [
    { id: "workflow", href: "#workflow", label: "Workflow" },
    { id: "capabilities", href: "#capabilities", label: "Modules" },
    { id: "showcase", href: "#showcase", label: "Showcase" },
  ],
  cn: [
    { id: "workflow", href: "#workflow", label: "工作流程" },
    { id: "capabilities", href: "#capabilities", label: "核心模块" },
    { id: "showcase", href: "#showcase", label: "作品展示" },
  ],
};

export const LANDING_WORKFLOW_STEPS: Record<LandingLang, WorkflowStepItem[]> = {
  th: [
    {
      number: "01",
      badge: "Strategy & Brand DNA",
      title: "วางหัวข้อและกำหนดกรอบแคมเปญ",
      description: "แยก Workspace ตามแต่ละแบรนด์ ระบุกลุ่มเป้าหมาย โทนภาษา และคีย์เวิร์ดหลักให้ AI เข้าใจบริบททุกโพสต์",
    },
    {
      number: "02",
      badge: "Multi-Modal AI",
      title: "สร้างข้อความ ภาพ และคลิปวิดีโอในที่เดียว",
      description: "ผลิตแคปชันหลายสไตล์พร้อมสร้างภาพด้วย Imagen และคลิปสั้นด้วย Veo / Luma / Kling พร้อมระบบภาพสำรองอัตโนมัติ",
    },
    {
      number: "03",
      badge: "Automated Dispatch",
      title: "จัดคิวปล่อยโพสต์และติดตามผลเรียลไทม์",
      description: "ตั้งเวลาส่งออกข้ามหลายแพลตฟอร์ม ดูสถานะรายช่องทาง และควบคุมต้นทุน AI Token อย่างโปร่งใส",
    },
  ],
  en: [
    {
      number: "01",
      badge: "Strategy & Brand DNA",
      title: "Define Brand Topics & Campaign Slots",
      description: "Isolate every brand in its own workspace with clear audience notes, tone guidelines, and structured topic calendars.",
    },
    {
      number: "02",
      badge: "Multi-Modal AI",
      title: "Synthesize Copy, Visuals & Motion",
      description: "Generate adaptive captions alongside Imagen artwork and Veo / Luma / Kling short videos with automatic fallback protection.",
    },
    {
      number: "03",
      badge: "Automated Dispatch",
      title: "Queue, Publish & Monitor Live",
      description: "Schedule cross-platform posts with atomic publishing guards, per-channel health tracking, and live AI usage analytics.",
    },
  ],
  cn: [
    {
      number: "01",
      badge: "策略与品牌基因",
      title: "规划品牌主题与活动排期",
      description: "按品牌独立隔离工作区，沉淀受众定位、语气规范与关键词，让每篇内容高度一致。",
    },
    {
      number: "02",
      badge: "多模态 AI 引擎",
      title: "一站式生成文案、图像与视频",
      description: "同步产出多风格社媒文案、AI 视觉图像与短视频素材，并内置多级降级保护机制。",
    },
    {
      number: "03",
      badge: "自动分发监控",
      title: "智能定时发布与实时状态追踪",
      description: "跨平台精准排期推送，实时查看各渠道发布结果并统计 AI Token 成本。",
    },
  ],
};
