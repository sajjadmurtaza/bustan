import type { SupportedLocale } from "@/i18n/config";
import type { SeoCopy } from "./seo-copy";
import { FEATURED_PUBLIC_ACTIVITIES, type PublicCategorySlug } from "./public-catalog";

const LOCALES: SupportedLocale[] = [
  "en",
  "ar",
  "ur",
  "ja",
  "de",
  "fr",
  "hi",
  "bn",
  "tr",
  "es",
  "id",
  "ko",
  "zh",
  "ru",
];

function all(rows: Record<SupportedLocale, SeoCopy>): Record<SupportedLocale, SeoCopy> {
  for (const locale of LOCALES) {
    if (!rows[locale]?.title || !rows[locale]?.description) {
      throw new Error(`Missing public SEO copy for ${locale}`);
    }
  }
  return rows;
}

export const ABOUT_COPY = all({
  en: {
    title: "About Bustan | Screen to real-world play for Muslim families",
    description:
      "Bustan is a local-first companion: a short picture practice, then a real activity at home. No ads, no public child profiles, no endless video.",
  },
  ar: {
    title: "عن بستان | من الشاشة إلى النشاط الحقيقي للعائلات المسلمة",
    description:
      "بستان رفيق محلي: تمرين مصوّر قصير ثم نشاط حقيقي في البيت. بلا إعلانات ولا ملفات عامة للأطفال ولا فيديو لا ينتهي.",
  },
  ur: {
    title: "بستان کے بارے میں | اسکرین سے حقیقی کھیل",
    description:
      "بستان مقامی ساتھی ہے: مختصر تصویری مشق، پھر گھر پر حقیقی سرگرمی۔ کوئی اشتہار، عوامی بچوں کے پروفائل یا لامتناہی ویڈیو نہیں۔",
  },
  ja: {
    title: "Bustanについて｜画面から実世界の遊びへ",
    description:
      "短い絵の練習のあと、家庭で本物の活動を。広告なし、子どもの公開プロフィールなし、終わりのない動画なし。",
  },
  de: {
    title: "Über Bustan | Vom Bildschirm ins echte Spiel",
    description:
      "Kurze Bildübung, dann eine echte Aktivität zu Hause. Keine Werbung, keine öffentlichen Kinderprofile, kein Endlosvideo.",
  },
  fr: {
    title: "À propos de Bustan | De l’écran au jeu réel",
    description:
      "Un court exercice illustré, puis une vraie activité à la maison. Sans pub, sans profils enfants publics, sans vidéo sans fin.",
  },
  hi: {
    title: "बुस्तान के बारे में | स्क्रीन से असली खेल तक",
    description:
      "छोटी चित्र अभ्यास, फिर घर पर असली गतिविधि। विज्ञापन नहीं, बच्चों की सार्वजनिक प्रोफ़ाइल नहीं, अंतहीन वीडियो नहीं।",
  },
  bn: {
    title: "বুস্তান সম্পর্কে | পর্দা থেকে আসল খেলা",
    description:
      "ছোট ছবির অনুশীলন, তারপর বাড়িতে আসল কাজ। বিজ্ঞাপন নেই, শিশুর পাবলিক প্রোফাইল নেই, শেষহীন ভিডিও নেই।",
  },
  tr: {
    title: "Bustan hakkında | Ekrandan gerçek oyuna",
    description:
      "Kısa resimli alıştırma, sonra evde gerçek bir etkinlik. Reklam yok, herkese açık çocuk profili yok, bitmeyen video yok.",
  },
  es: {
    title: "Sobre Bustan | De la pantalla al juego real",
    description:
      "Un ejercicio ilustrado breve y luego una actividad real en casa. Sin anuncios, sin perfiles públicos de niños ni vídeo sin fin.",
  },
  id: {
    title: "Tentang Bustan | Dari layar ke permainan nyata",
    description:
      "Latihan bergambar singkat, lalu kegiatan nyata di rumah. Tanpa iklan, tanpa profil anak publik, tanpa video tanpa akhir.",
  },
  ko: {
    title: "Bustan 소개 | 화면에서 실제 놀이로",
    description:
      "짧은 그림 연습 다음, 집에서 진짜 활동. 광고 없음, 아이 공개 프로필 없음, 끝없는 영상 없음.",
  },
  zh: {
    title: "关于 Bustan | 从屏幕到真实玩耍",
    description:
      "先做一小段图画练习，再到家里做同样的事。无广告、无儿童公开主页、无没完没了的视频。",
  },
  ru: {
    title: "О Bustan | От экрана к настоящей игре",
    description:
      "Короткая картинка, затем то же дело дома. Без рекламы, без открытых детских профилей и бесконечного видео.",
  },
});

export const CATALOG_COPY = all({
  en: {
    title: "Real-world activities for kids | Bustan",
    description:
      "Short indoor and outdoor missions for ages 3–8: think, build, grow, move, create, and character. Each page includes safety and parent notes.",
  },
  ar: {
    title: "أنشطة واقعية للأطفال | بستان",
    description:
      "مهمات قصيرة داخل البيت وخارجه لأعمار 3–8: تفكير وبناء ونمو وحركة وإبداع وخلق. كل صفحة فيها سلامة وملاحظات للوالدين.",
  },
  ur: {
    title: "بچوں کے لیے حقیقی سرگرمیاں | بستان",
    description:
      "عمر 3–8 کے لیے مختصر اندرونی اور بیرونی مشن۔ ہر صفحے پر حفاظت اور والدین کی نوٹ۔",
  },
  ja: {
    title: "子ども向け実世界の活動｜Bustan",
    description:
      "3〜8歳の短い室内・屋外ミッション。考える・作る・育てる・体・想像・徳。各ページに安全と保護者メモ。",
  },
  de: {
    title: "Echte Aktivitäten für Kinder | Bustan",
    description:
      "Kurze Innen- und Außenmissionen für 3–8 Jahre. Jede Seite hat Sicherheit und Elternhinweise.",
  },
  fr: {
    title: "Activités réelles pour enfants | Bustan",
    description:
      "Missions courtes intérieur et extérieur pour 3–8 ans. Chaque page indique sécurité et notes parents.",
  },
  hi: {
    title: "बच्चों के लिए असली गतिविधियाँ | बुस्तान",
    description:
      "3–8 वर्ष की छोटी घरेलू और बाहरी गतिविधियाँ। हर पृष्ठ पर सुरक्षा और अभिभावक नोट।",
  },
  bn: {
    title: "শিশুদের জন্য বাস্তব কাজ | বুস্তান",
    description: "৩–৮ বছরের ছোট ঘর ও বাইরের কাজ। প্রতি পাতায় নিরাপত্তা ও অভিভাবক নোট।",
  },
  tr: {
    title: "Çocuklar için gerçek etkinlikler | Bustan",
    description:
      "3–8 yaş için kısa iç ve dış görevler. Her sayfada güvenlik ve ebeveyn notu vardır.",
  },
  es: {
    title: "Actividades reales para niños | Bustan",
    description:
      "Misiones cortas de interior y exterior para 3–8 años. Cada página incluye seguridad y notas para padres.",
  },
  id: {
    title: "Kegiatan nyata untuk anak | Bustan",
    description:
      "Misi singkat dalam dan luar ruangan untuk usia 3–8. Setiap halaman punya keselamatan dan catatan orang tua.",
  },
  ko: {
    title: "아이들을 위한 실제 활동 | Bustan",
    description:
      "3–8세를 위한 짧은 실내·야외 미션. 각 페이지에 안전과 보호자 안내가 있습니다.",
  },
  zh: {
    title: "给孩子的真实活动 | Bustan",
    description: "3–8 岁的室内外短任务。每页都有安全和家长说明。",
  },
  ru: {
    title: "Настоящие занятия для детей | Bustan",
    description:
      "Короткие домашние и уличные миссии для 3–8 лет. На каждой странице безопасность и заметки для родителей.",
  },
});

