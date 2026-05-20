import { useState, useMemo } from "react";
import { useArrangementStore } from "@/store/arrangementStore";
import {
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  eachDayOfInterval,
  isSameMonth,
  isSameDay,
  isToday,
  format,
  addMonths,
  subMonths,
} from "date-fns";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import ArrangementCard from "./ArrangementCard";
import EmptyState from "./EmptyState";
import type { Arrangement } from "@/types/arrangement";

export default function CalendarView() {
  const { arrangements, changeStatus, deleteArrangement } = useArrangementStore();
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);

  const calendarDays = useMemo(() => {
    const monthStart = startOfMonth(currentMonth);
    const monthEnd = endOfMonth(currentMonth);
    const calStart = startOfWeek(monthStart, { weekStartsOn: 0 });
    const calEnd = endOfWeek(monthEnd, { weekStartsOn: 0 });
    return eachDayOfInterval({ start: calStart, end: calEnd });
  }, [currentMonth]);

  const dayArrangementMap = useMemo(() => {
    const map = new Map<string, Arrangement[]>();
    arrangements.forEach((a) => {
      const d = getArrangementDate(a);
      if (!d) return;
      const key = format(d, "yyyy-MM-dd");
      const list = map.get(key) || [];
      list.push(a);
      map.set(key, list);
    });
    return map;
  }, [arrangements]);

  const selectedDateArrangements = useMemo(() => {
    if (!selectedDate) return [];
    const key = format(selectedDate, "yyyy-MM-dd");
    return dayArrangementMap.get(key) || [];
  }, [selectedDate, dayArrangementMap]);

  const prevMonth = () => {
    setCurrentMonth((m) => subMonths(m, 1));
  };

  const nextMonth = () => {
    setCurrentMonth((m) => addMonths(m, 1));
  };

  const weekDays = ["日", "一", "二", "三", "四", "五", "六"];

  return (
    <div className="px-4 pb-6">
      <div className="mb-4 flex items-center justify-between">
        <button
          type="button"
          onClick={prevMonth}
          className="flex h-8 w-8 items-center justify-center rounded-full text-text-tertiary transition hover:bg-hover-overlay active:scale-95"
          aria-label="上个月"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <h2 className="text-base font-semibold text-text">
          {format(currentMonth, "yyyy年M月")}
        </h2>
        <button
          type="button"
          onClick={nextMonth}
          className="flex h-8 w-8 items-center justify-center rounded-full text-text-tertiary transition hover:bg-hover-overlay active:scale-95"
          aria-label="下个月"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>

      <div className="mb-1 grid grid-cols-7">
        {weekDays.map((day) => (
          <div
            key={day}
            className="py-2 text-center text-[12px] font-medium text-text-tertiary"
          >
            {day}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-y-1">
        {calendarDays.map((day) => {
          const inMonth = isSameMonth(day, currentMonth);
          const today = isToday(day);
          const selected = !!(selectedDate && isSameDay(day, selectedDate));
          const key = format(day, "yyyy-MM-dd");
          const hasItems = dayArrangementMap.has(key);

          return (
            <button
              key={key}
              type="button"
              onClick={() => setSelectedDate(day)}
              className={cn(
                "relative flex h-10 w-full items-center justify-center text-[14px] transition active:scale-95",
                !inMonth && "text-text-disabled",
                inMonth && !selected && "text-text",
                selected && "rounded-full bg-primary text-on-primary font-medium",
                today && !selected && "font-semibold text-primary"
              )}
            >
              {format(day, "d")}
              {hasItems && !selected && (
                <span
                  className={cn(
                    "absolute bottom-1 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full",
                    today ? "bg-primary" : "bg-primary/60"
                  )}
                />
              )}
            </button>
          );
        })}
      </div>

      <div className="mt-5">
        {selectedDate && (
          <h3 className="mb-2.5 text-[13px] font-semibold text-text-muted">
            {format(selectedDate, "M月d日")}的安排
          </h3>
        )}

        {!selectedDate && (
          <p className="py-4 text-center text-[13px] text-text-tertiary">
            点击日期查看当天的安排
          </p>
        )}

        {selectedDate && selectedDateArrangements.length === 0 && (
          <EmptyState type="today" />
        )}

        {selectedDateArrangements.map((arrangement) => (
          <ArrangementCard
            key={arrangement.id}
            arrangement={arrangement}
            onComplete={() => changeStatus(arrangement.id, "completed")}
            onLater={() => changeStatus(arrangement.id, "later")}
            onDelete={() => deleteArrangement(arrangement.id)}
            onClick={() => { }}
          />
        ))}
      </div>
    </div>
  );
}

function getArrangementDate(arrangement: Arrangement): Date | null {
  if (arrangement.timeType === "deadline" && arrangement.deadline) {
    return new Date(arrangement.deadline);
  }
  if (arrangement.timeType === "timeslot" && arrangement.startTime) {
    return new Date(arrangement.startTime);
  }
  return null;
}
