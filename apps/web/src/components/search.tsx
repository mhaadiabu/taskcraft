import { useQuery } from "@tanstack/react-query";
import { useMemo, useState } from "react";

import { Input } from "@task-craft/ui/components/warcraftcn/input";
import { trpc } from "@/utils/trpc";

export default function Search() {
  const [query, setQuery] = useState("");
  const todos = useQuery(trpc.todo.getAll.queryOptions());
  const matchingTodos = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase();
    return (todos.data ?? []).filter((todo) =>
      todo.text.toLocaleLowerCase().includes(normalizedQuery),
    );
  }, [query, todos.data]);

  return (
    <div className="relative w-full">
      <Input
        type="search"
        className="w-full"
        placeholder="Search tasks"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        aria-label="Search tasks"
      />
      {query.trim() && (
        <ul
          aria-live="polite"
          className="absolute inset-x-0 top-full z-50 mt-2 max-h-60 overflow-y-auto border border-amber-800 bg-[var(--wc2-void)] p-3 shadow-lg"
        >
          {todos.isPending ? (
            <li>Searching tasks...</li>
          ) : matchingTodos.length > 0 ? (
            matchingTodos.map((todo) => <li key={todo.id}>{todo.text}</li>)
          ) : (
            <li>No matching tasks</li>
          )}
        </ul>
      )}
    </div>
  );
}
