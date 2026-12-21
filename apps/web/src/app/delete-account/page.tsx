import type { Metadata } from 'next';
import Link from 'next/link';
import DeleteAccountRequestBuilder from '@/components/legal/DeleteAccountRequestBuilder';

export const metadata: Metadata = {
  title: { absolute: 'حذف الحساب والبيانات | Delete Account — منصة مستر عمر مكاوي' },
  description:
    'خطوات طلب حذف الحساب والبيانات نهائيًا من تطبيق منصة مستر عمر مكاوي للأندرويد (com.omarmakawy.student) مع توضيح البيانات المحذوفة والمحتفظ بها مؤقتًا.',
  alternates: { canonical: '/delete-account/' },
  robots: { index: true, follow: true },
};

const SUPPORT_EMAIL = 'support@omarmeckawy.com';
const EN_MAILTO = `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(
  'Account Deletion Request - com.omarmakawy.student'
)}&body=${encodeURIComponent(
  'Hello,\n\nPlease permanently delete my account and associated data from the Mr. Omar Meckawy app (com.omarmakawy.student).\n\nStudent Full Name: \nRegistered Phone Number: \nRequest Type (Full Account / Partial Data): Full Account Deletion\n\nI understand that account deletion is permanent and cannot be undone.'
)}`;

