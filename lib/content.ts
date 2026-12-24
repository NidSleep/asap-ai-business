import type { Copy } from "@/lib/i18n";

// Public business destination only. Never use a provider account or phone ID.
const businessNumber = process.env.NEXT_PUBLIC_TRONSALES_WHATSAPP ?? "";
const messages = {
  privacy: {
    en: "Hi, I came from the TronSales website. I have a privacy question.",
    zh: "你好，我从 TronSales 官网过来，想咨询隐私问题。",
  },
  demo: {
    en: "Hi, I came from the TronSales website. Could we arrange a demo?",
    zh: "你好，我从 TronSales 官网过来，想预约演示。",
  },
  diy: {
    en: "Hi, I saw the DIY plan on the TronSales website. What do I need to get started?",
    zh: "你好，我在 TronSales 官网看到了自助版，想了解怎么开始。",
  },
  guided: {
    en: "Hi, I came from the TronSales website. Could I book a Guided Launch demo?",
    zh: "你好，我从 TronSales 官网过来，想预约指导启动版的演示。",
  },
  enterprise: {
    en: "Hi, I saw Enterprise on the TronSales website. Could we discuss a custom quote?",
    zh: "你好，我在 TronSales 官网看到了企业定制版，想咨询报价。",
  },
};
export type DemoIntent = keyof typeof messages;
export function whatsappLink(lang: keyof Copy, intent: DemoIntent = "demo") {
  if (!/^601\d{8,9}$/.test(businessNumber)) {
    throw new Error("Set NEXT_PUBLIC_TRONSALES_WHATSAPP to the approved Malaysian business number (international digits only).");
  }
  return `https://wa.me/${businessNumber}?text=${encodeURIComponent(messages[intent][lang])}`;
}
export const demoVia = {
  hint: { en: "Opens WhatsApp. Review the message before you send it.", zh: "在 WhatsApp 打开，确认内容后再发送。" },
  sr: { en: "(opens WhatsApp in a new tab)", zh: "（在新分页打开 WhatsApp）" },
};

/**
 * Company contact details for the footer. Only real details supplied by the
 * client go here; anything left null is simply not shown.
 */
export const CONTACT: { whatsapp: string | null; email: string | null; company: string | null } = {
  whatsapp: null, // e.g. "+60 12-345 6789"
  email: null,
  company: null, // registered name and SSM number
};

export const nav: { href: string; label: Copy }[] = [
  { href: "#pain", label: { en: "Why", zh: "痛点" } },
  { href: "#how", label: { en: "How it works", zh: "工作原理" } },
  { href: "#features", label: { en: "Features", zh: "功能" } },
  { href: "#pricing", label: { en: "Pricing", zh: "价格" } },
  { href: "#faq", label: { en: "FAQ", zh: "常见问题" } },
];

export const demo: Copy = { en: "Book a demo", zh: "预约演示" };

/* ------------------------------------------------------------------ hero */

export const hero = {
  title: { en: "Stop losing customers to slow replies.", zh: "别再因为回复慢​而流失客户。" },
  titleAccent: { en: "Your 24/7 AI sales team is ready.", zh: "你的全天候 AI 销售团队​已就绪。" },
  // Two roles, one line each, so a first-time reader can tell them apart.
  roles: [
    {
      name: { en: "TronSales AI sales assistant", zh: "TronSales AI 销售助手" },
      does: {
        en: "answers WhatsApp enquiries, finds out what each customer needs and follows up when a conversation goes quiet.",
        zh: "回复 WhatsApp 询问，了解顾客需要什么，对方暂时没回复时再跟进。",
      },
    },
    {
      name: { en: "AI back-office manager", zh: "AI 后台经理" },
      does: {
        en: "reads every chat and reports why leads were lost.",
        zh: "分析每一段聊天，告诉你客户为什么流失。",
      },
    },
  ],
  secondary: { en: "See how it works", zh: "看看怎么运作" },
  trust: [
    { en: "WhatsApp, Messenger and Instagram", zh: "WhatsApp · Messenger · Instagram" },
    { en: "Books appointments for your customers", zh: "帮你的客户预约时间" },
  ],
};

/** One chat line, in the language the customer used, plus a gloss in the other. */
export type Line = { text: string; lang: "en" | "zh"; gloss: string };
const zh = (text: string, gloss: string): Line => ({ text, lang: "zh", gloss });

