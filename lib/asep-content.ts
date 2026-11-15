// ASEP demo scope only. Keep Wave's original content in content.ts unchanged.
const copy = (en: string, zh: string) => ({ en, zh });
export const asepHero = {
  title: copy("Give every enquiry", "让每一次咨询"),
  titleAccent: copy("a clearer next step.", "都有更清晰的下一步。"),
  roles: [{ name: copy("Try ASEP", "体验 ASEP"), does: copy("Ask a customer question and explore the AI response in Telegram or web chat.", "在 Telegram 或网页聊天中提出客户问题，体验 AI 回复。") }],
  secondary: copy("See the demo flow", "查看演示流程"),
  trust: [copy("Telegram and web demo", "Telegram 和网页演示"), copy("Sample conversation below", "下方为对话示例")],
};
export const asepFeatures = {
  title: copy("What you can explore today", "现在可以体验什么"),
  items: [
    { key: "reply", title: copy("Test a reply", "测试回复"), body: copy("Ask a question and judge whether the response helps your customer.", "提出问题，判断回复是否对客户有帮助。") },
    { key: "follow", title: copy("Add context", "补充背景"), body: copy("Continue the chat with more detail about what you need.", "在对话中补充需求细节。") },
    { key: "channels", title: copy("Choose your demo", "选择演示入口"), body: copy("Try Telegram or web chat. Other messaging platforms are not connected in this demo.", "体验 Telegram 或网页聊天。本演示未接入其他消息平台。") },
    { key: "reports", title: copy("Review the limits", "了解演示范围"), body: copy("Lead records are limited. The demo does not provide comprehensive CRM reporting.", "线索记录功能有限。本演示不提供完整的 CRM 报表。") },
  ],
};
export const asepFaq = {
  title: copy("Before you try the demo", "体验演示前"),
  items: [
    { id: "channels", q: copy("Where can I try ASEP?", "在哪里可以体验 ASEP？"), a: copy("Use the Telegram demo or web chat links on this page. These are the demo channels available now.", "使用本页的 Telegram 演示或网页聊天链接。这是目前可用的演示渠道。") },
    { id: "booking", q: copy("Does it book appointments or notify my team?", "会预约或通知团队吗？"), a: copy("No external booking or team notifications are connected in this demo. The handoff shown here is an illustration, not an automated action.", "本演示未连接外部预约或团队通知。此处的交接仅为示意，并非自动执行的操作。") },
    { id: "followup", q: copy("Are replies timed or follow ups scheduled?", "有回复时限或定时跟进吗？"), a: copy("There is no guaranteed response time or automated follow up schedule in this demo.", "本演示不保证回复时间，也没有自动跟进日程。") },
    { id: "records", q: copy("What about CRM and reports?", "CRM 和报表呢？"), a: copy("Lead handling is limited in the current demo. It does not analyse every chat or report why leads were lost. Use sample enquiries, not sensitive customer information.", "当前演示的线索处理功能有限，不会分析每段聊天或报告客户流失原因。请使用示例咨询，不要输入客户敏感信息。") },
  ],
};
export const asepFinale = {
  title: copy("Try your first customer question.", "试着提出第一个客户问题。"),
  sub: copy("Explore the response in Telegram or web chat. Use a sample enquiry to get started.", "在 Telegram 或网页聊天中体验回复。从示例咨询开始。"),
  footer: copy("ASEP · AI conversation demo", "ASEP · AI 对话演示"),
};
