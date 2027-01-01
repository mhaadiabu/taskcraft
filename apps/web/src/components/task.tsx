import { Button } from "@task-craft/ui/components/warcraftcn/button";
import { Checkbox } from "@task-craft/ui/components/warcraftcn/checkbox";
import { Label } from "@task-craft/ui/components/warcraftcn/label";
import { cn } from "@task-craft/ui/lib/utils";

export const Task = ({
  className,
  id,
  onDelete,
  onEdit,
  onToggle,
  pending,
  status,
  task,
}: {
  className?: string;
  createdAt: string | null;
  id: string;
  onDelete: () => void;
  onEdit: () => void;
  onToggle: () => void;
  pending?: boolean;
  status: "pending" | "completed";
  task: string;
  updatedAt: string | null;
  userId: string;
}) => {
  return (
    <div className={cn("flex w-full items-center justify-between gap-2 py-2", className)}>
      <div className="flex items-start gap-2">
        <Checkbox
          id={`task-${id}`}
          checked={status === "completed"}
          onCheckedChange={onToggle}
          disabled={pending}
        />
        <Label
          htmlFor={`task-${id}`}
          className={cn(
            status === "completed" ? "text-muted-foreground line-through" : "no-underline",
            "word-wrap whitespace-pre-wrap",
          )}
        >
          {task}
        </Label>
      </div>

      <div className="flex items-center space-x-2">
        <Button size="sm" onClick={onEdit} disabled={pending}>
          edit
        </Button>
        <Button size="sm" variant="frame" onClick={onDelete} disabled={pending}>
          del
        </Button>
      </div>
    </div>
  );
};
