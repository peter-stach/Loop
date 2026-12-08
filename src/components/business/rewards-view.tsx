"use client";

import { useState } from "react";
import { Archive, ArchiveRestore, Copy, Gift, MoreHorizontal, Pencil, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";

import { RewardDialog, type RewardInput } from "@/components/business/reward-dialog";
import { RewardIcon } from "@/components/business/reward-icon";
import { ConfirmDialog } from "@/components/shared/confirm-dialog";
import { PageHeader } from "@/components/shared/page-header";
import { Panel } from "@/components/shared/panel";
import { EmptyState } from "@/components/shared/states";
import { StatusBadge } from "@/components/shared/status-badge";
import { FilterSelect, SearchInput, Toolbar } from "@/components/shared/toolbar";
import { UnderlineTabsList, UnderlineTabsTrigger } from "@/components/shared/underline-tabs";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Tabs } from "@/components/ui/tabs";
import { formatNumber } from "@/lib/format";
import { rewardCategoryLabels, rewardStatusMeta } from "@/lib/labels";
import type { Reward, RewardStatus, Tier } from "@/lib/types";
import { matchesQuery } from "@/lib/utils";

export function RewardsView({ initialRewards, tiers }: { initialRewards: Reward[]; tiers: Tier[] }) {
  const [rewards, setRewards] = useState(initialRewards);
  const [status, setStatus] = useState<RewardStatus | "all">("all");
  const [category, setCategory] = useState("all");
  const [query, setQuery] = useState("");
  const [dialog, setDialog] = useState<{ open: boolean; reward: Reward | null }>({ open: false, reward: null });
  const [deleteTarget, setDeleteTarget] = useState<Reward | null>(null);

  const filtered = rewards.filter(
    (reward) =>
      (status === "all" || reward.status === status) &&
      (category === "all" || reward.category === category) &&
      matchesQuery(query, reward.name, reward.description),
  );

  const saveReward = (input: RewardInput) => {
    if (dialog.reward) {
      const id = dialog.reward.id;
      setRewards((current) => current.map((reward) => (reward.id === id ? { ...reward, ...input } : reward)));
      toast.success(`“${input.name}” updated`);
    } else {
      setRewards((current) => [{ ...input, id: `rw_${Date.now()}`, redemptions: 0 }, ...current]);
      toast.success(`“${input.name}” created`, { description: input.status === "active" ? "Now visible to members." : "Saved as draft." });
    }
  };

  const setRewardStatus = (reward: Reward, next: RewardStatus) => {
    setRewards((current) => current.map((item) => (item.id === reward.id ? { ...item, status: next } : item)));
    toast(`“${reward.name}” ${next === "archived" ? "archived" : "is active again"}`);
  };

  return (
    <>
      <PageHeader
        title="Rewards"
        description="The catalogue members can redeem their points for."
        actions={
          <Button onClick={() => setDialog({ open: true, reward: null })}>
            <Plus />
            New reward
          </Button>
        }
      />

      <Tabs value={status} onValueChange={(value) => setStatus(value as RewardStatus | "all")} className="mb-4">
        <UnderlineTabsList>
          {(["all", "active", "draft", "archived"] as const).map((value) => (
            <UnderlineTabsTrigger key={value} value={value} className="capitalize">
              {value === "all" ? "All" : rewardStatusMeta[value].label}
              <span className="text-xs font-normal text-muted-foreground tabular">
                {value === "all" ? rewards.length : rewards.filter((reward) => reward.status === value).length}
              </span>
            </UnderlineTabsTrigger>
          ))}
        </UnderlineTabsList>
      </Tabs>

      <Panel>
        <Toolbar>
          <SearchInput value={query} onChange={setQuery} placeholder="Search rewards" />
          <FilterSelect
            className="sm:ml-auto"
            label="Category"
            value={category}
            onChange={setCategory}
            options={[{ value: "all", label: "All categories" }, ...Object.entries(rewardCategoryLabels).map(([value, label]) => ({ value, label }))]}
          />
        </Toolbar>
        {filtered.length === 0 ? (
          <EmptyState
            icon={Gift}
            title={rewards.length === 0 ? "No rewards yet" : "No rewards match your filters"}
            description={rewards.length === 0 ? "Create your first reward to give members something to save up for." : "Try another category or search term."}
            action={
              <Button variant="outline" onClick={() => setDialog({ open: true, reward: null })}>
                <Plus />
                New reward
              </Button>
            }
          />
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Reward</TableHead>
                <TableHead className="text-right">Cost</TableHead>
                <TableHead className="hidden md:table-cell">Category</TableHead>
                <TableHead className="hidden text-right sm:table-cell">Redeemed</TableHead>
                <TableHead className="hidden text-right lg:table-cell">Stock</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="w-10">
                  <span className="sr-only">Actions</span>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((reward) => (
                <TableRow key={reward.id}>
                  <TableCell className="whitespace-normal">
                    <div className="flex items-center gap-3">
                      <RewardIcon category={reward.category} />
                      <div className="min-w-0">
                        <p className="font-medium">
                          {reward.name}
                          {reward.minTier ? (
                            <span className="ml-2 text-xs font-normal text-muted-foreground">
                              {tiers.find((tier) => tier.id === reward.minTier)?.name} only
                            </span>
                          ) : null}
                        </p>
                        <p className="line-clamp-1 max-w-md text-xs text-muted-foreground">{reward.description}</p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="text-right font-medium tabular">{formatNumber(reward.pointsCost)} pts</TableCell>
                  <TableCell className="hidden text-muted-foreground md:table-cell">{rewardCategoryLabels[reward.category]}</TableCell>
                  <TableCell className="hidden text-right tabular sm:table-cell">{formatNumber(reward.redemptions)}</TableCell>
                  <TableCell className="hidden text-right tabular lg:table-cell">
                    {reward.stock === null ? <span className="text-muted-foreground">∞</span> : reward.stock === 0 ? <span className="text-destructive">Sold out</span> : reward.stock}
                  </TableCell>
                  <TableCell>
                    <StatusBadge tone={rewardStatusMeta[reward.status].tone} dot={reward.status === "active"}>
                      {rewardStatusMeta[reward.status].label}
                    </StatusBadge>
                  </TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon-sm" aria-label={`Actions for ${reward.name}`}>
                          <MoreHorizontal />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" className="w-44">
                        <DropdownMenuItem onSelect={() => setDialog({ open: true, reward })}>
                          <Pencil />
                          Edit
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          onSelect={() => {
                            setRewards((current) => [
                              { ...reward, id: `rw_${Date.now()}`, name: `${reward.name} (copy)`, status: "draft", redemptions: 0 },
                              ...current,
                            ]);
                            toast.success("Reward duplicated as draft");
                          }}
                        >
                          <Copy />
                          Duplicate
                        </DropdownMenuItem>
                        {reward.status === "archived" ? (
                          <DropdownMenuItem onSelect={() => setRewardStatus(reward, "active")}>
                            <ArchiveRestore />
                            Restore
                          </DropdownMenuItem>
                        ) : (
                          <DropdownMenuItem onSelect={() => setRewardStatus(reward, "archived")}>
                            <Archive />
                            Archive
                          </DropdownMenuItem>
                        )}
                        <DropdownMenuSeparator />
                        <DropdownMenuItem variant="destructive" onSelect={() => setDeleteTarget(reward)}>
                          <Trash2 />
                          Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </Panel>

      <RewardDialog
        open={dialog.open}
        reward={dialog.reward}
        tiers={tiers}
        onOpenChange={(open) => setDialog((current) => ({ ...current, open }))}
        onSave={saveReward}
      />
      <ConfirmDialog
        open={deleteTarget !== null}
        onOpenChange={(open) => !open && setDeleteTarget(null)}
        title={`Delete “${deleteTarget?.name ?? ""}”?`}
        description="Members can no longer redeem this reward. Redemption history is kept for reporting."
        confirmLabel="Delete reward"
        destructive
        onConfirm={() => {
          if (!deleteTarget) return;
          setRewards((current) => current.filter((reward) => reward.id !== deleteTarget.id));
          toast(`“${deleteTarget.name}” deleted`);
        }}
      />
    </>
  );
}
