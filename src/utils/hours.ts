export interface DaySchedule {
  dayIndex: number; // 0 = Sun, 1 = Mon ... 6 = Sat
  dayName: string;
  shortDay: string;
  openHour: number | null; // 24h integer
  closeHour: number | null; // 24h integer
  label: string;
}

/**
 * Printed menu schedule for Timmy's Pizza & BBQ of Garrett:
 * Thu 4 PM–9 PM · Fri & Sat 11 AM–9 PM · Sun 12 PM–8 PM
 * Closed Monday, Tuesday, Wednesday & Major Holidays
 */
export const WEEKLY_HOURS: DaySchedule[] = [
  { dayIndex: 1, dayName: 'Monday', shortDay: 'Mon', openHour: null, closeHour: null, label: 'Closed' },
  { dayIndex: 2, dayName: 'Tuesday', shortDay: 'Tue', openHour: null, closeHour: null, label: 'Closed' },
  { dayIndex: 3, dayName: 'Wednesday', shortDay: 'Wed', openHour: null, closeHour: null, label: 'Closed' },
  { dayIndex: 4, dayName: 'Thursday', shortDay: 'Thu', openHour: 16, closeHour: 21, label: '4:00 PM – 9:00 PM' },
  { dayIndex: 5, dayName: 'Friday', shortDay: 'Fri', openHour: 11, closeHour: 21, label: '11:00 AM – 9:00 PM' },
  { dayIndex: 6, dayName: 'Saturday', shortDay: 'Sat', openHour: 11, closeHour: 21, label: '11:00 AM – 9:00 PM' },
  { dayIndex: 0, dayName: 'Sunday', shortDay: 'Sun', openHour: 12, closeHour: 20, label: '12:00 PM – 8:00 PM' },
];

export interface KitchenStatus {
  isOpen: boolean;
  headline: string;
  detail: string;
  todayIndex: number;
}

function formatHour(hour24: number): string {
  if (hour24 === 12) return '12:00 PM';
  if (hour24 > 12) return `${hour24 - 12}:00 PM`;
  return `${hour24}:00 AM`;
}

/**
 * Evaluates Garrett, IN open/closed status from a deterministic dayIndex (0–6) and fractional hour (0–24).
 */
export function evaluateKitchenStatus(dayIndex: number, currentHourDecimal: number): KitchenStatus {
  const byDay = new Map(WEEKLY_HOURS.map((d) => [d.dayIndex, d]));
  const today = byDay.get(dayIndex) ?? WEEKLY_HOURS[0];

  if (today.openHour !== null && today.closeHour !== null) {
    if (currentHourDecimal >= today.openHour && currentHourDecimal < today.closeHour) {
      const minutesLeft = Math.round((today.closeHour - currentHourDecimal) * 60);
      const closingSoon = minutesLeft <= 45;
      return {
        isOpen: true,
        headline: closingSoon ? 'Closing Soon' : 'Open Now',
        detail: `Smoker & ovens open until ${formatHour(today.closeHour)} today`,
        todayIndex: dayIndex,
      };
    }

    if (currentHourDecimal < today.openHour) {
      return {
        isOpen: false,
        headline: `Opens Today at ${formatHour(today.openHour)}`,
        detail: `${today.dayName} hours: ${today.label}`,
        todayIndex: dayIndex,
      };
    }
  }

  // Find next open day
  for (let offset = 1; offset <= 7; offset++) {
    const nextIdx = (dayIndex + offset) % 7;
    const nextDay = byDay.get(nextIdx);
    if (nextDay && nextDay.openHour !== null) {
      const prefix = offset === 1 ? 'Tomorrow' : nextDay.dayName;
      return {
        isOpen: false,
        headline: `Closed · Opens ${prefix} at ${formatHour(nextDay.openHour)}`,
        detail: 'Open Thu 4–9 PM · Fri–Sat 11 AM–9 PM · Sun 12–8 PM',
        todayIndex: dayIndex,
      };
    }
  }

  return {
    isOpen: false,
    headline: 'Currently Closed',
    detail: 'Open Thu–Sun in Garrett, IN',
    todayIndex: dayIndex,
  };
}

/**
 * Reads live local time in Garrett, Indiana (America/Indiana/Indianapolis).
 */
export function getGarrettKitchenStatus(now: Date = new Date()): KitchenStatus {
  try {
    const formatter = new Intl.DateTimeFormat('en-US', {
      timeZone: 'America/Indiana/Indianapolis',
      weekday: 'short',
      hour: 'numeric',
      minute: 'numeric',
      hour12: false,
    });

    const parts = formatter.formatToParts(now);
    const weekdayPart = parts.find((p) => p.type === 'weekday')?.value ?? 'Thu';
    const hourPart = Number(parts.find((p) => p.type === 'hour')?.value ?? '12');
    const minutePart = Number(parts.find((p) => p.type === 'minute')?.value ?? '0');

    const weekdayMap: Record<string, number> = {
      Sun: 0,
      Mon: 1,
      Tue: 2,
      Wed: 3,
      Thu: 4,
      Fri: 5,
      Sat: 6,
    };

    const dayIndex = weekdayMap[weekdayPart] ?? 4;
    const normalizedHour = hourPart === 24 ? 0 : hourPart;
    return evaluateKitchenStatus(dayIndex, normalizedHour + minutePart / 60);
  } catch {
    return evaluateKitchenStatus(now.getDay(), now.getHours() + now.getMinutes() / 60);
  }
}
