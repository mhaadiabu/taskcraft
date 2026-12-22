import { createFileRoute } from "@tanstack/react-router";

import { Button } from "@tasked-thing/ui/components/warcraftcn/button";

export const Route = createFileRoute("/")({
  component: HomeComponent,
});

function HomeComponent() {
  return (
    <div className="w-full h-screen flex px-4 justify-center items-center">
      <Button>Click me</Button>
    </div>
  );
}