export const CATEGORY_COPY: Record<
  PublicCategorySlug,
  Record<SupportedLocale, SeoCopy>
> = {
  think: all({
    en: {
      title: "Thinking activities for kids | Bustan",
      description:
        "Compare, notice, and sort with short real-world thinking missions. The screen only rehearses; the room does the work.",
    },
    ar: {
      title: "أنشطة التفكير للأطفال | بستان",
      description:
        "قارن ولاحظ ورتّب في مهمات تفكير قصيرة. الشاشة تمرين فقط؛ الغرفة هي العمل.",
    },
    ur: {
      title: "بچوں کے لیے سوچنے کی سرگرمیاں | بستان",
      description:
        "مختصر حقیقی سوچ کے مشن میں موازنہ کریں، دیکھیں اور ترتیب دیں۔ اسکرین صرف مشق ہے؛ کام کمرے میں ہوتا ہے۔",
    },
    ja: {
      title: "子どもの考える活動｜Bustan",
      description:
        "比べる・気づく・分ける短い思考ミッション。画面は練習だけで、仕事は部屋でします。",
    },
    de: {
      title: "Denkspiele für Kinder | Bustan",
      description:
        "Vergleichen, merken, sortieren: kurze Denkmissionen. Der Bildschirm übt nur; der Raum macht die Arbeit.",
    },
    fr: {
      title: "Activités de réflexion pour enfants | Bustan",
      description:
        "Comparer, remarquer, trier dans de courtes missions. L’écran répète seulement ; la pièce fait le travail.",
    },
    hi: {
      title: "बच्चों के लिए सोचने की गतिविधियाँ | बुस्तान",
      description:
        "छोटे सोच मिशन में तुलना, ध्यान और छँटाई। स्क्रीन सिर्फ़ अभ्यास है; काम कमरे में होता है।",
    },
    bn: {
      title: "শিশুদের চিন্তার কাজ | বুস্তান",
      description:
        "ছোট চিন্তার মিশনে তুলনা, খেয়াল ও সাজানো। পর্দা শুধু অনুশীলন; কাজ ঘরে হয়।",
    },
    tr: {
      title: "Çocuklar için düşünme etkinlikleri | Bustan",
      description:
        "Kısa düşünme görevlerinde karşılaştır, fark et, sırala. Ekran yalnızca prova; iş odada olur.",
    },
    es: {
      title: "Actividades de pensamiento para niños | Bustan",
      description:
        "Compara, observa y ordena en misiones cortas. La pantalla solo ensaya; el trabajo está en la habitación.",
    },
    id: {
      title: "Kegiatan berpikir untuk anak | Bustan",
      description:
        "Bandingkan, perhatikan, dan urutkan dalam misi singkat. Layar hanya latihan; kerja terjadi di ruangan.",
    },
    ko: {
      title: "아이들을 위한 생각 활동 | Bustan",
      description:
        "비교하고, 살피고, 나누는 짧은 생각 미션. 화면은 연습일 뿐, 진짜는 방에서 합니다.",
    },
    zh: {
      title: "给孩子的思考活动 | Bustan",
      description: "比较、注意、分类的短思考任务。屏幕只是排练，房间才是功课。",
    },
    ru: {
      title: "Занятия на мышление | Bustan",
      description:
        "Сравнивать, замечать, сортировать в коротких миссиях. Экран только репетирует; работает комната.",
    },
  }),
  build: all({
    en: {
      title: "Building activities for kids | Bustan",
      description:
        "Cardboard, tape, and simple tests. Children try a structure, then fix it with their hands.",
    },
    ar: {
      title: "أنشطة البناء للأطفال | بستان",
      description: "كرتون وشريط واختبارات بسيطة. يجرّب الطفل بنية ثم يصلحها بيديه.",
    },
    ur: {
      title: "بچوں کے لیے بنانے کی سرگرمیاں | بستان",
      description:
        "گتے، ٹیپ اور سادہ آزمائشیں۔ بچہ ڈھانچہ بناتا ہے پھر ہاتھوں سے درست کرتا ہے۔",
    },
    ja: {
      title: "子どもの工作活動｜Bustan",
      description: "段ボール、テープ、簡単な試し。子どもが形を作り、手で直します。",
    },
    de: {
      title: "Bauen für Kinder | Bustan",
      description:
        "Karton, Klebeband und einfache Tests. Kinder versuchen eine Struktur und bessern sie mit den Händen aus.",
    },
    fr: {
      title: "Activités de construction pour enfants | Bustan",
      description:
        "Carton, ruban et tests simples. L’enfant essaie une structure, puis la corrige de ses mains.",
    },
    hi: {
      title: "बच्चों के लिए बनाने की गतिविधियाँ | बुस्तान",
      description:
        "गत्ता, टेप और सरल जाँच। बच्चा ढाँचा बनाता है, फिर हाथों से सुधारता है।",
    },
    bn: {
      title: "শিশুদের নির্মাণ কাজ | বুস্তান",
      description: "কার্টন, টেপ ও সহজ পরীক্ষা। শিশু কাঠামো করে, পরে হাতে ঠিক করে।",
    },
    tr: {
      title: "Çocuklar için yapım etkinlikleri | Bustan",
      description:
        "Mukavva, bant ve basit denemeler. Çocuk bir yapı dener, sonra elleriyle düzeltir.",
    },
    es: {
      title: "Actividades de construcción para niños | Bustan",
      description:
        "Cartón, cinta y pruebas simples. El niño prueba una estructura y la arregla con las manos.",
    },
    id: {
      title: "Kegiatan membangun untuk anak | Bustan",
      description:
        "Kardus, pita, dan uji sederhana. Anak mencoba struktur, lalu memperbaikinya dengan tangan.",
    },
    ko: {
      title: "아이들을 위한 만들기 활동 | Bustan",
      description: "골판지, 테이프, 간단한 시험. 아이가 구조를 시도한 뒤 손으로 고칩니다.",
    },
    zh: {
      title: "给孩子的搭建活动 | Bustan",
      description: "纸箱、胶带和简单测试。孩子先试结构，再用手修好。",
    },
    ru: {
      title: "Занятия на строительство | Bustan",
      description:
        "Картон, скотч и простые проверки. Ребёнок пробует конструкцию, потом чинит руками.",
    },
  }),
  grow: all({
    en: {
      title: "Nature and growing activities for kids | Bustan",
      description:
        "Beans, clouds, leaves, and outdoor noticing. Care for something living or look at the real sky.",
    },
    ar: {
      title: "أنشطة الطبيعة والنمو للأطفال | بستان",
      description: "فاصوليا وغيم وأوراق وملاحظة في الخارج. اعتنِ بحيّ أو انظر إلى السماء.",
    },
    ur: {
      title: "فطرت اور اگانے کی سرگرمیاں | بستان",
      description:
        "پھلیاں، بادل، پتے اور باہر دیکھنا۔ کسی جاندار کی دیکھ بھال یا اصلی آسمان دیکھیں۔",
    },
    ja: {
      title: "自然と育てる活動｜Bustan",
      description:
        "豆、雲、葉、外での観察。生きものを世話するか、本物の空を見ます。",
    },
    de: {
      title: "Natur und Wachsen | Bustan",
      description:
        "Bohnen, Wolken, Blätter und draußen schauen. Pflege etwas Lebendes oder sieh den echten Himmel.",
    },
    fr: {
      title: "Nature et jardinage pour enfants | Bustan",
      description:
        "Haricots, nuages, feuilles et observation dehors. Soigner un vivant ou regarder le vrai ciel.",
    },
    hi: {
      title: "प्रकृति और उगाने की गतिविधियाँ | बुस्तान",
      description:
        "सेम, बादल, पत्ते और बाहर देखना। किसी जीव की देखभाल करें या असली आकाश देखें।",
    },
    bn: {
      title: "প্রকৃতি ও বাড়ানোর কাজ | বুস্তান",
      description: "শিম, মেঘ, পাতা ও বাইরে দেখা। জীবন্ত কিছুর যত্ন বা আকাশ দেখা।",
    },
    tr: {
      title: "Doğa ve yetiştirme etkinlikleri | Bustan",
      description:
        "Fasulye, bulut, yaprak ve dışarıda bakmak. Canlı bir şeye bakmak veya gerçek gökyüzüne bakmak.",
    },
    es: {
      title: "Naturaleza y cultivo para niños | Bustan",
      description:
        "Frijoles, nubes, hojas y mirar afuera. Cuida algo vivo o mira el cielo de verdad.",
    },
    id: {
      title: "Alam dan menanam untuk anak | Bustan",
      description:
        "Kacang, awan, daun, dan melihat di luar. Jaga sesuatu yang hidup atau lihat langit sungguhan.",
    },
    ko: {
      title: "자연과 키우기 활동 | Bustan",
      description:
        "콩, 구름, 잎, 바깥에서 살피기. 살아 있는 것을 돌보거나 진짜 하늘을 봅니다.",
    },
    zh: {
      title: "自然与种植活动 | Bustan",
      description: "豆子、云、叶子，以及户外观察。照料活物，或看看真正的天空。",
    },
    ru: {
      title: "Природа и рост | Bustan",
      description:
        "Фасоль, облака, листья и наблюдение снаружи. Ухаживать за живым или смотреть в небо.",
    },
  }),
  create: all({
    en: {
      title: "Making and drawing activities for kids | Bustan",
      description:
        "Thankful drawings, tiny books, and making with scraps. Creation is a short making time, not a content feed.",
    },
    ar: {
      title: "أنشطة الرسم والصنع للأطفال | بستان",
      description: "رسوم شكر وكتب صغيرة وصنع من بقايا. وقت صنع قصير لا جدول محتوى.",
    },
    ur: {
      title: "بنانے اور کھینچنے کی سرگرمیاں | بستان",
      description:
        "شکریہ کی تصویریں، چھوٹی کتابیں اور بچے ہوئے ٹکڑوں سے بنانا۔ مختصر بنانے کا وقت، مواد کی فیڈ نہیں۔",
    },
    ja: {
      title: "描く・作る活動｜Bustan",
      description:
        "ありがとうの絵、小さな本、端切れづくり。短い制作の時間であり、配信ではありません。",
    },
    de: {
      title: "Malen und Basteln | Bustan",
      description:
        "Dankbilder, Mini-Bücher und Reste. Kurze Machzeit, kein Content-Feed.",
    },
    fr: {
      title: "Dessin et fabrication pour enfants | Bustan",
      description:
        "Dessins de gratitude, petits livres, chutes. Un court temps de faire, pas un flux de contenus.",
    },
    hi: {
      title: "बनाने और चित्र बनाने की गतिविधियाँ | बुस्तान",
      description:
        "धन्यवाद चित्र, छोटी किताबें, कतरनों से बनाना। छोटा बनाने का समय, कंटेंट फ़ीड नहीं।",
    },
    bn: {
      title: "আঁকা ও তৈরির কাজ | বুস্তান",
      description:
        "কৃতজ্ঞতার ছবি, ছোট বই, টুকরো দিয়ে তৈরি। ছোট তৈরির সময়, কনটেন্ট ফিড নয়।",
    },
    tr: {
      title: "Çizme ve yapma etkinlikleri | Bustan",
      description:
        "Şükür resimleri, minik kitaplar, artıklarla yapmak. Kısa yapma zamanı, içerik akışı değil.",
    },
    es: {
      title: "Dibujo y creación para niños | Bustan",
      description:
        "Dibujos de agradecimiento, libritos y recortes. Un rato corto de hacer, no un feed.",
    },
    id: {
      title: "Menggambar dan membuat untuk anak | Bustan",
      description:
        "Gambar syukur, buku kecil, dan sisa bahan. Waktu membuat singkat, bukan umpan konten.",
    },
    ko: {
      title: "그리고 만들기 활동 | Bustan",
      description:
        "감사 그림, 작은 책, 조각으로 만들기. 짧은 만드는 시간이지 콘텐츠 피드가 아닙니다.",
    },
    zh: {
      title: "绘画与制作活动 | Bustan",
      description: "感恩画、小书、边角料制作。这是一段短的动手时间，不是内容流。",
    },
    ru: {
      title: "Рисование и мастерить | Bustan",
      description:
        "Рисунки благодарности, крошечные книги, поделки из обрезков. Короткое время делать, не лента контента.",
    },
  }),
  move: all({
    en: {
      title: "Movement activities for kids | Bustan",
      description:
        "Jump, crawl, walk, and stretch on a safe path at home. Pictures first, then the floor.",
    },
    ar: {
      title: "أنشطة الحركة للأطفال | بستان",
      description: "اقفز وزحف وامشِ على مسار آمن في البيت. صور أولاً ثم الأرض.",
    },
    ur: {
      title: "بچوں کے لیے حرکت کی سرگرمیاں | بستان",
      description:
        "گھر میں محفوظ راستے پر کودو، رینگو، چلو اور کھینچو۔ پہلے تصویریں، پھر فرش۔",
    },
    ja: {
      title: "子どもの体を動かす活動｜Bustan",
      description: "家の安全な道で跳ぶ・はう・歩く・伸ばす。絵のあと、床へ。",
    },
    de: {
      title: "Bewegung für Kinder | Bustan",
      description:
        "Springen, krabbeln, gehen und strecken auf einem sicheren Weg zu Hause. Bilder zuerst, dann der Boden.",
    },
    fr: {
      title: "Activités de mouvement pour enfants | Bustan",
      description:
        "Sauter, ramper, marcher et s’étirer sur un chemin sûr à la maison. D’abord les images, puis le sol.",
    },
    hi: {
      title: "बच्चों के लिए हलचल की गतिविधियाँ | बुस्तान",
      description:
        "घर में सुरक्षित रास्ते पर कूदो, रेंगो, चलो और खिंचाव करो। पहले चित्र, फिर फ़र्श।",
    },
    bn: {
      title: "শিশুদের নড়াচড়ার কাজ | বুস্তান",
      description: "বাড়িতে নিরাপদ পথে লাফাও, হামাগুড়ি, হাঁটো। আগে ছবি, পরে মেঝে।",
    },
    tr: {
      title: "Çocuklar için hareket etkinlikleri | Bustan",
      description:
        "Evde güvenli bir yolda zıpla, sürün, yürü, esne. Önce resimler, sonra yer.",
    },
    es: {
      title: "Actividades de movimiento para niños | Bustan",
      description:
        "Salta, gatea, camina y estírate en un camino seguro en casa. Primero las fotos, luego el suelo.",
    },
    id: {
      title: "Kegiatan gerak untuk anak | Bustan",
      description:
        "Lompat, merangkak, jalan, dan meregang di jalur aman di rumah. Gambar dulu, lalu lantai.",
    },
    ko: {
      title: "아이들을 위한 몸 활동 | Bustan",
      description: "집에서 안전한 길로 뛰고, 기고, 걷고, 뻗기. 그림 먼저, 그다음 바닥.",
    },
    zh: {
      title: "给孩子的运动活动 | Bustan",
      description: "在家里安全的路上跳、爬、走、伸展。先看图，再到地板上。",
    },
    ru: {
      title: "Движение для детей | Bustan",
      description:
        "Прыгать, ползать, ходить и тянуться по безопасному пути дома. Сначала картинки, потом пол.",
    },
  }),
  character: all({
    en: {
      title: "Character and kindness activities for kids | Bustan",
      description:
        "Kindness, helping at meals, and gratitude practiced as real acts. No points. Islamic notes stay reviewed and modest.",
    },
    ar: {
      title: "أنشطة الخلق واللطف للأطفال | بستان",
      description:
        "لطف ومساعدة على المائدة وشكر كأفعال حقيقية. بلا نقاط. الملاحظات الإسلامية مراجعة ومعتدلة.",
    },
    ur: {
      title: "اخلاق اور مہربانی کی سرگرمیاں | بستان",
      description:
        "مہربانی، کھانے میں مدد اور شکر حقیقی عمل کے طور پر۔ کوئی پوائنٹس نہیں۔ اسلامی نوٹس جائزہ شدہ اور سادہ رہتے ہیں۔",
    },
    ja: {
      title: "やさしさと品格の活動｜Bustan",
      description:
        "やさしさ、食事の手伝い、感謝を本物の行為に。点数なし。イスラームの注記は控えめで確認済み。",
    },
    de: {
      title: "Charakter und Güte | Bustan",
      description:
        "Güte, Hilfe beim Essen und Dank als echte Taten. Keine Punkte. Islamische Hinweise bleiben geprüft und bescheiden.",
    },
    fr: {
      title: "Caractère et bonté pour enfants | Bustan",
      description:
        "Bonté, aide au repas et gratitude comme vrais actes. Pas de points. Les notes islamiques restent relues et modestes.",
    },
    hi: {
      title: "चरित्र और दया की गतिविधियाँ | बुस्तान",
      description:
        "दया, भोजन में मदद और कृतज्ञता असली काम के रूप में। अंक नहीं। इस्लामी नोट जाँचे हुए और सादे रहते हैं।",
    },
    bn: {
      title: "চরিত্র ও দয়ার কাজ | বুস্তান",
      description:
        "দয়া, খাবারে সাহায্য, কৃতজ্ঞতা সত্য কাজ হিসেবে। পয়েন্ট নেই। ইসলামি নোট পর্যালোচিত ও সংযত।",
    },
    tr: {
      title: "Karakter ve nezaket etkinlikleri | Bustan",
      description:
        "Nezaket, yemekte yardım ve şükür gerçek işler olarak. Puan yok. İslami notlar gözden geçirilmiş ve sade kalır.",
    },
    es: {
      title: "Carácter y amabilidad para niños | Bustan",
      description:
        "Amabilidad, ayuda en las comidas y gratitud como actos reales. Sin puntos. Las notas islámicas siguen revisadas y modestas.",
    },
    id: {
      title: "Karakter dan kebaikan untuk anak | Bustan",
      description:
        "Kebaikan, membantu makan, dan syukur sebagai perbuatan nyata. Tanpa poin. Catatan Islam tetap ditinjau dan sederhana.",
    },
    ko: {
      title: "친절과 성품 활동 | Bustan",
      description:
        "친절, 식사 돕기, 감사를 실제 행동으로. 점수 없음. 이슬람 안내는 검토되고 검소합니다.",
    },
    zh: {
      title: "品格与善意活动 | Bustan",
      description:
        "把善意、帮忙吃饭、感恩做成真实行动。没有分数。伊斯兰说明经过审阅、保持克制。",
    },
    ru: {
      title: "Характер и доброта | Bustan",
      description:
        "Доброта, помощь за столом и благодарность как настоящие поступки. Без очков. Исламские заметки скромные и проверенные.",
    },
  }),
};

