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
});

const CATEGORY_EN: Record<PublicCategorySlug, SeoCopy> = {
  think: {
    title: "Thinking activities for kids | Bustan",
    description:
      "Compare, notice, and sort with short real-world thinking missions. The screen only rehearses; the room does the work.",
  },
  build: {
    title: "Building activities for kids | Bustan",
    description:
      "Cardboard, tape, and simple tests. Children try a structure, then fix it with their hands.",
  },
  grow: {
    title: "Nature and growing activities for kids | Bustan",
    description:
      "Beans, clouds, leaves, and outdoor noticing. Care for something living or look at the real sky.",
  },
  create: {
    title: "Making and drawing activities for kids | Bustan",
    description:
      "Thankful drawings, tiny books, and making with scraps. Creation is a short making time, not a content feed.",
  },
  move: {
    title: "Movement activities for kids | Bustan",
    description:
      "Jump, crawl, walk, and stretch on a safe path at home. Pictures first, then the floor.",
  },
  character: {
    title: "Character and kindness activities for kids | Bustan",
    description:
      "Kindness, helping at meals, and gratitude practiced as real acts. No points. Islamic notes stay reviewed and modest.",
  },
};

export const CATEGORY_COPY: Record<
  PublicCategorySlug,
  Record<SupportedLocale, SeoCopy>
> = Object.fromEntries(
  (Object.keys(CATEGORY_EN) as PublicCategorySlug[]).map((slug) => [
    slug,
    all({
      en: CATEGORY_EN[slug],
      ar: {
        title: `${CATEGORY_EN[slug].title.replace(" | Bustan", " | بستان")}`,
        description: CATEGORY_EN[slug].description,
      },
      ur: CATEGORY_EN[slug],
      ja: CATEGORY_EN[slug],
      de: CATEGORY_EN[slug],
      fr: CATEGORY_EN[slug],
      hi: CATEGORY_EN[slug],
      bn: CATEGORY_EN[slug],
      tr: CATEGORY_EN[slug],
      es: CATEGORY_EN[slug],
      id: CATEGORY_EN[slug],
    }),
  ]),
) as Record<PublicCategorySlug, Record<SupportedLocale, SeoCopy>>;

// Native category titles for key locales (snippets parents actually see).
CATEGORY_COPY.think.ar = {
  title: "أنشطة التفكير للأطفال | بستان",
  description:
    "قارن ولاحظ ورتّب في مهمات تفكير قصيرة. الشاشة تمرين فقط؛ الغرفة هي العمل.",
};
CATEGORY_COPY.think.de = {
  title: "Denkspiele für Kinder | Bustan",
  description:
    "Vergleichen, merken, sortieren: kurze Denkmissionen. Der Bildschirm übt nur; der Raum macht die Arbeit.",
};
CATEGORY_COPY.build.ar = {
  title: "أنشطة البناء للأطفال | بستان",
  description: "كرتون وشريط واختبارات بسيطة. يجرّب الطفل بنية ثم يصلحها بيديه.",
};
CATEGORY_COPY.grow.ar = {
  title: "أنشطة الطبيعة والنمو للأطفال | بستان",
  description: "فاصوليا وغيم وأوراق وملاحظة في الخارج. اعتنِ بحيّ أو انظر إلى السماء.",
};
CATEGORY_COPY.move.ar = {
  title: "أنشطة الحركة للأطفال | بستان",
  description: "اقفز وزحف وامشِ على مسار آمن في البيت. صور أولاً ثم الأرض.",
};
CATEGORY_COPY.character.ar = {
  title: "أنشطة الخلق واللطف للأطفال | بستان",
  description:
    "لطف ومساعدة على المائدة وشكر كأفعال حقيقية. بلا نقاط. الملاحظات الإسلامية مراجعة ومعتدلة.",
};
CATEGORY_COPY.create.ar = {
  title: "أنشطة الرسم والصنع للأطفال | بستان",
  description: "رسوم شكر وكتب صغيرة وصنع من بقايا. وقت صنع قصير لا جدول محتوى.",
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
