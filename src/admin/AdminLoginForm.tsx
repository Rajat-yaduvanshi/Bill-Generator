"use client";

import { useRouter } from "next/navigation";
import { startTransition, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { ADMIN_DEMO_PASSWORD, ADMIN_DEMO_USER_ID } from "@/lib/auth/admin-config";
import { useAdminSession } from "@/lib/auth/AdminSessionContext";

export function AdminLoginForm() {
  const router = useRouter();
  const reduce = useReducedMotion();
  const { login } = useAdminSession();
  const [userId, setUserId] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);

  return (
    <Container className="max-w-md py-16 sm:py-24">
      <motion.div
        initial={reduce ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 20, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: reduce ? 0 : 0.38, ease: [0.22, 1, 0.36, 1] }}
        className="rounded-3xl border border-border bg-white p-8 shadow-sm"
      >
        <h1 className="text-2xl font-semibold tracking-tight text-foreground">Admin login</h1>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          Enter your user ID and password. After login, use <strong className="font-medium text-foreground">Billing</strong>{" "}
          in the header to open the billing section.
        </p>

        <form
          className="mt-8 space-y-4"
          onSubmit={(e) => {
            e.preventDefault();
            const idOk = userId.trim() === ADMIN_DEMO_USER_ID;
            const passOk = password === ADMIN_DEMO_PASSWORD;
            if (!idOk || !passOk) {
              setError("Invalid user ID or password.");
              return;
            }
            setError(null);
            login();
            startTransition(() => {
              router.push("/");
            });
          }}
        >
          <label className="block text-sm font-medium text-foreground">
            User ID
            <input
              type="text"
              autoComplete="username"
              value={userId}
              onChange={(e) => setUserId(e.target.value)}
              className="mt-2 w-full rounded-xl border border-border bg-muted/40 px-3 py-2 text-sm outline-none ring-ring/40 focus:ring-2"
              placeholder="Enter admin user ID"
            />
          </label>
          <label className="block text-sm font-medium text-foreground">
            Password
            <input
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-2 w-full rounded-xl border border-border bg-muted/40 px-3 py-2 text-sm outline-none ring-ring/40 focus:ring-2"
              placeholder="Enter password"
            />
          </label>
          {error ? <p className="text-sm text-red-600">{error}</p> : null}
          <Button type="submit" className="w-full" variant="primary">
            Sign in
          </Button>
        </form>

        <p className="mt-6 text-xs text-muted-foreground">
          Demo credentials: edit{" "}
          <code className="rounded bg-muted px-1 py-0.5">src/lib/auth/admin-config.ts</code> (user ID &amp; password).
        </p>
      </motion.div>
    </Container>
  );
}