export const AGE_COPY = {
  "age-3-5": all({
    en: {
      title: "Activities for ages 3–5 | Bustan",
      description:
        "Shorter steps, larger pictures, and nearby adult help. Choose missions a little child can finish without a long sit.",
    },
    ar: {
      title: "أنشطة لأعمار 3–5 | بستان",
      description:
        "خطوات أقصر وصور أكبر ومساعدة قريبة. اختر مهمات يتمّها الطفل الصغير دون جلوس طويل.",
    },
    ur: {
      title: "عمر 3–5 کی سرگرمیاں | بستان",
      description:
        "مختصر قدم، بڑی تصویریں، قریبی مدد۔ چھوٹا بچہ لمبی نشست کے بغیر مکمل کرے۔",
    },
    ja: {
      title: "3〜5歳の活動｜Bustan",
      description:
        "短い手順、大きな絵、近くの大人が支える。長い着席なしで終えられるミッションを。",
    },
    de: {
      title: "Aktivitäten für 3–5 Jahre | Bustan",
      description:
        "Kürzere Schritte, größere Bilder, eine erwachsene Person in der Nähe. Missionen, die ein kleines Kind schaffen kann.",
    },
    fr: {
      title: "Activités 3–5 ans | Bustan",
      description:
        "Étapes plus courtes, grandes images, adulte tout près. Des missions qu’un petit enfant peut finir.",
    },
    hi: {
      title: "3–5 वर्ष की गतिविधियाँ | बुस्तान",
      description:
        "छोटे कदम, बड़ी तस्वीरें, पास में बड़ा व्यक्ति। छोटी बैठक में पूरी हो।",
    },
    bn: {
      title: "৩–৫ বছরের কাজ | বুস্তান",
      description: "ছোট ধাপ, বড় ছবি, কাছে একজন বড়। ছোট শিশু যেন শেষ করতে পারে।",
    },
    tr: {
      title: "3–5 yaş etkinlikleri | Bustan",
      description:
        "Daha kısa adımlar, büyük resimler, yakında bir yetişkin. Küçük çocuğun bitireceği görevler.",
    },
    es: {
      title: "Actividades para 3–5 años | Bustan",
      description:
        "Pasos más cortos, dibujos grandes y un adulto cerca. Misiones que un niño pequeño puede terminar.",
    },
    id: {
      title: "Kegiatan usia 3–5 | Bustan",
      description:
        "Langkah lebih pendek, gambar besar, orang dewasa di dekatnya. Misi yang bisa diselesaikan anak kecil.",
    },
    ko: {
      title: "3–5세 활동 | Bustan",
      description:
        "더 짧은 단계, 큰 그림, 가까이 있는 어른. 어린 아이가 오래 앉지 않고 끝낼 수 있는 미션.",
    },
    zh: {
      title: "3–5 岁活动 | Bustan",
      description: "步骤更短、图画更大、大人就在旁边。选小孩坐不久也能完成的任务。",
    },
    ru: {
      title: "Занятия для 3–5 лет | Bustan",
      description:
        "Короче шаги, крупнее картинки, взрослый рядом. Миссии, которые маленький ребёнок может закончить.",
    },
  }),
  "age-6-8": all({
    en: {
      title: "Activities for ages 6–8 | Bustan",
      description:
        "A bit more independence: measuring, building, and helping at home. Still short. Still offline after a few minutes.",
    },
    ar: {
      title: "أنشطة لأعمار 6–8 | بستان",
      description:
        "استقلال أكثر قليلاً: قياس وبناء ومساعدة في البيت. ما زالت قصيرة ثم خارج الشاشة.",
    },
    ur: {
      title: "عمر 6–8 کی سرگرمیاں | بستان",
      description:
        "تھوڑی آزادی: ماپنا، بنانا، گھر میں مدد۔ پھر بھی مختصر، پھر اسکرین سے باہر۔",
    },
    ja: {
      title: "6〜8歳の活動｜Bustan",
      description: "少し自立して測る・作る・家事を手伝う。短く、数分で画面を離れます。",
    },
    de: {
      title: "Aktivitäten für 6–8 Jahre | Bustan",
      description:
        "Etwas mehr Selbstständigkeit: messen, bauen, im Haushalt helfen. Kurz, dann offline.",
    },
    fr: {
      title: "Activités 6–8 ans | Bustan",
      description:
        "Un peu plus d’autonomie : mesurer, construire, aider à la maison. Toujours court, puis hors écran.",
    },
    hi: {
      title: "6–8 वर्ष की गतिविधियाँ | बुस्तान",
      description:
        "थोड़ी स्वतंत्रता: नापना, बनाना, घर में मदद। फिर भी छोटी, फिर स्क्रीन से बाहर।",
    },
    bn: {
      title: "৬–৮ বছরের কাজ | বুস্তান",
      description: "একটু স্বাধীনতা: মাপা, গড়া, বাড়িতে সাহায্য। তারপর পর্দার বাইরে।",
    },
    tr: {
      title: "6–8 yaş etkinlikleri | Bustan",
      description:
        "Biraz daha bağımsızlık: ölçmek, yapmak, evde yardım. Kısa, sonra ekran dışı.",
    },
    es: {
      title: "Actividades para 6–8 años | Bustan",
      description:
        "Un poco más de autonomía: medir, construir, ayudar en casa. Sigue siendo breve y luego fuera de la pantalla.",
    },
    id: {
      title: "Kegiatan usia 6–8 | Bustan",
      description:
        "Sedikit lebih mandiri: mengukur, membangun, membantu di rumah. Tetap singkat, lalu lepas dari layar.",
    },
    ko: {
      title: "6–8세 활동 | Bustan",
      description:
        "조금 더 스스로: 재고, 만들고, 집에서 돕기. 여전히 짧고, 몇 분이면 화면을 떠납니다.",
    },
    zh: {
      title: "6–8 岁活动 | Bustan",
      description: "多一点自己来：量一量、搭一搭、在家帮忙。仍然很短，几分钟后离开屏幕。",
    },
    ru: {
      title: "Занятия для 6–8 лет | Bustan",
      description:
        "Чуть больше самостоятельности: мерить, строить, помогать дома. Всё ещё коротко, потом без экрана.",
    },
  }),
} as const;

