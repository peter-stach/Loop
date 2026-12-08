"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { CreditCard, Menu, Settings } from "lucide-react";

import { Logo } from "@/components/brand/logo";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet";
import { PersonAvatar } from "@/components/shared/person-avatar";
import type { AppNotification } from "@/lib/mock/notifications";
import { EnvironmentSwitcher } from "./environment-switcher";
import {
  adminNavigation,
  businessNavigation,
  environments,
  findNavItem,
  type NavItem,
  type NavSection,
} from "./navigation";
import { NotificationsMenu } from "./notifications-menu";
import { SidebarNav } from "./sidebar-nav";
import { UserMenu } from "./user-menu";

type DashboardEnvironment = "admin" | "business";

const config: Record<DashboardEnvironment, { sections: NavSection[]; suffix: string; userLinks: NavItem[] }> = {
  admin: { sections: adminNavigation, suffix: "Admin", userLinks: [] },
  business: {
    sections: businessNavigation,
    suffix: "Business",
    userLinks: [
      { title: "Account settings", href: "/business/settings", icon: Settings },
      { title: "Subscription", href: "/business/subscription", icon: CreditCard },
    ],
  },
};

interface AppShellProps {
  environment: DashboardEnvironment;
  workspace: { name: string; meta: string };
  user: { name: string; email: string };
  notifications: AppNotification[];
  badges?: Record<string, string>;
  children: React.ReactNode;
}

function SidebarContent({
  environment,
  workspace,
  sections,
  onNavigate,
}: Pick<AppShellProps, "environment" | "workspace"> & { sections: NavSection[]; onNavigate?: () => void }) {
  return (
    <div className="flex h-full flex-col">
      <div className="flex h-14 shrink-0 items-center px-4">
        <Logo href={environments[environment].href} suffix={config[environment].suffix} />
      </div>
      <div className="mx-3 mb-4 flex items-center gap-2.5 rounded-md border bg-background px-2.5 py-2">
        <PersonAvatar name={workspace.name} size="sm" square />
        <div className="min-w-0">
          <p className="truncate text-[13px] font-medium">{workspace.name}</p>
          <p className="truncate text-[11px] text-muted-foreground">{workspace.meta}</p>
        </div>
      </div>
      <div className="flex-1 overflow-y-auto px-3 pb-4">
        <SidebarNav sections={sections} onNavigate={onNavigate} />
      </div>
      <div className="border-t px-4 py-3">
        <p className="text-[11px] leading-relaxed text-muted-foreground">
          Demo environment · sample data resets on reload
        </p>
      </div>
    </div>
  );
}

export function AppShell({ environment, workspace, user, notifications, badges = {}, children }: AppShellProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const sections = config[environment].sections.map((section) => ({
    ...section,
    items: section.items.map((item) => ({ ...item, badge: badges[item.href] ?? item.badge })),
  }));
  const current = findNavItem(pathname, sections);

  return (
    <div className="min-h-dvh bg-background lg:pl-60">
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-60 border-r bg-sidebar lg:block">
        <SidebarContent environment={environment} workspace={workspace} sections={sections} />
      </aside>

      <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
        <SheetContent side="left" className="w-72 bg-sidebar p-0" showCloseButton={false}>
          <SheetTitle className="sr-only">Navigation</SheetTitle>
          <SidebarContent
            environment={environment}
            workspace={workspace}
            sections={sections}
            onNavigate={() => setMobileOpen(false)}
          />
        </SheetContent>
      </Sheet>

      <header className="sticky top-0 z-30 flex h-14 items-center gap-3 border-b bg-background/95 px-4 backdrop-blur-sm sm:px-6 lg:px-10">
        <Button variant="ghost" size="icon" className="-ml-2 lg:hidden" onClick={() => setMobileOpen(true)} aria-label="Open navigation">
          <Menu />
        </Button>
        <nav aria-label="Breadcrumb" className="flex min-w-0 items-center gap-2 text-[13px]">
          <span className="hidden text-muted-foreground sm:inline">{environments[environment].label}</span>
          <span className="hidden text-border sm:inline" aria-hidden="true">/</span>
          <span className="truncate font-medium">{current?.title ?? "Overview"}</span>
        </nav>
        <div className="ml-auto flex items-center gap-1.5">
          <EnvironmentSwitcher current={environment} />
          <NotificationsMenu initial={notifications} />
          <div className="ml-1">
            <UserMenu name={user.name} email={user.email} links={config[environment].userLinks} />
          </div>
        </div>
      </header>

      <main id="main" className="mx-auto w-full max-w-[1240px] px-4 py-6 sm:px-6 sm:py-8 lg:px-10 lg:py-10">
        <div key={pathname} className="animate-fade-in">
          {children}
        </div>
      </main>
    </div>
  );
}