/** The client's own sales script: short, split messages with a little emoji. */
/**
 * The hero demo: an aesthetics clinic (the vertical of the client’s planned
 * case study) whose AI answers a customer at night. Same flow as the client’s
 * sales script (greet, find the need, handle the objection, book) and its
 * style rules (short split messages, light emoji). Clinic and prices are
 * illustrative.
 */
export const heroChat = {
  business: { en: "Your aesthetics clinic", zh: "你的医美诊所" },
  channel: "WhatsApp",
  time: "23:41",
  hello: zh("你好，想问皮秒祛斑多少钱？", "Hi, how much is pico laser for pigmentation?"),
  greet: zh("你好！👋 皮秒祛斑单次 RM 680，首次体验 RM 480。", "Hi! 👋 Pico laser is RM 680 a session, or RM 480 for your first."),
  diagnose: zh("请问主要是雀斑还是晒斑？之前做过激光吗？", "Is it mainly freckles or sun spots? Have you had laser before?"),
  pain: zh("Freckles 比较多，没做过。", "Mostly freckles, never done it."),
  solve: zh("明白～医生会先帮你面诊，看适合做几次 😊", "Got it! The doctor will assess you first and suggest how many sessions you need 😊"),
  objection: zh("有点贵 leh…", "It’s a bit pricey…"),
  reassure: zh("理解！可以先用 RM 480 试一次，看效果再决定。", "Totally fair! Try one session at RM 480 first and decide after."),
  book: zh("这个星期六还有 11:00 和 3:30，帮你预留吗？👇", "This Saturday has 11:00 or 3:30 open. Shall I hold one? 👇"),
  pick: { en: "Sat 11:00", zh: "周六 11:00" },
  // Short labels shown under the message they describe.
  replied: { en: "Replied in 28 s", zh: "28 秒内回复" },
  diagnosed: { en: "Need identified", zh: "识别需求" },
  objectionHandled: { en: "Objection handled", zh: "处理异议" },
  booked: { en: "Consultation booked · Sat 11:00", zh: "面诊已预约 · 周六 11:00" },
};

export const chatUi = {
  answeredBy: { en: "Answered by TronSales", zh: "由 TronSales 回复" },
};

/* ----------------------------------------------------------------- pain */

export const pain = {
  title: { en: "Where most businesses quietly lose sales", zh: "这些问题，​正在悄悄​让你流失生意" },
  items: [
    {
      title: { en: "Replies are too slow", zh: "回复太慢" },
      body: {
        en: "Customers ask several businesses at once, and the first to reply usually wins. Enquiries after hours and on weekends wait until the next day.",
        zh: "顾客通常同时问好几家，先回复的那家往往拿下生意。下班后和周末的询问，常常要等到隔天才有人回。",
      },
    },
    {
      title: { en: "Nobody follows up", zh: "忘记跟进" },
      body: {
        en: "A customer says “let me think about it”, and nobody asks again. Many enquiries that didn’t close were never asked a second time.",
        zh: "顾客说“我考虑一下”，之后就再也没人问。很多没成交的询问，不是没兴趣，而是没人再问一次。",
      },
    },
    {
      title: { en: "Customers leave with your salespeople", zh: "销售离职，带走客户资料" },
      body: {
        en: "Customer details and chat history live in each salesperson’s own phone. When they leave, the customers go with them.",
        zh: "客户资料和聊天记录都在销售自己的手机里。人一走，客户也跟着走。",
      },
    },
  ],
  // One short illustrative chat per pain point, so each is shown, not described.
  scenes: {
    slow: {
      ask: { en: "Hi, any slot this Saturday?", zh: "你好，这个星期六还有位吗？" },
      askTime: "23:40",
      seen: { en: "Seen · no reply", zh: "已读 · 没有回复" },
      late: { en: "Morning! Just saw this 🙏", zh: "早安！刚看到讯息 🙏" },
      lateTime: "09:15",
      lost: { en: "Already booked elsewhere, thanks.", zh: "已经订了别家，谢谢。" },
    },
    followUp: {
      think: { en: "Let me think about it.", zh: "我考虑一下。" },
      thinkTime: { en: "Mon 14:02", zh: "周一 14:02" },
      ok: { en: "Sure, take your time!", zh: "好的，不急～" },
      gap: { en: "7 days later", zh: "7 天后" },
      silence: { en: "No one asked again.", zh: "没有人再问一次。" },
    },
    leaver: {
      who: { en: "Jason · left the company", zh: "Jason · 已离职" },
      blurred: [
        { en: "Can you send the quotation?", zh: "可以发报价给我吗？" },
        { en: "Sending it tonight 👍", zh: "今晚发给你 👍" },
      ],
      locked: { en: "This chat history is on Jason’s phone.", zh: "这段聊天记录在 Jason 的手机里。" },
    },
  },
};

