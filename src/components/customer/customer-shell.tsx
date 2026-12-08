"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { UserRound } from "lucide-react";

import { Logo } from "@/components/brand/logo";
import { useCustomerStore } from "@/components/customer/customer-store";
import { EnvironmentSwitcher } from "@/components/shell/environment-switcher";
import { customerNavigation, isActivePath } from "@/components/shell/navigation";
import { NotificationsMenu } from "@/components/shell/notifications-menu";
import { UserMenu } from "@/components/shell/user-menu";
import { formatNumber } from "@/lib/format";
import type { AppNotification } from "@/lib/mock/notifications";
import { cn } from "@/lib/utils";

export function CustomerShell({ notifications, children }: { notifications: AppNotification[]; children: React.ReactNode }) {
  const pathname = usePathname();
  const { profile, totalPoints } = useCustomerStore();
  const fullName = `${profile.firstName} ${profile.lastName}`;

  return (
    <div className="min-h-dvh bg-surface">
      <header className="sticky top-0 z-30 border-b bg-background/95 backdrop-blur-sm">
        <div className="mx-auto flex h-14 max-w-5xl items-center gap-6 px-4 sm:px-6">
          <Logo href="/customer" />
          <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
            {customerNavigation.map((item) => {
              const active = isActivePath(pathname, item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "rounded-md px-3 py-1.5 text-[13px] font-medium transition-colors",
                    active ? "bg-muted text-foreground" : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {item.title}
                </Link>
              );
            })}
          </nav>
          <div className="ml-auto flex items-center gap-1.5">
            <Link
              href="/customer/rewards"
              className="hidden h-8 items-center gap-1.5 rounded-full border bg-background px-3 text-[13px] font-medium tabular transition-colors hover:bg-muted sm:inline-flex"
            >
              <span className="size-1.5 rounded-full bg-brand" aria-hidden="true" />
              {formatNumber(totalPoints)} pts
            </Link>
            <EnvironmentSwitcher current="customer" compact />
            <NotificationsMenu initial={notifications} />
            <div className="ml-1">
              <UserMenu
                name={fullName}
                email={profile.email}
                links={[{ title: "Profile & settings", href: "/customer/profile", icon: UserRound }]}
              />
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-5xl px-4 pt-6 pb-28 sm:px-6 sm:pt-10 md:pb-16">
        <div key={pathname} className="animate-fade-in">
          {children}
        </div>
      </main>

      <nav
        aria-label="Main"
        className="fixed inset-x-0 bottom-0 z-30 border-t bg-background/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-sm md:hidden"
      >
        <ul className="mx-auto grid max-w-md grid-cols-5">
          {customerNavigation.map((item) => {
            const active = isActivePath(pathname, item.href);
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "flex flex-col items-center gap-1 py-2.5 text-[11px] font-medium transition-colors",
                    active ? "text-foreground" : "text-muted-foreground",
                  )}
                >
                  <item.icon className={cn("size-5", active && "text-brand")} aria-hidden="true" />
                  {item.title}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
}
