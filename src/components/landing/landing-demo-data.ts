import type { HeroPreviewTab, LandingLang, LandingPost } from "./landing-types";

export const HERO_PREVIEW_TABS: Record<LandingLang, HeroPreviewTab[]> = {
  th: [
    {
      id: "brief",
      step: "01",
      label: "ป้อนบรีฟ",
      headline: "กำหนดแก่นสารและโทนแบรนด์",
      prompt: "เปิดตัวกาแฟดริปคั่วอ่อน Single Origin จากเชียงราย เน้นกลิ่นหอมดอกส้มและรสชาติสดชื่นสำหรับสาย Specialty",
      outputs: [
        { tag: "Brand Voice", text: "อบอุ่น ทันสมัย ให้ความรู้สึกคราฟต์" },
        { tag: "Target Format", text: "Facebook Photo + IG Carousel + X Thread" },
      ],
      status: "Ready for AI Synthesis",
    },
    {
      id: "generate",
      step: "02",
      label: "สร้างสื่อ AI",
      headline: "สังเคราะห์แคปชัน + ภาพ & วิดีโอพร้อมกัน",
      prompt: "สร้าง 3 สไตล์ข้อความ (Editorial / Social / AIDA) คู่ภาพสตูดิโอแสงธรรมชาติ 16:9",
      outputs: [
        { tag: "Copywriting", text: "3 เวอร์ชันภาษาไทยพร้อมแฮชแท็กคัดกรองแล้ว" },
        { tag: "Visual Asset", text: "ภาพความละเอียดสูง + คลิปสั้น Veo พร้อมแนบโพสต์" },
      ],
      status: "Assets Verified · 0.8s",
    },
    {
      id: "dispatch",
      step: "03",
      label: "ตั้งเวลาโพสต์",
      headline: "ปล่อยคิวอัตโนมัติตามช่วงเวลาทอง",
      prompt: "จัดคิวเผยแพร่พร้อมกัน 3 ช่องทาง เวลา 09:00 น. (Asia/Bangkok) พร้อมบันทึก Log อัตโนมัติ",
      outputs: [
        { tag: "Facebook & IG", text: "Scheduled 09:00 · Auto-Retry Enabled" },
        { tag: "Analytics", text: "ติดตามสถานะ Real-time และสรุปต้นทุน AI Token" },
      ],
      status: "Auto-Pilot Active",
    },
  ],
  en: [
    {
      id: "brief",
      step: "01",
      label: "Brief",
      headline: "Capture campaign angle & brand DNA",
      prompt: "Launch our new Chiang Rai single-origin light roast with bright citrus notes for specialty coffee lovers.",
      outputs: [
        { tag: "Brand Voice", text: "Warm, artisanal, editorial clarity" },
        { tag: "Target Mix", text: "Facebook Visual + IG Feed + X Update" },
      ],
      status: "Ready for AI Synthesis",
    },
    {
      id: "generate",
      step: "02",
      label: "Synthesize",
      headline: "Generate multi-tone copy & visuals together",
      prompt: "Produce Editorial, Social, and AIDA copy variations paired with sunlit 16:9 product imagery.",
      outputs: [
        { tag: "Copywriting", text: "3 channel-tuned variations with curated hashtags" },
        { tag: "Visual Asset", text: "High-res Imagen artwork + Veo short motion clip" },
      ],
      status: "Assets Verified · 0.8s",
    },
    {
      id: "dispatch",
      step: "03",
      label: "Dispatch",
      headline: "Schedule across channels on autopilot",
      prompt: "Queue synchronized delivery across 3 connected channels at 09:00 GMT+7 with delivery telemetry.",
      outputs: [
        { tag: "Facebook & IG", text: "Scheduled 09:00 · Atomic Claim Guard" },
        { tag: "Analytics", text: "Live monitor logs & AI token cost breakdown" },
      ],
      status: "Auto-Pilot Active",
    },
  ],
  cn: [
    {
      id: "brief",
      step: "01",
      label: "输入简报",
      headline: "定义活动主题与品牌调性",
      prompt: "发布清莱单一产地浅烘手冲咖啡，突出柑橘花香与清新果酸，面向精品咖啡爱好者。",
      outputs: [
        { tag: "品牌语气", text: "温暖质感、现代极简、匠心呈现" },
        { tag: "目标渠道", text: "Facebook 图文 + Instagram + X 动态" },
      ],
      status: "等待 AI 生成",
    },
    {
      id: "generate",
      step: "02",
      label: "AI 生成",
      headline: "同步产出多版本文案与视觉素材",
      prompt: "同时生成长文、社媒与 AIDA 营销文案，搭配自然光影 16:9 产品视觉图。",
      outputs: [
        { tag: "多风格文案", text: "3 套适配各平台的文案与精准标签" },
        { tag: "视觉素材", text: "高清 AI 配图 + 短视频片段一键绑定" },
      ],
      status: "素材校验完成",
    },
    {
      id: "dispatch",
      step: "03",
      label: "自动分发",
      headline: "黄金时段多端定时自动上线",
      prompt: "排期 09:00 同步推送至 3 个品牌渠道，实时追踪发布状态。",
      outputs: [
        { tag: "多端队列", text: "已排期 09:00 · 防重复发送保护" },
        { tag: "实时追踪", text: "自动记录发布日志与 Token 消耗" },
      ],
      status: "自动运行中",
    },
  ],
};

