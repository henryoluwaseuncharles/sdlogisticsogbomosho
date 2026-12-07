const LAGOS_TIMEZONE = "Africa/Lagos";

type DayKey = "sun" | "mon" | "tue" | "wed" | "thu" | "fri" | "sat";

const dayOrder: DayKey[] = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"];
const SUNDAY_OPEN_VENDOR_IDS = new Set(["item7go"]);

// Minutes from midnight in Lagos time.
const storeSchedule: Record<DayKey, { open: number; close: number } | null> = {
  sun: null, // Closed on Sundays (except Item7go)
  mon: { open: 8 * 60 + 30, close: 19 * 60 + 45 }, // 8:30 AM - 7:45 PM
  tue: { open: 8 * 60 + 30, close: 19 * 60 + 45 },
  wed: { open: 8 * 60 + 30, close: 19 * 60 + 45 },
  thu: { open: 8 * 60 + 30, close: 19 * 60 + 45 },
  fri: { open: 8 * 60 + 30, close: 19 * 60 + 45 },
  sat: { open: 8 * 60 + 30, close: 19 * 60 + 45 },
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

const isScheduleOpen = (day: DayKey, minutesNow: number) => {
  const schedule = storeSchedule[day];
  return !!schedule && minutesNow >= schedule.open && minutesNow < schedule.close;
};

const getNextOpenLabel = (day: DayKey, minutesNow: number) => {
  const todaySchedule = storeSchedule[day];
  if (todaySchedule && minutesNow < todaySchedule.open) {
    return `Opens today at ${formatMinutes(todaySchedule.open)} WAT`;
  }

  const todayIndex = dayOrder.indexOf(day);
  for (let offset = 1; offset <= 7; offset += 1) {
    const nextDay = dayOrder[(todayIndex + offset) % 7];
    const nextSchedule = storeSchedule[nextDay];
    if (nextSchedule) return `Opens ${dayName[nextDay]} at ${formatMinutes(nextSchedule.open)} WAT`;
  }
  return "Closed";
};

export function getStoreStatus(): { isOpen: boolean; label: string; greeting: string } {
  const { day, minutesNow } = getLagosNowParts();
  const greeting = getGreeting(Math.floor(minutesNow / 60));
  const todaySchedule = storeSchedule[day];
  const isOpen = isScheduleOpen(day, minutesNow);

  if (isOpen && todaySchedule) {
    return {
      isOpen: true,
      label: `Open now - Closes ${formatMinutes(todaySchedule.close)} WAT`,
      greeting,
    };
  }

  // Sunday special case: store is generally closed, but Item7go is open during normal hours.
  if (day === "sun") {
    const sundayHours = { open: 8 * 60 + 30, close: 19 * 60 + 45 };
    const item7goOpen = minutesNow >= sundayHours.open && minutesNow < sundayHours.close;
    if (item7goOpen) {
      return {
        isOpen: true,
        label: `Open now (Sundays: Item7go only) - Closes ${formatMinutes(sundayHours.close)} WAT`,
        greeting,
      };
    }
    if (minutesNow < sundayHours.open) {
      return {
        isOpen: false,
        label: `Closed - Opens today at ${formatMinutes(sundayHours.open)} WAT (Item7go only on Sundays)`,
        greeting,
      };
    }
    return {
      isOpen: false,
      label: `Closed - ${getNextOpenLabel(day, minutesNow)}`,
      greeting,
    };
  }

  return {
    isOpen: false,
    label: `Closed - ${getNextOpenLabel(day, minutesNow)}`,
    greeting,
  };
}

export function getVendorOpenStatus(restaurantId: string, manualIsOpen?: boolean): {
  isOpen: boolean;
  label: string;
} {
  const { day, minutesNow } = getLagosNowParts();

  if (day === "sun") {
    if (!SUNDAY_OPEN_VENDOR_IDS.has(restaurantId)) {
      return { isOpen: false, label: "Closed on Sundays" };
    }
    const sundayHours = { open: 8 * 60 + 30, close: 19 * 60 + 45 };
    const open = minutesNow >= sundayHours.open && minutesNow < sundayHours.close;
    return open
      ? { isOpen: true, label: `Open now - Closes ${formatMinutes(sundayHours.close)} WAT` }
      : { isOpen: false, label: `Closed - ${minutesNow < sundayHours.open ? `Opens today at ${formatMinutes(sundayHours.open)} WAT` : getNextOpenLabel(day, minutesNow)}` };
  }

  const schedule = storeSchedule[day];
  if (!schedule) return { isOpen: false, label: "Closed today" };
  const open = minutesNow >= schedule.open && minutesNow < schedule.close;
  if (!open) return { isOpen: false, label: `Closed - ${getNextOpenLabel(day, minutesNow)}` };
  if (manualIsOpen === false) return { isOpen: false, label: "Currently unavailable" };
  return { isOpen: true, label: `Open now - Closes ${formatMinutes(schedule.close)} WAT` };
}
