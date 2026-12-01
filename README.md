# Bloom

## العربية

### نبذة عن المشروع

بلوم موقع تعريفي ثنائي اللغة يعرض فكرة التعلّم باللعب وممارسة المهارات الحياتية للأطفال، مع اهتمام خاص بالأطفال ذوي التوحد و/أو اضطراب فرط الحركة وتشتّت الانتباه. يستند المحتوى إلى تقرير المشروع وعرضه التقديمي المرفقين.

يضم الموقع مقدمة عن بلوم، وثلاث معاينات تفاعلية للأنشطة، وتصوّرًا للوحة الأهل، وقصة الفريق، وأسئلة شائعة، ونموذج طلب تجربة. يستخدم شعار بلوم وشخصيته الأصلية، ويدعم المظهر الفاتح والداكن وتقليل الحركة.

### تنظيم الملفات

| المسار                       | وظيفته                                                                                               |
| ---------------------------- | ---------------------------------------------------------------------------------------------------- |
| `index.html`                 | هيكل الصفحة وأقسامها ونوافذها، والنص الإنجليزي الأولي الذي يظهر قبل تفعيل الترجمة.                   |
| `styles.css`                 | يجمع ملفات التصميم بالترتيب الذي يحافظ على شكل الموقع.                                               |
| `css/base.css`               | الألوان الأساسية والخطوط والقواعد العامة والأزرار وأدوات إمكانية الوصول.                             |
| `css/site.css`               | تصميم أقسام الصفحة والرسومات ونموذج الحجز وقواعد تجاوبها مع أحجام الشاشات، مع عناوين داخلية لكل قسم. |
| `css/interactions.css`       | قواعد الهيدر الظاهر على الجوال، ومساحات اللمس، وتنسيق رؤوس النوافذ.                                  |
| `css/dark.css`               | ألوان وخلفيات وعناصر المظهر الداكن.                                                                  |
| `css/arabic.css`             | الخط العربي واتجاه اليمين إلى اليسار وتعديلات المقاسات الخاصة بالواجهة العربية.                      |
| `js/theme-init.js`           | تطبيق المظهر المحفوظ أو مظهر الجهاز مبكرًا قبل عرض التصميم.                                           |
| `js/core.js`                 | أدوات مشتركة للوصول إلى عناصر الصفحة، والتعامل مع التفضيلات المحفوظة، وحالة اللغة.                   |
| `js/locales/en.js`           | المحتوى الإنجليزي: نصوص الواجهة، وتسميات الوصول، ورسائل الأنشطة، وقالب البريد.                       |
| `js/locales/ar.js`           | المحتوى العربي المقابل بالمفاتيح نفسها، بما فيه رسائل الأنشطة وقالب البريد.                          |
| `js/data/icons.js`           | رسومات SVG الأصلية المستخدمة في معاينات الألعاب، والمشتركة بين اللغتين.                              |
| `js/features/language.js`    | تبديل اللغة، وتحديث اتجاه الصفحة والنصوص والبيانات الوصفية.                                          |
| `js/features/preferences.js` | المظهر الفاتح والداكن وتقليل الحركة وحفظ تفضيلات الزائر.                                             |
| `js/features/navigation.js`  | الانتقال بين الأقسام مع مراعاة ارتفاع الهيدر وإعداد الحركة.                                          |
| `js/features/games.js`       | عرض الأنشطة الثلاثة، وقواعد الاختيارات والتلميحات وإعادة البداية والتنقّل بلوحة المفاتيح.             |
| `js/features/dialogs.js`     | فتح النوافذ وإغلاقها وإعادة التركيز إلى الزر الذي فتحها.                                             |
| `js/features/booking.js`     | التحقق من نموذج طلب التجربة وتجهيز البريد وإتاحة نسخ الرسالة.                                        |
| `js/features/faq.js`         | إدارة الأسئلة الشائعة بحيث تبقى إجابة واحدة مفتوحة.                                                  |
| `js/main.js`                 | نقطة تهيئة وظائف الموقع بالترتيب المناسب.                                                            |
| `assets/`                    | الصور والأيقونات التي يعرضها الموقع، ومنها نسخ الشخصية المهيّأة للويب.                                |
| `scripts/prepare_assets.py`  | معالجة الصور الأصلية وتصدير نسخ الشعار والشخصية مع الحفاظ على تصميمها.                               |
| `tests/browser_smoke.py`     | فحوص التفاعل باللمس والتجاوب واللغة والمظهر والنوافذ عبر Chromium وWebKit.                           |

