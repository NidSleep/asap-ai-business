import { locales, type Lang } from "./locales";
import { pricing } from "./content";

export const topics = ["pricing", "whatsapp-setup", "whatsapp-automation", "privacy"] as const;
export type Topic = typeof topics[number];
// English lives at the root; every other language under its own prefix.
export const guidePath = (lang: Lang, topic: Topic) => `${lang === "en" ? "" : locales[lang].path}/${topic}`;

const [diy, guided] = pricing.tiers;
type Guide = { label: string; title: string; description: string; question: string; answer: string; sections: [string, string][] };

export const guides: Record<Topic, Record<Lang, Guide>> = {
  pricing: {
    en: {
      label: "Plans and pricing",
      title: "WhatsApp AI chatbot pricing in Malaysia | TronSales",
      description: `Compare TronSales DIY at ${diy.price} per month with Guided Launch at ${guided.price} per year. See who sets up the chatbot and what to check in your quote.`,
      question: "How much does a WhatsApp AI chatbot cost in Malaysia?",
      answer: `TronSales DIY is about ${diy.price} per month. Guided Launch is about ${guided.price} per year. Enterprise is quoted separately. These are reference prices. Your plan and final price are confirmed during the demo based on your needs.`,
      sections: [
        ["Why choose Guided Launch if the monthly cost looks the same?", "The difference is who does the setup. With DIY, your team prepares the answers and tests the conversations. Guided Launch is billed yearly and includes individual setup support, testing, adjustments and team training."],
        ["How many extra orders would cover the cost?", "Start with gross profit per order, then subtract any other costs that rise with each sale. If the result is zero or negative, extra orders cannot cover the chatbot cost. If it’s positive, divide the total monthly chatbot cost by that amount and round up. At RM 500 a month and RM 120 left per order, four extra orders cover RM 480. You’d need five. This is a budget example, not a sales forecast."],
        ["When is a simple auto reply enough?", "If most people just want your opening hours or a link to the menu, try a saved reply first. If buyers need different quotes and your team loses track of who needs a call back, test an AI sales agent with those enquiries before choosing a plan."],
        ["What should I check before accepting a quote?", "Ask how many usage credits are included, what happens when they run out and which messaging charges or integrations are separate. For a custom CRM connection, describe which fields need to move and which team should receive each enquiry."],
      ],
    },
    zh: {
      label: "方案和价格",
      title: "马来西亚 WhatsApp AI 销售助手价格与方案｜TronSales",
      description: `自助版每月 ${diy.price}，指导启动版每年 ${guided.price}。了解两种方案的设置分工、团队培训，以及正式报价前需要确认的项目。`,
      question: "马来西亚 WhatsApp AI 自动回复系统多少钱？",
      answer: `TronSales 自助版约每月 ${diy.price}，指导启动版约每年 ${guided.price}，企业定制版按需报价。以上是参考价格，实际方案和价格会在演示时根据您的需求确认。`,
      sections: [
        ["折算到每个月差不多，为什么选指导启动版？", "区别在于谁来搭建。自助版由你的团队整理答案、设置和测试。指导启动版按年付费，包含一对一搭建指导、测试、调整和团队培训。"],
        ["每月多接几单才能回本？", "先从每单毛利里扣掉还没算进去的运费、佣金等。如果每单剩下的金额为零或负数，多接订单也无法收回系统费用。只有金额为正时，才用系统每月总费用除以这个金额，向上取整。比如每月总费用是 RM 500，每单剩下 RM 120，四单只有 RM 480，要多接五单才够。这只是预算示例，不代表实际销量。"],
        ["什么时候用普通自动回复就够了？", "如果顾客大多只问营业时间或要菜单，先试试固定回复。如果每位顾客都得单独报价，团队又常忘记跟进，就拿这类询价试一遍 AI 销售助手，再决定要不要买。"],
        ["确认报价前，要问清楚什么？", "先问每月包含多少使用积分、用完后怎么算，以及消息费用和系统对接是否另计。如果要接 CRM，准备好需要同步的字段和负责跟进的团队。"],
      ],
    },
    ms: {
      label: "Pelan dan harga",
      title: "Harga chatbot AI WhatsApp di Malaysia | TronSales",
      description: `Bandingkan DIY ${diy.price} sebulan dengan Pelancaran Berpandu ${guided.price} setahun. Lihat siapa sediakan chatbot dan apa yang perlu disemak dalam sebut harga.`,
      question: "Berapa harga chatbot AI WhatsApp di Malaysia?",
      answer: `TronSales DIY kira-kira ${diy.price} sebulan. Pelancaran Berpandu kira-kira ${guided.price} setahun. Pelan Perusahaan diberi sebut harga berasingan. Ini harga rujukan. Pelan dan harga sebenar akan disahkan semasa demo mengikut keperluan anda.`,
      sections: [
        ["Kenapa pilih Pelancaran Berpandu jika kos bulanannya nampak sama?", "Bezanya ialah siapa yang buat persediaan. Dengan DIY, pasukan anda sendiri menyediakan jawapan dan menguji perbualan. Pelancaran Berpandu dibil setahun sekali dan termasuk bantuan persediaan individu, ujian, pelarasan dan latihan pasukan."],
        ["Berapa banyak pesanan tambahan untuk menampung kos?", "Mulakan dengan untung kasar setiap pesanan, kemudian tolak kos lain yang naik setiap kali ada jualan. Jika bakinya sifar atau negatif, pesanan tambahan tidak dapat menampung kos chatbot. Jika positif, bahagikan jumlah kos chatbot bulanan dengan baki itu dan bundarkan ke atas. Pada RM 500 sebulan dan baki RM 120 setiap pesanan, empat pesanan tambahan hanya menampung RM 480. Anda perlukan lima. Ini contoh bajet, bukan ramalan jualan."],
        ["Bila auto reply biasa sudah cukup?", "Jika kebanyakan orang cuma mahu tahu waktu operasi atau pautan menu, cuba balasan tersimpan dulu. Jika pembeli perlukan sebut harga yang berbeza dan pasukan anda selalu terlupa siapa yang perlu dihubungi semula, uji ejen jualan AI dengan pertanyaan seperti itu sebelum memilih pelan."],
        ["Apa yang perlu disemak sebelum terima sebut harga?", "Tanya berapa kredit penggunaan yang termasuk, apa yang berlaku bila kredit habis, dan caj mesej atau integrasi mana yang dikira berasingan. Untuk sambungan CRM khas, terangkan medan mana yang perlu dipindahkan dan pasukan mana yang patut menerima setiap pertanyaan."],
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
    ms: {
      label: "Persediaan WhatsApp",
      title: "Persediaan WhatsApp Business untuk pembantu jualan AI | TronSales",
      description: "Semak nombor WhatsApp Business sedia ada, sediakan jawapan yang diluluskan dan uji bila AI patut serahkan pertanyaan kepada staf sebelum dilancarkan.",
      question: "Boleh guna nombor WhatsApp sedia ada?",
      answer: "Mungkin boleh. TronSales menggunakan WhatsApp Business API. Beritahu kami sama ada anda guna aplikasi WhatsApp Business, penyedia API atau kedua-duanya. Kekalkan persediaan semasa sehingga pasukan kami mengesahkan pilihan anda.",
      sections: [
        ["Perlu pindahkan nombor untuk demo?", "Tidak. Mulakan dengan satu soalan biasa dan jawapan yang telah diluluskan. Menempah demo tidak bermakna anda memberi akses akaun atau memindahkan nombor. Jangan sesekali hantar kata laluan, kod pengesahan atau kunci API dalam chat."],
        ["Apa yang perlu saya sediakan?", "Sediakan senarai produk, harga berserta tempoh bil, kawasan servis, waktu operasi dan peraturan selepas jualan. Tandakan diskaun yang perlukan kelulusan. Guna contoh rekaan, atau buang dulu nama dan maklumat hubungan pelanggan."],
        ["Bagaimana nak uji serahan kepada staf?", "Cuba tanya harga yang disenaraikan, kemudian minta diskaun khas. Pastikan pembantu AI guna harga yang diluluskan, serahkan soal diskaun kepada staf dan beri notis kepada staf yang betul. Uji penolakan juga: pelanggan yang menolak panggilan semula tidak boleh dianggap memberi kebenaran."],
        ["Adakah membuka WhatsApp bermakna demo sudah ditempah?", "Tidak. Anda boleh ubah mesej sebelum menghantarnya. Permintaan demo hanya memulakan perbualan. Masa demo ditempah selepas anda menerima pengesahan berasingan."],
      ],
    },
  },
  "whatsapp-automation": {
    en: {
      label: "WhatsApp sales automation",
      title: "WhatsApp automation for sales teams in Malaysia | TronSales",
      description: "See how to follow up after a WhatsApp quote, with a message for a Penang delivery enquiry, a stop rule and a checklist for handing off to sales.",
      question: "How do you follow up on a WhatsApp quote?",
      answer: "If the buyer agreed to a reminder, mention what they asked for and offer one useful next step. TronSales can follow up on routine enquiries. Leave special discounts and delivery promises to your team.",
      sections: [
        ["What can an AI sales agent ask that an auto-reply can’t?", "A saved reply can send a catalogue. An AI sales agent can use what the buyer already said to ask for the one detail missing from a quote. If they gave the quantity, ask about the product, not the quantity again."],
        ["“Can you deliver 20 boxes to Penang by Friday?”", "In this example, a packaging supplier sells three box sizes. A useful reply is: “Which size do you need? I’ll ask our team to check Friday delivery to Penang for 20 boxes.” A person should confirm stock, shipping cost and the delivery date before anyone makes a promise."],
        ["What should I say after sending a quote?", "If the buyer agreed to a reminder, pick up where you left off: “Hi, about the 20 boxes for Penang, would you like me to check the delivery cost or compare it with pickup?” Give them one useful choice. If they say they’ve ordered elsewhere, thank them and stop."],
        ["How do you check whether it helps?", "Review a few enquiries with your team. Did the buyer have to repeat anything? Did sales get the product, quantity, destination and deadline? Count confirmed orders separately from WhatsApp clicks."],
      ],
    },
    zh: {
      label: "WhatsApp 销售自动化",
      title: "马来西亚 WhatsApp 销售自动化：AI 如何跟进客户｜TronSales",
      description: "用一笔送往槟城的询价，看 AI 销售助手如何追问报价所需的资料、何时交给真人确认，以及顾客说不用了之后该怎么做。",
      question: "WhatsApp 报价后顾客没回，怎么跟进？",
      answer: "如果顾客同意你再联系，先提上次询问的产品，再问一个能帮他做决定的问题，比如要不要比较运费。TronSales 可以自动跟进这类询价，额外折扣和送货日期留给真人确认。",
      sections: [
        ["AI 销售助手和自动回复有什么不同？", "固定回复可以发产品目录。AI 销售助手会根据顾客说过的话，追问报价还缺的资料。比如顾客已经说要 20 箱，就不用再问数量，可以直接问规格。"],
        ["“要 20 箱，星期五能送到槟城吗？”", "这个示例里，商家有三种规格的纸箱。可以这样回：“请问您要哪种规格？我请同事查一下，20 箱能不能在星期五送到槟城。”库存、运费和到货日期都要等真人确认，不能先答应。"],
        ["发了报价，下一句怎么问？", "如果顾客同意你再联系，可以接着上次的话题问：“您好，上次您问的 20 箱纸箱，要帮您查送到槟城的运费，还是想比较一下自取的费用？”如果对方说“已经跟别人订了”，就谢谢对方，不再跟进。"],
        ["怎么判断自动化有没有帮上忙？", "和团队一起翻看几段询价记录。顾客有没有重复回答同一件事？销售接手时，能不能看出产品、数量、地点和期限？统计成交时，把确认的订单和 WhatsApp 点击分开算。"],
      ],
    },
    ms: {
      label: "Automasi jualan WhatsApp",
      title: "Automasi WhatsApp untuk pasukan jualan di Malaysia | TronSales",
      description: "Cara buat susulan selepas sebut harga WhatsApp: contoh mesej untuk pertanyaan penghantaran ke Pulau Pinang, bila perlu berhenti dan senarai semak serahan.",
      question: "Pelanggan senyap selepas sebut harga di WhatsApp? Begini cara susulan",
      answer: "Jika pembeli setuju untuk diingatkan, sebut apa yang mereka tanya dan tawarkan satu langkah seterusnya yang berguna. TronSales boleh buat susulan untuk pertanyaan rutin. Serahkan diskaun khas dan janji penghantaran kepada pasukan anda.",
      sections: [
        ["Apa yang ejen jualan AI boleh tanya, tetapi auto reply tidak boleh?", "Balasan tersimpan boleh menghantar katalog. Ejen jualan AI boleh guna apa yang pembeli sudah beritahu untuk bertanya satu butiran yang masih kurang untuk sebut harga. Jika mereka sudah beri kuantiti, tanya tentang produk, bukan kuantiti lagi."],
        ["“Boleh hantar 20 kotak ke Pulau Pinang sebelum Jumaat?”", "Dalam contoh ini, pembekal pembungkusan menjual tiga saiz kotak. Balasan yang berguna: “Saiz mana yang anda perlukan? Saya akan minta pasukan kami semak penghantaran 20 kotak ke Pulau Pinang sebelum Jumaat.” Staf perlu mengesahkan stok, kos penghantaran dan tarikh penghantaran sebelum sebarang janji dibuat."],
        ["Apa nak tanya selepas hantar sebut harga?", "Jika pembeli setuju untuk diingatkan, sambung dari perbualan terakhir: “Hai, tentang 20 kotak untuk Pulau Pinang, nak saya semak kos penghantaran atau bandingkan dengan ambil sendiri?” Beri mereka satu pilihan yang berguna. Jika mereka kata sudah tempah di tempat lain, ucapkan terima kasih dan berhenti."],
        ["Bagaimana nak tahu ia membantu?", "Semak beberapa pertanyaan bersama pasukan anda. Adakah pembeli perlu mengulang apa-apa? Adakah pasukan jualan dapat tahu produk, kuantiti, destinasi dan tarikh akhir? Kira pesanan yang disahkan secara berasingan daripada klik WhatsApp."],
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
    ms: {
      label: "Privasi laman web",
      title: "Privasi laman web dan pertanyaan WhatsApp | TronSales",
      description: "Cara laman web TronSales membuka WhatsApp, cara memilih pengukuran iklan pilihan dan cara bertanya pasukan kami tentang maklumat yang anda kongsi.",
      question: "Apa berlaku bila saya minta demo?",
      answer: "Butang ini membuka WhatsApp dengan mesej cadangan. Ia tidak menghantar mesej atau mengesahkan temu janji. WhatsApp memproses pautan itu sebaik sahaja anda membukanya, walaupun anda tidak menghantar mesej.",
      sections: [
        ["Siapa boleh lihat pertanyaan saya?", "Jika anda menghantar mesej, TronSales boleh guna maklumat hubungan WhatsApp anda dan apa yang anda kongsi untuk menjawab pertanyaan anda. Staf yang diberi kuasa mungkin menerima notifikasi dengan butiran berkaitan. Jangan masukkan kata laluan, maklumat pembayaran atau rekod peribadi pelanggan."],
        ["Apa yang laman web ini ukur?", "Perkhidmatan hosting memproses permintaan teknikal untuk memaparkan dan melindungi laman web ini. Apabila diaktifkan, pengukuran Meta Pixel pilihan memerlukan kebenaran anda. Meta mungkin menerima alamat halaman, maklumat pelayar dan peranti, pengecam, paparan halaman dan klik butang WhatsApp untuk pengukuran iklan. Kami tidak menambah mesej chat atau maklumat hubungan ke dalam acara tersebut."],
        ["Boleh saya ubah pilihan saya?", "Boleh. Jika pengukuran iklan tersedia, guna Tetapan kuki untuk membenarkan, menolak atau menarik balik kebenaran pada pelayar ini. Anda masih boleh minta demo tanpa bersetuju. Untuk membuang data pelayar sedia ada, kosongkan kuki dan storan laman ini dalam pelayar anda."],
        ["Ada soalan tentang maklumat yang anda kongsi?", "Hubungi TronSales di WhatsApp dan minta pasukan kami menyemak, membetulkan atau memadam maklumat anda, atau berhenti menghubungi anda. Anda boleh ubah mesej cadangan dulu."],
      ],
    },
  },
};
