import { cva, type VariantProps } from "class-variance-authority";
import type * as React from "react";
import { createContext, useContext } from "react";
import { cn } from "@task-craft/ui/lib/utils";

import "./styles/cursor.css";

const cursorVariants = cva("", {
  variants: {
    faction: {
      default: "",
      orc: "wc-orc-cursor",
      elf: "wc-elf-cursor",
      human: "wc-human-cursor",
      undead: "wc-undead-cursor",
    },
  },
  defaultVariants: {
    faction: "default",
  },
});

const CursorContext = createContext("");

/** Returns the active cursor class so portaled UI can opt back into it. */
export function useCursorClass() {
  return useContext(CursorContext);
}

export interface CursorProps
  extends React.ComponentProps<"div">, VariantProps<typeof cursorVariants> {
  faction?: "default" | "orc" | "elf" | "human" | "undead";
}

export const Cursor: React.FC<CursorProps> = ({
  className,
  faction,
  children,
  ...props
}) => {
  const inheritedClass = useContext(CursorContext);
  const cursorClass = faction ? cursorVariants({ faction }) : inheritedClass;

  return (
    <CursorContext.Provider value={cursorClass}>
      <div className={cn("wc-cursor", cursorClass, className)} {...props}>
        {children}
      </div>
    </CursorContext.Provider>
  );
};
