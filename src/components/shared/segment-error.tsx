"use client";

import { useEffect } from "react";
import { RotateCcw } from "lucide-react";

import { Button } from "@/components/ui/button";
import { ErrorState } from "@/components/shared/states";

export function SegmentError({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <ErrorState
      action={
        <Button variant="outline" onClick={() => retry()}>
          <RotateCcw />
          Try again
        </Button>
      }
    />
  );
}
