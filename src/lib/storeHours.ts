const LAGOS_TIMEZONE = "Africa/Lagos";

type DayKey = "sun" | "mon" | "tue" | "wed" | "thu" | "fri" | "sat";

const dayOrder: DayKey[] = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"];

// Minutes from midnight in Lagos time.
const storeSchedule: Record<DayKey, { open: number; close: number }> = {
  sun: { open: 10 * 60, close: 20 * 60 }, // 10:00 AM - 8:00 PM
  mon: { open: 8 * 60, close: 20 * 60 }, // 8:00 AM - 8:00 PM
  tue: { open: 8 * 60, close: 20 * 60 },
  wed: { open: 8 * 60, close: 20 * 60 },
  thu: { open: 8 * 60, close: 20 * 60 },
  fri: { open: 8 * 60, close: 20 * 60 },
  sat: { open: 8 * 60, close: 20 * 60 },
};

const dayName: Record<DayKey, string> = {
  sun: "Sunday",
  mon: "Monday",
  tue: "Tuesday",
  wed: "Wednesday",
  thu: "Thursday",
  fri: "Friday",
  sat: "Saturday",
};

const formatMinutes = (minutesFromMidnight: number) => {
  const hour24 = Math.floor(minutesFromMidnight / 60);
  const minutes = minutesFromMidnight % 60;
  const period = hour24 >= 12 ? "PM" : "AM";
  const hour12 = hour24 % 12 === 0 ? 12 : hour24 % 12;
  return `${hour12}:${String(minutes).padStart(2, "0")} ${period}`;
};

const getLagosNowParts = () => {
  const shortToDay: Record<string, DayKey> = {
    Sun: "sun",
    Mon: "mon",
    Tue: "tue",
    Wed: "wed",
    Thu: "thu",
    Fri: "fri",
    Sat: "sat",
  };

  try {
    const parts = new Intl.DateTimeFormat("en-US", {
      timeZone: LAGOS_TIMEZONE,
      weekday: "short",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    }).formatToParts(new Date());

    const weekdayPart = parts.find((part) => part.type === "weekday")?.value ?? "Mon";
    const hourPart = Number(parts.find((part) => part.type === "hour")?.value ?? "0");
    const minutePart = Number(parts.find((part) => part.type === "minute")?.value ?? "0");

    return {
      day: shortToDay[weekdayPart] ?? "mon",
      minutesNow: hourPart * 60 + minutePart,
    };
  } catch {
    // Fallback if Intl/timeZone APIs are partially unavailable.
    const now = new Date(Date.now() + 60 * 60 * 1000);
    const utcDay = now.getUTCDay();
    const utcHour = now.getUTCHours();
    const utcMinute = now.getUTCMinutes();
    const dayKeys: DayKey[] = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"];
    return {
      day: dayKeys[utcDay] ?? "mon",
      minutesNow: utcHour * 60 + utcMinute,
    };
  }
};

const getGreeting = (hour24: number) => {
  if (hour24 < 12) return "Good morning";
  if (hour24 < 17) return "Good afternoon";
  return "Good evening";
};

export function getStoreStatus(): { isOpen: boolean; label: string; greeting: string } {
  const { day, minutesNow } = getLagosNowParts();
  const greeting = getGreeting(Math.floor(minutesNow / 60));
  const todaySchedule = storeSchedule[day];
  const isOpen = minutesNow >= todaySchedule.open && minutesNow < todaySchedule.close;

  if (isOpen) {
    return {
      isOpen: true,
      label: `Open now - Closes ${formatMinutes(todaySchedule.close)} WAT`,
      greeting,
    };
  }

  if (minutesNow < todaySchedule.open) {
    return {
      isOpen: false,
      label: `Closed - Opens today at ${formatMinutes(todaySchedule.open)} WAT`,
      greeting,
    };
  }

  const todayIndex = dayOrder.indexOf(day);

  for (let offset = 1; offset <= 7; offset += 1) {
    const nextDay = dayOrder[(todayIndex + offset) % 7];
    const nextSchedule = storeSchedule[nextDay];
    if (!nextSchedule) continue;

    return {
      isOpen: false,
      label: `Closed - Opens ${dayName[nextDay]} at ${formatMinutes(nextSchedule.open)} WAT`,
      greeting,
    };
  }

  return { isOpen: false, label: "Closed", greeting };
}