### فصل اللغات عن الوظائف

كل لغة لها ملف مستقل يجمع نصوص الصفحة داخل `page`، وتسميات التحكم داخل `ui`، ونصوص الأنشطة داخل `games`، ورسالة طلب التجربة داخل `email`. تستخدم اللغتان المفاتيح نفسها، بينما تستخدم ملفات الوظائف المحتوى المناسب للغة الحالية بدلًا من احتواء الترجمات داخل منطقها.

يحتفظ `index.html` بالمحتوى الإنجليزي الأولي كنسخة ثابتة للصفحة قبل تنفيذ JavaScript وعند تعطيله. تأتي النصوص أثناء التفاعل والتبديل بين اللغتين من ملفات `locales`. أما تنسيقات العربية واتجاهها فتوجد في `css/arabic.css`، وتبقى قواعد التصميم المشتركة في بقية ملفات CSS.

### العلاقة بين الأجزاء

الموقع مبني بـ HTML وCSS وJavaScript العادي. تجمع مساحة الأسماء `Bloom` الأدوات والحالة ووظائف الأقسام، وتُحمَّل ملفات JavaScript المؤجّلة بترتيب محدد داخل الصفحة. يفصل هذا التنظيم المحتوى عن التفاعل والتصميم، مع الحفاظ على تجربة الموقع الحالية.

توجد تعليقات بالإنجليزية فوق الدوال لشرح مسؤولية كل دالة. ترتيب ملفات CSS يحافظ على أولوية القواعد، وتحتوي ملفات الأقسام على عناوين توضح مجموعات التنسيق.

### التجربة والبيانات

معاينات تجهيز الحقيبة وفرز الملابس والسوق الصغير أمثلة توضيحية تعمل داخل المتصفح. لوحة الأهل المعروضة تصوّر ببيانات نموذجية.

نموذج **Book a demo** يجهّز رسالة إلى **bloom26qa@gmail.com** في تطبيق بريد الزائر، ويتيح نسخها عند الحاجة. إرسال الطلب يتم من تطبيق البريد، ويُنسَّق الموعد مع الفريق؛ الموقع نفسه لا يرسل البريد ولا يؤكد الحجز تلقائيًا.

تُحفظ تفضيلات اللغة والمظهر والحركة في المتصفح. لا يُحفظ محتوى نموذج التجربة في تخزين الموقع، ولا توجد أدوات تحليلات مضافة. تُحمَّل الخطوط من Google Fonts. يربط التذييل بحساب إنستقرام **@bloom.play.qa**.

### الملفات المرجعية

التقرير والعرض التقديمي بصيغة PDF هما مرجعا محتوى المشروع. يحتوي مجلد `Bloom Logo/` على نسخ الشعار الأصلية، ويحتوي `our_charcter.jpg` على مصدر الشخصية. هذه الملفات منفصلة عن الصور المهيّأة التي يستخدمها الموقع داخل `assets/`.

---

## English

### Project overview

Bloom is a bilingual website presenting playful practice of everyday life skills for children, with particular consideration for children with autism and/or ADHD. Its content is based on the supplied project report and proposal presentation.

The website includes an introduction, three interactive activity previews, a parent dashboard concept, the team story, frequently asked questions, and a demo request form. It uses the original Bloom logo and character, with light and dark themes and reduced-motion support.

### File responsibilities