export const GUIDE_COPY = {
  "screen-free-muslim-kids": all({
    en: {
      title: "Screen-free activities for Muslim kids | Bustan",
      description:
        "Replace a cartoon block with one short real activity. Practical ideas for Muslim families who want less passive screen time.",
    },
    ar: {
      title: "أنشطة بلا شاشة للأطفال المسلمين | بستان",
      description:
        "استبدل وقت الرسوم بنشاط حقيقي قصير. أفكار عملية للعائلات التي تريد وقت شاشة أقل سلبية.",
    },
    ur: {
      title: "مسلم بچوں کے لیے اسکرین فری سرگرمیاں | بستان",
      description: "کارٹون کی جگہ ایک مختصر حقیقی سرگرمی۔ کم غیر فعال اسکرین وقت کے لیے۔",
    },
    ja: {
      title: "ムスリムの子ども向けスクリーンフリー活動｜Bustan",
      description: "アニメの枠を一つの短い実活動に。受動的な画面時間を減らしたい家庭へ。",
    },
    de: {
      title: "Bildschirmfreie Aktivitäten für muslimische Kinder | Bustan",
      description:
        "Tauschen Sie einen Zeichentrickblock gegen eine kurze echte Aktivität. Weniger passives Bildschirmzeit.",
    },
    fr: {
      title: "Activités sans écran pour enfants musulmans | Bustan",
      description:
        "Remplacez un dessin animé par une courte activité réelle. Moins de temps d’écran passif.",
    },
    hi: {
      title: "मुस्लिम बच्चों के लिए स्क्रीन-मुक्त गतिविधियाँ | बुस्तान",
      description: "कार्टून की जगह एक छोटी असली गतिविधि। कम निष्क्रिय स्क्रीन समय।",
    },
    bn: {
      title: "মুসলিম শিশুদের জন্য স্ক্রিন-মুক্ত কাজ | বুস্তান",
      description: "কার্টুনের জায়গায় একটি ছোট আসল কাজ। কম নিষ্ক্রিয় পর্দার সময়।",
    },
    tr: {
      title: "Müslüman çocuklar için ekransız etkinlikler | Bustan",
      description:
        "Bir çizgi film bloğunu kısa gerçek bir etkinlikle değiştirin. Daha az pasif ekran.",
    },
    es: {
      title: "Actividades sin pantalla para niños musulmanes | Bustan",
      description:
        "Sustituya un rato de dibujos por una actividad real breve. Menos pantalla pasiva.",
    },
    id: {
      title: "Kegiatan tanpa layar untuk anak Muslim | Bustan",
      description:
        "Ganti waktu kartun dengan satu kegiatan nyata yang singkat. Lebih sedikit layar pasif.",
    },
    ko: {
      title: "무슬림 아이를 위한 스크린 프리 활동 | Bustan",
      description:
        "만화 한 편 대신 짧은 실제 활동 하나. 수동적인 화면 시간을 줄이고 싶은 가정을 위해.",
    },
    zh: {
      title: "穆斯林孩子的少屏幕活动 | Bustan",
      description: "用一件短的真实事，换掉一段动画片。给想减少被动看屏的家庭。",
    },
    ru: {
      title: "Занятия без экрана для мусульманских детей | Bustan",
      description:
        "Замените мультфильм одной короткой настоящей деятельностью. Меньше пассивного экрана.",
    },
  }),
  "islamic-character-for-kids": all({
    en: {
      title: "Islamic character activities for kids | Bustan",
      description:
        "Kindness, gratitude, and helping at home as real acts. Sources stay modest and reviewed. No AI rulings.",
    },
    ar: {
      title: "أنشطة الخلق الإسلامي للأطفال | بستان",
      description:
        "اللطف والشكر والمساعدة في البيت كأفعال حقيقية. المصادر معتدلة ومراجعة. لا أحكام من الذكاء الاصطناعي.",
    },
    ur: {
      title: "بچوں کے لیے اسلامی کردار کی سرگرمیاں | بستان",
      description: "لطف، شکر، گھر میں مدد حقیقی عمل کے طور پر۔ مصادر سادہ اور جائزہ شدہ۔",
    },
    ja: {
      title: "子ども向けイスラームの徳の活動｜Bustan",
      description:
        "優しさ・感謝・家事の手伝いを実行為として。出典は控えめで確認済み。AIの法判断なし。",
    },
    de: {
      title: "Islamische Charakterübungen für Kinder | Bustan",
      description:
        "Freundlichkeit, Dankbarkeit und Hilfe zu Hause als echte Taten. Quellen bleiben bescheiden und geprüft. Keine KI-Rechtsurteile.",
    },
    fr: {
      title: "Activités de caractère islamique pour enfants | Bustan",
      description:
        "Gentillesse, gratitude et aide à la maison comme actes réels. Sources modestes et relues. Pas de fatwas générées par IA.",
    },
    hi: {
      title: "बच्चों के लिए इस्लामी चरित्र गतिविधियाँ | बुस्तान",
      description: "दया, शुक्र, घर में मदद असली काम के रूप में। स्रोत सादे और जाँचे हुए।",
    },
    bn: {
      title: "শিশুদের ইসলামি চরিত্রের কাজ | বুস্তান",
      description: "দয়া, শুকর, বাড়িতে সাহায্য আসল কাজ হিসেবে। উৎস সংযত ও পর্যালোচিত।",
    },
    tr: {
      title: "Çocuklar için İslami karakter etkinlikleri | Bustan",
      description:
        "Nezaket, şükür ve evde yardım gerçek işler olarak. Kaynaklar sade ve gözden geçirilmiş. Yapay zekâ hükmü yok.",
    },
    es: {
      title: "Actividades de carácter islámico para niños | Bustan",
      description:
        "Amabilidad, gratitud y ayuda en casa como actos reales. Fuentes modestas y revisadas. Sin dictámenes de IA.",
    },
    id: {
      title: "Kegiatan akhlak Islam untuk anak | Bustan",
      description:
        "Kebaikan, syukur, dan membantu di rumah sebagai perbuatan nyata. Sumber sederhana dan ditinjau. Tanpa fatwa AI.",
    },
    ko: {
      title: "아이들을 위한 이슬람 성품 활동 | Bustan",
      description:
        "친절, 감사, 집안 돕기를 실제 행동으로. 출처는 검소하고 검토됩니다. AI 판결 없음.",
    },
    zh: {
      title: "给孩子的伊斯兰品格活动 | Bustan",
      description:
        "把善意、感恩和帮忙当成真的事来做。出处克制并经过审阅。没有人工智能教法裁定。",
    },
    ru: {
      title: "Исламский характер для детей | Bustan",
      description:
        "Доброта, благодарность и помощь дома как настоящие поступки. Источники скромные и проверенные. Без фетв от ИИ.",
    },
  }),
  "replacing-cartoons-with-real-play": all({
    en: {
      title: "Replacing cartoons with real play | Bustan",
      description:
        "A calm swap: one episode becomes one mission. Grow a bean, watch clouds, or set the table. Then the screen stays off.",
    },
    ar: {
      title: "استبدال الرسوم باللعب الحقيقي | بستان",
      description:
        "تبديل هادئ: حلقة واحدة تصبح مهمة واحدة. ازرع فاصوليا أو راقب الغيم أو رتّب المائدة ثم أطفئ الشاشة.",
    },
    ur: {
      title: "کارٹون کی جگہ حقیقی کھیل | بستان",
      description:
        "پرسکون تبدیلی: ایک قسط ایک مشن۔ پھلی اگائیں، بادل دیکھیں، میز لگائیں، پھر اسکرین بند۔",
    },
    ja: {
      title: "アニメを本物の遊びに替える｜Bustan",
      description:
        "1本の番組を1つのミッションに。豆を育てる、雲を見る、食卓を整える。それから画面を閉じる。",
    },
    de: {
      title: "Zeichentrick durch echtes Spiel ersetzen | Bustan",
      description:
        "Ein ruhiger Tausch: eine Folge wird eine Mission. Bohne, Wolken oder den Tisch decken. Dann bleibt der Schirm aus.",
    },
    fr: {
      title: "Remplacer les dessins animés par le jeu réel | Bustan",
      description:
        "Un échange calme : un épisode devient une mission. Haricot, nuages ou table, puis l’écran reste éteint.",
    },
    hi: {
      title: "कार्टून की जगह असली खेल | बुस्तान",
      description:
        "शांत बदलाव: एक एपिसोड एक मिशन। सेम उगाएँ, बादल देखें, मेज़ लगाएँ, फिर स्क्रीन बंद।",
    },
    bn: {
      title: "কার্টুনের জায়গায় আসল খেলা | বুস্তান",
      description:
        "শান্ত বদল: একটি পর্ব একটি মিশন। শিম লাগান, মেঘ দেখুন, টেবিল সাজান, তারপর পর্দা বন্ধ।",
    },
    tr: {
      title: "Çizgi filmi gerçek oyunla değiştirmek | Bustan",
      description:
        "Sakin bir takas: bir bölüm bir görev olur. Fasulye, bulut veya sofra. Sonra ekran kapalı kalır.",
    },
    es: {
      title: "Sustituir dibujos por juego real | Bustan",
      description:
        "Un cambio tranquilo: un episodio es una misión. Judía, nubes o poner la mesa; luego la pantalla se queda apagada.",
    },
    id: {
      title: "Mengganti kartun dengan permainan nyata | Bustan",
      description:
        "Tukar yang tenang: satu episode jadi satu misi. Tanam kacang, lihat awan, atau tata meja. Lalu layar tetap mati.",
    },
    ko: {
      title: "만화 대신 진짜 놀이 | Bustan",
      description:
        "차분한 바꾸기: 한 편이 한 미션. 콩을 심거나, 구름을 보거나, 상을 차리세요. 그다음 화면은 꺼 둡니다.",
    },
    zh: {
      title: "用真实玩耍代替动画片 | Bustan",
      description:
        "安静地换一次：一集变成一项任务。种豆子、看云，或摆桌子。然后屏幕保持关闭。",
    },
    ru: {
      title: "Заменить мультфильм настоящей игрой | Bustan",
      description:
        "Спокойная замена: одна серия становится одной миссией. Фасоль, облака или накрыть стол. Потом экран выключен.",
    },
  }),
} as const;