/* -------------------------------------------------------------- levels */

export const how = {
  title: { en: "From AI customer service to AI sales manager", zh: "从 AI 客服，到 AI 销售经理" },
  lede: {
    en: "Most chatbots stop at level 1 or 2: they answer when asked. TronSales works at levels 3 and 4, selling on its own and reviewing the results.",
    zh: "大部分聊天机器人停在第 1、2 层：有人问才回答。TronSales 做到第 3、4 层：主动销售，并复盘结果。",
  },
  service: { en: "Typical chatbots", zh: "一般聊天机器人" },
  serviceSub: { en: "answer when asked", zh: "被动回答" },
  manager: { en: "TronSales", zh: "TronSales" },
  managerSub: { en: "sells on its own", zh: "主动销售" },
  difference: {
    en: "AI customer service answers when someone asks. An AI sales team keeps pushing until the deal closes.",
    zh: "AI 客服是“有人问才回答”，AI 销售团队是“主动推进，直到成交”。",
  },
  levels: [
    {
      key: "l1",
      name: { en: "Traditional bot", zh: "传统机器人" },
      body: {
        en: "Fixed menus and keywords. Anything outside the script gets “Sorry, I don’t understand”.",
        zh: "固定菜单和关键词。客户问的超出脚本，就只能回答“抱歉，我不明白”。",
      },
    },
    {
      key: "l2",
      name: { en: "Basic AI Q&A", zh: "基础 AI 问答" },
      body: {
        en: "Understands questions and answers them, but stops there. It never follows up or moves the customer toward buying.",
        zh: "听得懂问题、也能回答，但就到此为止，不会跟进，也不会推动客户购买。",
      },
    },
    {
      key: "l3",
      name: { en: "AI salesperson", zh: "AI 销售员工" },
      body: {
        en: "Identifies what the customer needs, handles objections, follows up on days 1, 3, 5 and 7, and pushes for the sale or a booking.",
        zh: "识别客户需求、处理异议，在第 1、3、5、7 天主动跟进，并促单或预约。",
      },
    },
    {
      key: "l4",
      name: { en: "AI sales manager", zh: "AI 销售经理" },
      body: {
        en: "Reviews every conversation, finds where and why leads were lost, and turns it into reports so the whole system keeps improving.",
        zh: "分析每一段聊天记录，找出客户在哪里、为什么流失，生成报表，让整个系统持续优化。",
      },
    },
  ],
  l1: {
    menu: { en: "Reply 1 for prices · 2 for location · 3 for a human", zh: "回复 1 查看价格 · 2 查看地址 · 3 转人工" },
    q: { en: "Can I book for Saturday?", zh: "星期六可以预约吗？" },
    a: { en: "Sorry, I don’t understand. Please reply 1, 2 or 3.", zh: "抱歉，我不明白。请回复 1、2 或 3。" },
  },
  l2: {
    q: { en: "How much is the facial treatment?", zh: "护肤疗程多少钱？" },
    a: { en: "The hydrating facial is RM 168. Anything else?", zh: "补水护理是 RM 168。还有其他问题吗？" },
    end: { en: "…and the conversation ends there.", zh: "……然后对话就停在这里。" },
  },
  l3: {
    steps: [
      { day: { en: "Day 1", zh: "第 1 天" }, text: { en: "Follow-up with a relevant case", zh: "跟进，附上相关案例" } },
      { day: { en: "Day 3", zh: "第 3 天" }, text: { en: "Answers the price objection", zh: "处理价格异议" } },
      { day: { en: "Day 5", zh: "第 5 天" }, text: { en: "Offers a demo slot", zh: "提供演示时段" } },
      { day: { en: "Day 7", zh: "第 7 天" }, text: { en: "Booked", zh: "已预约" } },
    ],
  },
  l4: {
    reportTitle: { en: "Why leads were lost this week", zh: "本周客户流失原因" },
    reasons: [
      { label: { en: "Price concerns", zh: "价格疑虑" }, share: 0.42 },
      { label: { en: "No reply after hours", zh: "下班后没回复" }, share: 0.31 },
      { label: { en: "Chose a competitor", zh: "选择了竞争对手" }, share: 0.18 },
    ],
    action: { en: "Suggested fix: send the case study on day 1", zh: "建议：第 1 天就发送客户案例" },
  },
  mock: { en: "Illustrative screen", zh: "界面示意" },
};

