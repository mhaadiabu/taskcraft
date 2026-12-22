import type { Session } from "@task-craft/auth";
import type { Database } from "@task-craft/db";

export type Context = {
  session: Session | null;
  db: Database;
};
