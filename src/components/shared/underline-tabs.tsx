"use client";

import { TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";

/** Page-level section tabs with an underline indicator. */
export function UnderlineTabsList({ className, ...props }: React.ComponentProps<typeof TabsList>) {
  return (
    <TabsList
      variant="line"
      className={cn(
        "w-full justify-start gap-5 overflow-x-auto rounded-none border-b p-0 group-data-horizontal/tabs:h-auto",
        className,
      )}
      {...props}
    />
  );
}

export function UnderlineTabsTrigger({ className, ...props }: React.ComponentProps<typeof TabsTrigger>) {
  return (
    <TabsTrigger
      className={cn("h-10 flex-none px-0 group-data-horizontal/tabs:after:bottom-0", className)}
      {...props}
    />
  );
}
