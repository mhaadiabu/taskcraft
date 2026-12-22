import Search from "@/components/search";
import { createFileRoute } from "@tanstack/react-router";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@task-craft/ui/components/warcraftcn/dropdown-menu";

import { Navii } from "@usenavii/react";

export const Route = createFileRoute("/_auth/")({
  component: HomeComponent,
});

function HomeComponent() {
  const { session } = Route.useRouteContext();
  const user = session.data?.user;

  return (
    <div className="w-full flex flex-col px-4 justify-center items-center py-6">
      <div className="w-full max-w-3xl flex flex-col justify-center">
        <div className="w-full flex items-center space-x-2">
          <Search />

          <DropdownMenu>
            <DropdownMenuTrigger>
              <Navii size={64} background="ring" seed={user.id} title={user.name} animated />
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem>1</DropdownMenuItem>
              <DropdownMenuItem>1</DropdownMenuItem>
              <DropdownMenuItem>1</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </div>
  );
}
