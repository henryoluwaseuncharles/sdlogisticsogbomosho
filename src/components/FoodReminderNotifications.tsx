import { useEffect, useMemo, useRef, useState } from "react";
import { Bell } from "lucide-react";
import { Button } from "@/components/ui/button";

type ReminderSlot = {
  id: "10am" | "5pm";
  hour: number;
};

const AUTO_PROMPTED_KEY = "sd-food-reminders-auto-prompted";
const SLOTS: ReminderSlot[] = [
  { id: "10am", hour: 10 },
  { id: "5pm", hour: 17 },
];

const getDayToken = (date: Date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};

const getReminderSentKey = (slotId: ReminderSlot["id"], dayToken: string) =>
  `sd-food-reminder-sent-${slotId}-${dayToken}`;

const FoodReminderNotifications = () => {
  const [permission, setPermission] = useState<NotificationPermission | "unsupported">("default");
  const [autoPrompted, setAutoPrompted] = useState(false);
  const timeoutIdsRef = useRef<Partial<Record<ReminderSlot["id"], number>>>({});

  const notificationsSupported = useMemo(() => typeof window !== "undefined" && "Notification" in window, []);

  useEffect(() => {
    if (!notificationsSupported) {
      setPermission("unsupported");
      return;
    }

    setPermission(Notification.permission);
    setAutoPrompted(localStorage.getItem(AUTO_PROMPTED_KEY) === "true");
  }, [notificationsSupported]);

  const showNotification = async () => {
    const title = "Food Reminder from SD Logistics";
    const body = "It is meal time. Order from your favorite vendor on SD Logistics.";

    try {
      if ("serviceWorker" in navigator) {
        const registration = await navigator.serviceWorker.ready;
        await registration.showNotification(title, {
          body,
          icon: "/sd-icon.svg",
          badge: "/sd-icon.svg",
          tag: "sd-food-reminder",
          renotify: true,
        });
        return;
      }
    } catch {
      // Fall back to regular web notifications if service worker notification fails.
    }

    new Notification(title, { body, icon: "/sd-icon.svg", tag: "sd-food-reminder" });
  };

  const maybeSendReminder = async (slotId: ReminderSlot["id"]) => {
    if (permission !== "granted") {
      return;
    }

    const dayToken = getDayToken(new Date());
    const sentKey = getReminderSentKey(slotId, dayToken);
    if (localStorage.getItem(sentKey) === "true") {
      return;
    }

    await showNotification();
    localStorage.setItem(sentKey, "true");
  };

  const clearTimers = () => {
    Object.values(timeoutIdsRef.current).forEach((timeoutId) => {
      if (typeof timeoutId === "number") {
        window.clearTimeout(timeoutId);
      }
    });
    timeoutIdsRef.current = {};
  };

  const scheduleSlotReminder = (slot: ReminderSlot) => {
    const now = new Date();
    const next = new Date();
    next.setHours(slot.hour, 0, 0, 0);
    if (next <= now) {
      next.setDate(next.getDate() + 1);
    }

    const delayMs = next.getTime() - now.getTime();
    const timeoutId = window.setTimeout(async () => {
      await maybeSendReminder(slot.id);
      scheduleSlotReminder(slot);
    }, delayMs);

    timeoutIdsRef.current[slot.id] = timeoutId;
  };

  useEffect(() => {
    if (permission !== "granted") {
      return;
    }

    clearTimers();
    SLOTS.forEach(scheduleSlotReminder);

    const now = new Date();
    SLOTS.forEach((slot) => {
      const slotTime = new Date();
      slotTime.setHours(slot.hour, 0, 0, 0);
      const minutesLate = (now.getTime() - slotTime.getTime()) / (1000 * 60);

      // If user opens the app within one hour after the slot time, send a catch-up reminder once.
      if (minutesLate >= 0 && minutesLate <= 60) {
        void maybeSendReminder(slot.id);
      }
    });

    return clearTimers;
  }, [permission]);

  const requestPermission = async () => {
    if (!notificationsSupported) {
      return;
    }

    const nextPermission = await Notification.requestPermission();
    setPermission(nextPermission);
  };

  useEffect(() => {
    if (!notificationsSupported || permission !== "default" || autoPrompted) {
      return;
    }

    localStorage.setItem(AUTO_PROMPTED_KEY, "true");
    setAutoPrompted(true);
    void requestPermission();
  }, [autoPrompted, notificationsSupported, permission]);

  if (!notificationsSupported) {
    return null;
  }

  if (permission === "granted") {
    return null;
  }

  return (
    <div className="fixed bottom-4 left-4 z-50">
      <Button onClick={requestPermission} className="shadow-lg">
        <Bell className="mr-2 h-4 w-4" />
        Turn On Food Notifications
      </Button>
    </div>
  );
};

export default FoodReminderNotifications;
