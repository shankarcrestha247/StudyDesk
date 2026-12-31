import { useCallback, useEffect, useMemo, useState } from "react";
import { useAuth } from "../hooks/useAuth";
import { NotificationContext } from "../hooks/useNotifications";
import { getAnnouncements } from "../api/announcements";
import { getCourses } from "../api/courses";

function readStorageKey(userId) {
  return `studydesk_read_notifications_${userId}`;
}

function loadReadIds(userId) {
  if (!userId) return [];
  try {
    const raw = localStorage.getItem(readStorageKey(userId));
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveReadIds(userId, ids) {
  if (!userId) return;
  try {
    localStorage.setItem(readStorageKey(userId), JSON.stringify(ids));
  } catch {
    // Ignore storage errors.
  }
}

async function fetchNotificationItems() {
  const [annResult, courseResult] = await Promise.allSettled([
    getAnnouncements(),
    getCourses(),
  ]);

  const items = [];
  let error = "";

  if (annResult.status === "fulfilled") {
    for (const a of annResult.value.announcements || []) {
      items.push({
        id: `announcement-${a.id}`,
        type: "announcement",
        priority: "important",
        title: a.title,
        message: a.body,
        meta: a.author_name ? `From ${a.author_name}` : "Admin Announcement",
        createdAt: a.updated_at || a.created_at,
        to: "/announcements",
      });
    }
  } else {
    error = annResult.reason?.message || "Could not load announcements.";
  }

  if (courseResult.status === "fulfilled") {
    for (const c of (courseResult.value.courses || []).slice(0, 8)) {
      const hasExtras = Boolean(c.video_url) || (Array.isArray(c.resources) && c.resources.length > 0);
      items.push({
        id: `course-${c.id}`,
        type: "course",
        priority: hasExtras ? "important" : "normal",
        title: `Course: ${c.title}`,
        message: c.description
          ? c.description
          : `${c.level} course with ${c.lesson_count} ${c.lesson_count === 1 ? "lesson" : "lessons"}.`,
        meta: hasExtras
          ? `${c.level} · Includes media/links`
          : `${c.level} · ${c.lesson_count} ${c.lesson_count === 1 ? "lesson" : "lessons"}`,
        createdAt: c.created_at,
        to: `/courses/${c.id}`,
      });
    }
  } else if (!error) {
    error = courseResult.reason?.message || "Could not load courses.";
  }

  items.sort((a, b) => new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime());
  return { items, error };
}

export function NotificationProvider({ children }) {
  const { user } = useAuth();
  const userId = user?.id ?? null;
  const canLoad = Boolean(userId) && !(user?.role === "student" && !user?.avatar_url);

  const [rawItems, setRawItems] = useState([]);
  const [readVersion, setReadVersion] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const readIds = useMemo(() => {
    void readVersion;
    return new Set(loadReadIds(userId));
  }, [userId, readVersion]);

  const refresh = useCallback(async () => {
    if (!canLoad) {
      setRawItems([]);
      setError("");
      setLoading(false);
      return;
    }

    setLoading(true);
    setError("");
    const result = await fetchNotificationItems();
    setRawItems(result.items);
    setError(result.error);
    setLoading(false);
  }, [canLoad]);

  useEffect(() => {
    if (!canLoad) return undefined;
    let active = true;
    fetchNotificationItems().then((result) => {
      if (!active) return;
      setRawItems(result.items);
      setError(result.error);
      setLoading(false);
    });
    return () => {
      active = false;
    };
  }, [canLoad]);

  const notifications = useMemo(
    () => (canLoad ? rawItems.map((item) => ({ ...item, read: readIds.has(item.id) })) : []),
    [canLoad, rawItems, readIds],
  );

  const unreadCount = useMemo(
    () => notifications.filter((item) => !item.read).length,
    [notifications],
  );

  const markAsRead = useCallback(
    (id) => {
      if (!userId) return;
      const current = new Set(loadReadIds(userId));
      if (current.has(id)) return;
      current.add(id);
      saveReadIds(userId, Array.from(current));
      setReadVersion((v) => v + 1);
    },
    [userId],
  );

  const markAllAsRead = useCallback(() => {
    if (!userId) return;
    const current = new Set(loadReadIds(userId));
    for (const item of rawItems) current.add(item.id);
    saveReadIds(userId, Array.from(current));
    setReadVersion((v) => v + 1);
  }, [userId, rawItems]);

  const value = useMemo(
    () => ({ notifications, unreadCount, loading, error, markAsRead, markAllAsRead, refresh }),
    [notifications, unreadCount, loading, error, markAsRead, markAllAsRead, refresh],
  );

  return <NotificationContext.Provider value={value}>{children}</NotificationContext.Provider>;
}
