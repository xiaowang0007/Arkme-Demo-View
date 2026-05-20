import { useState } from "react";
import { useArrangementStore } from "@/store/arrangementStore";
import type { TimeType } from "@/types/arrangement";
import { cn } from "@/lib/utils";
import Modal from "@/components/ui/modal";
import Button from "@/components/ui/button";
import Input from "@/components/ui/input";

type ArrangementFormProps = {
  open: boolean;
  onClose: () => void;
};

export default function ArrangementForm({ open, onClose }: ArrangementFormProps) {
  const { addArrangement } = useArrangementStore();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [timeType, setTimeType] = useState<TimeType>("unspecified");
  const [deadline, setDeadline] = useState("");
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!title.trim()) return;

    addArrangement({
      title: title.trim(),
      description: description.trim(),
      status: "pending",
      timeType,
      deadline: timeType === "deadline" ? deadline : undefined,
      startTime: timeType === "timeslot" ? startTime : undefined,
      endTime: timeType === "timeslot" ? endTime : undefined,
      location: "",
      relatedPeople: [],
      reminders: [],
      source: "manual",
    });

    setTitle("");
    setDescription("");
    setTimeType("unspecified");
    setDeadline("");
    setStartTime("");
    setEndTime("");

    onClose();
  };

  const timeTypeOptions: { key: TimeType; label: string }[] = [
    { key: "unspecified", label: "无时间" },
    { key: "deadline", label: "截止时间" },
    { key: "timeslot", label: "时间段" },
  ];

  return (
    <Modal open={open} onClose={onClose} title="创建新安排" closeLabel="取消">
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          placeholder="安排标题"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          autoFocus
        />

        <textarea
          placeholder="描述（可选）"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={3}
          className="w-full resize-none rounded-[12px] border border-transparent bg-white/80 px-3 py-2.5 text-sm text-text placeholder:text-input-placeholder backdrop-blur-sm transition-all duration-[160ms] ease-out focus:shadow-[0_0_0_1px_rgba(9,184,62,0.2),0_0_12px_rgba(9,184,62,0.15)] focus:outline-none"
        />

        <div className="flex rounded-[10px] bg-surface p-1">
          {timeTypeOptions.map((opt) => (
            <button
              key={opt.key}
              type="button"
              onClick={() => setTimeType(opt.key)}
              className={cn(
                "flex-1 rounded-[8px] py-1.5 text-[13px] leading-5 transition",
                timeType === opt.key
                  ? "bg-white font-medium text-text shadow-sm"
                  : "text-text-tertiary"
              )}
            >
              {opt.label}
            </button>
          ))}
        </div>

        {timeType === "deadline" && (
          <Input
            type="datetime-local"
            value={deadline}
            onChange={(e) => setDeadline(e.target.value)}
          />
        )}

        {timeType === "timeslot" && (
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="mb-1 block text-[12px] text-text-tertiary">
                开始时间
              </label>
              <Input
                type="datetime-local"
                value={startTime}
                onChange={(e) => setStartTime(e.target.value)}
              />
            </div>
            <div>
              <label className="mb-1 block text-[12px] text-text-tertiary">
                结束时间
              </label>
              <Input
                type="datetime-local"
                value={endTime}
                onChange={(e) => setEndTime(e.target.value)}
              />
            </div>
          </div>
        )}

        <div className="flex justify-end gap-2 pt-2">
          <Button type="button" variant="secondary" onClick={onClose}>
            取消
          </Button>
          <Button type="submit" disabled={!title.trim()}>
            创建
          </Button>
        </div>
      </form>
    </Modal>
  );
}
