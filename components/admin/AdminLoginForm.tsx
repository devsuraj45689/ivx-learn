"use client";

import { useActionState } from "react";
import { loginAdmin, type LoginState } from "@/app/admin/actions";
import { Button } from "@/components/ui/Button";

const initial: LoginState = { error: null };

const fieldClass =
  "mt-1 w-full rounded-lg border border-line bg-ink px-3 py-2.5 text-sm text-paper outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

export function AdminLoginForm({ configured }: { configured: boolean }) {
  const [state, action, pending] = useActionState(loginAdmin, initial);

  if (!configured) {
    return (
      <p className="rounded-lg border border-line bg-elevated p-4 text-muted">
        Set ADMIN_EMAIL, ADMIN_PASSWORD, and ADMIN_SECRET (32+ characters in
        production, 16+ in development) in your environment, then restart the server.
      </p>
    );
  }

  return (
    <form action={action} className="space-y-4">
      <div>
        <label htmlFor="admin-email" className="text-sm font-medium">
          Email
        </label>
        <input
          id="admin-email"
          name="email"
          type="email"
          autoComplete="username"
          required
          className={fieldClass}
        />
      </div>
      <div>
        <label htmlFor="admin-password" className="text-sm font-medium">
          Password
        </label>
        <input
          id="admin-password"
          name="password"
          type="password"
          autoComplete="current-password"
          required
          className={fieldClass}
        />
      </div>
      {state.error ? (
        <p className="text-sm text-red-300" role="alert">
          {state.error}
        </p>
      ) : null}
      <Button type="submit" disabled={pending} className="w-full">
        {pending ? "Signing in…" : "Sign in"}
      </Button>
    </form>
  );
}
