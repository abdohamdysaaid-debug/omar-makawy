'use client';

import React, { useEffect, useState } from 'react';
import StudentLayout from '@/components/layout/StudentLayout';
import EmptyState from '@/components/ui/EmptyState';
import { useAuth } from '@/context/AuthContext';
import { Bell, BookOpen, FileCheck, Info, CheckCircle2 } from 'lucide-react';
import { Notification } from '@/types';
import { apiClient } from '@/lib/api';

let cachedNotificationsList: Notification[] = [];

export default function NotificationsClient() {
  const { student, isAuthenticated } = useAuth();
  const [notifications, setNotifications] = useState<Notification[]>(() => cachedNotificationsList);
  const [loading, setLoading] = useState<boolean>(() => cachedNotificationsList.length === 0);

  useEffect(() => {
    let isMounted = true;

    async function fetchNotifications() {
      if (cachedNotificationsList.length === 0) {
        setLoading(true);
      }
      try {
        let res: any = await apiClient.get('/notifications/my-notifications').catch(() => null);
        if (!res || (!Array.isArray(res) && !Array.isArray(res?.data) && !Array.isArray(res?.items))) {
          res = await apiClient.get('/notifications').catch(() => null);
        }
        const rawList = Array.isArray(res?.items)
          ? res.items
          : Array.isArray(res?.data)
          ? res.data
          : Array.isArray(res)
          ? res
          : [];

        const list: Notification[] = rawList.map((item: any) => ({
          id: item.id || String(Math.random()),
          title: item.title_ar || item.title_en || item.title || 'إشعار جديد',
          message: item.body_ar || item.body_en || item.body || item.message || '',
          date: item.created_at
            ? new Date(item.created_at).toLocaleDateString('ar-EG', {
                year: 'numeric',
                month: 'short',
                day: 'numeric',
              })
            : item.date || 'الآن',
          isRead:
            typeof item.is_read !== 'undefined'
              ? Boolean(item.is_read)
              : typeof item.isRead !== 'undefined'
              ? Boolean(item.isRead)
              : false,
          type: item.type || 'info',
        }));

        cachedNotificationsList = list;
        if (isMounted) {
          setNotifications(list);
          window.dispatchEvent(new Event('notifications:updated'));
        }
      } catch {
        if (isMounted && cachedNotificationsList.length === 0) setNotifications([]);
      } finally {
        if (isMounted) setLoading(false);
      }
    }

    fetchNotifications();

    return () => {
      isMounted = false;
    };
  }, []);

  const markAsRead = async (notificationId: string | number) => {
    const target = notifications.find((n) => String(n.id) === String(notificationId));
    if (!target || target.isRead) return;

    setNotifications((prev) => {
      const updated = prev.map((n) =>
        String(n.id) === String(notificationId) ? { ...n, isRead: true } : n
      );
      cachedNotificationsList = updated;
      return updated;
    });

    await apiClient.patch(`/notifications/${notificationId}/read`, {}).catch(async () => {
      await apiClient.post(`/notifications/${notificationId}/read`, {}).catch(() => null);
    });
    window.dispatchEvent(new Event('notifications:updated'));
  };

  const markAllAsRead = async () => {
    setNotifications((prev) => {
      const updated = prev.map((n) => ({ ...n, isRead: true }));
      cachedNotificationsList = updated;
      return updated;
    });
    await apiClient.patch('/notifications/read-all', {}).catch(async () => {
      await apiClient.post('/notifications/mark-read', {}).catch(() => null);
    });
    window.dispatchEvent(new Event('notifications:updated'));
  };

  const getIcon = (type: string) => {
    switch (type) {
      case 'course':
        return <BookOpen className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />;
      case 'exam':
        return <FileCheck className="w-5 h-5 text-amber-500" />;
      case 'info':
        return <Info className="w-5 h-5 text-emerald-500" />;
      default:
        return <Bell className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />;
    }
  };

  return (
    <StudentLayout>
      <div className="space-y-6 animate-fade-in max-w-3xl">
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 dark:text-white">
              الإشعارات والتنبيهات
            </h1>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              تابع التحديثات والتنبيهات الصادرة من المعلم والإدارة
            </p>
          </div>

          {notifications.some((n) => !n.isRead) && (
            <button
              onClick={markAllAsRead}
              className="flex items-center gap-1.5 text-xs font-bold text-emerald-600 dark:text-emerald-400 hover:underline"
            >
              <CheckCircle2 className="w-4 h-4" />
              تحديد الكل كمقروء
            </button>
          )}
        </div>

        {loading ? (
          <div className="space-y-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-20 rounded-2xl bg-gray-100 dark:bg-gray-800 animate-pulse" />
            ))}
          </div>
        ) : notifications.length > 0 ? (
          <div className="space-y-3">
            {notifications.map((notification) => (
              <div
                key={notification.id}
                onClick={() => !notification.isRead && markAsRead(notification.id)}
                className={`p-4 sm:p-5 rounded-2xl border transition-all flex items-start gap-4 ${
                  !notification.isRead
                    ? 'cursor-pointer border-emerald-300 bg-emerald-50 hover:bg-emerald-100/70 dark:border-emerald-500/40 dark:bg-emerald-950/30 dark:hover:bg-emerald-950/40 shadow-xs'
                    : 'border-stone-200 bg-stone-100/80 dark:border-gray-800/80 dark:bg-[#131b2e]'
                }`}
              >
                <div
                  className={`p-2.5 rounded-xl shrink-0 ${
                    !notification.isRead
                      ? 'bg-emerald-100 dark:bg-emerald-950/60'
                      : 'bg-stone-200/70 dark:bg-emerald-950/40'
                  }`}
                >
                  {getIcon(notification.type)}
                </div>

                <div className="space-y-1 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <h3
                      className={`text-sm ${
                        !notification.isRead
                          ? 'font-extrabold text-gray-900 dark:text-white'
                          : 'font-semibold text-gray-700 dark:text-gray-300'
                      }`}
                    >
                      {notification.title}
                    </h3>
                    {!notification.isRead && (
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 shrink-0" title="غير مقروء" />
                    )}
                  </div>
                  <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed">
                    {notification.message}
                  </p>
                  <span className="text-[10px] text-gray-500 dark:text-gray-400 block pt-1">
                    {notification.date}
                  </span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <EmptyState
            icon="Bell"
            title="لا توجد إشعارات حالياً"
            description="ستظهر هنا التنبيهات الخاصة بالمحاضرات والنتائج والرسائل الهامة."
          />
        )}
      </div>
    </StudentLayout>
  );
}
