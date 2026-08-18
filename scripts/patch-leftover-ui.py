#!/usr/bin/env python3
"""Replace leftover English UI strings in non-en locale JSON files."""

from __future__ import annotations

import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1] / "src" / "i18n" / "locales"

# English source -> locale -> translation. Only replaces exact leftover copies.
UI = {
    "Hi {name}!": {
        "de": "Hallo {name}!",
        "fr": "Salut {name} !",
        "es": "¡Hola {name}!",
        "ja": "やあ、{name}！",
        "ur": "سلام {name}!",
        "hi": "नमस्ते {name}!",
        "bn": "হাই {name}!",
        "tr": "Merhaba {name}!",
        "id": "Hai {name}!",
        "ar": "مرحباً {name}!",
    },
    "Balance": {
        "de": "Gleichgewicht",
        "fr": "Équilibre",
        "es": "Equilibrio",
        "ja": "バランス",
        "ur": "توازن",
        "hi": "संतुलन",
        "bn": "ভারসাম্য",
        "tr": "Denge",
        "id": "Keseimbangan",
        "ar": "توازن",
    },
    "Biggest to smallest": {
        "de": "Vom Größten zum Kleinsten",
        "fr": "Du plus grand au plus petit",
        "es": "De mayor a menor",
        "ja": "大きいものから小さいものへ",
        "ur": "بڑے سے چھوٹے کی طرف",
        "hi": "बड़े से छोटे तक",
        "bn": "বড় থেকে ছোট",
        "tr": "Büyükten küçüğe",
        "id": "Dari besar ke kecil",
        "ar": "من الأكبر إلى الأصغر",
    },
    "Now in order!": {
        "de": "Jetzt der Reihe nach!",
        "fr": "Maintenant dans l’ordre !",
        "es": "¡Ahora en orden!",
        "ja": "さあ、順番に！",
        "ur": "اب ترتیب سے!",
        "hi": "अब क्रम से!",
        "bn": "এখন সাজিয়ে!",
        "tr": "Şimdi sırayla!",
        "id": "Sekarang berurutan!",
        "ar": "الآن رتّبهم!",
    },
    "You did it!": {
        "de": "Du hast es geschafft!",
        "fr": "Tu as réussi !",
        "es": "¡Lo lograste!",
        "ja": "できたよ！",
        "ur": "تم نے کر دکھایا!",
        "hi": "तुमने कर दिखाया!",
        "bn": "তুমি করে দেখালে!",
        "tr": "Başardın!",
        "id": "Kamu berhasil!",
        "ar": "نجحت!",
    },
    "This way": {
        "de": "Hier entlang",
        "fr": "Par ici",
        "es": "Por aquí",
        "ja": "こっちだよ",
        "ur": "ادھر آؤ",
        "hi": "इधर आओ",
        "bn": "এদিকে এসো",
        "tr": "Bu taraftan",
        "id": "Ke sini",
        "ar": "من هنا",
    },
    "Big tree": {
        "de": "Großer Baum",
        "fr": "Grand arbre",
        "es": "Árbol grande",
        "ja": "大きな木",
        "ur": "بڑا درخت",
        "hi": "बड़ा पेड़",
        "bn": "বড় গাছ",
        "tr": "Büyük ağaç",
        "id": "Pohon besar",
        "ar": "الشجرة الكبيرة",
    },
    "Medium bush": {
        "de": "Mittlerer Busch",
        "fr": "Buisson moyen",
        "es": "Arbusto mediano",
        "ja": "中くらいの茂み",
        "ur": "درمیانہ جھاڑی",
        "hi": "मझोली झाड़ी",
        "bn": "মাঝারি ঝোপ",
        "tr": "Orta boy çalı",
        "id": "Semak sedang",
        "ar": "الشجيرة المتوسطة",
    },
    "Little sprout": {
        "de": "Kleiner Spross",
        "fr": "Petite pousse",
        "es": "Brote pequeño",
        "ja": "小さな芽",
        "ur": "چھوٹی کونپل",
        "hi": "छोटा अंकुर",
        "bn": "ছোট অঙ্কুর",
        "tr": "Küçük filiz",
        "id": "Tunas kecil",
        "ar": "النبتة الصغيرة",
    },
    "Biggest place": {
        "de": "Größter Platz",
        "fr": "Place du plus grand",
        "es": "Sitio del más grande",
        "ja": "いちばん大きい場所",
        "ur": "سب سے بڑی جگہ",
        "hi": "सबसे बड़ी जगह",
        "bn": "সবচেয়ে বড় জায়গা",
        "tr": "En büyük yer",
        "id": "Tempat terbesar",
        "ar": "مكان الأكبر",
    },
    "Middle place": {
        "de": "Mittlerer Platz",
        "fr": "Place du milieu",
        "es": "Sitio del medio",
        "ja": "まんなかの場所",
        "ur": "درمیانی جگہ",
        "hi": "बीच वाली जगह",
        "bn": "মাঝের জায়গা",
        "tr": "Ortadaki yer",
        "id": "Tempat tengah",
        "ar": "مكان الأوسط",
    },
    "Smallest place": {
        "de": "Kleinster Platz",
        "fr": "Place du plus petit",
        "es": "Sitio del más pequeño",
        "ja": "いちばん小さい場所",
        "ur": "سب سے چھوٹی جگہ",
        "hi": "सबसे छोटी जगह",
        "bn": "সবচেয়ে ছোট জায়গা",
        "tr": "En küçük yer",
        "id": "Tempat terkecil",
        "ar": "مكان الأصغر",
    },
    "The little one is last.": {
        "de": "Das Kleine kommt zuletzt.",
        "fr": "Le petit va à la fin.",
        "es": "El pequeño va al final.",
        "ja": "小さいのは最後だよ。",
        "ur": "چھوٹا آخر میں آتا ہے۔",
        "hi": "छोटा आखिर में आता है।",
        "bn": "ছোটটা শেষে যায়।",
        "tr": "Küçük olan en sonda.",
        "id": "Yang kecil di akhir.",
        "ar": "الصغيرة في الآخر.",
    },
    "New plant in the garden": {
        "de": "Neue Pflanze im Garten",
        "fr": "Nouvelle plante dans le jardin",
        "es": "Nueva planta en el jardín",
        "ja": "庭の新しい植物",
        "ur": "باغ میں نیا پودا",
        "hi": "बगीचे में नया पौधा",
        "bn": "বাগানে নতুন গাছ",
        "tr": "Bahçede yeni bitki",
        "id": "Tanaman baru di taman",
        "ar": "نبتة جديدة في الحديقة",
    },
    "See the world": {
        "de": "Die Welt ansehen",
        "fr": "Voir le monde",
        "es": "Ver el mundo",
        "ja": "世界を見る",
        "ur": "دنیا دیکھو",
        "hi": "दुनिया देखो",
        "bn": "দুনিয়া দেখো",
        "tr": "Dünyayı gör",
        "id": "Lihat dunianya",
        "ar": "انظر إلى العالم",
    },
    "Misk is waiting.": {
        "de": "Misk wartet.",
        "fr": "Misk t’attend.",
        "es": "Misk te espera.",
        "ja": "ミスクが待っているよ。",
        "ur": "مسک انتظار کر رہا ہے۔",
        "hi": "मिस्क इंतज़ार कर रहा है।",
        "bn": "মিস্ক অপেক্ষা করছে।",
        "tr": "Misk bekliyor.",
        "id": "Misk sedang menunggu.",
        "ar": "مسك ينتظرك.",
    },
    "Do": {
        "de": "Mach",
        "fr": "Fais",
        "es": "Haz",
        "ja": "やってみよう",
        "ur": "کرو",
        "hi": "करो",
        "bn": "করো",
        "tr": "Yap",
        "id": "Lakukan",
        "ar": "افعل",
    },
    "See": {
        "de": "Sehen",
        "fr": "Voir",
        "es": "Ver",
        "ja": "見る",
        "ur": "دیکھو",
        "hi": "देखो",
        "bn": "দেখো",
        "tr": "Gör",
        "id": "Lihat",
        "ar": "شاهد",
    },
    "Try": {
        "de": "Versuchen",
        "fr": "Essayer",
        "es": "Probar",
        "ja": "やってみる",
        "ur": "آزماؤ",
        "hi": "आज़माओ",
        "bn": "চেষ্টা করো",
        "tr": "Dene",
        "id": "Coba",
        "ar": "جرّب",
    },
    "Go outside": {
        "de": "Hinausgehen",
        "fr": "Sortir",
        "es": "Salir",
        "ja": "外へ出る",
        "ur": "باہر جاؤ",
        "hi": "बाहर जाओ",
        "bn": "বাইরে যাও",
        "tr": "Dışarı çık",
        "id": "Keluar",
        "ar": "اخرج",
    },
    "Come back": {
        "de": "Zurückkommen",
        "fr": "Revenir",
        "es": "Volver",
        "ja": "戻ってくる",
        "ur": "واپس آؤ",
        "hi": "वापस आओ",
        "bn": "ফিরে এসো",
        "tr": "Geri gel",
        "id": "Kembali",
        "ar": "عُد",
    },
    "Watch Bustan grow": {
        "de": "Bustan wachsen sehen",
        "fr": "Voir Bustan grandir",
        "es": "Ver crecer Bustan",
        "ja": "バスターンが育つのを見る",
        "ur": "بستان کو اگتے دیکھو",
        "hi": "बुस्तान को बढ़ते देखो",
        "bn": "বুস্তানকে বাড়তে দেখো",
        "tr": "Bustan’ın büyüdüğünü izle",
        "id": "Lihat Bustan tumbuh",
        "ar": "شاهد بستان ينمو",
    },
    "A real activity": {
        "de": "Eine echte Aktivität",
        "fr": "Une vraie activité",
        "es": "Una actividad de verdad",
        "ja": "本物の活動",
        "ur": "ایک حقیقی سرگرمی",
        "hi": "एक असली गतिविधि",
        "bn": "একটি আসল কাজ",
        "tr": "Gerçek bir etkinlik",
        "id": "Kegiatan nyata",
        "ar": "نشاط حقيقي",
    },
    "{title}: a short picture game, then the real thing at home, then your garden remembers it.": {
        "de": "{title}: ein kurzes Bilderspiel, dann das Echte zu Hause, dann merkt sich der Garten das.",
        "fr": "{title} : un court jeu illustré, puis le vrai à la maison, puis le jardin s’en souvient.",
        "es": "{title}: un juego ilustrado breve, luego lo real en casa, y el jardín lo recuerda.",
        "ja": "{title}：短い絵の遊び、それから家で本物、庭がそれを覚えます。",
        "ur": "{title}: مختصر تصویری کھیل، پھر گھر پر حقیقی کام، پھر باغ اسے یاد رکھتا ہے۔",
        "hi": "{title}: छोटा चित्र खेल, फिर घर पर असली काम, फिर बगीचा उसे याद रखता है।",
        "bn": "{title}: ছোট ছবির খেলা, তারপর বাড়িতে আসল কাজ, তারপর বাগান মনে রাখে।",
        "tr": "{title}: kısa resimli oyun, sonra evde gerçeği, sonra bahçe onu hatırlar.",
        "id": "{title}: permainan bergambar singkat, lalu yang nyata di rumah, lalu taman mengingatnya.",
        "ar": "{title}: لعبة صور قصيرة، ثم العمل الحقيقي في البيت، ثم تتذكّر حديقتك ذلك.",
    },
    "Built for families": {
        "de": "Für Familien gebaut",
        "fr": "Fait pour les familles",
        "es": "Hecho para familias",
        "ja": "家族のために作られています",
        "ur": "خاندانوں کے لیے بنایا گیا",
        "hi": "परिवारों के लिए बना",
        "bn": "পরিবারের জন্য তৈরি",
        "tr": "Aileler için yapıldı",
        "id": "Dibuat untuk keluarga",
        "ar": "مبني للعائلات",
    },
    "No ads": {
        "de": "Keine Werbung",
        "fr": "Sans pub",
        "es": "Sin anuncios",
        "ja": "広告なし",
        "ur": "کوئی اشتہار نہیں",
        "hi": "कोई विज्ञापन नहीं",
        "bn": "কোনো বিজ্ঞাপন নেই",
        "tr": "Reklam yok",
        "id": "Tanpa iklan",
        "ar": "بلا إعلانات",
    },
    "No public profiles": {
        "de": "Keine öffentlichen Profile",
        "fr": "Pas de profils publics",
        "es": "Sin perfiles públicos",
        "ja": "公開プロフィールなし",
        "ur": "کوئی عوامی پروفائل نہیں",
        "hi": "कोई सार्वजनिक प्रोफ़ाइल नहीं",
        "bn": "কোনো পাবলিক প্রোফাইল নেই",
        "tr": "Herkese açık profil yok",
        "id": "Tanpa profil publik",
        "ar": "بلا ملفات عامة",
    },
    "No streak pressure": {
        "de": "Kein Seriendruck",
        "fr": "Pas de pression de série",
        "es": "Sin presión de rachas",
        "ja": "連続記録のプレッシャーなし",
        "ur": "سلسلے کا دباؤ نہیں",
        "hi": "कोई स्ट्रीक दबाव नहीं",
        "bn": "স্ট্রিকের চাপ নেই",
        "tr": "Seri baskısı yok",
        "id": "Tanpa tekanan streak",
        "ar": "بلا ضغط سلاسل",
    },
    "Parent controlled": {
        "de": "Eltern steuern",
        "fr": "Contrôlé par les parents",
        "es": "Controlado por los padres",
        "ja": "保護者が管理",
        "ur": "والدین کی نگرانی",
        "hi": "माता-पिता के नियंत्रण में",
        "bn": "অভিভাবকের নিয়ন্ত্রণে",
        "tr": "Ebeveyn denetimli",
        "id": "Dikendalikan orang tua",
        "ar": "بإشراف الأهل",
    },
    "Real-world first": {
        "de": "Zuerst die echte Welt",
        "fr": "Le vrai monde d’abord",
        "es": "Primero el mundo real",
        "ja": "まず本物の世界",
        "ur": "پہلے حقیقی دنیا",
        "hi": "पहले वास्तविक दुनिया",
        "bn": "আগে বাস্তব জগৎ",
        "tr": "Önce gerçek dünya",
        "id": "Dunia nyata dulu",
        "ar": "العالم الحقيقي أولاً",
    },
}


def walk_replace(value: object, locale: str) -> tuple[object, int]:
    changed = 0
    if isinstance(value, str):
        mapped = UI.get(value, {}).get(locale)
        if mapped and mapped != value:
            return mapped, 1
        return value, 0
    if isinstance(value, list):
        out = []
        for item in value:
            nxt, n = walk_replace(item, locale)
            out.append(nxt)
            changed += n
        return out, changed
    if isinstance(value, dict):
        out = {}
        for key, child in value.items():
            nxt, n = walk_replace(child, locale)
            out[key] = nxt
            changed += n
        return out, changed
    return value, 0


def main() -> None:
    total = 0
    for locale_dir in sorted(ROOT.iterdir()):
        if not locale_dir.is_dir() or locale_dir.name == "en":
            continue
        for path in sorted(locale_dir.glob("*.json")):
            if path.name == "activities.json":
                continue
            data = json.loads(path.read_text())
            nxt, n = walk_replace(data, locale_dir.name)
            if n:
                path.write_text(json.dumps(nxt, ensure_ascii=False, indent=2) + "\n")
                print(f"{locale_dir.name}/{path.name}: {n}")
                total += n
    print(f"patched {total} leftover UI strings")


if __name__ == "__main__":
    main()
