'use client';

import React, { useState } from 'react';
import EmailLink from './EmailLink';

const SUPPORT_EMAIL = 'support@omarmeckawy.com';
const PACKAGE_ID = 'com.omarmakawy.student';

export default function DeleteAccountRequestBuilder() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [requestType, setRequestType] = useState('حذف الحساب بالكامل وجميع البيانات المرتبطة به');
  const [contactEmail, setContactEmail] = useState('');
  const [note, setNote] = useState('');
  const [confirmed, setConfirmed] = useState(false);
  const [status, setStatus] = useState('');

  const buildRequest = () => {
    const cleanName = name.trim();
    const cleanPhone = phone.trim();
    const cleanEmail = contactEmail.trim();
    const cleanNote = note.trim();

    if (!cleanName || !cleanPhone) {
      return { error: 'يرجى إدخال اسم الطالب الكامل ورقم الهاتف المسجل بالحساب.' };
    }
    if (!confirmed) {
      return { error: 'يرجى تحديد مربع الإقرار بأن حذف الحساب نهائي ولا يمكن التراجع عنه.' };
    }

    const subject = `طلب حذف حساب منصة مستر عمر مكاوي - ${cleanPhone}`;
    const lines = [
      'السلام عليكم،',
      '',
      `أرغب في تقديم الطلب التالي لتطبيق منصة مستر عمر مكاوي (${PACKAGE_ID}):`,
      `نوع الطلب: ${requestType}`,
      `اسم الطالب: ${cleanName}`,
      `رقم الهاتف المسجل: ${cleanPhone}`,
    ];
    if (cleanEmail) lines.push(`بريد التواصل: ${cleanEmail}`);
    if (cleanNote) lines.push(`ملاحظات إضافية: ${cleanNote}`);
    lines.push(
      '',
      'أقرّ بفهمي أن حذف الحساب نهائي ولا يمكن التراجع عنه، وأنني صاحب الحساب أو ولي أمره.'
    );

    return { subject, body: lines.join('\n') };
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const result = buildRequest();
    if ('error' in result) {
      setStatus(result.error ?? '');
      return;
    }
    const mailto = `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(result.subject)}&body=${encodeURIComponent(result.body)}`;
    setStatus(
      `جارٍ فتح تطبيق البريد الإلكتروني... إن لم يُفتح تلقائيًا، اضغط "نسخ نص الطلب" وأرسله إلى ${SUPPORT_EMAIL}.`
    );
    window.location.href = mailto;
  };

  const handleCopy = async () => {
    const result = buildRequest();
    if ('error' in result) {
      setStatus(result.error ?? '');
      return;
    }
    const text = `إلى: ${SUPPORT_EMAIL}\nالموضوع: ${result.subject}\n\n${result.body}`;
    try {
      await navigator.clipboard.writeText(text);
      setStatus(`تم نسخ نص الطلب بنجاح. أرسله الآن إلى ${SUPPORT_EMAIL}.`);
    } catch {
      setStatus(`تعذر النسخ التلقائي. يمكنك استخدام زر "مراسلة الدعم مباشرة" أو الإرسال إلى ${SUPPORT_EMAIL}.`);
    }
  };

  const quickMailto = `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(
    'طلب حذف حساب منصة مستر عمر مكاوي'
  )}&body=${encodeURIComponent(
    'السلام عليكم،\nأرغب في حذف حسابي وجميع البيانات المرتبطة به في تطبيق منصة مستر عمر مكاوي (com.omarmakawy.student).\n\nاسم الطالب: \nرقم الهاتف المسجل: \nنوع الطلب: حذف الحساب بالكامل\n\nأقر بأن الحذف نهائي ولا يمكن التراجع عنه.'
  )}`;

  return (
    <div className="rounded-2xl border border-stone-200 bg-stone-50 p-5 dark:border-stone-800 dark:bg-stone-900/60">
      <h3 className="text-lg font-extrabold text-gray-950 dark:text-white">
        نموذج تجهيز طلب حذف الحساب (يعمل محليًا بدون إرسال أو تتبع)
      </h3>
      <p className="mt-1.5 text-sm leading-7 text-gray-600 dark:text-gray-400">
        لا تقوم هذه الصفحة بتخزين أي بيانات تدخلها. عند الضغط على الزر سيتم فتح تطبيق البريد الإلكتروني لديك برسالة جاهزة موجّهة إلى{' '}
        <code
          className="rounded bg-white px-1.5 py-0.5 text-xs dark:bg-stone-800"
          dangerouslySetInnerHTML={{ __html: `<!--email_off-->${SUPPORT_EMAIL}<!--/email_off-->` }}
        />،
        أو يمكنك نسخ نص الطلب وإرساله يدويًا.
      </p>

      <form onSubmit={handleSubmit} className="mt-4 space-y-4" noValidate>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="delete-name" className="mb-1.5 block text-sm font-bold text-gray-800 dark:text-gray-200">
              اسم الطالب الكامل
            </label>
            <input
              id="delete-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="مثال: أحمد محمد علي حسن"
              className="w-full rounded-xl border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-gray-900 outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-500/20 dark:border-stone-700 dark:bg-stone-950 dark:text-white"
              required
            />
          </div>

          <div>
            <label htmlFor="delete-phone" className="mb-1.5 block text-sm font-bold text-gray-800 dark:text-gray-200">
              رقم الهاتف المسجل بالحساب
            </label>
            <input
              id="delete-phone"
              type="tel"
              inputMode="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="01xxxxxxxxx"
              className="w-full rounded-xl border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-gray-900 outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-500/20 dark:border-stone-700 dark:bg-stone-950 dark:text-white"
              required
            />
          </div>

          <div>
            <label htmlFor="delete-type" className="mb-1.5 block text-sm font-bold text-gray-800 dark:text-gray-200">
              نوع الطلب
            </label>
            <select
              id="delete-type"
              value={requestType}
              onChange={(e) => setRequestType(e.target.value)}
              className="w-full rounded-xl border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-gray-900 outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-500/20 dark:border-stone-700 dark:bg-stone-950 dark:text-white"
            >
              <option value="حذف الحساب بالكامل وجميع البيانات المرتبطة به">
                حذف الحساب بالكامل وجميع البيانات
              </option>
              <option value="حذف بيانات محددة فقط دون حذف الحساب">
                حذف بيانات محددة فقط (إبقاء الحساب)
              </option>
            </select>
          </div>

          <div>
            <label htmlFor="delete-email" className="mb-1.5 block text-sm font-bold text-gray-800 dark:text-gray-200">
              بريد للتواصل (اختياري)
            </label>
            <input
              id="delete-email"
              type="email"
              value={contactEmail}
              onChange={(e) => setContactEmail(e.target.value)}
              placeholder="example@email.com"
              className="w-full rounded-xl border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-gray-900 outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-500/20 dark:border-stone-700 dark:bg-stone-950 dark:text-white"
            />
          </div>
        </div>

        <div>
          <label htmlFor="delete-note" className="mb-1.5 block text-sm font-bold text-gray-800 dark:text-gray-200">
            ملاحظات إضافية (اختياري)
          </label>
          <textarea
            id="delete-note"
            rows={3}
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="يمكنك كتابة اسم البيانات المراد حذفها إن اخترت الحذف الجزئي، أو أي تفاصيل تساعدنا في التحقق."
            className="w-full rounded-xl border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-gray-900 outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-500/20 dark:border-stone-700 dark:bg-stone-950 dark:text-white"
          />
        </div>

        <label className="flex cursor-pointer items-start gap-2.5 text-sm font-bold text-gray-800 dark:text-gray-200">
          <input
            type="checkbox"
            checked={confirmed}
            onChange={(e) => setConfirmed(e.target.checked)}
            className="mt-1 h-4 w-4 rounded border-stone-300 text-rose-700 focus:ring-rose-500"
          />
          <span>أقرّ بفهمي أن حذف الحساب نهائي ولا يمكن التراجع عنه، وأنني صاحب الحساب أو ولي أمره.</span>
        </label>

        <div className="flex flex-wrap gap-3 pt-1">
          <button
            type="submit"
            className="inline-flex min-h-11 items-center justify-center rounded-xl bg-rose-700 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-rose-800 focus:outline-none focus:ring-2 focus:ring-rose-500 focus:ring-offset-2"
          >
            فتح رسالة طلب الحذف عبر البريد
          </button>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex min-h-11 items-center justify-center rounded-xl border border-stone-300 bg-white px-5 py-2.5 text-sm font-bold text-gray-800 transition hover:bg-stone-100 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 dark:border-stone-700 dark:bg-stone-950 dark:text-gray-100 dark:hover:bg-stone-800"
          >
            نسخ نص الطلب
          </button>
          <EmailLink
            email={SUPPORT_EMAIL}
            href={quickMailto}
            label="مراسلة الدعم مباشرة"
            className="inline-flex min-h-11 items-center justify-center rounded-xl bg-emerald-700 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-emerald-800 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2"
          />
        </div>

        {status ? (
          <p role="status" aria-live="polite" className="text-sm font-bold text-emerald-700 dark:text-emerald-400">
            {status}
          </p>
        ) : null}
      </form>
    </div>
  );
}
