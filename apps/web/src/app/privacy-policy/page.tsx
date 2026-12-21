import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: { absolute: 'سياسة الخصوصية | Privacy Policy — منصة مستر عمر مكاوي' },
  description:
    'سياسة الخصوصية وإفصاح أمان البيانات (Google Play Data Safety) لتطبيق منصة مستر عمر مكاوي التعليمية للأندرويد (com.omarmakawy.student).',
  alternates: { canonical: '/privacy-policy/' },
  robots: { index: true, follow: true },
};

const SUPPORT_EMAIL = 'support@omarmeckawy.com';
const SITE_URL = 'https://omarmeckawy.com';

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen bg-[#f4f7f4] px-4 py-10 font-cairo dark:bg-black sm:py-16">
      <article className="mx-auto max-w-4xl rounded-3xl border border-stone-200 bg-white p-6 shadow-sm dark:border-stone-800 dark:bg-stone-900 sm:p-12">
        {/* Quick Language Jump Bar */}
        <nav
          aria-label="Language navigation"
          className="mb-8 flex flex-wrap items-center justify-between gap-3 border-b border-stone-200 pb-4 text-sm font-bold dark:border-stone-800"
        >
          <div className="flex flex-wrap gap-2">
            <a
              href="#arabic"
              className="rounded-full bg-emerald-100 px-3.5 py-1.5 text-emerald-800 transition hover:bg-emerald-200 dark:bg-emerald-950/80 dark:text-emerald-300"
            >
              العربية
            </a>
            <a
              href="#english"
              className="rounded-full border border-stone-300 bg-stone-50 px-3.5 py-1.5 text-gray-800 transition hover:border-emerald-600 hover:text-emerald-700 dark:border-stone-700 dark:bg-stone-800 dark:text-gray-200"
            >
              English
            </a>
          </div>
          <Link
            href="/delete-account/"
            className="text-rose-700 underline underline-offset-4 hover:text-rose-800 dark:text-rose-400"
          >
            طلب حذف الحساب | Delete Account
          </Link>
        </nav>

        {/* ==================== ARABIC VERSION ==================== */}
        <section id="arabic" dir="rtl" lang="ar" className="space-y-9 text-right text-gray-800 dark:text-gray-200">
          <header className="border-b border-stone-200 pb-7 dark:border-stone-800">
            <span className="inline-block rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-800 dark:bg-emerald-950/80 dark:text-emerald-300">
              وثيقة رسمية — متوافقة مع سياسات Google Play
            </span>
            <h1 className="mt-3 text-3xl font-black text-gray-950 dark:text-white sm:text-4xl">
              سياسة الخصوصية
            </h1>
            <p className="mt-2 text-base font-semibold text-emerald-700 dark:text-emerald-400">
              منصة الأستاذ عمر مكاوي التعليمية — تطبيق الطلاب للأندرويد (
              <code dir="ltr" className="rounded bg-stone-100 px-1.5 py-0.5 text-sm dark:bg-stone-800">
                com.omarmakawy.student
              </code>
              )
            </p>

            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-xl border border-stone-200 bg-stone-50 p-3 text-sm dark:border-stone-800 dark:bg-stone-900/60">
                <p className="text-xs font-bold text-gray-500 dark:text-gray-400">اسم التطبيق</p>
                <p className="mt-0.5 font-extrabold text-gray-950 dark:text-white">منصة مستر عمر مكاوي</p>
              </div>
              <div className="rounded-xl border border-stone-200 bg-stone-50 p-3 text-sm dark:border-stone-800 dark:bg-stone-900/60">
                <p className="text-xs font-bold text-gray-500 dark:text-gray-400">معرّف الحزمة (Package ID)</p>
                <p className="mt-0.5 font-extrabold text-gray-950 dark:text-white" dir="ltr">
                  com.omarmakawy.student
                </p>
              </div>
              <div className="rounded-xl border border-stone-200 bg-stone-50 p-3 text-sm dark:border-stone-800 dark:bg-stone-900/60">
                <p className="text-xs font-bold text-gray-500 dark:text-gray-400">آخر تحديث</p>
                <p className="mt-0.5 font-extrabold text-gray-950 dark:text-white">21 ديسمبر 2026</p>
              </div>
              <div className="rounded-xl border border-stone-200 bg-stone-50 p-3 text-sm dark:border-stone-800 dark:bg-stone-900/60">
                <p className="text-xs font-bold text-gray-500 dark:text-gray-400">بريد الدعم والخصوصية</p>
                <a
                  href={`mailto:${SUPPORT_EMAIL}`}
                  className="mt-0.5 block break-all font-extrabold text-emerald-700 underline dark:text-emerald-400"
                  dir="ltr"
                >
                  {SUPPORT_EMAIL}
                </a>
              </div>
            </div>
          </header>

          <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-5 leading-8 text-emerald-950 dark:border-emerald-900/60 dark:bg-emerald-950/30 dark:text-emerald-100">
            <p className="font-bold">ملخص الالتزام بالخصوصية</p>
            <p className="mt-1">
              تلتزم <strong>منصة الأستاذ عمر مكاوي التعليمية</strong> بحماية خصوصية بيانات الطلاب وأولياء الأمور، وجمع الحد الأدنى اللازم فقط لتقديم المحتوى التعليمي.
              التطبيق <strong>خالٍ من الإعلانات (Ad-Free)</strong>، ولا يبيع بيانات المستخدمين أو يشاركها لأغراض تسويقية أو تتبع إعلاني، ويلتزم بسياسات بيانات المستخدم في
              Google Play (User Data &amp; Data Safety) وقانون حماية البيانات الشخصية المصري رقم 151 لسنة 2020.
            </p>
          </div>

          <section className="space-y-3">
            <h2 className="text-xl font-black text-emerald-800 dark:text-emerald-300">
              1. الجهة المسؤولة ونطاق السياسة
            </h2>
            <p className="leading-8">
              تنطبق هذه السياسة على تطبيق الهاتف الذكي بنظام أندرويد{' '}
              <code dir="ltr" className="rounded bg-stone-100 px-1.5 py-0.5 text-sm dark:bg-stone-800">
                com.omarmakawy.student
              </code>{' '}
              والخدمات التعليمية المرتبطة به على{' '}
              <a
                href={SITE_URL}
                rel="noopener noreferrer"
                className="font-bold text-emerald-700 underline dark:text-emerald-400"
              >
                omarmeckawy.com
              </a>
              . الجهة المسؤولة عن معالجة البيانات (Data Controller) هي{' '}
              <strong>إدارة منصة الأستاذ عمر مكاوي التعليمية</strong>. للتواصل بشأن الخصوصية أو حقوق البيانات:{' '}
              <a
                href={`mailto:${SUPPORT_EMAIL}`}
                className="font-bold text-emerald-700 underline dark:text-emerald-400"
              >
                {SUPPORT_EMAIL}
              </a>
              .
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-black text-emerald-800 dark:text-emerald-300">
              2. البيانات التي يجمعها التطبيق أو يعالجها
            </h2>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div className="rounded-xl border border-stone-200 bg-stone-50 p-4 dark:border-stone-800 dark:bg-stone-900/50">
                <h3 className="font-extrabold text-gray-950 dark:text-white">أ. البيانات الشخصية وبيانات الحساب</h3>
                <ul className="mt-2 list-disc space-y-1.5 pe-5 text-sm leading-7">
                  <li><strong>الاسم الكامل للطالب:</strong> لتعريف الحساب وعرض نتائج الاختبارات.</li>
                  <li><strong>رقم هاتف الطالب (مصري):</strong> لتسجيل الدخول، وإدارة الحساب، ومنع التكرار.</li>
                  <li><strong>رقم واتساب ورقم ولي الأمر:</strong> للمتابعة الدراسية والتواصل المهم مع ولي الأمر.</li>
                  <li><strong>البريد الإلكتروني (اختياري):</strong> للتواصل الفني واستعادة الحساب عند الحاجة.</li>
                  <li><strong>الصف الدراسي، نوع التعليم والدراسة، الشعبة، المحافظة، النوع، واسم المدرسة (اختياري):</strong> لتخصيص المناهج والكورسات والاختبارات المناسبة.</li>
                  <li><strong>العنوان التفصيلي (اختياري):</strong> يُستخدم فقط عند طلب الكتب أو المذكرات الورقية عبر المتجر لتوصيل الطلبات.</li>
                </ul>
              </div>

              <div className="rounded-xl border border-stone-200 bg-stone-50 p-4 dark:border-stone-800 dark:bg-stone-900/50">
                <h3 className="font-extrabold text-gray-950 dark:text-white">ب. بيانات الأمان والجهاز والجلسات</h3>
                <ul className="mt-2 list-disc space-y-1.5 pe-5 text-sm leading-7">
                  <li><strong>كلمة المرور:</strong> لا تُحفظ كنص واضح إطلاقًا؛ يتم تجزئتها وتشفيرها بخوارزمية <strong>Argon2id</strong>.</li>
                  <li><strong>معرّف الجهاز (Device UUID) ومعلوماته الأساسية:</strong> نوع الجهاز (Android)، نظام التشغيل، والطراز لربط الحساب بجهازين كحد أقصى وحماية المحتوى من الاستخدام غير المصرح به.</li>
                  <li><strong>رموز الجلسة (Session / Refresh Tokens):</strong> تُحفظ محليًا داخل التخزين المشفر بالهاتف (Android Keystore عبر FlutterSecureStorage).</li>
                  <li><strong>عنوان IP وبيانات المتصفح/الوكيل (User-Agent):</strong> تُسجل ضمن سجلات الأمان والتدقيق (Audit Logs) لمنع الاختراق والاحتيال.</li>
                </ul>
              </div>
            </div>

            <div className="rounded-xl border border-stone-200 bg-stone-50 p-4 dark:border-stone-800 dark:bg-stone-900/50">
              <h3 className="font-extrabold text-gray-950 dark:text-white">ج. النشاط التعليمي والمعاملات</h3>
              <ul className="mt-2 list-disc space-y-1.5 pe-5 text-sm leading-7">
                <li><strong>تقدم مشاهدة المحاضرات:</strong> لحفظ نسبة الإنجاز واستئناف الدروس من موضع التوقف.</li>
                <li><strong>إجابات ونتائج الامتحانات:</strong> لتصحيح الاختبارات وعرض تقارير المستوى.</li>
                <li><strong>الاشتراكات وأكواد التفعيل وطلبات الكتب:</strong> لتفعيل الصلاحيات التعليمية ومعالجة الشحن.</li>
                <li><strong>سجلات المحفظة والمعاملات المالية:</strong> لحفظ الرصيد وتوثيق العمليات بدقة ومنع التكرار (بدون تخزين بيانات البطاقة البنكية داخل التطبيق).</li>
                <li><strong>رسائل الدعم واستخدام المساعد الذكي (اختياري):</strong> عند مراسلة الدعم أو طرح سؤال دراسي على المساعد الذكي داخل المنصة، تتم معالجة نص الرسالة فقط لتقديم الإجابة. يُنصح بعدم إدخال بيانات شخصية حساسة في أسئلة المساعد الذكي.</li>
              </ul>
            </div>

            <p className="text-sm font-semibold text-gray-600 dark:text-gray-400">
              <strong>صلاحيات نظام أندرويد (Permissions):</strong> يطلب التطبيق فقط صلاحيتي الاتصال بالإنترنت (
              <code dir="ltr" className="rounded bg-stone-100 px-1.5 py-0.5 text-xs dark:bg-stone-800">
                INTERNET
              </code>
              ) ومعرفة حالة الشبكة (
              <code dir="ltr" className="rounded bg-stone-100 px-1.5 py-0.5 text-xs dark:bg-stone-800">
                ACCESS_NETWORK_STATE
              </code>
              ). لا يطلب التطبيق ولا يصل إلى الموقع الجغرافي (GPS)، جهات الاتصال، الكاميرا، الميكروفون، أو ملفات الصور الشخصية.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-black text-emerald-800 dark:text-emerald-300">
              3. كيفية استخدام البيانات
            </h2>
            <ul className="list-disc space-y-1.5 pe-6 leading-8">
              <li>إنشاء الحسابات وإدارتها والمصادقة الآمنة ومنع مشاركة الحساب بشكل غير مصرح به.</li>
              <li>عرض المحاضرات والملفات الدراسية والاختبارات المخصصة للمرحلة الدراسية للطالب.</li>
              <li>متابعة التقدم الدراسي وإظهار النتائج والتنبيهات التعليمية المهمة.</li>
              <li>معالجة تفعيل الاشتراكات، عمليات المحفظة داخل المنصة، وطلبات الكتب والشحن.</li>
              <li>توفير الدعم الفني، واكتشاف الأخطاء التقنية، وحماية المنصة من الاحتيال أو إساءة الاستخدام.</li>
              <li>الامتثال للالتزامات القانونية والمحاسبية المعمول بها.</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-black text-emerald-800 dark:text-emerald-300">
              4. مشاركة البيانات ومزودو الخدمات (أطراف ثالثة)
            </h2>
            <p className="leading-8">
              نحن <strong>لا نبيع</strong> ولا نؤجر بيانات الطلاب لأي طرف ثالث، ولا نستخدم أي شبكات إعلانية أو حزم تتبع تسويقي (مثل AdMob أو Facebook SDK).
              تقتصر معالجة البيانات خارجيًا على مزودي خدمات تقنية أساسيين فقط بالقدر اللازم لتشغيل المنصة:
            </p>
            <ul className="list-disc space-y-2 pe-6 leading-8">
              <li>
                <strong>مشغل فيديو YouTube (<code dir="ltr">youtube-nocookie.com</code>):</strong> لتشغيل المحاضرات التعليمية غير المدرجة (Unlisted) بنطاق يعزز الخصوصية؛ وتخضع عملية التشغيل لسياسة خصوصية Google/YouTube.
              </li>
              <li>
                <strong>Google Drive API وBunny Storage (لتسليم ملفات PDF):</strong> لبث وتحميل الملفات والمذكرات التعليمية الخاصة بالمحاضرات والكتب دون الحاجة لربط حساب Google الخاص بالطالب.
              </li>
              <li>
                <strong>Firebase Cloud Messaging (FCM):</strong> لإرسال الإشعارات التعليمية الاختيارية (مثل الحصص أو الامتحانات الجديدة)، ويمكن تعطيلها في أي وقت من إعدادات الهاتف.
              </li>
              <li>
                <strong>مزودو خدمات الذكاء الاصطناعي (مثل Google Gemini أو OpenAI):</strong> فقط عند استخدام الطالب لميزة المساعد التعليمي الذكي اختياريًا، وذلك لمعالجة السؤال التعليمي وإرجاع الإجابة.
              </li>
              <li>
                <strong>مزودو الاستضافة السحابية والحماية (مثل Cloudflare وخدمات الخوادم):</strong> لنقل البيانات بأمان عبر HTTPS وحماية الخدمة من الهجمات الإلكترونية.
              </li>
            </ul>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-black text-emerald-800 dark:text-emerald-300">
              5. ملخص الإفصاح المطلوب في Google Play Data Safety
            </h2>
            <p className="leading-8">
              يلخص الجدول التالي فئات البيانات المصرّح بها في نموذج <strong>Data Safety</strong> داخل Google Play Console:
            </p>
            <div className="overflow-x-auto rounded-2xl border border-stone-200 dark:border-stone-800">
              <table className="w-full min-w-[640px] border-collapse text-right text-sm">
                <thead className="bg-stone-100 text-gray-900 dark:bg-stone-800 dark:text-white">
                  <tr>
                    <th className="p-3 font-extrabold">فئة البيانات</th>
                    <th className="p-3 font-extrabold">أمثلة محددة</th>
                    <th className="p-3 font-extrabold">هل تُجمع؟</th>
                    <th className="p-3 font-extrabold">تُباع / تسويق؟</th>
                    <th className="p-3 font-extrabold">الغرض الأساسي</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-200 dark:divide-stone-800">
                  <tr>
                    <td className="p-3 font-bold">المعلومات الشخصية (Personal info)</td>
                    <td className="p-3">الاسم، رقم الهاتف، واتساب، رقم ولي الأمر، البريد (اختياري)، العنوان (اختياري لطلبات الكتب)</td>
                    <td className="p-3"><span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-bold text-amber-800 dark:bg-amber-950 dark:text-amber-300">نعم</span></td>
                    <td className="p-3"><span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-bold text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">لا</span></td>
                    <td className="p-3">تشغيل الحساب، التواصل التعليمي، توصيل الطلبات</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-bold">المعلومات المالية وسجل الشراء (Financial info)</td>
                    <td className="p-3">سجل الاشتراكات، أكواد التفعيل، رصيد المحفظة (لا تُخزن بيانات بطاقات بنكية)</td>
                    <td className="p-3"><span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-bold text-amber-800 dark:bg-amber-950 dark:text-amber-300">نعم</span></td>
                    <td className="p-3"><span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-bold text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">لا</span></td>
                    <td className="p-3">إدارة المشتريات والوصول للمحتوى</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-bold">نشاط التطبيق (App activity)</td>
                    <td className="p-3">مشاهدات المحاضرات، نتائج الامتحانات، التفاعلات داخل التطبيق</td>
                    <td className="p-3"><span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-bold text-amber-800 dark:bg-amber-950 dark:text-amber-300">نعم</span></td>
                    <td className="p-3"><span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-bold text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">لا</span></td>
                    <td className="p-3">تشغيل الوظيفة التعليمية وتتبع التقدم</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-bold">الرسائل (Messages)</td>
                    <td className="p-3">رسائل الدعم الفني وأسئلة المساعد الذكي (اختياري)</td>
                    <td className="p-3"><span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-bold text-amber-800 dark:bg-amber-950 dark:text-amber-300">عند الاستخدام</span></td>
                    <td className="p-3"><span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-bold text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">لا</span></td>
                    <td className="p-3">تقديم الدعم الفني والإجابات التعليمية</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-bold">معرّفات الجهاز (Device or other IDs)</td>
                    <td className="p-3">معرّف الجهاز UUID، رمز الإشعارات FCM، معلومات الطراز والنظام</td>
                    <td className="p-3"><span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-bold text-amber-800 dark:bg-amber-950 dark:text-amber-300">نعم</span></td>
                    <td className="p-3"><span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-bold text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">لا</span></td>
                    <td className="p-3">الأمان، منع الاحتيال، الإشعارات</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-bold">الموقع الجغرافي / جهات الاتصال / الكاميرا / الصور</td>
                    <td className="p-3">غير مطلوبة ولا يتم الوصول إليها</td>
                    <td className="p-3"><span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-bold text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">لا</span></td>
                    <td className="p-3"><span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-bold text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">لا</span></td>
                    <td className="p-3">غير مستخدمة</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <ul className="list-disc space-y-1.5 pe-6 leading-8">
              <li><strong>التشفير أثناء النقل:</strong> نعم — جميع الاتصالات مشفرة بالكامل باستخدام HTTPS / TLS.</li>
              <li>
                <strong>إمكانية طلب حذف الحساب والبيانات:</strong> نعم — متاحة للجميع عبر{' '}
                <Link href="/delete-account/" className="font-bold text-rose-700 underline dark:text-rose-400">
                  صفحة حذف الحساب والبيانات
                </Link>{' '}
                دون الحاجة لتسجيل الدخول.
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-black text-emerald-800 dark:text-emerald-300">
              6. حماية البيانات والاحتفاظ بها
            </h2>
            <ul className="list-disc space-y-1.5 pe-6 leading-8">
              <li>تشفير جميع البيانات أثناء النقل عبر HTTPS/TLS، وتجزئة كلمات المرور باستخدام <strong>Argon2id</strong>.</li>
              <li>حفظ رموز الجلسة محليًا في الذاكرة الآمنة (Android Encrypted Keystore) وتقييد الصلاحيات داخل الخادم بنظام الصلاحيات الدقيقة (RBAC).</li>
              <li>
                الاحتفاظ ببيانات الحساب طوال مدة استخدام الطالب للمنصة، ثم حذفها أو إزالة إمكانية ربطها بالهوية خلال مدة أقصاها <strong>30 يومًا</strong> عند قبول طلب الحذف (مع استثناء السجلات المالية والأمنية المحدودة الموضحة في صفحة حذف الحساب).
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-black text-emerald-800 dark:text-emerald-300">
              7. خصوصية الطلاب القُصّر والالتزام القانوني
            </h2>
            <p className="leading-8">
              التطبيق موجه لطلاب المراحل الإعدادية والثانوية (13 عامًا فأكثر)، ويُطلب رقم هاتف ولي الأمر لدعم الإشراف والمتابعة الدراسية.
              للطالب أو ولي الأمر الحق في طلب الاطلاع على البيانات، أو تصحيحها، أو حذف الحساب والبيانات نهائيًا وفق القوانين المعمول بها وسياسة Google Play، عبر البريد{' '}
              <a href={`mailto:${SUPPORT_EMAIL}`} className="font-bold text-emerald-700 underline dark:text-emerald-400">
                {SUPPORT_EMAIL}
              </a>{' '}
              أو عبر{' '}
              <Link href="/delete-account/" className="font-bold text-rose-700 underline dark:text-rose-400">
                صفحة حذف الحساب
              </Link>
              .
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-black text-emerald-800 dark:text-emerald-300">
              8. التحديثات والتواصل
            </h2>
            <p className="leading-8">
              قد يتم تحديث هذه السياسة عند إضافة ميزات جديدة أو تغيّر المتطلبات القانونية. سيُعرض تاريخ آخر تحديث أعلى الصفحة، وتُعد النسخة المنشورة هنا هي النسخة السارية.
            </p>
            <div className="rounded-xl border border-stone-200 bg-stone-50 p-4 text-sm leading-7 dark:border-stone-800 dark:bg-stone-900/50">
              <p><strong>المنصة:</strong> منصة الأستاذ عمر مكاوي التعليمية (Mr. Omar Meckawy Educational Platform)</p>
              <p>
                <strong>الموقع الرسمي:</strong>{' '}
                <a href={SITE_URL} rel="noopener noreferrer" className="font-bold text-emerald-700 underline dark:text-emerald-400">
                  {SITE_URL}
                </a>
              </p>
              <p>
                <strong>البريد الإلكتروني المعتمد للدعم والخصوصية:</strong>{' '}
                <a href={`mailto:${SUPPORT_EMAIL}`} className="font-bold text-emerald-700 underline dark:text-emerald-400">
                  {SUPPORT_EMAIL}
                </a>
              </p>
            </div>
          </section>
        </section>

        {/* Language Divider */}
        <div id="english" className="my-12 flex items-center gap-4 text-xs font-extrabold uppercase tracking-widest text-gray-500 dark:text-gray-400">
          <span className="h-px flex-1 bg-stone-200 dark:bg-stone-800" />
          <span>English Version</span>
          <span className="h-px flex-1 bg-stone-200 dark:bg-stone-800" />
        </div>

        {/* ==================== ENGLISH VERSION ==================== */}
        <section dir="ltr" lang="en" className="space-y-7 text-left text-gray-800 dark:text-gray-200">
          <header className="border-b border-stone-200 pb-6 dark:border-stone-800">
            <span className="inline-block rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-800 dark:bg-emerald-950/80 dark:text-emerald-300">
              Official Document — Google Play Compliant
            </span>
            <h2 className="mt-3 text-3xl font-black text-gray-950 dark:text-white">
              Privacy Policy
            </h2>
            <p className="mt-2 text-base font-semibold text-emerald-700 dark:text-emerald-400">
              Mr. Omar Meckawy Educational Platform — Student Android App (
              <code className="rounded bg-stone-100 px-1.5 py-0.5 text-sm dark:bg-stone-800">
                com.omarmakawy.student
              </code>
              )
            </p>
            <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
              <strong>Effective / Last Updated:</strong> December 21, 2026 &nbsp;|&nbsp;{' '}
              <strong>Contact:</strong>{' '}
              <a href={`mailto:${SUPPORT_EMAIL}`} className="font-bold text-emerald-700 underline dark:text-emerald-400">
                {SUPPORT_EMAIL}
              </a>
            </p>
          </header>

          <p className="leading-8">
            This Privacy Policy explains how <strong>Mr. Omar Meckawy Educational Platform</strong> (&quot;we&quot;, &quot;us&quot;, or &quot;our&quot;) collects, uses, protects, and shares information when you use our Android application (
            <code className="rounded bg-stone-100 px-1.5 py-0.5 text-sm dark:bg-stone-800">com.omarmakawy.student</code>
            ) and associated educational services at{' '}
            <a href={SITE_URL} rel="noopener noreferrer" className="font-bold text-emerald-700 underline dark:text-emerald-400">
              omarmeckawy.com
            </a>
            . Our app is <strong>ad-free</strong>, does <strong>not</strong> sell personal data, and complies with Google Play User Data &amp; Data Safety policies as well as Egypt&apos;s Personal Data Protection Law (Law No. 151 of 2020).
          </p>

          <div className="space-y-3">
            <h3 className="text-xl font-black text-emerald-800 dark:text-emerald-300">1. Data We Collect &amp; Process</h3>
            <ul className="list-disc space-y-1.5 pl-6 leading-8">
              <li><strong>Personal &amp; Account Information:</strong> Student full name, Egyptian mobile number, WhatsApp number, parent/guardian phone number, optional email address, gender, governorate, educational stage/type/grade/section, optional school name, and optional shipping address (only when ordering physical books).</li>
              <li><strong>Security &amp; Device Information:</strong> Passwords hashed with <strong>Argon2id</strong> (never stored in plaintext), app-generated cryptographic Device UUID, basic device metadata (device type, OS version, model name, browser info), encrypted session/refresh tokens stored locally in Android Keystore (via FlutterSecureStorage), and IP address/User-Agent in security audit logs.</li>
              <li><strong>Educational Activity &amp; Transactions:</strong> Lecture watch progress and heartbeats, exam answers and grades, course/package subscriptions, activation codes, bookstore orders, internal wallet ledger records (no bank card numbers stored by the app), support inquiries, and optional educational AI assistant prompts when actively submitted by the student.</li>
              <li><strong>Android Permissions:</strong> Only <code>INTERNET</code> and <code>ACCESS_NETWORK_STATE</code>. The app does <strong>not</strong> access GPS/location, contacts, camera, microphone, or personal photos/media.</li>
            </ul>
          </div>

          <div className="space-y-3">
            <h3 className="text-xl font-black text-emerald-800 dark:text-emerald-300">2. How We Use Data</h3>
            <ul className="list-disc space-y-1.5 pl-6 leading-8">
              <li>To create, authenticate, and secure student accounts (including max-2-device binding).</li>
              <li>To deliver grade-appropriate lectures, PDFs, exams, and educational notifications.</li>
              <li>To track learning progress, process subscriptions/wallet/bookstore orders, and provide customer support.</li>
              <li>To prevent fraud/abuse, troubleshoot errors, and comply with legal or accounting obligations.</li>
            </ul>
          </div>

          <div className="space-y-3">
            <h3 className="text-xl font-black text-emerald-800 dark:text-emerald-300">3. Data Sharing &amp; Third-Party Service Providers</h3>
            <p className="leading-8">
              We <strong>do not sell</strong> personal data and use <strong>no advertising or marketing tracking SDKs</strong> (no AdMob, no Facebook SDK). Data may be processed strictly as needed by essential infrastructure providers:
            </p>
            <ul className="list-disc space-y-1.5 pl-6 leading-8">
              <li><strong>YouTube Embedded Player (<code>youtube-nocookie.com</code>):</strong> Privacy-enhanced playback of unlisted educational videos, governed by Google/YouTube&apos;s Privacy Policy.</li>
              <li><strong>Google Drive API &amp; Bunny Storage:</strong> Delivers lecture and bookstore PDF attachments without requiring students to sign in to Google.</li>
              <li><strong>Firebase Cloud Messaging (FCM):</strong> Delivers optional educational push notifications (can be disabled anytime in Android settings).</li>
              <li><strong>AI Providers (e.g., Google Gemini / OpenAI):</strong> Only when a student actively uses the optional in-app AI study assistant. Students should avoid sharing sensitive personal details in prompts.</li>
              <li><strong>Cloud Hosting &amp; Security (e.g., Cloudflare):</strong> Encrypted HTTPS/TLS transport, storage, and DDoS/security protection.</li>
            </ul>
          </div>

          <div className="space-y-3">
            <h3 className="text-xl font-black text-emerald-800 dark:text-emerald-300">4. Google Play Data Safety Summary</h3>
            <div className="overflow-x-auto rounded-2xl border border-stone-200 dark:border-stone-800">
              <table className="w-full min-w-[600px] border-collapse text-left text-sm">
                <thead className="bg-stone-100 text-gray-900 dark:bg-stone-800 dark:text-white">
                  <tr>
                    <th className="p-3 font-extrabold">Data Category</th>
                    <th className="p-3 font-extrabold">Collected</th>
                    <th className="p-3 font-extrabold">Sold / Ad Sharing</th>
                    <th className="p-3 font-extrabold">Security &amp; Purpose</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-200 dark:divide-stone-800">
                  <tr>
                    <td className="p-3 font-bold">Personal info (name, phones, optional email/address)</td>
                    <td className="p-3"><span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-bold text-amber-800 dark:bg-amber-950 dark:text-amber-300">Yes</span></td>
                    <td className="p-3"><span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-bold text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">No</span></td>
                    <td className="p-3">Account management, parent follow-up, book delivery</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-bold">Financial info (purchase history / wallet ledger)</td>
                    <td className="p-3"><span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-bold text-amber-800 dark:bg-amber-950 dark:text-amber-300">Yes</span></td>
                    <td className="p-3"><span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-bold text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">No</span></td>
                    <td className="p-3">Subscription &amp; order fulfillment (no card data stored)</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-bold">App activity (watch progress, exams)</td>
                    <td className="p-3"><span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-bold text-amber-800 dark:bg-amber-950 dark:text-amber-300">Yes</span></td>
                    <td className="p-3"><span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-bold text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">No</span></td>
                    <td className="p-3">Core educational functionality</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-bold">Messages (support / optional AI prompts)</td>
                    <td className="p-3"><span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-bold text-amber-800 dark:bg-amber-950 dark:text-amber-300">Optional</span></td>
                    <td className="p-3"><span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-bold text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">No</span></td>
                    <td className="p-3">Support and study assistance</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-bold">Device or other IDs (Device UUID, FCM token, model/OS)</td>
                    <td className="p-3"><span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-bold text-amber-800 dark:bg-amber-950 dark:text-amber-300">Yes</span></td>
                    <td className="p-3"><span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-bold text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">No</span></td>
                    <td className="p-3">Security, fraud prevention, notifications</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-bold">Location, Contacts, Camera, Microphone, Photos</td>
                    <td className="p-3"><span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-bold text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">No</span></td>
                    <td className="p-3"><span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-bold text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">No</span></td>
                    <td className="p-3">Not accessed or collected</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="leading-8">
              <strong>Encryption in transit:</strong> Yes (HTTPS/TLS). &nbsp;|&nbsp;{' '}
              <strong>Data deletion request:</strong> Yes — available publicly without login at{' '}
              <Link href="/delete-account/#english" className="font-bold text-rose-700 underline dark:text-rose-400">
                Delete Account &amp; Data
              </Link>
              .
            </p>
          </div>

          <div className="space-y-3">
            <h3 className="text-xl font-black text-emerald-800 dark:text-emerald-300">5. Retention, Security &amp; Minor Students</h3>
            <p className="leading-8">
              We use HTTPS/TLS encryption, Argon2id password hashing, Android Encrypted Keystore storage, and role-based access controls (RBAC). Account data is retained while the account is active and deleted or anonymized within <strong>30 days</strong> of a verified deletion request, except minimal records retained temporarily for legal, accounting, or security compliance (detailed on our{' '}
              <Link href="/delete-account/#english" className="font-bold text-rose-700 underline dark:text-rose-400">
                Account Deletion page
              </Link>
              ). The platform serves preparatory and secondary students (ages 13+) and collects a parent/guardian phone number for educational supervision. Parents or students may request access, correction, or deletion at any time.
            </p>
          </div>

          <div className="space-y-2">
            <h3 className="text-xl font-black text-emerald-800 dark:text-emerald-300">6. Contact &amp; Updates</h3>
            <p className="leading-8">
              We may update this policy as features or legal obligations evolve; updates appear on this page with a revised date. For any privacy inquiry, contact <strong>Mr. Omar Meckawy Educational Platform</strong> at{' '}
              <a href={`mailto:${SUPPORT_EMAIL}`} className="font-bold text-emerald-700 underline dark:text-emerald-400">
                {SUPPORT_EMAIL}
              </a>
              .
            </p>
          </div>
        </section>

        {/* Footer Navigation with Mutual Cross-Link */}
        <footer
          dir="rtl"
          className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-stone-200 pt-6 text-sm font-bold dark:border-stone-800"
        >
          <div className="flex flex-wrap gap-4">
            <Link className="text-rose-700 underline dark:text-rose-400" href="/delete-account/">
              حذف الحساب والبيانات / Delete Account
            </Link>
            <Link className="text-emerald-700 underline dark:text-emerald-300" href="/support/">
              مركز الدعم والمساعدة
            </Link>
            <a className="text-emerald-700 underline dark:text-emerald-300" href={`mailto:${SUPPORT_EMAIL}`}>
              {SUPPORT_EMAIL}
            </a>
          </div>
          <Link className="text-stone-600 underline dark:text-stone-400" href="/">
            العودة للرئيسية / Home
          </Link>
        </footer>
      </article>
    </main>
  );
}
