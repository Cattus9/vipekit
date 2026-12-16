"use client";

import { useActionState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { signIn } from "./actions";

export function LoginForm({ configured }: { configured: boolean }) {
  const [error, action, pending] = useActionState(signIn, "");

  return (
    <form action={action} className="grid gap-5">
      <fieldset disabled={!configured || pending} className="grid gap-4">
        <label className="grid gap-2 text-sm font-medium">
          Email
          <Input name="email" type="email" autoComplete="username" required className="h-11" />
        </label>
        <label className="grid gap-2 text-sm font-medium">
          Password
          <Input name="password" type="password" autoComplete="current-password" required className="h-11" />
        </label>
        <Button type="submit" className="h-11">
          {pending ? "Signing in…" : "Sign in"}
        </Button>
      </fieldset>
      {!configured && <p className="text-sm text-muted-foreground">Connect Supabase to enable admin sign-in.</p>}
      {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
    </form>
  );
}
