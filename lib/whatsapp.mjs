// Public business destination only. Never use a provider account, Phone Number ID or token.
// Kept as plain ESM so the build guard and the prefilled messages are unit-testable.
export const messages = {
  privacy: {
    en: "Hi, I came from the TronSales website. I have a privacy question.",
    zh: "你好，我从 TronSales 官网过来，想咨询隐私问题。",
    ms: "Hai, saya datang dari laman web TronSales. Saya ada soalan tentang privasi.",
  },
  demo: {
    en: "Hi, I came from the TronSales website. Could we arrange a demo?",
    zh: "你好，我从 TronSales 官网过来，想预约演示。",
    ms: "Hai, saya datang dari laman web TronSales. Boleh kita aturkan demo?",
  },
  diy: {
    en: "Hi, I saw the DIY plan on the TronSales website. What do I need to get started?",
    zh: "你好，我在 TronSales 官网看到了自助版，想了解怎么开始。",
    ms: "Hai, saya nampak pelan DIY di laman web TronSales. Apa yang saya perlukan untuk bermula?",
  },
  guided: {
    en: "Hi, I came from the TronSales website. Could I book a Guided Launch demo?",
    zh: "你好，我从 TronSales 官网过来，想预约指导启动版的演示。",
    ms: "Hai, saya datang dari laman web TronSales. Boleh saya tempah demo Pelancaran Berpandu?",
  },
  enterprise: {
    en: "Hi, I saw Enterprise on the TronSales website. Could we discuss a custom quote?",
    zh: "你好，我在 TronSales 官网看到了企业定制版，想咨询报价。",
    ms: "Hai, saya nampak pelan Perusahaan di laman web TronSales. Boleh kita bincang sebut harga khas?",
  },
};
// Malaysian mobile numbers in international form: 60 + 1x + 7 or 8 digits.
export const validNumber = n => typeof n === "string" && /^601\d{8,9}$/.test(n);
export function whatsappHref(number, lang, intent = "demo") {
  if (!validNumber(number)) {
    throw new Error("Set NEXT_PUBLIC_TRONSALES_WHATSAPP to the approved Malaysian business number (international digits only).");
  }
  const text = Object.hasOwn(messages, intent) ? messages[intent][lang] : undefined;
  if (typeof text !== "string") throw new Error(`Unknown WhatsApp message: ${intent}/${lang}`);
  return `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
}

// "601168167466" style digits -> "+60 11-6816 7466" for display.
export function displayNumber(number) {
  if (!validNumber(number)) throw new Error("Invalid WhatsApp business number");
  const local = number.slice(2), rest = local.slice(2);
  return `+60 ${local.slice(0, 2)}-${rest.slice(0, rest.length - 4)} ${rest.slice(-4)}`;
}
