import {
  isToday,
  isTomorrow,
  isThisWeek,
  isBefore,
  format,
  parseISO,
  startOfDay,
} from "date-fns";
import type { Arrangement } from "@/types/arrangement";

export function getDaysInMonth(year: number, month: number): number {
  return new Date(year, month, 0).getDate();
}

export function getFirstDayOfMonth(year: number, month: number): number {
  return new Date(year, month - 1, 1).getDay();
}

export function formatMonthLabel(year: number, month: number): string {
  const d = new Date(year, month - 1, 1);
  return format(d, "yyyy年M月");
}

export function isSameDay(a: Date | string | number, b: Date | string | number): boolean {
  const da = startOfDay(new Date(a));
  const db = startOfDay(new Date(b));
  return da.getTime() === db.getTime();
}

function getRelevantDate(arrangement: Arrangement): Date | null {
  if (arrangement.timeType === "deadline" && arrangement.deadline) {
    return parseISO(arrangement.deadline);
  }
  if (arrangement.timeType === "timeslot" && arrangement.startTime) {
    return parseISO(arrangement.startTime);
  }
  return null;
}

export const isTodayArrangement = (arrangement: Arrangement): boolean => {
  const d = getRelevantDate(arrangement);
  if (!d) return false;
  return isToday(d);
};

export const isTomorrowArrangement = (arrangement: Arrangement): boolean => {
  const d = getRelevantDate(arrangement);
  if (!d) return false;
  return isTomorrow(d);
};

export const isThisWeekArrangement = (arrangement: Arrangement): boolean => {
  const d = getRelevantDate(arrangement);
  if (!d) return false;
  return isThisWeek(d);
};

export const isOverdueArrangement = (arrangement: Arrangement): boolean => {
  if (arrangement.status !== "pending") return false;
  if (arrangement.timeType === "unspecified") return false;

  if (arrangement.timeType === "deadline" && arrangement.deadline) {
    return isBefore(parseISO(arrangement.deadline), new Date());
  }

  if (arrangement.timeType === "timeslot" && arrangement.endTime) {
    return isBefore(parseISO(arrangement.endTime), new Date());
  }

  return false;
};

export const formatArrangementTime = (arrangement: Arrangement): string => {
  if (arrangement.timeType === "unspecified") {
    return "无明确时间";
  }

  if (arrangement.timeType === "deadline" && arrangement.deadline) {
    const d = parseISO(arrangement.deadline);
    const timeStr = format(d, "HH:mm");
    if (isToday(d)) return `今天 ${timeStr}`;
    if (isTomorrow(d)) return `明天 ${timeStr}`;
    return `${format(d, "M月d日")} ${timeStr}`;
  }

  if (arrangement.timeType === "timeslot" && arrangement.startTime && arrangement.endTime) {
    const start = parseISO(arrangement.startTime);
    const end = parseISO(arrangement.endTime);
    const startStr = format(start, "HH:mm");
    const endStr = format(end, "HH:mm");
    if (isToday(start)) return `今天 ${startStr}-${endStr}`;
    if (isTomorrow(start)) return `明天 ${startStr}-${endStr}`;
    return `${format(start, "M月d日")} ${startStr}-${endStr}`;
  }

  return "无明确时间";
};

export const groupArrangementsByTime = (
  arrangements: Arrangement[]
): {
  today: Arrangement[];
  tomorrow: Arrangement[];
  thisWeek: Arrangement[];
  later: Arrangement[];
  completed: Arrangement[];
} => {
  return {
    today: arrangements.filter(isTodayArrangement),
    tomorrow: arrangements.filter(isTomorrowArrangement),
    thisWeek: arrangements.filter(
      (a) =>
        isThisWeekArrangement(a) &&
        !isTodayArrangement(a) &&
        !isTomorrowArrangement(a)
    ),
    later: arrangements.filter(
      (a) =>
        !isTodayArrangement(a) &&
        !isTomorrowArrangement(a) &&
        !isThisWeekArrangement(a) &&
        a.status === "pending"
    ),
    completed: arrangements.filter((a) => a.status === "completed"),
  };
};
