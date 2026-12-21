'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import StudentLayout from '@/components/layout/StudentLayout';
import EmptyState from '@/components/ui/EmptyState';
import { useAuth } from '@/context/AuthContext';
import { FileText, Clock, Award, CheckCircle2, Lock, Calendar, Eye, XCircle } from 'lucide-react';
import { apiClient } from '@/lib/api';

export default function ExamsPage() {
  const { student } = useAuth();
  const [exams, setExams] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const academicYearId = student?.academicYearId;

  useEffect(() => {
    let isMounted = true;

    async function fetchExams() {
      try {
        setLoading(true);
        const params = new URLSearchParams();
        params.set('show_in_student_menu', 'true');
        const yearIdStr = academicYearId ? String(academicYearId).trim() : '';
        if (/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(yearIdStr)) {
          params.set('academic_year_id', yearIdStr);
        }

        const res = await apiClient.get<any[]>(`/exams?${params.toString()}`).catch(() => []);
        if (isMounted) {
          if (Array.isArray(res) && res.length > 0) {
            setExams(res);
          } else {
            setExams([]);
          }
        }
      } catch {
        if (isMounted) setExams([]);
      } finally {
        if (isMounted) setLoading(false);
      }
    }

    fetchExams();

    return () => {
      isMounted = false;
    };
  }, [academicYearId]);

  return (
    <StudentLayout>
      <div className="space-y-6 animate-fade-in">
        <div className="space-y-1">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 dark:text-white">
            الامتحانات والاختبارات
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            الاختبارات الدورية والامتحانات التجريبية الخاصة بمرحلتك الدراسية
          </p>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[1, 2].map((i) => (
              <div key={i} className="h-40 rounded-3xl bg-gray-100 dark:bg-gray-800 animate-pulse" />
            ))}
          </div>
        ) : exams.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {exams.map((exam) => {
              const latestSub = exam.latestSubmission;
              const isCompleted = Boolean(exam.isCompleted || latestSub || (exam.attemptsCount || 0) > 0);
              const isExpired =
                exam.isExpired === true ||
                (Boolean(exam.expires_at) && new Date(exam.expires_at).getTime() < Date.now());
              const isUpcoming =
                exam.isAvailable === false ||
                (Boolean(exam.available_at) && new Date(exam.available_at).getTime() > Date.now());
              const isResultReleased = exam.isResultReleased !== false;
              const canRetake = exam.canRetake !== false && !isExpired && !isUpcoming;

              return (
                <div
                  key={exam.id}
                  className={`p-6 rounded-3xl bg-white dark:bg-[#131b2e] border shadow-xs space-y-4 transition-all ${
                    isExpired
                      ? 'border-rose-100 dark:border-rose-900/40 opacity-90'
                      : 'border-gray-100 dark:border-gray-800/80'
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3 min-w-0">
                      <div
                        className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${
                          isExpired
                            ? 'bg-rose-50 dark:bg-rose-950/50 text-rose-600 dark:text-rose-400'
                            : isCompleted
                            ? 'bg-emerald-50 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400'
                            : isUpcoming
                            ? 'bg-blue-50 dark:bg-blue-950/50 text-blue-600 dark:text-blue-400'
                            : 'bg-emerald-50 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400'
                        }`}
                      >
                        {isExpired ? (
                          <Lock className="w-6 h-6" />
                        ) : (
                          <FileText className="w-6 h-6" />
                        )}
                      </div>
                      <div className="min-w-0">
                        <h3 className="font-extrabold text-base text-gray-900 dark:text-white truncate">
                          {exam.title_ar || exam.title}
                        </h3>
                        <p className="text-xs text-gray-500 truncate">
                          {exam.lecture_title_ar
                            ? `محاضرة: ${exam.lecture_title_ar}`
                            : exam.course_title_ar
                            ? `كورس: ${exam.course_title_ar}`
                            : exam.academic_year_name_ar
                            ? `الصف: ${exam.academic_year_name_ar}`
                            : exam.courseTitle || 'امتحان عام'}
                        </p>
                      </div>
                    </div>

                    {isExpired ? (
                      <span className="px-3 py-1 rounded-full bg-rose-100 dark:bg-rose-950 text-rose-700 dark:text-rose-300 text-xs font-bold flex items-center gap-1 shrink-0">
                        <XCircle className="w-3.5 h-3.5" />
                        انتهى
                      </span>
                    ) : isUpcoming ? (
                      <span className="px-3 py-1 rounded-full bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300 text-xs font-bold flex items-center gap-1 shrink-0">
                        <Calendar className="w-3.5 h-3.5" />
                        قريباً
                      </span>
                    ) : isCompleted ? (
                      <span className="px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 text-xs font-bold flex items-center gap-1 shrink-0">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        {isResultReleased && latestSub
                          ? `تم التقديم (${latestSub.score}/${latestSub.total_points})`
                          : 'تم التقديم'}
                      </span>
                    ) : (
                      <span className="px-3 py-1 rounded-full bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300 text-xs font-bold shrink-0">
                        متاح الآن
                      </span>
                    )}
                  </div>

                  {/* Expiration / availability dates info */}
                  {(exam.available_at || exam.expires_at) && (
                    <div className="flex flex-wrap items-center gap-3 text-[11px] font-semibold">
                      {exam.available_at && (
                        <span className="flex items-center gap-1 text-blue-600 dark:text-blue-400">
                          <Calendar className="w-3.5 h-3.5" />
                          متاح من: {new Date(exam.available_at).toLocaleString('ar-EG')}
                        </span>
                      )}
                      {exam.expires_at && (
                        <span
                          className={`flex items-center gap-1 ${
                            isExpired ? 'text-rose-600 dark:text-rose-400' : 'text-amber-600 dark:text-amber-400'
                          }`}
                        >
                          <Clock className="w-3.5 h-3.5" />
                          {isExpired ? 'انتهى في:' : 'ينتهي في:'}{' '}
                          {new Date(exam.expires_at).toLocaleString('ar-EG')}
                        </span>
                      )}
                    </div>
                  )}

                  <div className="flex items-center justify-between text-xs text-gray-500 pt-3 border-t border-gray-100 dark:border-gray-800">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-emerald-600" />
                      {exam.duration_minutes ? `${exam.duration_minutes} دقيقة` : exam.duration || '30 دقيقة'}
                    </span>
                    <span className="flex items-center gap-1">
                      <Award className="w-3.5 h-3.5 text-emerald-600" />
                      {exam.question_count ?? exam.questionCount ?? 0} سؤال
                    </span>
                  </div>

                  {isExpired ? (
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        disabled
                        className="flex-1 text-center py-2.5 bg-gray-100 dark:bg-gray-800 text-rose-600 dark:text-rose-400 rounded-xl text-xs font-bold cursor-not-allowed flex items-center justify-center gap-1.5"
                      >
                        <Lock className="w-3.5 h-3.5" />
                        <span>انتهى الامتحان</span>
                      </button>
                      {isCompleted && (
                        <Link
                          href="/student/exams/results"
                          className="px-4 py-2.5 bg-emerald-50 hover:bg-emerald-100 dark:bg-emerald-950/60 dark:hover:bg-emerald-900/60 text-emerald-700 dark:text-emerald-300 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 shrink-0"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>النتيجة</span>
                        </Link>
                      )}
                    </div>
                  ) : isUpcoming ? (
                    <button
                      type="button"
                      disabled
                      className="w-full text-center py-2.5 bg-blue-50 dark:bg-blue-950/40 text-blue-700 dark:text-blue-300 rounded-xl text-xs font-bold cursor-not-allowed flex items-center justify-center gap-1.5"
                    >
                      <Calendar className="w-3.5 h-3.5" />
                      <span>لم يبدأ بعد</span>
                    </button>
                  ) : isCompleted && !canRetake ? (
                    <Link
                      href="/student/exams/results"
                      className="w-full text-center py-2.5 bg-emerald-50 hover:bg-emerald-100 dark:bg-emerald-950/60 dark:hover:bg-emerald-900/60 text-emerald-700 dark:text-emerald-300 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>عرض النتيجة والإجابات</span>
                    </Link>
                  ) : (
                    <div className="flex items-center gap-2">
                      <Link
                        href={`/student/exams/detail?id=${exam.id}`}
                        className="flex-1 block text-center py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold transition-all shadow-md shadow-emerald-600/20"
                      >
                        {isCompleted ? 'إعادة الاختبار' : 'ابدأ الاختبار'}
                      </Link>
                      {isCompleted && (
                        <Link
                          href="/student/exams/results"
                          className="px-4 py-2.5 bg-gray-100 hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 shrink-0"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>النتيجة</span>
                        </Link>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        ) : (
          <EmptyState
            icon="FileText"
            title="لا توجد امتحانات متاحة حالياً"
            description="لم يتم إتاحة امتحانات تجريبية أو اختبارات جديدة لمرحلتك الدراسية حتى الآن."
          />
        )}
      </div>
    </StudentLayout>
  );
}

