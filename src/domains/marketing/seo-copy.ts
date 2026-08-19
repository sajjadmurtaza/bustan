import type { SupportedLocale } from "@/i18n/config";

export type SeoCopy = { title: string; description: string };
export type SeoFaq = { q: string; a: string };

export const FAQ_HEADING: Record<SupportedLocale, string> = {
  en: "Common questions",
  ar: "أسئلة شائعة",
  ur: "عام سوالات",
  ja: "よくある質問",
  de: "Häufige Fragen",
  fr: "Questions fréquentes",
  hi: "आम प्रश्न",
  bn: "সাধারণ প্রশ্ন",
  tr: "Sık sorulanlar",
  es: "Preguntas frecuentes",
  id: "Pertanyaan umum",
  ko: "자주 묻는 질문",
  zh: "常见问题",
  ru: "Частые вопросы",
};

export const HOME_COPY: Record<SupportedLocale, SeoCopy> = {
  en: {
    title: "Bustan: Real-World Activities for Muslim Children",
    description:
      "Short, practical activities that help Muslim children think, build, move, create, grow life skills and strengthen Islamic character, with less passive screen time.",
  },
  ar: {
    title: "بستان | مهمات واقعية للأطفال المسلمين",
    description:
      "حديقة حيّة للعائلات المسلمة. لعب مصوّر قصير ثم نشاط حقيقي في البيت. بلا إعلانات ولا سلاسل ولا ملفات عامة. البيانات تبقى على هذا الجهاز.",
  },
  ur: {
    title: "بستان | مسلم بچوں کے لیے حقیقی دنیا کے مشن",
    description:
      "مسلم خاندانوں کے لیے ایک زندہ باغ۔ مختصر تصویری کھیل، پھر گھر پر حقیقی سرگرمی۔ کوئی اشتہار، سلسلہ یا عوامی پروفائل نہیں۔ ڈیٹا اسی ڈیوائس پر رہتا ہے۔",
  },
  ja: {
    title: "Bustan｜ムスリムの子ども向け実世界ミッション",
    description:
      "ムスリム家庭のための庭。短い絵の遊びのあと、家庭で本物の活動を。広告・連続記録・公開プロフィールなし。データはこの端末に残ります。",
  },
  de: {
    title: "Bustan | Echte Aufgaben für muslimische Kinder",
    description:
      "Ein lebendiger Garten für muslimische Familien. Kurzes Bilderspiel, dann eine echte Aktivität zu Hause. Keine Werbung, keine Streaks, keine öffentlichen Profile. Daten bleiben auf diesem Gerät.",
  },
  fr: {
    title: "Bustan | Missions réelles pour enfants musulmans",
    description:
      "Un jardin vivant pour les familles musulmanes. Un court jeu illustré, puis une vraie activité à la maison. Sans pub, sans séries, sans profils publics. Les données restent sur cet appareil.",
  },
  hi: {
    title: "बुस्तान | मुस्लिम बच्चों के लिए वास्तविक मिशन",
    description:
      "मुस्लिम परिवारों के लिए एक जीवंत बगीचा। छोटा चित्र खेल, फिर घर पर असली गतिविधि। कोई विज्ञापन, स्ट्रीक या सार्वजनिक प्रोफ़ाइल नहीं। डेटा इसी डिवाइस पर रहता है।",
  },
  bn: {
    title: "বুস্তান | মুসলিম শিশুদের জন্য বাস্তব মিশন",
    description:
      "মুসলিম পরিবারের জন্য একটি জীবন্ত বাগান। ছোট ছবির খেলা, তারপর বাড়িতে আসল কাজ। বিজ্ঞাপন, স্ট্রিক বা পাবলিক প্রোফাইল নেই। তথ্য এই ডিভাইসেই থাকে।",
  },
  tr: {
    title: "Bustan | Müslüman çocuklar için gerçek dünya görevleri",
    description:
      "Müslüman aileler için yaşayan bir bahçe. Kısa resimli oyun, sonra evde gerçek bir etkinlik. Reklam, seri veya herkese açık profil yok. Veriler bu cihazda kalır.",
  },
  es: {
    title: "Bustan | Misiones reales para niños musulmanes",
    description:
      "Un jardín vivo para familias musulmanas. Un juego ilustrado breve y luego una actividad real en casa. Sin anuncios, sin rachas ni perfiles públicos. Los datos se quedan en este dispositivo.",
  },
  id: {
    title: "Bustan | Misi nyata untuk anak Muslim",
    description:
      "Taman hidup untuk keluarga Muslim. Permainan bergambar singkat, lalu kegiatan nyata di rumah. Tanpa iklan, streak, atau profil publik. Data tetap di perangkat ini.",
  },
  ko: {
    title: "Bustan | 무슬림 아이를 위한 실제 활동",
    description:
      "무슬림 가정을 위한 살아 있는 정원. 짧은 그림 놀이 다음, 집에서 진짜 활동. 광고·연속 기록·공개 프로필 없음. 데이터는 이 기기에 남습니다.",
  },
  zh: {
    title: "Bustan：给穆斯林孩子的真实世界活动",
    description:
      "穆斯林家庭的一座活花园。先做短图画游戏，再到家里做真事。无广告、无连续打卡、无公开主页。数据留在这台设备上。",
  },
  ru: {
    title: "Bustan: настоящие занятия для мусульманских детей",
    description:
      "Живой сад для мусульманских семей. Короткая картинка, затем настоящее дело дома. Без рекламы, серий и открытых профилей. Данные остаются на этом устройстве.",
  },
};

