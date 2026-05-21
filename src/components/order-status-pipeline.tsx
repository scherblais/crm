import { CheckIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { ORDER_STATUSES, ORDER_STATUS_LABEL } from "@/lib/types";
import type { OrderStatus } from "@/lib/types";

interface Props {
  status: OrderStatus;
  className?: string;
}

export function OrderStatusPipeline({ status, className }: Props) {
  const currentIdx = ORDER_STATUSES.indexOf(status);
  return (
    <ol
      className={cn(
        "flex items-center gap-1 overflow-x-auto pb-1",
        className,
      )}
    >
      {ORDER_STATUSES.map((s, i) => {
        const done = i < currentIdx;
        const current = i === currentIdx;
        return (
          <li key={s} className="flex items-center gap-1 flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-1 min-w-0">
              <span
                className={cn(
                  "flex size-6 shrink-0 items-center justify-center rounded-full text-xs font-medium ring-1 ring-inset",
                  done && "bg-foreground text-background ring-foreground",
                  current &&
                    "bg-foreground text-background ring-foreground ring-offset-2 ring-offset-background",
                  !done && !current &&
                    "bg-muted text-muted-foreground ring-border",
                )}
              >
                {done ? <CheckIcon className="size-3" /> : i + 1}
              </span>
              <span
                className={cn(
                  "text-xs font-medium truncate",
                  current && "text-foreground",
                  done && "text-muted-foreground",
                  !done && !current && "text-muted-foreground",
                )}
              >
                {ORDER_STATUS_LABEL[s]}
              </span>
            </div>
            {i < ORDER_STATUSES.length - 1 && (
              <span
                className={cn(
                  "h-px flex-1 min-w-3",
                  done ? "bg-foreground" : "bg-border",
                )}
              />
            )}
          </li>
        );
      })}
    </ol>
  );
}
