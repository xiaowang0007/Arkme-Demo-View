import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Arrangement, ArrangementStatus } from "@/types/arrangement";

interface ArrangementStore {
  arrangements: Arrangement[];
  addArrangement: (arrangement: Omit<Arrangement, "id" | "createdAt" | "updatedAt">) => void;
  updateArrangement: (id: string, updates: Partial<Arrangement>) => void;
  deleteArrangement: (id: string) => void;
  changeStatus: (id: string, status: ArrangementStatus) => void;
  getArrangementsByStatus: (status: ArrangementStatus) => Arrangement[];
  getArrangementsByDate: (date: Date) => Arrangement[];
}

function generateId(): string {
  const ts = Date.now().toString(36);
  const rand = Math.random().toString(36).slice(2, 8);
  return `arr-${ts}-${rand}`;
}

function toDateOnly(d: Date): number {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
}

export const useArrangementStore = create<ArrangementStore>()(
  persist(
    (set, get) => ({
      arrangements: [],

      addArrangement(arrangement) {
        const now = new Date().toISOString();
        const newItem: Arrangement = {
          ...arrangement,
          id: generateId(),
          createdAt: now,
          updatedAt: now,
        };
        set((state) => ({
          arrangements: [newItem, ...state.arrangements],
        }));
      },

      updateArrangement(id, updates) {
        set((state) => ({
          arrangements: state.arrangements.map((a) =>
            a.id === id ? { ...a, ...updates, updatedAt: new Date().toISOString() } : a
          ),
        }));
      },

      deleteArrangement(id) {
        set((state) => ({
          arrangements: state.arrangements.filter((a) => a.id !== id),
        }));
      },

      changeStatus(id, status) {
        const now = new Date().toISOString();
        set((state) => ({
          arrangements: state.arrangements.map((a) => {
            if (a.id !== id) return a;
            const patch: Partial<Arrangement> = { status, updatedAt: now };
            if (status === "completed") {
              patch.completedAt = now;
            } else if (status === "later") {
              patch.laterAt = now;
            }
            return { ...a, ...patch };
          }),
        }));
      },

      getArrangementsByStatus(status) {
        return get().arrangements.filter((a) => a.status === status);
      },

      getArrangementsByDate(date) {
        const target = toDateOnly(date);
        return get().arrangements.filter((a) => {
          if (a.timeType === "deadline" && a.deadline) {
            return toDateOnly(new Date(a.deadline)) === target;
          }
          if (a.timeType === "timeslot" && a.startTime && a.endTime) {
            const start = toDateOnly(new Date(a.startTime));
            const end = toDateOnly(new Date(a.endTime));
            return target >= start && target <= end;
          }
          return false;
        });
      },
    }),
    {
      name: "arrangement-storage",
    }
  )
);
