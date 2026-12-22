import type { Session } from "@tasked-thing/auth";
import type { Database } from "@tasked-thing/db";

export type Context = {
  session: Session | null;
  db: Database;
};