| Path                         | Responsibility                                                                                          |
| ---------------------------- | ------------------------------------------------------------------------------------------------------- |
| `index.html`                 | Page structure, sections, dialogs, and the initial English fallback content.                            |
| `styles.css`                 | Stylesheet entry point that preserves the visual cascade through ordered imports.                       |
| `css/base.css`               | Base colours, typography, shared controls, layout utilities, and accessibility styles.                  |
| `css/site.css`               | Section layouts, illustrations, form styling, and responsive rules, grouped under descriptive headings. |
| `css/interactions.css`       | Persistent mobile navigation, touch targets, and dialog header refinements.                             |
| `css/dark.css`               | Dark-theme colours, backgrounds, and component overrides.                                               |
| `css/arabic.css`             | Arabic typography, right-to-left presentation, and Arabic-specific responsive adjustments.              |
| `js/theme-init.js`           | Early application of the saved or system theme before the page is painted.                              |
| `js/core.js`                 | Shared DOM helpers, preference storage, and language state.                                             |
| `js/locales/en.js`           | English page copy, accessible labels, activity messages, and the demo email template.                   |
| `js/locales/ar.js`           | Corresponding Arabic content using the same translation keys.                                           |
| `js/data/icons.js`           | Original SVG illustrations shared by the activity previews in both languages.                           |
| `js/features/language.js`    | Language switching, text replacement, document direction, and metadata updates.                         |
| `js/features/preferences.js` | Light/dark themes, reduced motion, and saved visitor preferences.                                       |
| `js/features/navigation.js`  | Section navigation that accounts for the sticky header and motion preferences.                          |
| `js/features/games.js`       | Preview rendering, choices, hints, resets, and keyboard tab navigation.                                 |
| `js/features/dialogs.js`     | Dialog opening, closing, and focus restoration.                                                         |
| `js/features/booking.js`     | Form validation, email preparation, and the copyable request fallback.                                  |
| `js/features/faq.js`         | Single-open FAQ behaviour.                                                                              |
| `js/main.js`                 | Feature initialization in the required order.                                                           |
| `assets/`                    | Website images and icons, including prepared character exports.                                         |
| `scripts/prepare_assets.py`  | Original asset processing and logo/character exports that preserve their design.                        |
| `tests/browser_smoke.py`     | Touch, responsive layout, language, theme, and dialog checks in Chromium and WebKit.                    |

### Language separation

Each locale contains `page` for page copy, `ui` for control labels, `games` for activity content, and `email` for the demo request. Both language files use matching keys. Feature files read the active locale instead of mixing translated strings with interaction logic.

`index.html` retains the initial English content as a static fallback before JavaScript runs and when it is disabled. During interaction, page translations come from the locale files. Arabic direction and typography are isolated in `css/arabic.css`; the other stylesheets contain shared presentation rules.

### Architecture

The website uses HTML, CSS, and vanilla JavaScript. The `Bloom` namespace groups shared utilities, state, and feature interfaces. Deferred classic scripts are declared in a defined order in the page. The organization separates content, interaction, and presentation while retaining the existing experience.

English comments above functions explain their responsibilities. Stylesheet ordering preserves rule precedence, and section headings make related styling easier to locate.

### Experience and data

The bag-packing, laundry-sorting, and mini-market previews are illustrative browser activities. The parent dashboard is a concept using sample data.

**Book a demo** prepares a message to **bloom26qa@gmail.com** in the visitor's email application and provides a copyable fallback. The visitor sends the email, and the team arranges the appointment. The website does not send messages or confirm bookings automatically.

Language, theme, and motion preferences are saved in the browser. Demo form contents are not saved in website storage, and no analytics tools are included. Typefaces are supplied by Google Fonts. The footer links to **@bloom.play.qa** on Instagram.

### Reference material

The supplied PDF report and presentation are the project's content references. `Bloom Logo/` contains the original logo variants, and `our_charcter.jpg` contains the character source. These originals are separate from the prepared website assets in `assets/`.
