# Signal · ZoZoPeak burgundy edition

[English](#english) · [العربية](#العربية) · [Browser previews / المعاينات](#browser-previews)

## English

Signal is a static, responsive portfolio template by [Stijn Timmerman / Steil Digital](https://github.com/StijnTimmerman/portfolio-template). This edition keeps the original layout, typography, placeholder content, navigation and animations. It adds black, off-white and burgundy palettes and an accessible theme switch. Your system preference sets the initial theme; a manual choice is remembered in the browser. The original WebGL particles use a matching palette in each mode, and the original CSS fallback works without WebGL.

### Run locally

Requires Git and Python 3; no package installation or build is needed. If you already downloaded the ZIP, run only the Python command from the extracted folder.

```sh
git clone https://github.com/yazanzozopeak/design-signal-public.git
cd design-signal-public
python3 -m http.server 8000 --bind 127.0.0.1
```

Open [Dutch](http://127.0.0.1:8000/) or [English](http://127.0.0.1:8000/en/). On desktop, **Dark mode** appears in the navigation. On mobile, open the navigation menu first. The portfolio pages remain Dutch and English; this README is also available in Arabic below.

Edit `index.html` and `en/index.html` for the portfolio copy and style. The 3D scene is in `scene.js`. Preview branding is outside the captured webpage; the template footer retains its upstream credit.

## العربية

**Signal** قالب بورتفوليو ثابت ومتجاوب من [Stijn Timmerman / Steil Digital](https://github.com/StijnTimmerman/portfolio-template). احتفظت هذه النسخة بتخطيط القالب الأصلي وخطوطه ونصوصه التجريبية وتنقّله وحركاته. التغيير هو إضافة وضعين بالأبيض المائل للرمادي والأسود والعنابي، مع زر تبديل واضح. يحدد إعداد جهازك الوضع الأول، ويحتفظ المتصفح بخيارك عند تبديله. تتغيّر ألوان الجسيمات في خلفية WebGL مع الوضع، وتظل الخلفية البديلة تعمل إن لم يدعم المتصفح WebGL.

### التشغيل محلياً

تحتاج إلى Git وPython 3، من دون تثبيت حزم أو خطوة بناء. إذا نزّلت الملف المضغوط مسبقاً، نفّذ أمر Python فقط من داخل المجلد بعد فك الضغط.

```sh
git clone https://github.com/yazanzozopeak/design-signal-public.git
cd design-signal-public
python3 -m http.server 8000 --bind 127.0.0.1
```

افتح [النسخة الهولندية](http://127.0.0.1:8000/) أو [النسخة الإنجليزية](http://127.0.0.1:8000/en/). على الكمبيوتر ستجد زر الوضع الداكن في شريط التنقل؛ على الهاتف افتح قائمة التنقل أولاً. شرح المستودع بالعربية والإنجليزية، ولغتا الواجهة الأصليتان هما الهولندية والإنجليزية.

لتعديل النصوص والتنسيق استخدم `index.html` و`en/index.html`. المشهد ثلاثي الأبعاد في `scene.js`. علامة ZoZoPeak موجودة أسفل صور المعاينة فقط، خارج صورة واجهة الموقع، ويظل إسناد القالب الأصلي في تذييل الصفحة.

## Browser previews

**Desktop dark / الكمبيوتر: الوضع الداكن**

![Signal desktop dark mode with burgundy accents and WebGL starfield](docs/signal-burgundy-dark-desktop.jpg)

**Desktop light / الكمبيوتر: الوضع الفاتح**

![Signal desktop light mode with burgundy accents and WebGL starfield](docs/signal-burgundy-light-desktop.jpg)

**Mobile / الهاتف:** [Dark / الداكن](docs/signal-burgundy-dark-mobile.jpg) · [Light / الفاتح](docs/signal-burgundy-light-mobile.jpg)

These are actual Chromium captures with the original fonts and WebGL active, taken after the original heading animation finished. Verified in both modes and in Dutch and English on desktop and mobile.

هذه لقطات حقيقية من Chromium مع تحميل الخطوط الأصلية وتشغيل WebGL، أُخذت بعد اكتمال حركة ظهور العنوان. اختُبر الوضعان بالهولندية والإنجليزية على الكمبيوتر والهاتف.

## Related ZoZoPeak projects | مشاريع ZoZoPeak المرتبطة

- [Button Evolution — UI and website templates](https://github.com/yazanzozopeak/button-evolution)
- [Chronicle — SaaS dashboard and landing page](https://github.com/yazanzozopeak/design-chronicle)
- [Public project directory | دليل جميع المشاريع العامة](https://github.com/yazanzozopeak/zozopeak-tools-showcase/blob/main/PROJECTS.md)

## Credits and licensing · الإسناد والترخيص

- Signal was created by [Stijn Timmerman / Steil Digital](https://github.com/StijnTimmerman/portfolio-template). The original [MIT license](LICENSE) and copyright notice are retained. / القالب الأصلي من Stijn Timmerman، وإشعار حقوق النشر وترخيص MIT الأصليان محفوظان.
- [Syne](https://github.com/google/fonts/blob/main/ofl/syne/OFL.txt), [Instrument Sans](https://github.com/google/fonts/blob/main/ofl/instrumentsans/OFL.txt), and [JetBrains Mono](https://github.com/google/fonts/blob/main/ofl/jetbrainsmono/OFL.txt) are linked from Google Fonts under the SIL Open Font License 1.1. No standalone font files are bundled. / تُحمّل الخطوط من Google Fonts بترخيص SIL OFL 1.1، ولا يتضمن المشروع ملفات خطوط مستقلة.
- [Three.js r170](https://github.com/mrdoob/three.js/tree/r170) is linked from jsDelivr under its own MIT license. / تُحمّل مكتبة Three.js من jsDelivr وتخضع لترخيص MIT الخاص بها.

The two downloadable resumes are replacement samples with placeholder contact details and unembedded standard PDF fonts. No original font binaries or PDF subsets are redistributed by this export. The upstream template and its credit remain intact.

ملفا السيرة الذاتية القابلان للتنزيل نموذجان بديلان ببيانات وهمية وخطوط PDF قياسية غير مضمّنة. لا تتضمن هذه النسخة خطوطاً مستخرجة من ملفات PDF الأصلية.

## Contact · التواصل

For questions about this edition / للاستفسار عن هذه النسخة: [support@zozopeak.com](mailto:support@zozopeak.com).