export const PARENTS_COPY: Record<SupportedLocale, SeoCopy> = {
  en: {
    title: "For parents | Bustan family companion",
    description:
      "Create a local parent space on this device. Choose missions, set a quiet PIN, and keep child play off the public internet.",
  },
  ar: {
    title: "للوالدين | رفيق عائلة بستان",
    description:
      "أنشئ مساحة والد محلية على هذا الجهاز. اختر المهمات وضع رمزًا هادئًا وأبقِ لعب الطفل بعيدًا عن الإنترنت العام.",
  },
  ur: {
    title: "والدین کے لیے | بستان خاندانی ساتھی",
    description:
      "اس ڈیوائس پر مقامی والدین کی جگہ بنائیں۔ مشن منتخب کریں، پرسکون پن سیٹ کریں، اور بچے کا کھیل عوامی انٹرنیٹ سے دور رکھیں۔",
  },
  ja: {
    title: "保護者向け｜Bustanファミリー",
    description:
      "この端末に保護者スペースを作ります。ミッションを選び、静かなPINを設定し、子どもの遊びを公開ネットから守ります。",
  },
  de: {
    title: "Für Eltern | Bustan Familienbegleiter",
    description:
      "Legen Sie einen lokalen Elternbereich auf diesem Gerät an. Wählen Sie Missionen, setzen Sie eine ruhige PIN und halten Sie das Kinderspiel vom öffentlichen Netz fern.",
  },
  fr: {
    title: "Pour les parents | Compagnon familial Bustan",
    description:
      "Créez un espace parent local sur cet appareil. Choisissez des missions, définissez un code calme et gardez le jeu de l’enfant hors d’Internet public.",
  },
  hi: {
    title: "अभिभावकों के लिए | बुस्तान परिवार साथी",
    description:
      "इस डिवाइस पर स्थानीय अभिभावक स्थान बनाएँ। मिशन चुनें, शांत पिन सेट करें, और बच्चे के खेल को सार्वजनिक इंटरनेट से दूर रखें।",
  },
  bn: {
    title: "অভিভাবকদের জন্য | বুস্তান পরিবার সঙ্গী",
    description:
      "এই ডিভাইসে স্থানীয় অভিভাবক স্থান তৈরি করুন। মিশন বেছে নিন, শান্ত পিন দিন, শিশুর খেলা সার্বজনীন ইন্টারনেট থেকে দূরে রাখুন।",
  },
  tr: {
    title: "Ebeveynler için | Bustan aile arkadaşı",
    description:
      "Bu cihazda yerel bir ebeveyn alanı oluşturun. Görev seçin, sakin bir PIN koyun ve çocuk oyununu herkese açık internetten uzak tutun.",
  },
  es: {
    title: "Para padres | Compañero familiar Bustan",
    description:
      "Cree un espacio de padres local en este dispositivo. Elija misiones, ponga un PIN discreto y mantenga el juego del niño fuera de internet pública.",
  },
  id: {
    title: "Untuk orang tua | Pendamping keluarga Bustan",
    description:
      "Buat ruang orang tua lokal di perangkat ini. Pilih misi, atur PIN yang tenang, dan jaga permainan anak tetap di luar internet publik.",
  },
  ko: {
    title: "보호자 | Bustan 가족 동반자",
    description:
      "이 기기에 로컬 보호자 공간을 만드세요. 미션을 고르고, 조용한 PIN을 두고, 아이 놀이를 공개 인터넷에서 지키세요.",
  },
  zh: {
    title: "给家长 | Bustan 家庭伙伴",
    description:
      "在这台设备上建立本地家长空间。选择任务、设置安静的 PIN，让孩子的玩耍远离公开互联网。",
  },
  ru: {
    title: "Для родителей | Семейный спутник Bustan",
    description:
      "Создайте локальное родительское пространство на этом устройстве. Выберите миссии, поставьте тихий PIN и держите игру ребёнка вне общего интернета.",
  },
};