/* ------------------------------------------------------------- features */

export const features = {
  title: { en: "Four features, aimed at where sales leak", zh: "四个功能，​对准生意​流失的地方" },
  items: [
    {
      key: "reply",
      title: { en: "30-second replies", zh: "30 秒回复" },
      body: {
        en: "Customers never wait, so you stop losing deals to whoever answered first.",
        zh: "顾客不用等，你也不再输给先回复的那一家。",
      },
    },
    {
      key: "follow",
      title: { en: "Automatic follow-up", zh: "自动跟进" },
      body: {
        en: "Customers who said “let me think about it” no longer quietly disappear.",
        zh: "说“我考虑一下”的顾客，不再就此消失。",
      },
    },
    {
      key: "channels",
      title: { en: "Every channel connected", zh: "多渠道打通" },
      body: {
        en: "WhatsApp, Messenger and Instagram answered by one AI, telling one consistent story.",
        zh: "WhatsApp、Messenger、Instagram 由同一个 AI 回复，说法一致。",
      },
    },
    {
      key: "reports",
      title: { en: "Reports and analytics", zh: "数据报表分析" },
      body: {
        en: "See where deals slip, so you know what to fix first.",
        zh: "看清生意在哪一步流失，就知道先改哪里。",
      },
    },
  ],
};

/* ---------------------------------------------------------------- proof */

// These are the client's targets, not measured customer results (see
// PRODUCT.md, Evidence on Hand). Keep the "targets" framing until the client
// supplies data and a case study.
export const proof = {
  title: { en: "What TronSales is built to deliver", zh: "TronSales 的目标效果" },
  note: {
    en: "These are targets set by the TronSales team. Customer case studies are being prepared.",
    zh: "下面是 TronSales 团队设定的目标，客户案例整理中。",
  },
  stats: [
    { value: "85%", label: { en: "of leads diagnosed correctly", zh: "线索精准诊断" } },
    { value: "80%", label: { en: "less manual reply and follow-up work", zh: "减少人工回复与跟进工作" } },
    { value: "2×", label: { en: "the bookings", zh: "预约量翻倍" } },
  ],
};

/* -------------------------------------------------------------- pricing */

export const pricing = {
  title: { en: "Choose how you want to start", zh: "选择适合你的​开始方式" },
  note: { en: "Reference prices. Final quote confirmed by our team.", zh: "参考价格，以最终报价为准。" },
  recommended: { en: "Recommended", zh: "推荐" },
  tiers: [
    {
      key: "diy" as const,
      name: { en: "DIY", zh: "自助版" },
      pitch: { en: "Set it up yourself", zh: "自己动手设置" },
      price: "RM 500",
      period: { en: "/ month", zh: "/ 月" },
      equivalent: null,
      fit: { en: "For teams who want to start quickly on their own.", zh: "适合想自己快速开始的团队。" },
      items: [
        { en: "Basic AI salesperson", zh: "基础 AI 员工" },
        { en: "Monthly usage credits (amount confirmed in your quote)", zh: "每月使用积分（额度以报价为准）" },
      ],
      cta: { en: "Ask about DIY", zh: "咨询自助版" },
    },
    {
      key: "guided" as const,
      name: { en: "Guided Launch", zh: "指导启动版" },
      pitch: { en: "Our experts launch it with you", zh: "专家陪你一起上线" },
      price: "RM 6,000",
      period: { en: "/ year", zh: "/ 年" },
      // Same unit as DIY so the two can be compared at a glance.
      equivalent: { en: "about RM 500 / month, billed yearly", zh: "约每月 RM 500，按年付" },
      fit: { en: "For businesses that want it set up properly from day one.", zh: "适合希望一开始就设置到位的生意。" },
      items: [
        { en: "One-to-one expert setup", zh: "专家一对一辅助搭建" },
        { en: "Testing and fine-tuning", zh: "调试与优化" },
        { en: "Team training", zh: "团队培训" },
      ],
      cta: { en: "Book a demo", zh: "预约演示" },
    },
    {
      key: "enterprise" as const,
      name: { en: "Enterprise", zh: "企业定制版" },
      pitch: { en: "Built around your organisation", zh: "按你的企业定制" },
      price: null,
      period: null,
      equivalent: null,
      fit: { en: "For companies with several departments and their own systems.", zh: "适合多部门、有自己系统的企业。" },
      items: [
        { en: "Multi-department collaboration", zh: "多部门协同" },
        { en: "Complex workflows", zh: "复杂工作流" },
        { en: "Deep CRM integration", zh: "深度 CRM 整合" },
      ],
      cta: { en: "Request a quote", zh: "索取报价" },
    },
  ],
  quote: { en: "Custom quote", zh: "按需报价" },
};