export const RAMADAN_COPY = all({
  en: {
    title: "Ramadan activities for kids | Bustan",
    description:
      "Short family missions for Ramadan: kindness, a shared table, and less idle screen time. Not a ruling guide.",
  },
  ar: {
    title: "أنشطة رمضان للأطفال | بستان",
    description:
      "مهمات عائلية قصيرة في رمضان: لطف ومائدة مشتركة ووقت شاشة أقل. ليست دليل أحكام.",
  },
  ur: {
    title: "بچوں کے لیے رمضان سرگرمیاں | بستان",
    description:
      "رمضان کے مختصر خاندانی مشن: لطف، مشترکہ دسترخوان، کم اسکرین۔ احکام کی کتاب نہیں۔",
  },
  ja: {
    title: "子ども向けラマダーン活動｜Bustan",
    description:
      "親切、食卓、短い画面。ラマダーンの家族ミッション。法判断の案内ではありません。",
  },
  de: {
    title: "Ramadan-Aktivitäten für Kinder | Bustan",
    description:
      "Kurze Familienmissionen: Freundlichkeit, ein gemeinsamer Tisch, weniger Leerlauf am Schirm. Kein Rechtsleitfaden.",
  },
  fr: {
    title: "Activités de Ramadan pour enfants | Bustan",
    description:
      "Missions familiales courtes : gentillesse, table partagée, moins d’écran. Ce n’est pas un guide juridique.",
  },
  hi: {
    title: "बच्चों के लिए रमज़ान गतिविधियाँ | बुस्तान",
    description: "छोटे पारिवारिक मिशन: दया, साझा मेज़, कम स्क्रीन। फ़तवा गाइड नहीं।",
  },
  bn: {
    title: "শিশুদের রমজানের কাজ | বুস্তান",
    description: "ছোট পারিবারিক মিশন: দয়া, এক টেবিল, কম পর্দা। হুকুমের গাইড নয়।",
  },
  tr: {
    title: "Çocuklar için Ramazan etkinlikleri | Bustan",
    description:
      "Kısa aile görevleri: nezaket, ortak sofra, daha az boş ekran. Hüküm kılavuzu değildir.",
  },
  es: {
    title: "Actividades de Ramadán para niños | Bustan",
    description:
      "Misiones familiares breves: amabilidad, mesa compartida, menos pantalla. No es una guía de normas.",
  },
  id: {
    title: "Kegiatan Ramadan untuk anak | Bustan",
    description:
      "Misi keluarga singkat: kebaikan, meja bersama, lebih sedikit layar. Bukan panduan hukum.",
  },
  ko: {
    title: "아이들을 위한 라마단 활동 | Bustan",
    description:
      "라마단의 짧은 가족 미션: 친절, 함께하는 식탁, 더 적은 빈 화면. 교법 안내서가 아닙니다.",
  },
  zh: {
    title: "给孩子的斋月活动 | Bustan",
    description: "斋月的短家庭任务：善意、共用餐桌、少一点空转屏幕。不是教法指南。",
  },
  ru: {
    title: "Рамадан для детей | Bustan",
    description:
      "Короткие семейные миссии: доброта, общий стол, меньше праздного экрана. Это не правовой справочник.",
  },
});