export const LIBRARY_COPY: Record<SupportedLocale, SeoCopy> = {
  en: {
    title: "Activity library | Bustan real-world missions",
    description:
      "Browse indoor and outdoor missions for ages 3–8: think, build, nature, move, create, and character. Safety notes stay with every activity.",
  },
  ar: {
    title: "مكتبة الأنشطة | مهمات بستان الواقعية",
    description:
      "تصفح مهمات داخل البيت وخارجه لأعمار 3–8: تفكير وبناء وطبيعة وحركة وإبداع وخلق. ملاحظات السلامة مع كل نشاط.",
  },
  ur: {
    title: "سرگرمیوں کی لائبریری | بستان کے حقیقی مشن",
    description:
      "عمر 3–8 کے لیے اندرونی اور بیرونی مشن دیکھیں: سوچ، تعمیر، فطرت، حرکت، تخلیق اور کردار۔ ہر سرگرمی کے ساتھ حفاظت۔",
  },
  ja: {
    title: "活動ライブラリ｜Bustanの実世界ミッション",
    description:
      "3〜8歳向けの室内・屋外ミッション。考える・作る・自然・体・想像・徳。安全メモは各活動に付きます。",
  },
  de: {
    title: "Aktivitätsbibliothek | Bustan-Missionen",
    description:
      "Innen- und Außenmissionen für 3–8 Jahre: Denken, Bauen, Natur, Bewegung, Gestalten und Charakter. Sicherheitshinweise bei jeder Aktivität.",
  },
  fr: {
    title: "Bibliothèque d’activités | Missions Bustan",
    description:
      "Missions intérieur et extérieur pour 3–8 ans : penser, construire, nature, bouger, créer et caractère. Les consignes de sécurité restent avec chaque activité.",
  },
  hi: {
    title: "गतिविधि पुस्तकालय | बुस्तान मिशन",
    description:
      "3–8 वर्ष के लिए घर के अंदर और बाहर के मिशन: सोचना, बनाना, प्रकृति, चलना, रचना और चरित्र। हर गतिविधि के साथ सुरक्षा।",
  },
  bn: {
    title: "কাজের লাইব্রেরি | বুস্তান মিশন",
    description:
      "৩–৮ বছরের জন্য ঘরের ভিতর ও বাইরের মিশন: ভাবা, গড়া, প্রকৃতি, নড়া, সৃষ্টি ও চরিত্র। প্রতিটি কাজে নিরাপত্তা নোট থাকে।",
  },
  tr: {
    title: "Etkinlik kütüphanesi | Bustan görevleri",
    description:
      "3–8 yaş için iç ve dış görevler: düşünmek, yapmak, doğa, hareket, yaratmak ve karakter. Her etkinlikte güvenlik notu vardır.",
  },
  es: {
    title: "Biblioteca de actividades | Misiones Bustan",
    description:
      "Misiones de interior y exterior para 3–8 años: pensar, construir, naturaleza, moverse, crear y carácter. Cada actividad lleva notas de seguridad.",
  },
  id: {
    title: "Perpustakaan kegiatan | Misi Bustan",
    description:
      "Misi dalam dan luar ruangan untuk usia 3–8: berpikir, membangun, alam, bergerak, berkarya, dan akhlak. Catatan keselamatan ada di setiap kegiatan.",
  },
  ko: {
    title: "활동 도서관 | Bustan 실제 미션",
    description:
      "3–8세 실내·야외 미션: 생각, 만들기, 자연, 몸, 창작, 성품. 안전 안내는 모든 활동에 함께합니다.",
  },
  zh: {
    title: "活动库 | Bustan 真实任务",
    description:
      "浏览 3–8 岁的室内外任务：思考、搭建、自然、运动、创作与品格。每项活动都带安全说明。",
  },
  ru: {
    title: "Библиотека занятий | Миссии Bustan",
    description:
      "Домашние и уличные миссии для 3–8 лет: думать, строить, природа, движение, творчество и характер. Заметки по безопасности при каждом занятии.",
  },
};

