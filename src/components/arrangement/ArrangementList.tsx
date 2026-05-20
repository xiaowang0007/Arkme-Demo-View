import { useArrangementStore } from "@/store/arrangementStore";
import { groupArrangementsByTime } from "@/utils/dateUtils";
import ArrangementCard from "./ArrangementCard";
import EmptyState from "./EmptyState";

export default function ArrangementList() {
  const { arrangements, changeStatus, deleteArrangement } = useArrangementStore();

  const pendingArrangements = arrangements.filter((a) => a.status !== "completed");
  const completedArrangements = arrangements.filter((a) => a.status === "completed");

  const groups = groupArrangementsByTime(pendingArrangements);

  const handleComplete = (id: string) => {
    changeStatus(id, "completed");
  };

  const handleLater = (id: string) => {
    changeStatus(id, "later");
  };

  const handleDelete = (id: string) => {
    deleteArrangement(id);
  };

  const handleCardClick = (id: string) => {
    void id;
  };

  const sectionConfigs = [
    { key: "today", title: "今天", items: groups.today },
    { key: "tomorrow", title: "明天", items: groups.tomorrow },
    { key: "thisWeek", title: "本周", items: groups.thisWeek },
    { key: "later", title: "以后", items: groups.later },
  ] as const;

  if (arrangements.length === 0) {
    return <EmptyState type="all" />;
  }

  return (
    <div className="px-4 pb-6">
      {sectionConfigs.map((section) =>
        section.items.length > 0 ? (
          <div key={section.key} className="mb-6">
            <h2 className="mb-2.5 px-1 text-[13px] font-semibold leading-4 text-text-muted">
              {section.title}
            </h2>
            {section.items.map((arrangement) => (
              <ArrangementCard
                key={arrangement.id}
                arrangement={arrangement}
                onComplete={() => handleComplete(arrangement.id)}
                onLater={() => handleLater(arrangement.id)}
                onDelete={() => handleDelete(arrangement.id)}
                onClick={() => handleCardClick(arrangement.id)}
              />
            ))}
          </div>
        ) : (
          section.key === "today" && pendingArrangements.length === 0 && (
            <EmptyState key={section.key} type="today" />
          )
        )
      )}

      {completedArrangements.length > 0 && (
        <div className="mt-6 border-t border-border-light pt-5">
          <h2 className="mb-2.5 px-1 text-[13px] font-semibold leading-4 text-text-muted">
            已完成
          </h2>
          {completedArrangements.map((arrangement) => (
            <ArrangementCard
              key={arrangement.id}
              arrangement={arrangement}
              onComplete={() => {}}
              onLater={() => {}}
              onDelete={() => handleDelete(arrangement.id)}
              onClick={() => handleCardClick(arrangement.id)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