export const RAMADAN_ACTIVITIES_COPY = all({
  en: {
    title: "Ramadan family missions | Bustan",
    description:
      "Concrete Bustan activities that fit a Ramadan evening: kindness jar, set the table, grow a bean, watch the sky.",
  },
  ar: {
    title: "مهمات رمضان العائلية | بستان",
    description:
      "أنشطة بستان تناسب مساء رمضان: برطمان اللطف، ترتيب المائدة، زراعة فاصوليا، مراقبة السماء.",
  },
  ur: {
    title: "رمضان کے خاندانی مشن | بستان",
    description: "رمضان کی شام کے لیے: مہربانی کا مرتبان، میز، پھلی، آسمان۔",
  },
  ja: {
    title: "ラマダーンの家族ミッション｜Bustan",
    description: "親切ジャー、食卓、豆、空を見る。ラマダーンの夜に合う具体的な活動。",
  },
  de: {
    title: "Ramadan-Familienmissionen | Bustan",
    description:
      "Konkrete Bustan-Aktivitäten für einen Ramadan-Abend: Freundlichkeitsglas, Tisch, Bohne, Himmel.",
  },
  fr: {
    title: "Missions familiales de Ramadan | Bustan",
    description:
      "Activités Bustan pour une soirée de Ramadan : bocal de gentillesse, table, haricot, ciel.",
  },
  hi: {
    title: "रमज़ान पारिवारिक मिशन | बुस्तान",
    description: "रमज़ान शाम के लिए: दया जार, मेज़, सेम, आकाश।",
  },
  bn: {
    title: "রমজান পারিবারিক মিশন | বুস্তান",
    description: "রমজান সন্ধ্যার জন্য: দয়ার জার, টেবিল, শিম, আকাশ।",
  },
  tr: {
    title: "Ramazan aile görevleri | Bustan",
    description: "Ramazan akşamına uygun: nezaket kavanozu, sofra, fasulye, gökyüzü.",
  },
  es: {
    title: "Misiones familiares de Ramadán | Bustan",
    description:
      "Actividades Bustan para una noche de Ramadán: frasco de amabilidad, mesa, judía, cielo.",
  },
  id: {
    title: "Misi keluarga Ramadan | Bustan",
    description:
      "Kegiatan Bustan untuk malam Ramadan: toples kebaikan, meja, kacang, langit.",
  },
  ko: {
    title: "라마단 가족 미션 | Bustan",
    description:
      "라마단 저녁에 맞는 Bustan 활동: 친절 병, 상 차리기, 콩 기르기, 하늘 보기.",
  },
  zh: {
    title: "斋月家庭任务 | Bustan",
    description: "适合斋月晚上的 Bustan 活动：善意罐、摆桌子、种豆子、看天空。",
  },
  ru: {
    title: "Семейные миссии Рамадана | Bustan",
    description:
      "Конкретные занятия Bustan на вечер Рамадана: банка доброты, стол, фасоль, небо.",
  },
});

