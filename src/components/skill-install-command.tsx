"use client";

import { CopyButton, CopyButtonIcon } from "@animate-ui/react/primitives/buttons/copy";
import { Check, Copy } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";

export function SkillInstallCommand({ command }: { command?: string }) {
  const [copied, setCopied] = useState(false);

  return (
    <div className="mt-2 grid w-full max-w-lg gap-2">
      <h3 className="text-sm font-medium">Install Vipekit Skill</h3>
      <p className="text-sm text-muted-foreground">Layout, components, and motion for React frontends.</p>
      <div className="flex items-start gap-2 rounded-lg border border-border bg-background p-1">
        <div className="flex min-w-0 flex-1 gap-2 px-2 py-2.5 font-mono text-sm">
          <span aria-hidden="true" className="text-muted-foreground">$</span>
          <code className="min-w-0 wrap-anywhere">{command ?? "npx skills add <owner>/<repo>"}</code>
        </div>
        <CopyButton asChild content={command ?? ""} onCopiedChange={setCopied}>
          <Button type="button" variant="secondary" size="icon" aria-label="Copy install command" disabled={!command} className="shrink-0">
            <CopyButtonIcon icon={<Copy aria-hidden="true" />} copiedIcon={<Check aria-hidden="true" />} />
          </Button>
        </CopyButton>
      </div>
      {command ? (
        <span role="status" className="sr-only">{copied ? "Install command copied." : ""}</span>
      ) : (
        <p className="text-sm text-muted-foreground">Install command coming soon.</p>
      )}
    </div>
  );
}
