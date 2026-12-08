"use client";

import { useState } from "react";
import Link from "next/link";
import { Bell, BellOff } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { EmptyState } from "@/components/shared/states";
import { formatRelative } from "@/lib/format";
import type { AppNotification } from "@/lib/mock/notifications";
import { cn } from "@/lib/utils";

export function NotificationsMenu({ initial }: { initial: AppNotification[] }) {
  const [items, setItems] = useState(initial);
  const [open, setOpen] = useState(false);
  const unread = items.filter((item) => !item.read).length;

  const markRead = (id: string) =>
    setItems((current) => current.map((item) => (item.id === id ? { ...item, read: true } : item)));

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button variant="ghost" size="icon" className="relative" aria-label={`Notifications${unread ? `, ${unread} unread` : ""}`}>
          <Bell />
          {unread ? <span className="absolute top-1.5 right-1.5 size-1.5 rounded-full bg-brand ring-2 ring-background" /> : null}
        </Button>
      </PopoverTrigger>
      <PopoverContent align="end" className="w-[22rem] gap-0 p-0">
        <div className="flex items-center justify-between border-b px-4 py-3">
          <p className="text-sm font-medium">Notifications</p>
          <Button
            variant="link"
            size="xs"
            className="h-auto px-0 text-muted-foreground hover:text-foreground"
            disabled={!unread}
            onClick={() => setItems((current) => current.map((item) => ({ ...item, read: true })))}
          >
            Mark all as read
          </Button>
        </div>
        {items.length === 0 ? (
          <EmptyState icon={BellOff} title="You’re all caught up" className="py-10" />
        ) : (
          <ul className="max-h-80 overflow-y-auto py-1">
            {items.map((item) => (
              <li key={item.id}>
                <Link
                  href={item.href ?? "#"}
                  onClick={() => {
                    markRead(item.id);
                    setOpen(false);
                  }}
                  className="flex gap-3 px-4 py-2.5 transition-colors hover:bg-surface"
                >
                  <span
                    className={cn("mt-1.5 size-1.5 shrink-0 rounded-full", item.read ? "bg-transparent" : "bg-brand")}
                    aria-hidden="true"
                  />
                  <span className="min-w-0 flex-1">
                    <span className={cn("block text-[13px]", item.read ? "text-foreground/80" : "font-medium")}>{item.title}</span>
                    <span className="block truncate text-xs text-muted-foreground">{item.body}</span>
                  </span>
                  <span className="shrink-0 text-[11px] text-muted-foreground">{formatRelative(item.at)}</span>
                </Link>
              </li>
            ))}
          </ul>
        )}
        <div className="border-t px-4 py-2.5">
          <Button
            variant="ghost"
            size="sm"
            className="w-full text-muted-foreground"
            disabled={items.length === 0}
            onClick={() => setItems([])}
          >
            Clear all
          </Button>
        </div>
      </PopoverContent>
    </Popover>
  );
}