export const PUBLIC_NAV: Record<
  SupportedLocale,
  { activities: string; guides: string; ramadan: string; about: string; parents: string }
> = {
  en: {
    activities: "Activities",
    guides: "Guides",
    ramadan: "Ramadan",
    about: "About",
    parents: "For parents",
  },
  ar: {
    activities: "الأنشطة",
    guides: "أدلة",
    ramadan: "رمضان",
    about: "عن بستان",
    parents: "للوالدين",
  },
  ur: {
    activities: "سرگرمیاں",
    guides: "رہنما",
    ramadan: "رمضان",
    about: "تعارف",
    parents: "والدین",
  },
  ja: {
    activities: "活動",
    guides: "案内",
    ramadan: "ラマダーン",
    about: "Bustanについて",
    parents: "保護者",
  },
  de: {
    activities: "Aktivitäten",
    guides: "Guides",
    ramadan: "Ramadan",
    about: "Über uns",
    parents: "Für Eltern",
  },
  fr: {
    activities: "Activités",
    guides: "Guides",
    ramadan: "Ramadan",
    about: "À propos",
    parents: "Parents",
  },
  hi: {
    activities: "गतिविधियाँ",
    guides: "गाइड",
    ramadan: "रमज़ान",
    about: "परिचय",
    parents: "अभिभावक",
  },
  bn: {
    activities: "কাজ",
    guides: "গাইড",
    ramadan: "রমজান",
    about: "পরিচয়",
    parents: "অভিভাবক",
  },
  tr: {
    activities: "Etkinlikler",
    guides: "Rehberler",
    ramadan: "Ramazan",
    about: "Hakkında",
    parents: "Ebeveynler",
  },
  es: {
    activities: "Actividades",
    guides: "Guías",
    ramadan: "Ramadán",
    about: "Acerca de",
    parents: "Padres",
  },
  id: {
    activities: "Kegiatan",
    guides: "Panduan",
    ramadan: "Ramadan",
    about: "Tentang",
    parents: "Orang tua",
  },
  ko: {
    activities: "활동",
    guides: "안내",
    ramadan: "라마단",
    about: "소개",
    parents: "보호자",
  },
  zh: {
    activities: "活动",
    guides: "指南",
    ramadan: "斋月",
    about: "关于",
    parents: "给家长",
  },
  ru: {
    activities: "Занятия",
    guides: "Гайды",
    ramadan: "Рамадан",
    about: "О нас",
    parents: "Родителям",
  },
};

export function activityPublicCopy(
  locale: SupportedLocale,
  localizedTitle: string,
  localizedDescription: string,
): SeoCopy {
  const brand = locale === "ar" ? "بستان" : locale === "ur" ? "بستان" : "Bustan";
  if (locale === "en") {
    return {
      title: `${localizedTitle} Activity for Kids | ${brand}`,
      description: localizedDescription,
    };
  }
  if (locale === "ar") {
    return {
      title: `نشاط ${localizedTitle} للأطفال | ${brand}`,
      description: localizedDescription,
    };
  }
  if (locale === "de") {
    return {
      title: `${localizedTitle}: Aktivität für Kinder | ${brand}`,
      description: localizedDescription,
    };
  }
  return {
    title: `${localizedTitle} | ${brand}`,
    description: localizedDescription,
  };
}

export function featuredPublicTitle(activityId: string): string {
  const row = FEATURED_PUBLIC_ACTIVITIES.find((item) => item.activityId === activityId);
  return row?.slug ?? activityId;
}