/* ------------------------------------------------------------------ faq */

export const faq = {
  title: { en: "Questions about TronSales", zh: "关于 TronSales 的常见问题" },
  items: [
    {
      id: "sales-assistant",
      q: { en: "How does the WhatsApp AI sales chatbot work?", zh: "WhatsApp AI 销售助手怎么跟进顾客？" },
      a: {
        en: "If a customer asks about a price, TronSales can answer from your price list, ask what they need and suggest a next step, such as booking a consultation. Your team can take over for a custom quote.",
        zh: "顾客问价时，TronSales 可以按你的价目表回答，接着了解对方的需求，再建议下一步，例如预约咨询。需要特别报价时，可交给你的团队接手。",
      },
    },
    {
      id: "plan-choice",
      q: { en: "What does TronSales cost in Malaysia?", zh: "TronSales 在马来西亚怎么收费？" },
      a: {
        en: `DIY is ${pricing.tiers[0].price} per month for teams that set it up themselves. Guided Launch is ${pricing.tiers[1].price} per year and includes setup, testing and training. Enterprise is quoted separately. These are reference prices; our team confirms the final quote.`,
        zh: `自助版参考价每月 ${pricing.tiers[0].price}，适合自己设置的团队。指导启动版每年 ${pricing.tiers[1].price}，包括搭建、测试和培训。企业定制版另行报价，实际费用以团队确认的报价为准。`,
      },
    },
    {
      id: "replace",
      q: { en: "Will AI replace my sales team?", zh: "AI 会取代我的销售团队吗？" },
      a: {
        en: "No. The AI handles the tedious first screening, follow-up and questions, so your sales team can focus on high-intent customers and complex negotiations.",
        zh: "不会。AI 负责处理繁琐的初筛、跟进和答疑，让您的销售团队专注于转化高意向客户和复杂谈判。",
      },
    },
    {
      id: "robotic",
      q: { en: "Will customers feel they’re talking to a cold machine?", zh: "客户会不会觉得在跟冷冰冰的机器聊天？" },
      a: {
        en: "Our AI is trained on sales conversations, so its tone is natural and warm. It sends short messages one at a time like a real person and responds to context.",
        zh: "我们的 AI 经过专门的话术训练，语气自然亲切，能像真人一样分段发消息，并结合上下文互动。",
      },
    },
    {
      id: "whatsapp",
      q: { en: "Can it connect to our existing WhatsApp?", zh: "可以对接我们现有的 WhatsApp 吗？" },
      a: {
        en: "TronSales uses the WhatsApp Business API. Tell us how you use your number today so the team can check the setup and confirm what needs to change before you connect it.",
        zh: "TronSales 通过 WhatsApp Business API 对接。先告诉我们你现在怎么用这个号码，团队会核实能否沿用，以及接入前需要做哪些调整。",
      },
    },
    {
      id: "material",
      q: { en: "What do you need from us to set it up?", zh: "设置需要我们提供什么资料？" },
      a: {
        en: "Start with your website, product information, approved prices, common questions and aftercare policies. If you share example conversations, remove personal details first. Never send passwords or verification codes.",
        zh: "先准备官网、产品资料、确认过的价格、常见问题和售后政策。如果提供对话示例，请先去掉顾客的个人资料。不要发送密码或验证码。",
      },
    },
  ],
};

/* --------------------------------------------------------------- finale */

export const finale = {
  title: { en: "Start your AI lead-capture system today", zh: "今天就开启​你的智能获客系统" },
  sub: {
    en: "Book a short Zoom demo and see how the AI would handle your customers.",
    zh: "预约一个简短的 Zoom 演示，看看 AI 怎么帮到你的生意。",
  },
  footer: { en: "AI sales systems for businesses, from Malaysia", zh: "为企业打造的 AI 销售系统，来自马来西亚" },
};