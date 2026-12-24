"use client";

import { CopyButton, CopyButtonIcon } from "@animate-ui/react/primitives/buttons/copy";
import { Check, Copy } from "lucide-react";
import { useState } from "react";

export function SkillInstallCommand({ command }: { command?: string }) {
  const [copied, setCopied] = useState(false);
  if (!command) return <p>Install command coming soon.</p>;

  return (
    <div className="min-w-0 max-w-full">
      <CopyButton
        content={command}
        onCopiedChange={setCopied}
        aria-label="Copy install command"
        className="install-command"
      >
        <span aria-hidden="true" className="home-highlight">$</span>
        <code className="min-w-0 text-left wrap-anywhere">{command}</code>
        <CopyButtonIcon icon={<Copy aria-hidden="true" />} copiedIcon={<Check aria-hidden="true" />} />
      </CopyButton>
      <span role="status" className="sr-only">{copied ? "Install command copied." : ""}</span>
    </div>
  );
}
