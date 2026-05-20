import { cn } from "@/lib/utils";

type EmptyStateType = "today" | "tomorrow" | "thisWeek" | "later" | "completed" | "all";

type EmptyStateProps = {
  type: EmptyStateType;
};

export default function EmptyState({ type }: EmptyStateProps) {
  const content = getContent(type);

  return (
    <div className="flex flex-col items-center justify-center px-6 py-14 text-center">
      <div className="flex h-20 w-20 items-center justify-center rounded-full bg-surface text-4xl leading-none">
        {content.icon}
      </div>
      <h3 className="mt-4 text-base font-semibold text-text">
        {content.title}
      </h3>
      <p
        className={cn(
          "mt-1.5 max-w-[240px] text-[13px] leading-relaxed",
          type === "all" ? "text-text-muted" : "text-text-tertiary"
        )}
      >
        {content.description}
      </p>
    </div>
  );
}

function getContent(type: EmptyStateType) {
  switch (type) {
    case "today":
      return {
        icon: <SparkleIcon />,
        title: "今天没有安排",
        description: "享受属于自己的时间吧",
      };
    case "tomorrow":
      return {
        icon: <SunriseIcon />,
        title: "明天还没有安排",
        description: "轻松一点，明天会更好",
      };
    case "thisWeek":
      return {
        icon: <CalendarIcon />,
        title: "本周没有其他安排",
        description: "有灵感的时候随时记下来",
      };
    case "later":
      return {
        icon: <HourglassIcon />,
        title: "没有以后的安排",
        description: "想到什么可以先记下来",
      };
    case "completed":
      return {
        icon: <CheckCircleIcon />,
        title: "还没有完成任何安排",
        description: "完成一件事会很有成就感",
      };
    default:
      return {
        icon: <StarIcon />,
        title: "还没有任何安排",
        description: "点击下方按钮创建你的第一个安排",
      };
  }
}

function SparkleIcon() {
  return (
    <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-svip">
      <path d="M12 3l1.5 5.5L19 10l-5.5 1.5L12 17l-1.5-5.5L5 10l5.5-1.5z" />
      <path d="M19 3l.5 2L21 5.5 19 6l-.5 2L18 5.5 16 5l2-1.5z" />
    </svg>
  );
}

function SunriseIcon() {
  return (
    <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-amber-400">
      <path d="M12 10V2" />
      <path d="M4.93 10.93l1.41 1.41" />
      <path d="M2 18h2" />
      <path d="M20 18h2" />
      <path d="M19.07 10.93l-1.41 1.41" />
      <path d="M22 22H2" />
      <path d="M8 22v-2a4 4 0 0 1 8 0v2" />
      <path d="M12 6a6 6 0 0 0-6 6" />
    </svg>
  );
}

function CalendarIcon() {
  return (
    <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-blue-400">
      <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
      <line x1="16" y1="2" x2="16" y2="6" />
      <line x1="8" y1="2" x2="8" y2="6" />
      <line x1="3" y1="10" x2="21" y2="10" />
      <circle cx="9" cy="15" r="1" />
      <circle cx="15" cy="15" r="1" />
    </svg>
  );
}

function HourglassIcon() {
  return (
    <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-purple-400">
      <path d="M5 22h14" />
      <path d="M5 2h14" />
      <path d="M17 22v-4.172a2 2 0 0 0-.586-1.414L12 12l-4.414 4.414A2 2 0 0 0 7 17.828V22" />
      <path d="M7 2v4.172a2 2 0 0 0 .586 1.414L12 12l4.414-4.414A2 2 0 0 0 17 6.172V2" />
    </svg>
  );
}

function CheckCircleIcon() {
  return (
    <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-emerald-400">
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
      <polyline points="22 4 12 14.01 9 11.01" />
    </svg>
  );
}

function StarIcon() {
  return (
    <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-primary">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  );
}