export const NOT_FOUND_COPY: Record<SupportedLocale, SeoCopy> = {
  en: {
    title: "Page not found | Bustan",
    description: "This address does not exist. Go home or open the activity library.",
  },
  ar: {
    title: "الصفحة غير موجودة | بستان",
    description: "هذا العنوان غير موجود. ارجع إلى الصفحة الأولى أو مكتبة الأنشطة.",
  },
  ur: {
    title: "صفحہ نہیں ملا | بستان",
    description: "یہ پتہ موجود نہیں۔ ہوم یا سرگرمیوں کی لائبریری کھولیں۔",
  },
  ja: {
    title: "ページが見つかりません｜Bustan",
    description: "このURLはありません。ホームか活動ライブラリへ戻ってください。",
  },
  de: {
    title: "Seite nicht gefunden | Bustan",
    description:
      "Diese Adresse gibt es nicht. Gehen Sie zur Startseite oder zur Aktivitätsbibliothek.",
  },
  fr: {
    title: "Page introuvable | Bustan",
    description:
      "Cette adresse n’existe pas. Retournez à l’accueil ou à la bibliothèque.",
  },
  hi: {
    title: "पृष्ठ नहीं मिला | बुस्तान",
    description: "यह पता मौजूद नहीं है। होम या गतिविधि पुस्तकालय खोलें।",
  },
  bn: {
    title: "পৃষ্ঠা পাওয়া যায়নি | বুস্তান",
    description: "এই ঠিকানা নেই। হোম বা কাজের লাইব্রেরি খুলুন।",
  },
  tr: {
    title: "Sayfa bulunamadı | Bustan",
    description: "Bu adres yok. Ana sayfaya veya etkinlik kütüphanesine gidin.",
  },
  es: {
    title: "Página no encontrada | Bustan",
    description: "Esta dirección no existe. Vuelva al inicio o a la biblioteca.",
  },
  id: {
    title: "Halaman tidak ditemukan | Bustan",
    description: "Alamat ini tidak ada. Kembali ke beranda atau perpustakaan kegiatan.",
  },
  ko: {
    title: "페이지를 찾을 수 없음 | Bustan",
    description: "이 주소는 없습니다. 홈이나 활동 도서관으로 가세요.",
  },
  zh: {
    title: "找不到页面 | Bustan",
    description: "这个地址不存在。回到首页或打开活动库。",
  },
  ru: {
    title: "Страница не найдена | Bustan",
    description: "Этого адреса нет. Вернитесь домой или в библиотеку занятий.",
  },
};