const SAMPLE_TIMESTAMPS = [
  "2026-11-26T02:00:00.000Z",
  "2026-11-25T09:30:00.000Z",
  "2026-11-24T11:15:00.000Z",
];

export function getDemoPosts(lang: LandingLang): LandingPost[] {
  const copyMap: Record<LandingLang, [string, string, string]> = {
    th: [
      "เริ่มต้นเช้าวันใหม่ด้วยเมล็ดกาแฟคั่วอ่อน Single Origin ล็อตฤดูหนาว หอมกลิ่นดอกส้มและน้ำผึ้งป่า สั่งจองล่วงหน้าได้แล้ววันนี้ #SpecialtyCoffee #RoastLab",
      "รีเซ็ตผิวเหนื่อยล้าด้วยเซรั่มพฤกษศาสตร์สูตรอ่อนโยน 100% ซึมไวไม่เหนอะหนะ พร้อมโปรโมชันเปิดตัวสำหรับสมาชิกใหม่ #BotanicalCare #CleanBeauty",
      "เบื้องหลังงานออกแบบสเปซสไตล์ Minimal Warm Wood ที่เน้นแสงธรรมชาติและพื้นที่หายใจ ชมไฮไลต์โครงการใหม่ประจำเดือนนี้ #Architecture #InteriorDesign",
    ],
    en: [
      "Morning rituals elevated: our winter-harvest single-origin light roast brings crisp citrus aromatics and honey sweetness to every pour-over. #SpecialtyCoffee #RoastLab",
      "Restore calm, hydrated skin with our 100% plant-derived botanical serum—featherlight finish crafted for daily urban living. #BotanicalCare #CleanBeauty",
      "Inside our latest warm minimalist studio build: natural daylight, sculpted timber, and acoustic stillness designed for creative focus. #Architecture #InteriorDesign",
    ],
    cn: [
      "开启清晨仪式感：冬季采收单一产地浅烘咖啡豆，柔和柑橘花香与自然蜜甜，现已开放预订。#SpecialtyCoffee #RoastLab",
      "焕活肌肤水润平衡：全新植物精粹修护精华，轻盈易吸收，为都市日常带来温和呵护。#BotanicalCare #CleanBeauty",
      "走进我们最新极简原木空间设计：引入自然采光与温润材质，为创意工作打造静谧美学体验。#Architecture #InteriorDesign",
    ],
  };

  const texts = copyMap[lang];
  return [
    {
      id: "sample-coffee",
      workspace: "Roast Lab BKK",
      content: texts[0],
      publishedTime: SAMPLE_TIMESTAMPS[0],
      channels: [
        { platform: "FACEBOOK", accountName: "Roast Lab BKK" },
        { platform: "INSTAGRAM", accountName: "@roastlab.bkk" },
      ],
      images: [
        {
          url: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=80",
          fileName: "specialty-coffee.jpg",
        },
      ],
    },
    {
      id: "sample-botanical",
      workspace: "Klara Botanicals",
      content: texts[1],
      publishedTime: SAMPLE_TIMESTAMPS[1],
      channels: [
        { platform: "INSTAGRAM", accountName: "@klarabotanicals" },
        { platform: "LINE", accountName: "Klara Official" },
      ],
      images: [
        {
          url: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&w=900&q=80",
          fileName: "botanical-serum.jpg",
        },
      ],
    },
    {
      id: "sample-architecture",
      workspace: "Atelier Nord",
      content: texts[2],
      publishedTime: SAMPLE_TIMESTAMPS[2],
      channels: [
        { platform: "LINKEDIN", accountName: "Atelier Nord Studio" },
        { platform: "TWITTER", accountName: "@ateliernord" },
      ],
      images: [
        {
          url: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80",
          fileName: "minimal-studio.jpg",
        },
      ],
    },
  ];
}