export default function DeleteAccountPage() {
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
            href="/privacy-policy/"
            className="text-emerald-700 underline underline-offset-4 hover:text-emerald-800 dark:text-emerald-400"
          >
            سياسة الخصوصية | Privacy Policy
          </Link>
        </nav>

        {/* ==================== ARABIC VERSION ==================== */}
        <section id="arabic" dir="rtl" lang="ar" className="space-y-8 text-right text-gray-800 dark:text-gray-200">
          <header className="border-b border-stone-200 pb-7 dark:border-stone-800">
            <span className="inline-block rounded-full border border-rose-200 bg-rose-50 px-3 py-1 text-xs font-bold text-rose-800 dark:border-rose-900 dark:bg-rose-950/60 dark:text-rose-300">
              إجراء نهائي لا يمكن التراجع عنه
            </span>
            <h1 className="mt-3 text-3xl font-black text-gray-950 dark:text-white sm:text-4xl">
              حذف الحساب والبيانات
            </h1>
            <p className="mt-2 leading-8 text-gray-700 dark:text-gray-300">
              صفحة رسمية متاحة للجميع (بدون تسجيل دخول) لتقديم طلب حذف حساب طالب أو بيانات مرتبطة بتطبيق{' '}
              <strong>منصة مستر عمر مكاوي</strong> (
              <code dir="ltr" className="rounded bg-stone-100 px-1.5 py-0.5 text-sm dark:bg-stone-800">
                com.omarmakawy.student
              </code>
              ).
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
                <p className="text-xs font-bold text-gray-500 dark:text-gray-400">مدة تنفيذ الحذف</p>
                <p className="mt-0.5 font-extrabold text-gray-950 dark:text-white">خلال 30 يومًا كحد أقصى</p>
              </div>
              <div className="rounded-xl border border-stone-200 bg-stone-50 p-3 text-sm dark:border-stone-800 dark:bg-stone-900/60">
                <p className="text-xs font-bold text-gray-500 dark:text-gray-400">بريد طلبات الحذف</p>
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

          {/* Irreversible Warning */}
          <div
            role="alert"
            className="rounded-2xl border border-rose-200 bg-rose-50 p-5 leading-8 text-rose-950 dark:border-rose-900/70 dark:bg-rose-950/30 dark:text-rose-100"
          >
            <p className="font-black text-rose-800 dark:text-rose-300">
              تحذير مهم: لا يمكن التراجع عن حذف الحساب!
            </p>
            <p className="mt-1">
              بعد تأكيد وتنفيذ حذف الحساب، يكون الإجراء <strong>نهائيًا ودائمًا ولا يمكن استعادته</strong>.
              ستفقد إمكانية الوصول إلى الكورسات والاشتراكات الفعّالة، وسجل مشاهدة المحاضرات، ونتائج الاختبارات،
              ولن يمكن استرجاع البيانات المحذوفة لاحقًا. يُرجى التأكد من عدم وجود طلبات شحن معلقة أو رصيد ترغب في تسويته قبل طلب الحذف.
            </p>
          </div>

          <section className="space-y-3">
            <h2 className="text-xl font-black text-emerald-800 dark:text-emerald-300">
              أولًا: طريقة بدء الحذف من داخل التطبيق
            </h2>
            <p className="leading-8">إذا كان التطبيق مثبّتًا لديك وما زلت قادرًا على الدخول إليه:</p>
            <ol className="list-decimal space-y-2 pe-6 leading-8">
              <li>افتح تطبيق <strong>منصة مستر عمر مكاوي</strong> وسجّل الدخول إلى حسابك.</li>
              <li>انتقل إلى صفحة <strong>الملف الشخصي (حسابي)</strong>.</li>
              <li>ضمن قسم <strong>الأمان والخصوصية</strong>، اضغط على <strong>«طلب حذف الحساب والبيانات»</strong>.</li>
              <li>ستُفتح لك هذه الصفحة مباشرة لإرسال طلب الحذف وتأكيده دون أي تعقيد.</li>
              <li>بعدها يمكنك الضغط على <strong>تسجيل الخروج</strong> لإزالة رموز الجلسة من جهازك فورًا.</li>
            </ol>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-black text-emerald-800 dark:text-emerald-300">
              ثانيًا: طريقة طلب الحذف خارج التطبيق (بدون تسجيل دخول)
            </h2>
            <p className="leading-8">
              حتى إذا قمت بإلغاء تثبيت التطبيق أو فقدت إمكانية تسجيل الدخول، يمكنك تقديم طلب حذف الحساب أو حذف جزء من بياناتك عبر البريد الإلكتروني مباشرة أو باستخدام أداة تجهيز الرسالة التالية:
            </p>

            <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm leading-7 text-amber-950 dark:border-amber-900/60 dark:bg-amber-950/30 dark:text-amber-200">
              <strong>تنبيه أمني:</strong> <strong>لا ترسل أبدًا</strong> كلمة المرور، أو رموز التحقق (OTP)، أو صور البطاقات البنكية ضمن طلب الحذف. نحتاج فقط إلى رقم الهاتف المسجل واسم الطالب للتحقق من ملكية الحساب.
            </div>

            <DeleteAccountRequestBuilder />
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-black text-emerald-800 dark:text-emerald-300">
              ثالثًا: ما البيانات التي تُحذف فورًا وما الذي قد يُحفظ مؤقتًا؟
            </h2>
            <div className="overflow-x-auto rounded-2xl border border-stone-200 dark:border-stone-800">
              <table className="w-full min-w-[620px] border-collapse text-right text-sm">
                <thead className="bg-stone-100 text-gray-900 dark:bg-stone-800 dark:text-white">
                  <tr>
                    <th className="p-3 font-extrabold">نوع البيانات</th>
                    <th className="p-3 font-extrabold">الإجراء</th>
                    <th className="p-3 font-extrabold">المدة / السبب</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-200 dark:divide-stone-800">
                  <tr>
                    <td className="p-3 font-bold">جلسات تسجيل الدخول، رموز التحديث، معرّف الجهاز المرتبط، رمز الإشعارات (FCM)</td>
                    <td className="p-3"><span className="rounded-full bg-rose-100 px-2.5 py-0.5 text-xs font-bold text-rose-800 dark:bg-rose-950 dark:text-rose-300">حذف وإلغاء فوري</span></td>
                    <td className="p-3">فور التحقق من ملكية الحساب واعتماد الطلب (يتم تسجيل الخروج من جميع الأجهزة فورًا).</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-bold">بيانات الملف الشخصي (الاسم، الهاتف، واتساب، رقم ولي الأمر، البريد، المدرسة، العنوان) وكلمة المرور المجزأة</td>
                    <td className="p-3"><span className="rounded-full bg-rose-100 px-2.5 py-0.5 text-xs font-bold text-rose-800 dark:bg-rose-950 dark:text-rose-300">حذف نهائي</span></td>
                    <td className="p-3">يُحذف أو يُزال ربطه بهوية الطالب نهائيًا خلال مدة أقصاها <strong>30 يومًا</strong> من تأكيد الطلب.</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-bold">سجل مشاهدة المحاضرات، إجابات ونتائج الامتحانات، ورسائل الدعم العادية</td>
                    <td className="p-3"><span className="rounded-full bg-rose-100 px-2.5 py-0.5 text-xs font-bold text-rose-800 dark:bg-rose-950 dark:text-rose-300">حذف نهائي</span></td>
                    <td className="p-3">خلال مدة أقصاها <strong>30 يومًا</strong> من تأكيد الطلب.</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-bold">سجلات المعاملات المالية والفواتير وطلبات المتجر المدفوعة</td>
                    <td className="p-3"><span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-bold text-amber-800 dark:bg-amber-950 dark:text-amber-300">احتفاظ مؤقت ومقيّد</span></td>
                    <td className="p-3">حتى <strong>5 سنوات</strong> بصورة مقيدة الوصول ومنزوعة المعرّفات غير الضرورية، للالتزام القانوني والضريبي والمحاسبي وتسوية النزاعات.</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-bold">سجلات الأمان والتدقيق وإثبات تنفيذ طلب الحذف (IP، توقيت الإجراء)</td>
                    <td className="p-3"><span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-bold text-amber-800 dark:bg-amber-950 dark:text-amber-300">احتفاظ مؤقت ومقيّد</span></td>
                    <td className="p-3">من <strong>90 إلى 180 يومًا</strong> لمنع الاحتيال وحماية أمن المنصة وإثبات الامتثال للطلب.</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-bold">النسخ الاحتياطية المشفرة لقاعدة البيانات</td>
                    <td className="p-3"><span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-bold text-amber-800 dark:bg-amber-950 dark:text-amber-300">مسح تلقائي عند التدوير</span></td>
                    <td className="p-3">تُستبدل وتُحذف تلقائيًا خلال <strong>30 إلى 90 يومًا</strong> ولا يُعاد استخدامها لاسترجاع الحسابات المحذوفة.</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-black text-emerald-800 dark:text-emerald-300">
              رابعًا: خطوات المعالجة بعد إرسال الطلب
            </h2>
            <ol className="list-decimal space-y-2 pe-6 leading-8">
              <li>استلام طلبك عبر <a href={`mailto:${SUPPORT_EMAIL}`} className="font-bold text-emerald-700 underline dark:text-emerald-400">{SUPPORT_EMAIL}</a>.</li>
              <li>التحقق من ملكية الحساب (قد نتواصل مع رقم الهاتف أو ولي الأمر المسجل أو البريد الإلكتروني) خلال <strong>1 إلى 3 أيام عمل</strong>.</li>
              <li>إلغاء جميع الجلسات والأجهزة المرتبطة بالحساب فور اعتماد الطلب.</li>
              <li>تنفيذ الحذف النهائي لقاعدة البيانات النشطة وإرسال إشعار تأكيد لك خلال مدة أقصاها <strong>30 يومًا</strong>.</li>
            </ol>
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
            <span className="inline-block rounded-full border border-rose-200 bg-rose-50 px-3 py-1 text-xs font-bold text-rose-800 dark:border-rose-900 dark:bg-rose-950/60 dark:text-rose-300">
              Permanent &amp; Irreversible Action
            </span>
            <h2 className="mt-3 text-3xl font-black text-gray-950 dark:text-white">
              Account &amp; Data Deletion
            </h2>
            <p className="mt-2 leading-8 text-gray-700 dark:text-gray-300">
              Public, login-free page to request permanent deletion of your account and associated data for{' '}
              <strong>Mr. Omar Meckawy Educational Platform</strong> (
              <code className="rounded bg-stone-100 px-1.5 py-0.5 text-sm dark:bg-stone-800">com.omarmakawy.student</code>
              ).
            </p>
          </header>

          <div
            role="alert"
            className="rounded-2xl border border-rose-200 bg-rose-50 p-5 leading-8 text-rose-950 dark:border-rose-900/70 dark:bg-rose-950/30 dark:text-rose-100"
          >
            <p className="font-black text-rose-800 dark:text-rose-300">
              Warning: Account deletion cannot be undone!
            </p>
            <p className="mt-1">
              Once verified and executed, account deletion is <strong>permanent and irreversible</strong>.
              You will permanently lose access to active courses/subscriptions, lecture progress, exam results,
              and account history. Please resolve any pending orders or wallet inquiries before requesting deletion.
            </p>
          </div>

          <div className="space-y-3">
            <h3 className="text-xl font-black text-emerald-800 dark:text-emerald-300">1. Requesting Deletion from Inside the App</h3>
            <ol className="list-decimal space-y-2 pl-6 leading-8">
              <li>Open the <strong>Mr. Omar Meckawy</strong> Android app and sign in.</li>
              <li>Go to your <strong>Profile (My Account)</strong> screen.</li>
              <li>Under <strong>Security &amp; Privacy</strong>, tap <strong>&quot;طلب حذف الحساب والبيانات&quot; (Request Account &amp; Data Deletion)</strong>.</li>
              <li>This opens our deletion request page directly. You may also tap <strong>Logout</strong> to immediately clear local session tokens from your device.</li>
            </ol>
          </div>

          <div className="space-y-3">
            <h3 className="text-xl font-black text-emerald-800 dark:text-emerald-300">2. Requesting Deletion Outside the App (No Login Required)</h3>
            <p className="leading-8">
              Even if you have uninstalled the app or can no longer sign in, send an email to{' '}
              <a href={EN_MAILTO} className="font-bold text-emerald-700 underline dark:text-emerald-400">
                {SUPPORT_EMAIL}
              </a>{' '}
              with the subject{' '}
              <code className="rounded bg-stone-100 px-1.5 py-0.5 text-sm dark:bg-stone-800">
                Account Deletion Request - com.omarmakawy.student
              </code>{' '}
              and include:
            </p>
            <ul className="list-disc space-y-1.5 pl-6 leading-8">
              <li>Student full name.</li>
              <li>Registered mobile phone number on the account.</li>
              <li>Whether you are requesting <strong>full account deletion</strong> or <strong>partial data deletion</strong>.</li>
              <li><strong>Never send</strong> passwords, OTP verification codes, or bank card details.</li>
            </ul>
            <div className="flex flex-wrap gap-3 pt-1">
              <a
                href={EN_MAILTO}
                className="inline-flex min-h-11 items-center justify-center rounded-xl bg-rose-700 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-rose-800 focus:outline-none focus:ring-2 focus:ring-rose-500 focus:ring-offset-2"
              >
                Email Support to Delete Account
              </a>
              <Link
                href="/privacy-policy/#english"
                className="inline-flex min-h-11 items-center justify-center rounded-xl border border-stone-300 bg-white px-5 py-2.5 text-sm font-bold text-gray-800 transition hover:bg-stone-100 dark:border-stone-700 dark:bg-stone-950 dark:text-gray-100 dark:hover:bg-stone-800"
              >
                View Privacy Policy (EN)
              </Link>
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="text-xl font-black text-emerald-800 dark:text-emerald-300">3. Data Deleted vs. Temporarily Retained</h3>
            <div className="overflow-x-auto rounded-2xl border border-stone-200 dark:border-stone-800">
              <table className="w-full min-w-[600px] border-collapse text-left text-sm">
                <thead className="bg-stone-100 text-gray-900 dark:bg-stone-800 dark:text-white">
                  <tr>
                    <th className="p-3 font-extrabold">Data Type</th>
                    <th className="p-3 font-extrabold">Action</th>
                    <th className="p-3 font-extrabold">Retention Period &amp; Reason</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-200 dark:divide-stone-800">
                  <tr>
                    <td className="p-3 font-bold">Active sessions, refresh tokens, bound Device UUID, FCM push token</td>
                    <td className="p-3"><span className="rounded-full bg-rose-100 px-2.5 py-0.5 text-xs font-bold text-rose-800 dark:bg-rose-950 dark:text-rose-300">Revoked immediately</span></td>
                    <td className="p-3">Immediately upon identity verification and request approval.</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-bold">Profile data (name, phones, optional email, school, address) &amp; Argon2id password hash</td>
                    <td className="p-3"><span className="rounded-full bg-rose-100 px-2.5 py-0.5 text-xs font-bold text-rose-800 dark:bg-rose-950 dark:text-rose-300">Permanently deleted</span></td>
                    <td className="p-3">Within a maximum of <strong>30 days</strong> after confirmation.</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-bold">Lecture watch progress, exam attempts/grades, standard support messages</td>
                    <td className="p-3"><span className="rounded-full bg-rose-100 px-2.5 py-0.5 text-xs font-bold text-rose-800 dark:bg-rose-950 dark:text-rose-300">Permanently deleted</span></td>
                    <td className="p-3">Within a maximum of <strong>30 days</strong> after confirmation.</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-bold">Financial ledger, invoices &amp; paid bookstore order records</td>
                    <td className="p-3"><span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-bold text-amber-800 dark:bg-amber-950 dark:text-amber-300">Temporarily retained</span></td>
                    <td className="p-3">Up to <strong>5 years</strong> in restricted/minimized form solely for legal, tax, accounting, and dispute resolution requirements.</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-bold">Security/audit logs &amp; deletion confirmation record</td>
                    <td className="p-3"><span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-bold text-amber-800 dark:bg-amber-950 dark:text-amber-300">Temporarily retained</span></td>
                    <td className="p-3"><strong>90–180 days</strong> for fraud prevention, security, and compliance proof.</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-bold">Encrypted database backups</td>
                    <td className="p-3"><span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-bold text-amber-800 dark:bg-amber-950 dark:text-amber-300">Auto-purged</span></td>
                    <td className="p-3">Automatically overwritten/purged within <strong>30–90 days</strong>.</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="space-y-2">
            <h3 className="text-xl font-black text-emerald-800 dark:text-emerald-300">4. Verification &amp; Completion Timeline</h3>
            <p className="leading-8">
              Our support team verifies account ownership (via your registered phone number, parent phone, or email) within <strong>1–3 business days</strong>. Once approved, access is revoked immediately and permanent deletion/anonymization is completed within a maximum of <strong>30 days</strong>, with a confirmation email sent upon completion.
            </p>
          </div>
        </section>

        {/* Footer Navigation with Mutual Cross-Link */}
        <footer
          dir="rtl"
          className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-stone-200 pt-6 text-sm font-bold dark:border-stone-800"
        >
          <div className="flex flex-wrap gap-4">
            <Link className="text-emerald-700 underline dark:text-emerald-300" href="/privacy-policy/">
              سياسة الخصوصية / Privacy Policy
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
