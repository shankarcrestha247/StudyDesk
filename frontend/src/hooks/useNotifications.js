import { createContext, useContext } from "react";

export const NotificationContext = createContext({
  notifications: [],
  unreadCount: 0,
  loading: false,
  error: "",
  markAsRead: () => {},
  markAllAsRead: () => {},
  refresh: () => {},
});

export function useNotifications() {
  return useContext(NotificationContext);
}
