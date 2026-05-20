import { useState, useRef, useCallback } from "react";
import { Clock, MapPin, Users, Check, ChevronRight, Trash2, RotateCcw } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Arrangement } from "@/types/arrangement";
import { formatArrangementTime } from "@/utils/dateUtils";
import Card from "@/components/ui/card";

type ArrangementCardProps = {
  arrangement: Arrangement;
  onComplete: () => void;
  onLater: () => void;
  onDelete: () => void;
  onClick: () => void;
};

export default function ArrangementCard({
  arrangement,
  onComplete,
  onLater,
  onDelete,
  onClick,
}: ArrangementCardProps) {
  const isCompleted = arrangement.status === "completed";
  const isLater = arrangement.status === "later";
  const isPending = arrangement.status === "pending";
  const hasPeople = arrangement.relatedPeople.length > 0;
  const canSwipe = isPending || isLater;

  const [translateX, setTranslateX] = useState(0);
  const isDraggingRef = useRef(false);
  const translateXRef = useRef(0);
  const startX = useRef(0);
  const startTranslateX = useRef(0);

  const actionTotalWidth = canSwipe ? (isLater ? 128 : 192) : 0;

  const handleTouchStart = useCallback((e: React.TouchEvent) => {
    startX.current = e.touches[0].clientX;
    startTranslateX.current = translateXRef.current;
    isDraggingRef.current = true;
  }, []);

  const handleTouchMove = useCallback((e: React.TouchEvent) => {
    if (!isDraggingRef.current) return;
    const currentX = e.touches[0].clientX;
    const diff = startX.current - currentX;
    const next = Math.max(0, Math.min(startTranslateX.current + diff, actionTotalWidth));
    translateXRef.current = next;
    setTranslateX(next);
  }, [actionTotalWidth]);

  const handleTouchEnd = useCallback(() => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;
    if (translateXRef.current > actionTotalWidth * 0.5) {
      translateXRef.current = actionTotalWidth;
      setTranslateX(actionTotalWidth);
    } else {
      translateXRef.current = 0;
      setTranslateX(0);
    }
  }, [actionTotalWidth]);

  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    startX.current = e.clientX;
    startTranslateX.current = translateXRef.current;
    isDraggingRef.current = true;
  }, []);

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (!isDraggingRef.current) return;
    const diff = startX.current - e.clientX;
    const next = Math.max(0, Math.min(startTranslateX.current + diff, actionTotalWidth));
    translateXRef.current = next;
    setTranslateX(next);
  }, [actionTotalWidth]);

  const handleMouseUp = useCallback(() => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;
    if (translateXRef.current > actionTotalWidth * 0.5) {
      translateXRef.current = actionTotalWidth;
      setTranslateX(actionTotalWidth);
    } else {
      translateXRef.current = 0;
      setTranslateX(0);
    }
  }, [actionTotalWidth]);

  const handleAction = useCallback((fn: () => void) => {
    fn();
    setTranslateX(0);
  }, []);

  const renderCardContent = () => (
    <Card
      className={cn(
        "relative cursor-pointer transition-all duration-[var(--duration)]",
        "hover:shadow-[0_4px_16px_rgba(0,0,0,0.06),0_2px_4px_rgba(0,0,0,0.03)]",
        isCompleted && "opacity-55",
        isLater && "opacity-70 bg-yellow-50/60 dark:bg-yellow-950/20",
        isPending && "bg-white dark:bg-[#1C1C1E]",
        !canSwipe && "mb-3"
      )}
      onClick={() => {
        if (isDraggingRef.current) return;
        if (translateX > 0) {
          setTranslateX(0);
          return;
        }
        onClick();
      }}
    >
      <div className="p-4">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0 flex-1">
            <h3
              className={cn(
                "text-[15px] font-medium leading-[1.35]",
                isCompleted && "line-through text-text-tertiary",
                isPending && "text-text",
                isLater && "text-text-muted"
              )}
            >
              {arrangement.title}
            </h3>

            {arrangement.description && (
              <p
                className={cn(
                  "mt-1 text-[13px] leading-[1.4] line-clamp-2",
                  isCompleted && "text-text-disabled",
                  isLater && "text-text-tertiary",
                  isPending && "text-text-muted"
                )}
              >
                {arrangement.description}
              </p>
            )}

            <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[12px] leading-4 text-text-tertiary">
              <span className="inline-flex items-center gap-1">
                <Clock className="h-3.5 w-3.5 shrink-0" />
                <span>{formatArrangementTime(arrangement)}</span>
              </span>

              {arrangement.location && (
                <span className="inline-flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5 shrink-0" />
                  <span className="truncate max-w-[120px]">{arrangement.location}</span>
                </span>
              )}

              {hasPeople && (
                <span className="inline-flex items-center gap-1">
                  <Users className="h-3.5 w-3.5 shrink-0" />
                  <span>{arrangement.relatedPeople.length}人</span>
                </span>
              )}
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-1 pt-0.5">
            {isPending && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onComplete();
                }}
                className="flex h-8 w-8 items-center justify-center rounded-full text-primary transition active:scale-90 hover:bg-primary-soft"
                aria-label="完成安排"
              >
                <Check className="h-5 w-5" />
              </button>
            )}

            {isLater && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onComplete();
                }}
                className="flex h-8 w-8 items-center justify-center rounded-full text-text-tertiary transition active:scale-90 hover:bg-hover-overlay"
                aria-label="恢复并完成"
              >
                <Check className="h-5 w-5" />
              </button>
            )}

            <ChevronRight className="h-4 w-4 text-text-disabled" />
          </div>
        </div>

        {isPending && (
          <div className="mt-3 flex gap-2">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onLater();
              }}
              className="rounded-full border border-border-light px-3 py-1 text-[11px] leading-4 text-text-tertiary transition hover:bg-yellow-50 hover:text-yellow-700 dark:hover:bg-yellow-950/30 dark:hover:text-yellow-400 active:scale-[0.97]"
            >
              以后再说
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onDelete();
              }}
              className="rounded-full border border-border-light px-3 py-1 text-[11px] leading-4 text-text-tertiary transition hover:bg-hover-overlay hover:text-text-muted active:scale-[0.97]"
            >
              删除
            </button>
          </div>
        )}

        {isLater && (
          <div className="mt-3 flex gap-2">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onComplete();
              }}
              className="rounded-full border border-border-light px-3 py-1 text-[11px] leading-4 text-text-tertiary transition hover:bg-primary-soft hover:text-primary active:scale-[0.97]"
            >
              恢复
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onDelete();
              }}
              className="rounded-full border border-border-light px-3 py-1 text-[11px] leading-4 text-text-tertiary transition hover:bg-hover-overlay hover:text-text-muted active:scale-[0.97]"
            >
              删除
            </button>
          </div>
        )}

        {isCompleted && (
          <div className="mt-3 flex gap-2">
            <span className="rounded-full bg-primary-soft px-3 py-1 text-[11px] leading-4 text-primary">
              已完成
            </span>
          </div>
        )}
      </div>
    </Card>
  );

  if (!canSwipe) {
    return renderCardContent();
  }

  return (
    <div className="relative overflow-hidden rounded-[12px] mb-3">
      <div
        className="absolute inset-y-0 right-0 flex"
        style={{ width: `${actionTotalWidth}px` }}
      >
        <button
          type="button"
          onClick={() => handleAction(onComplete)}
          className="flex h-full w-16 flex-col items-center justify-center gap-1 bg-emerald-500 text-white transition active:scale-[0.97]"
          aria-label={isLater ? "恢复" : "完成"}
        >
          <Check className="h-5 w-5" />
          <span className="text-[10px] leading-3">{isLater ? "恢复" : "完成"}</span>
        </button>

        {isPending && (
          <button
            type="button"
            onClick={() => handleAction(onLater)}
            className="flex h-full w-16 flex-col items-center justify-center gap-1 bg-amber-400 text-white transition active:scale-[0.97]"
            aria-label="以后再说"
          >
            <Clock className="h-5 w-5" />
            <span className="text-[10px] leading-3">以后再说</span>
          </button>
        )}

        {isLater && (
          <button
            type="button"
            onClick={() => handleAction(onComplete)}
            className="flex h-full w-16 flex-col items-center justify-center gap-1 bg-amber-400 text-white transition active:scale-[0.97]"
            aria-label="恢复"
          >
            <RotateCcw className="h-5 w-5" />
            <span className="text-[10px] leading-3">恢复</span>
          </button>
        )}

        <button
          type="button"
          onClick={() => handleAction(onDelete)}
          className="flex h-full w-16 flex-col items-center justify-center gap-1 bg-red-400 text-white transition active:scale-[0.97]"
          aria-label="删除"
        >
          <Trash2 className="h-5 w-5" />
          <span className="text-[10px] leading-3">删除</span>
        </button>
      </div>

      <div
        className={cn(
          "relative",
          isDraggingRef.current ? "transition-none" : "transition-transform duration-300 ease-out"
        )}
        style={{ transform: `translateX(-${translateX}px)` }}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
      >
        {renderCardContent()}
      </div>
    </div>
  );
}
