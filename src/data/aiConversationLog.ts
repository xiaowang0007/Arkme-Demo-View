export type AiConversationLogEntry = {
  timestamp: string;
  userInput: string;
  aiFinalOutput: string;
  changedFiles: string[];
  verification: string[];
};

export const aiConversationLogEntries: AiConversationLogEntry[] = [
  {
    timestamp: "2026-05-20 15:30:00 CST (+0800)",
    userInput: "即我「安排」模块完整开发需求：从零开发一个完全创新的任务管理模块",
    aiFinalOutput: "依次完成11个步骤实现V0.1 MVP：类型定义、Zustand状态管理、date-fns日期工具、ArrangementCard卡片+右滑手势、EmptyState空状态、ArrangementList列表、ArrangementForm创建表单、CalendarView日历视图、主界面整合（底部导航+i18n）",
    changedFiles: [
      "src/types/arrangement.ts",
      "src/types/index.ts",
      "src/store/arrangementStore.ts",
      "src/utils/dateUtils.ts",
      "src/components/arrangement/ArrangementCard.tsx",
      "src/components/arrangement/ArrangementForm.tsx",
      "src/components/arrangement/ArrangementList.tsx",
      "src/components/arrangement/CalendarView.tsx",
      "src/components/arrangement/EmptyState.tsx",
      "src/index.css",
      "src/App.tsx",
      "src/pages/Home.tsx",
      "src/settings/preferences.ts",
      "package.json",
      "pnpm-lock.yaml",
    ],
    verification: [
      "pnpm lint 通过",
      "pnpm build 通过 (1912 模块, JS 342.79 kB, CSS 54.70 kB)",
      "tsc -b 零错误",
      "pnpm verify:codex-log 通过",
    ],
  },
];
