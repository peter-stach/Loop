"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Check, ChevronsUpDown, Globe, LogOut } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";
import { environments, type Environment } from "./navigation";

export function EnvironmentSwitcher({ current, compact = false }: { current: Environment; compact?: boolean }) {
  const router = useRouter();
  const CurrentIcon = environments[current].icon;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size={compact ? "icon" : "default"} aria-label="Switch demo environment" className={cn(!compact && "gap-2 pr-2")}>
          <CurrentIcon className="text-muted-foreground" />
          {compact ? null : (
            <>
              <span className="hidden sm:inline">{environments[current].label}</span>
              <ChevronsUpDown className="size-3.5 text-muted-foreground" />
            </>
          )}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-64">
        <DropdownMenuLabel className="text-xs text-muted-foreground">Demo environments</DropdownMenuLabel>
        {(Object.keys(environments) as Environment[]).map((key) => {
          const environment = environments[key];
          const Icon = environment.icon;
          return (
            <DropdownMenuItem key={key} onSelect={() => router.push(environment.href)} className="gap-3 py-2">
              <span className="flex size-7 items-center justify-center rounded-md border bg-surface">
                <Icon className="size-3.5" />
              </span>
              <span className="flex flex-col">
                <span className="text-sm font-medium">{environment.label}</span>
                <span className="text-xs text-muted-foreground">{environment.description}</span>
              </span>
              {key === current ? <Check className="ml-auto size-4 text-brand" /> : null}
            </DropdownMenuItem>
          );
        })}
        <DropdownMenuSeparator />
        <DropdownMenuItem asChild>
          <Link href="/">
            <Globe />
            Public website
          </Link>
        </DropdownMenuItem>
        <DropdownMenuItem asChild>
          <Link href="/login">
            <LogOut />
            Sign out
          </Link>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
