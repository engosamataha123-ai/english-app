# إنجليزي كل يوم — English for Arabic speakers (v1)

تطبيق ويب ثابت (static) لتعلم الإنجليزية للناطقين بالعربية. شغال بدون إنترنت بعد أول فتح، بدون سيرفر وبدون حسابات.

## النشر
- الملفات تتوضع كما هي في جذر الريبو (مفيش build step).
- Branch: `main`. GitHub Pages: Source = `Deploy from a branch` → `main` → `/ (root)`.
- الرابط المتوقع: `https://engosamataha123-ai.github.io/<repo-name>/`
- كل المسارات نسبية (`./`)، فالتطبيق شغال تحت أي subpath.

## الملفات
```
index.html              الهيكل + سكربت صغير يحدد الوضع الليلي قبل الرسم
styles.css              كل التنسيقات (Tajawal محلي، RTL، فاتح/غامق)
app.js                  منطق التطبيق: التوجيه، اختبار المستوى، الدروس، المراجعة
lessons.js              المحتوى: ٣٠ درس + أسئلة اختبار المستوى
sw.js                   service worker: precache لكل الملفات على أول زيارة
manifest.webmanifest    بيانات PWA (تثبيت على الشاشة الرئيسية)
.nojekyll               لتخطي معالجة Jekyll على GitHub Pages
fonts/                  4 ملفات woff2 لخط Tajawal (عربي + لاتيني، 400 و700)
icons/                  icon-192.png, icon-512.png, icon-maskable-512.png
```

## ملاحظات
- مفيش أي طلب شبكة وقت التشغيل: الخطوط والأيقونات محلية، وكل التقدم في `localStorage` (مفتاح `eng_v1`).
- لو الريبو اسمه مختلف، الرابط بيتغير بس؛ مفيش أي مسار مطلق جوه الكود.
- النطق عبر `speechSynthesis` بصوت إنجليزي من الجهاز؛ لو الجهاز مفيهوش صوت إنجليزي بيظهر تنبيه.
