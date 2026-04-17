"use client";

import { useState, useEffect, useRef } from "react";
import { Bell, X, Check, Car, MessageCircle, Star, Calendar, AlertCircle } from "lucide-react";

export interface Notification {
  id: string;
  type: "booking" | "message" | "rating" | "reminder" | "alert";
  title: string;
  message: string;
  time: string;
  read: boolean;
}

const mockNotifications: Notification[] = [
  {
    id: "n1",
    type: "booking",
    title: "Ride Confirmed!",
    message: "Your ride with Alex Chen to Los Angeles is confirmed for Apr 15 at 8:00 AM",
    time: "2 min ago",
    read: false,
  },
  {
    id: "n2",
    type: "message",
    title: "New Message",
    message: "Sarah Miller sent you a message about the pickup location",
    time: "1 hour ago",
    read: false,
  },
  {
    id: "n3",
    type: "rating",
    title: "New Review",
    message: "Tom Martinez rated your ride 5 stars!",
    time: "3 hours ago",
    read: true,
  },
  {
    id: "n4",
    type: "reminder",
    title: "Ride Tomorrow",
    message: "Reminder: You have a ride to San Jose tomorrow at 9:00 AM",
    time: "Yesterday",
    read: true,
  },
  {
    id: "n5",
    type: "alert",
    title: "Price Drop!",
    message: "A ride to LA now costs $18/seat (was $25)",
    time: "2 days ago",
    read: true,
  },
];

export function NotificationCenter() {
  const [isOpen, setIsOpen] = useState(false);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const saved = localStorage.getItem("rideshare_notifications");
    if (saved) {
      setNotifications(JSON.parse(saved));
    } else {
      setNotifications(mockNotifications);
    }
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const saveNotifications = (newNotes: Notification[]) => {
    setNotifications(newNotes);
    localStorage.setItem("rideshare_notifications", JSON.stringify(newNotes));
  };

  const markAsRead = (id: string) => {
    saveNotifications(notifications.map((n) => (n.id === id ? { ...n, read: true } : n)));
  };

  const markAllAsRead = () => {
    saveNotifications(notifications.map((n) => ({ ...n, read: true })));
  };

  const deleteNotification = (id: string) => {
    saveNotifications(notifications.filter((n) => n.id !== id));
  };

  const unreadCount = notifications.filter((n) => !n.read).length;

  const icons = {
    booking: <Car className="w-4 h-4" />,
    message: <MessageCircle className="w-4 h-4" />,
    rating: <Star className="w-4 h-4" />,
    reminder: <Calendar className="w-4 h-4" />,
    alert: <AlertCircle className="w-4 h-4" />,
  };

  const colors = {
    booking: "text-blue-500 bg-blue-500/10",
    message: "text-purple-500 bg-purple-500/10",
    rating: "text-amber-500 bg-amber-500/10",
    reminder: "text-green-500 bg-green-500/10",
    alert: "text-red-500 bg-red-500/10",
  };

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="relative p-2 rounded-lg hover:bg-[var(--border)] transition-colors"
      >
        <Bell className="w-5 h-5" />
        {unreadCount > 0 && (
          <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-red-500 text-white text-xs flex items-center justify-center">
            {unreadCount}
          </span>
        )}
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-80 bg-[var(--surface)] rounded-xl shadow-xl border border-[var(--border)] overflow-hidden z-50">
          <div className="p-4 border-b border-[var(--border)] flex items-center justify-between">
            <h3 className="font-semibold">Notifications</h3>
            {unreadCount > 0 && (
              <button onClick={markAllAsRead} className="text-sm text-[var(--primary)]">
                Mark all read
              </button>
            )}
          </div>

          <div className="max-h-96 overflow-y-auto">
            {notifications.length === 0 ? (
              <div className="p-8 text-center text-[var(--foreground-muted)]">
                No notifications
              </div>
            ) : (
              notifications.map((notification) => (
                <div
                  key={notification.id}
                  className={`p-4 border-b border-[var(--border)] hover:bg-[var(--background)] transition-colors ${
                    !notification.read ? "bg-[var(--primary)]/5" : ""
                  }`}
                  onClick={() => markAsRead(notification.id)}
                >
                  <div className="flex gap-3">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center ${colors[notification.type]}`}>
                      {icons[notification.type]}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <span className="font-medium text-sm">{notification.title}</span>
                        <span className="text-xs text-[var(--foreground-muted)]">{notification.time}</span>
                      </div>
                      <p className="text-sm text-[var(--foreground-muted)] truncate">
                        {notification.message}
                      </p>
                    </div>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        deleteNotification(notification.id);
                      }}
                      className="p-1 hover:bg-[var(--border)] rounded"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>

          <div className="p-3 border-t border-[var(--border)] text-center">
            <button className="text-sm text-[var(--primary)]">View all notifications</button>
          </div>
        </div>
      )}
    </div>
  );
}