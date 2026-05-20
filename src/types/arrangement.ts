export type ArrangementStatus = "pending" | "completed" | "later";

export type TimeType = "deadline" | "timeslot" | "unspecified";

export interface Reminder {
  id: string;
  time: string;
  repeat: "none" | "daily" | "weekly" | "monthly";
  triggered: boolean;
}

export interface Arrangement {
  id: string;
  title: string;
  description: string;
  status: ArrangementStatus;
  timeType: TimeType;
  startTime?: string;
  endTime?: string;
  deadline?: string;
  location?: string;
  relatedPeople: string[];
  reminders: Reminder[];
  createdAt: string;
  updatedAt: string;
  completedAt?: string;
  laterAt?: string;
  source: "manual" | "ai-self" | "ai-private" | "ai-group";
}
