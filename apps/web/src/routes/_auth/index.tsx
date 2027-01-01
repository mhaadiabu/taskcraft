import Search from "@/components/search";
import { authClient } from "@/lib/auth-client";
import { queryClient, trpc } from "@/utils/trpc";
import { createFileRoute, useNavigate, useRouteContext } from "@tanstack/react-router";
import { user } from "@task-craft/db/schema/auth";
import { Button } from "@task-craft/ui/components/warcraftcn/button";
import { Cursor } from "@task-craft/ui/components/warcraftcn/cursor";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@task-craft/ui/components/warcraftcn/dropdown-menu";

import { Navii } from "@usenavii/react";
import { useMemo, useState } from "react";

export const Route = createFileRoute("/_auth/")({
  beforeLoad: ({ context }) => {
    const user = context.session.data?.user;

    return { user };
  },
  loader: async ({ context: { user, queryClient } }) => {
    const tasks = await queryClient.query(trpc.getTasks.queryOptions({ userId: user?.id }));

    return {tasks}
  },
  component: HomeComponent,
});

const STATUS_ORDER: Array<TaskStatus> = ['pending', 'completed'];

function HomeComponent() {
  const { user } = Route.useRouteContext();
  const { tasks } = Route.useLoaderData();

  const navigate = useNavigate();

  const [query, setQuery] = useState("");

const toMs = (d: string | Date | null) => (d ? new Date(d).getTime() : 0);

  const sortedTasks = useMemo(
    () =>
      [...tasks].sort(
        (a, b) =>
          STATUS_ORDER.indexOf(a.status) - STATUS_ORDER.indexOf(b.status) ||
          toMs(b.createdAt) - toMs(a.createdAt),
      ),
    [tasks],
  );

  const filteredTasks = sortedTasks.filter(({ task }) =>
    task.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className="w-full flex flex-col px-4 justify-center items-center py-6">
      <div className="w-full max-w-3xl flex flex-col justify-center">
        <div className="w-full flex items-center space-x-2">
          <Search value={query} onChange={(e) => setQuery(e.target.value)} />

          <DropdownMenu>
            <DropdownMenuTrigger>
              <Navii
                size={64}
                background="ring"
                seed={user?.id ?? ""}
                title={user?.name}
                animated
              />
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem>1</DropdownMenuItem>
              <DropdownMenuItem>1</DropdownMenuItem>
              <Cursor>
                <Button
                  variant="frame"
                  onClick={async (e) => {
                    e.currentTarget.disabled = true;

                    await authClient.signOut({
                      fetchOptions: {
                        onSuccess: () => {
                          navigate({ to: "/auth" });
                        },
                      },
                    });
                  }}
                  className='w-full'
                >
                  Log out
                </Button>
              </Cursor>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </div>
  );
}
