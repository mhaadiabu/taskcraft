import { Input } from "@task-craft/ui/components/warcraftcn/input";

export default function Search({ value, onChange }: { value: string;  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void}) {

  return (
    <div className="relative w-full">
      <Input
        type="search"
        className="w-full"
        placeholder="Search tasks"
        value={value}
        onChange={onChange}
        aria-label="Search tasks"
      />
    </div>
  );
}
