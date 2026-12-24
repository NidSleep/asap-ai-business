import type { Lang } from "./locales";
import { pricing } from "./content";

export const topics = ["pricing", "whatsapp-setup", "privacy"] as const;
export type Topic = typeof topics[number];
export const guidePath = (lang: Lang, topic: Topic) => `${lang === "zh" ? "/zh" : ""}/${topic}`;

const [diy, guided] = pricing.tiers;
type Guide = { label: string; title: string; description: string; question: string; answer: string; sections: [string, string][] };

export const guides: Record<Topic, Record<Lang, Guide>> = {
  pricing: {
    en: {
      label: "Plans and pricing",
      title: "WhatsApp AI chatbot pricing in Malaysia | TronSales",
      description: `Compare TronSales DIY at ${diy.price} per month with Guided Launch at ${guided.price} per year. See who sets up the chatbot and what to check in your quote.`,
      question: "How much does TronSales cost in Malaysia?",
      answer: `DIY is ${diy.price} per month. Guided Launch is ${guided.price} per year. These are reference prices. Enterprise is quoted separately.`,
      sections: [
        ["Why choose Guided Launch if the monthly cost looks the same?", "The difference is who does the setup. With DIY, your team prepares the answers and tests the conversations. Guided Launch is billed yearly and includes individual setup support, testing, adjustments and team training."],
        ["Which plan fits a small sales team?", "If someone can maintain the price list and review replies, start by comparing DIY with the time that person has available. If you need help deciding when AI should pass a conversation to staff, ask to see that handoff in a Guided Launch demo."],
        ["What should I check before accepting a quote?", "Ask how many usage credits are included, what happens when they run out and which messaging charges or integrations are separate. For a custom CRM connection, describe which fields need to move and which team should receive each enquiry."],
      ],
    },
    zh: {
      label: "方案和价格",
      title: "马来西亚 WhatsApp AI 销售助手价格与方案｜TronSales",
      description: `自助版每月 ${diy.price}，指导启动版每年 ${guided.price}。了解两种方案的设置分工、团队培训，以及正式报价前需要确认的项目。`,
      question: "在马来西亚用 TronSales 要多少钱？",
      answer: `自助版每月 ${diy.price}，指导启动版每年 ${guided.price}。以上为参考价，企业定制版按需求另行报价。`,
      sections: [
        ["折算到每个月差不多，为什么选指导启动版？", "区别在于谁来搭建。自助版由你的团队整理答案、设置和测试。指导启动版按年付费，包含一对一搭建指导、测试、调整和团队培训。"],
        ["小团队应该怎么选？", "如果有人能更新价目表、检查回复，可以先评估自助版。如果你还不确定哪些问题要交给真人处理，可以在演示时请团队走一遍从顾客问价到销售接手的过程。"],
        ["确认报价前，要问清楚什么？", "先问每月包含多少使用积分、用完后怎么算，以及消息费用和系统对接是否另计。如果要接 CRM，准备好需要同步的字段和负责跟进的团队。"],
      ],
    },
  },
  "whatsapp-setup": {
    en: {
      label: "WhatsApp setup",
      title: "WhatsApp Business setup for an AI sales assistant | TronSales",
      description: "Check your current WhatsApp Business number, prepare approved answers and test when the AI should pass a sales enquiry to a person before going live.",
      question: "Can I use my existing WhatsApp number?",
      answer: "Possibly. TronSales uses the WhatsApp Business API. Tell us whether you use the WhatsApp Business app, an API provider or both. Keep your current setup until the team confirms your options.",
      sections: [
        ["Do I need to move my number for a demo?", "No. Start with a typical question and an approved answer. Booking a demo does not authorise account access or a number transfer. Never send passwords, verification codes or API keys in chat."],
        ["What should I prepare?", "Bring your product list, prices with billing periods, service area, opening hours and aftercare rules. Mark any discounts that need approval. Use fictional examples or remove customer names and contact details first."],
        ["How do we test a human handoff?", "Try asking for the listed price, then ask for a custom discount. Check that the assistant uses the approved price, leaves the discount to a person and alerts the right staff member. Test a refusal too: declining a callback must not be treated as permission."],
        ["Does opening WhatsApp confirm a demo?", "No. You can edit the message before sending it. A demo request starts a conversation. A time is only booked when you receive a separate confirmation."],
      ],
    },
    zh: {
      label: "WhatsApp 接入指南",
      title: "现有 WhatsApp Business 号码如何接入 AI 销售助手｜TronSales",
      description: "了解现有 WhatsApp 号码能否沿用、演示前要准备的业务资料，以及上线前如何验证价格回复、人工接手和客户拒绝跟进。",
      question: "可以沿用现有的 WhatsApp 号码吗？",
      answer: "有可能。TronSales 通过 WhatsApp Business API 接入。先告诉我们你用的是商业版 App、API 服务商，还是两者都有。团队确认接入方式之前，请保留原来的设置。",
      sections: [
        ["看演示前要迁移号码吗？", "不用。先准备顾客常问的一个问题和你认可的答案。预约演示不等于授权接入账号或迁移号码。请勿在聊天中发送密码、验证码或 API 密钥。"],
        ["需要准备哪些资料？", "准备产品清单、价格和计费周期、服务范围、营业时间及售后规则。标明哪些折扣需要审批。请用虚构例子，或先移除顾客姓名和联系方式。"],
        ["怎么测试人工接手？", "先问标准价格，再要求额外折扣。检查 AI 有没有按照价目表回答、把折扣交给真人确认，以及负责的同事有没有收到提醒。也试一次拒绝回电，确认系统不会把拒绝当成同意。"],
        ["点开 WhatsApp 就算预约成功了吗？", "还没有。你可以先修改预填的信息，发送后再和团队安排演示。收到时间确认后才算预约成功。"],
      ],
    },
  },
  privacy: {
    en: {
      label: "Website privacy",
      title: "Website privacy and WhatsApp enquiries | TronSales",
      description: "How the TronSales website opens WhatsApp, how to choose optional ad measurement, and how to ask the team about information you have shared.",
      question: "What happens when I request a demo?",
      answer: "The button opens WhatsApp with a suggested message. It does not send a message or confirm an appointment. WhatsApp handles the link when you open it, even if you choose not to send the message.",
      sections: [
        ["Who can see my enquiry?", "If you send the message, TronSales can use your WhatsApp contact details and what you share to answer your enquiry. Authorised staff may receive a notification with relevant details. Do not include passwords, payment information or private customer records."],
        ["What does this site measure?", "The hosting service processes technical requests to deliver and protect this site. When enabled, optional Meta Pixel measurement needs your permission. Meta may receive the page address, browser and device information, identifiers, page views and WhatsApp button clicks for ad measurement. We do not add chat messages or contact details to those events."],
        ["Can I change my choice?", "Yes. If ad measurement is available, use Cookie settings to allow, decline or withdraw permission on this browser. You can still request a demo without accepting. To remove existing browser data, clear this site’s cookies and storage in your browser."],
        ["Questions about information you shared?", "Contact TronSales on WhatsApp and ask the team to review, correct or delete your information, or to stop contacting you. You can edit the suggested message first."],
      ],
    },
    zh: {
      label: "网站隐私说明",
      title: "网站隐私、广告衡量与 WhatsApp 咨询｜TronSales",
      description: "了解点开 WhatsApp 后会发生什么、如何选择或撤回广告衡量授权，以及如何就已提供的资料联系 TronSales 团队。",
      question: "点击预约演示后，会发生什么？",
      answer: "按钮会打开 WhatsApp，并预填一条可修改的信息。网站不会自动替你发送，也不会直接确认预约。即使你最后没有发送信息，WhatsApp 也会处理打开链接的请求。",
      sections: [
        ["谁可以看到我的咨询？", "如果你发送信息，TronSales 会使用你的 WhatsApp 联系方式和你提供的内容回复咨询。获授权的同事可能会收到相关资料的通知。请勿发送密码、付款资料或顾客的私人记录。"],
        ["这个网站会记录什么？", "网站托管服务会处理载入和保护网页所需的技术请求。启用 Meta Pixel 时，只有在你同意后才会使用这项可选的广告衡量功能。Meta 可能收到网页地址、浏览器和设备资料、识别码、浏览及 WhatsApp 按钮点击事件。我们不会把聊天内容或联系方式加进这些事件。"],
        ["可以更改选择吗？", "可以。若网站提供广告衡量选项，在「Cookie 设置」中可以同意、拒绝或撤回本浏览器的授权。拒绝也能预约演示。如需移除已保存的浏览器资料，请在浏览器中清除此网站的 Cookie 和存储空间。"],
        ["如何查询已经提供的资料？", "请通过 WhatsApp 联系 TronSales 团队，提出查阅、更正、删除资料或停止联系的要求。发送前可以自行修改预填的信息。"],
      ],
    },
  },
};