export const FAQS: Record<SupportedLocale, SeoFaq[]> = {
  en: [
    {
      q: "What is Bustan?",
      a: "Bustan is a local-first garden for Muslim families. Children see a short picture play, then leave the screen for a real activity. The garden grows from completed missions. There are no ads, streaks, or public profiles.",
    },
    {
      q: "Do I need to create an online account?",
      a: "No. A parent space lives on this device only. Progress is stored in the browser, not on a Bustan server.",
    },
    {
      q: "Which languages are available?",
      a: "English, Arabic, Urdu, Japanese, German, French, Hindi, Bengali, Turkish, Spanish, Indonesian, Korean, Mandarin Chinese, and Russian. The language is part of the URL, such as /en or /ko.",
    },
    {
      q: "Does Bustan keep children on the screen?",
      a: "No. The product is meant to send children back into the world after a few minutes. The away screen asks them to do the real thing.",
    },
    {
      q: "Are there scores or rankings?",
      a: "No. Missed days never reset the garden. Parents see a calm picture of real-life doing, not grades.",
    },
  ],
  ar: [
    {
      q: "ما هو بستان؟",
      a: "بستان حديقة محلية للعائلات المسلمة. يرى الطفل لعبًا مصوّرًا قصيرًا ثم يترك الشاشة لنشاط حقيقي. الحديقة تنمو من المهمات المكتملة. بلا إعلانات ولا سلاسل ولا ملفات عامة.",
    },
    {
      q: "هل أحتاج حسابًا على الإنترنت؟",
      a: "لا. مساحة الوالدين على هذا الجهاز فقط. التقدّم يُحفظ في المتصفح لا على خادم بستان.",
    },
    {
      q: "ما اللغات المتوفرة؟",
      a: "الإنجليزية والعربية والأردية واليابانية والألمانية والفرنسية والهندية والبنغالية والتركية والإسبانية والإندونيسية والكورية والصينية المندرينية والروسية. اللغة جزء من الرابط مثل /en أو /ko.",
    },
    {
      q: "هل يُبقي بستان الأطفال على الشاشة؟",
      a: "لا. الهدف أن يعود الطفل إلى العالم بعد دقائق. شاشة المغادرة تطلب منه الفعل الحقيقي.",
    },
    {
      q: "هل هناك درجات أو ترتيب؟",
      a: "لا. الأيام الفائتة لا تصفّر الحديقة. يرى الوالدان صورة هادئة للعمل الحقيقي لا درجات.",
    },
  ],
  ur: [
    {
      q: "بستان کیا ہے؟",
      a: "بستان مسلم خاندانوں کے لیے مقامی باغ ہے۔ بچہ مختصر تصویری کھیل دیکھتا ہے، پھر حقیقی سرگرمی کے لیے اسکرین چھوڑتا ہے۔ باغ مکمل مشن سے بڑھتا ہے۔ کوئی اشتہار، سلسلہ یا عوامی پروفائل نہیں۔",
    },
    {
      q: "کیا آن لائن اکاؤنٹ چاہیے؟",
      a: "نہیں۔ والدین کی جگہ صرف اسی ڈیوائس پر ہے۔ پیش رفت براؤزر میں رہتی ہے، بستان کے سرور پر نہیں۔",
    },
    {
      q: "کون سی زبانیں ہیں؟",
      a: "انگریزی، عربی، اردو، جاپانی، جرمن، فرانسیسی، ہندی، بنگالی، ترکی، ہسپانوی، انڈونیشیائی، کوریائی، مینڈارن چینی، روسی۔ زبان URL میں ہے جیسے /en یا /ko۔",
    },
    {
      q: "کیا بستان بچوں کو اسکرین پر رکھتا ہے؟",
      a: "نہیں۔ چند منٹ بعد بچے کو دنیا میں واپس بھیجنا مقصود ہے۔ ایوے اسکرین حقیقی کام مانگتی ہے۔",
    },
    {
      q: "کیا نمبر یا درجہ بندی ہے؟",
      a: "نہیں۔ چھوٹے دن باغ کو صفر نہیں کرتے۔ والدین حقیقی کام کی پرسکون تصویر دیکھتے ہیں، گریڈ نہیں۔",
    },
  ],
  ja: [
    {
      q: "Bustanとは何ですか？",
      a: "ムスリム家庭向けの、端末に残る庭です。子どもは短い絵の遊びを見てから、本物の活動のために画面を離れます。庭は完了したミッションで育ちます。広告・連続記録・公開プロフィールはありません。",
    },
    {
      q: "オンラインアカウントは必要ですか？",
      a: "不要です。保護者スペースはこの端末だけにあります。進みはブラウザに保存され、Bustanのサーバーにはありません。",
    },
    {
      q: "どの言語が使えますか？",
      a: "英語、アラビア語、ウルドゥー語、日本語、ドイツ語、フランス語、ヒンディー語、ベンガル語、トルコ語、スペイン語、インドネシア語、韓国語、中国語（普通話）、ロシア語です。言語は /en や /ko のようにURLの一部です。",
    },
    {
      q: "子どもを画面に留めますか？",
      a: "いいえ。数分で現実の世界に戻すための製品です。離席画面は本物の活動を求めます。",
    },
    {
      q: "点数や順位はありますか？",
      a: "ありません。休んだ日で庭は消えません。保護者は成績ではなく、実生活の静かな記録を見ます。",
    },
  ],
  de: [
    {
      q: "Was ist Bustan?",
      a: "Bustan ist ein lokaler Garten für muslimische Familien. Kinder sehen ein kurzes Bilderspiel und verlassen dann den Bildschirm für eine echte Aktivität. Der Garten wächst durch erledigte Missionen. Keine Werbung, Streaks oder öffentlichen Profile.",
    },
    {
      q: "Brauche ich ein Online-Konto?",
      a: "Nein. Der Elternbereich lebt nur auf diesem Gerät. Der Fortschritt bleibt im Browser, nicht auf einem Bustan-Server.",
    },
    {
      q: "Welche Sprachen gibt es?",
      a: "Englisch, Arabisch, Urdu, Japanisch, Deutsch, Französisch, Hindi, Bengalisch, Türkisch, Spanisch, Indonesisch, Koreanisch, Hochchinesisch und Russisch. Die Sprache steht in der URL, etwa /en oder /ko.",
    },
    {
      q: "Hält Bustan Kinder am Bildschirm?",
      a: "Nein. Nach wenigen Minuten sollen sie in die echte Welt zurück. Der Weggeh-Bildschirm fordert die echte Aufgabe.",
    },
    {
      q: "Gibt es Punkte oder Ranglisten?",
      a: "Nein. Verpasste Tage setzen den Garten nicht zurück. Eltern sehen ein ruhiges Bild echten Tuns, keine Noten.",
    },
  ],
  fr: [
    {
      q: "Qu’est-ce que Bustan ?",
      a: "Bustan est un jardin local pour les familles musulmanes. L’enfant voit un court jeu illustré, puis quitte l’écran pour une vraie activité. Le jardin grandit avec les missions terminées. Sans pub, sans séries ni profils publics.",
    },
    {
      q: "Faut-il un compte en ligne ?",
      a: "Non. L’espace parent reste sur cet appareil. La progression est dans le navigateur, pas sur un serveur Bustan.",
    },
    {
      q: "Quelles langues sont disponibles ?",
      a: "Anglais, arabe, ourdou, japonais, allemand, français, hindi, bengali, turc, espagnol, indonésien, coréen, chinois mandarin et russe. La langue fait partie de l’URL, comme /en ou /ko.",
    },
    {
      q: "Bustan garde-t-il les enfants devant l’écran ?",
      a: "Non. Après quelques minutes, l’enfant doit revenir au monde réel. L’écran de départ demande l’activité vraie.",
    },
    {
      q: "Y a-t-il des notes ou un classement ?",
      a: "Non. Les jours manqués ne réinitialisent pas le jardin. Les parents voient un tableau calme du réel, pas des notes.",
    },
  ],
  hi: [
    {
      q: "बुस्तान क्या है?",
      a: "बुस्तान मुस्लिम परिवारों के लिए इस डिवाइस पर रहने वाला बगीचा है। बच्चा छोटा चित्र खेल देखता है, फिर असली गतिविधि के लिए स्क्रीन छोड़ता है। बगीचा पूरे मिशन से बढ़ता है। विज्ञापन, स्ट्रीक या सार्वजनिक प्रोफ़ाइल नहीं।",
    },
    {
      q: "क्या ऑनलाइन खाता चाहिए?",
      a: "नहीं। अभिभावक स्थान केवल इसी डिवाइस पर है। प्रगति ब्राउज़र में रहती है, बुस्तान सर्वर पर नहीं।",
    },
    {
      q: "कौन सी भाषाएँ हैं?",
      a: "अंग्रेज़ी, अरबी, उर्दू, जापानी, जर्मन, फ़्रेंच, हिन्दी, बांग्ला, तुर्की, स्पेनिश, इंडोनेशियाई, कोरियाई, मंदारिन चीनी और रूसी। भाषा URL में है, जैसे /en या /ko।",
    },
    {
      q: "क्या बुस्तान बच्चों को स्क्रीन पर रखता है?",
      a: "नहीं। कुछ मिनट बाद बच्चे को दुनिया में लौटाना है। जाने वाली स्क्रीन असली काम माँगती है।",
    },
    {
      q: "क्या अंक या रैंकिंग है?",
      a: "नहीं। छूटे दिन बगीचे को मिटाते नहीं। अभिभावक ग्रेड नहीं, असली काम की शांत तस्वीर देखते हैं।",
    },
  ],
  bn: [
    {
      q: "বুস্তান কী?",
      a: "বুস্তান মুসলিম পরিবারের জন্য এই ডিভাইসে থাকা একটি বাগান। শিশু ছোট ছবির খেলা দেখে, তারপর আসল কাজের জন্য পর্দা ছেড়ে যায়। বাগান শেষ মিশন থেকে বাড়ে। বিজ্ঞাপন, স্ট্রিক বা পাবলিক প্রোফাইল নেই।",
    },
    {
      q: "অনলাইন অ্যাকাউন্ট লাগে?",
      a: "না। অভিভাবক স্থান শুধু এই ডিভাইসে। অগ্রগতি ব্রাউজারে থাকে, বুস্তান সার্ভারে নয়।",
    },
    {
      q: "কোন ভাষা আছে?",
      a: "ইংরেজি, আরবি, উর্দু, জাপানি, জার্মান, ফরাসি, হিন্দি, বাংলা, তুর্কি, স্প্যানিশ, ইন্দোনেশীয়, কোরীয়, ম্যান্ডারিন চীনা ও রুশ। ভাষা URL-এ থাকে, যেমন /en বা /ko।",
    },
    {
      q: "বুস্তান কি শিশুকে পর্দায় রাখে?",
      a: "না। কয়েক মিনিট পর শিশুকে পৃথিবীতে ফেরানোই উদ্দেশ্য। অ্যাওয়ে পর্দা আসল কাজ চায়।",
    },
    {
      q: "নম্বর বা র‍্যাংকিং আছে?",
      a: "না। বাদ পড়া দিন বাগান মুছে না। অভিভাবক গ্রেড নয়, আসল কাজের শান্ত ছবি দেখেন।",
    },
  ],
  tr: [
    {
      q: "Bustan nedir?",
      a: "Bustan, Müslüman aileler için bu cihazda kalan bir bahçedir. Çocuk kısa bir resimli oyun görür, sonra gerçek bir etkinlik için ekranı bırakır. Bahçe biten görevlerle büyür. Reklam, seri veya herkese açık profil yoktur.",
    },
    {
      q: "Çevrimiçi hesap gerekir mi?",
      a: "Hayır. Ebeveyn alanı yalnızca bu cihazdadır. İlerleme tarayıcıda kalır, bir Bustan sunucusunda değil.",
    },
    {
      q: "Hangi diller var?",
      a: "İngilizce, Arapça, Urduca, Japonca, Almanca, Fransızca, Hintçe, Bengalce, Türkçe, İspanyolca, Endonezce, Korece, Mandarin Çincesi ve Rusça. Dil URL’nin parçasıdır, örneğin /en veya /ko.",
    },
    {
      q: "Bustan çocukları ekranda tutar mı?",
      a: "Hayır. Birkaç dakika sonra çocuğu gerçek dünyaya geri göndermek içindir. Uzak ekranı gerçek işi ister.",
    },
    {
      q: "Puan veya sıralama var mı?",
      a: "Hayır. Kaçırılan günler bahçeyi sıfırlamaz. Ebeveynler not değil, gerçek işin sakin bir resmini görür.",
    },
  ],
  es: [
    {
      q: "¿Qué es Bustan?",
      a: "Bustan es un jardín local para familias musulmanas. El niño ve un juego ilustrado breve y deja la pantalla para una actividad real. El jardín crece con las misiones hechas. Sin anuncios, rachas ni perfiles públicos.",
    },
    {
      q: "¿Hace falta una cuenta en línea?",
      a: "No. El espacio de padres vive solo en este dispositivo. El progreso queda en el navegador, no en un servidor de Bustan.",
    },
    {
      q: "¿Qué idiomas hay?",
      a: "Inglés, árabe, urdu, japonés, alemán, francés, hindi, bengalí, turco, español, indonesio, coreano, chino mandarín y ruso. El idioma forma parte de la URL, como /en o /ko.",
    },
    {
      q: "¿Bustan retiene a los niños en la pantalla?",
      a: "No. Tras unos minutos deben volver al mundo real. La pantalla de salida pide la actividad de verdad.",
    },
    {
      q: "¿Hay notas o clasificaciones?",
      a: "No. Los días perdidos no reinician el jardín. Los padres ven un cuadro calmo de lo real, no calificaciones.",
    },
  ],
  id: [
    {
      q: "Apa itu Bustan?",
      a: "Bustan adalah taman lokal untuk keluarga Muslim. Anak melihat permainan bergambar singkat, lalu meninggalkan layar untuk kegiatan nyata. Taman tumbuh dari misi yang selesai. Tanpa iklan, streak, atau profil publik.",
    },
    {
      q: "Perlu akun daring?",
      a: "Tidak. Ruang orang tua hanya di perangkat ini. Progres tersimpan di peramban, bukan di server Bustan.",
    },
    {
      q: "Bahasa apa saja yang tersedia?",
      a: "Inggris, Arab, Urdu, Jepang, Jerman, Prancis, Hindi, Bengali, Turki, Spanyol, Indonesia, Korea, Mandarin, dan Rusia. Bahasa ada di URL, misalnya /en atau /ko.",
    },
    {
      q: "Apakah Bustan menahan anak di layar?",
      a: "Tidak. Setelah beberapa menit anak harus kembali ke dunia nyata. Layar pergi meminta kegiatan yang sungguhan.",
    },
    {
      q: "Ada skor atau peringkat?",
      a: "Tidak. Hari yang terlewat tidak mereset taman. Orang tua melihat gambar tenang dari perbuatan nyata, bukan nilai.",
    },
  ],
  ko: [
    {
      q: "Bustan이 무엇인가요?",
      a: "Bustan은 무슬림 가정을 위한 이 기기 위의 정원입니다. 아이는 짧은 그림 놀이를 본 뒤, 진짜 활동을 위해 화면을 떠납니다. 정원은 끝낸 미션으로 자랍니다. 광고, 연속 기록, 공개 프로필이 없습니다.",
    },
    {
      q: "온라인 계정이 필요한가요?",
      a: "아니요. 보호자 공간은 이 기기에만 있습니다. 진행은 브라우저에 저장되며 Bustan 서버에는 없습니다.",
    },
    {
      q: "어떤 언어가 있나요?",
      a: "영어, 아랍어, 우르두어, 일본어, 독일어, 프랑스어, 힌디어, 벵골어, 터키어, 스페인어, 인도네시아어, 한국어, 중국어(보통화), 러시아어. 언어는 URL의 일부입니다. 예: /en 또는 /ko.",
    },
    {
      q: "아이가 화면에 머물게 하나요?",
      a: "아니요. 몇 분 뒤 아이를 세상으로 돌려보내는 제품입니다. 자리 비움 화면이 진짜 일을 요청합니다.",
    },
    {
      q: "점수나 순위가 있나요?",
      a: "없습니다. 빠진 날이 정원을 지우지 않습니다. 보호자는 성적이 아니라 실제 일의 고요한 그림을 봅니다.",
    },
  ],
  zh: [
    {
      q: "Bustan 是什么？",
      a: "Bustan 是穆斯林家庭留在这台设备上的花园。孩子先看一小段图画游戏，再离开屏幕去做真事。花园随完成的任务生长。没有广告、连续打卡或公开主页。",
    },
    {
      q: "需要网上账号吗？",
      a: "不需要。家长空间只在这台设备上。进度存在浏览器里，不在 Bustan 服务器上。",
    },
    {
      q: "有哪些语言？",
      a: "英语、阿拉伯语、乌尔都语、日语、德语、法语、印地语、孟加拉语、土耳其语、西班牙语、印尼语、韩语、普通话和俄语。语言在网址里，例如 /en 或 /zh。",
    },
    {
      q: "Bustan 会把孩子留在屏幕前吗？",
      a: "不会。几分钟后孩子应回到真实世界。离开屏幕会请他们去做真事。",
    },
    {
      q: "有分数或排名吗？",
      a: "没有。错过的日子不会清空花园。家长看到的是真实做事的平静画面，不是成绩。",
    },
  ],
  ru: [
    {
      q: "Что такое Bustan?",
      a: "Bustan — локальный сад для мусульманских семей. Ребёнок видит короткую картинку, затем уходит с экрана к настоящему делу. Сад растёт от выполненных миссий. Без рекламы, серий и открытых профилей.",
    },
    {
      q: "Нужен ли аккаунт в интернете?",
      a: "Нет. Родительское пространство живёт только на этом устройстве. Прогресс хранится в браузере, не на сервере Bustan.",
    },
    {
      q: "Какие языки доступны?",
      a: "Английский, арабский, урду, японский, немецкий, французский, хинди, бенгальский, турецкий, испанский, индонезийский, корейский, китайский путунхуа и русский. Язык — часть адреса, например /en или /ru.",
    },
    {
      q: "Держит ли Bustan детей у экрана?",
      a: "Нет. Через несколько минут ребёнок должен вернуться в мир. Экран ухода просит настоящее дело.",
    },
    {
      q: "Есть ли оценки или рейтинг?",
      a: "Нет. Пропущенные дни не обнуляют сад. Родители видят спокойную картину настоящего дела, не оценки.",
    },
  ],
};
