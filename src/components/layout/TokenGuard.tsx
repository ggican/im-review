import { ExternalLink, Loader2 } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { api } from "@/lib/api";

const WARN_DAYS = 5;
const NEW_TOKEN_URL =
  "https://github.com/settings/tokens/new?scopes=repo,read:user&description=IM Review";

/** GitHub sends "2026-12-31 00:00:00 UTC". */
function daysLeft(expiresAt: string | null | undefined): number | null {
  if (!expiresAt) return null;
  const t = Date.parse(expiresAt.replace(" UTC", "Z").replace(" ", "T"));
  return Number.isNaN(t) ? null : Math.ceil((t - Date.now()) / 86_400_000);
}

/** Warns before the GitHub token expires; asks for a new one once it has. */
export function TokenGuard() {
  const [expired, setExpired] = useState(false);
  const [days, setDays] = useState<number | null>(null);
  const [token, setToken] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const check = useCallback(() => {
    api
      .validateToken()
      .then((u) => {
        setExpired(false);
        setDays(daysLeft(u.expires_at));
      })
      // Only 401 means "bad token"; network errors must not trigger the dialog.
      .catch((err) => setExpired(String(err).includes("github error 401")));
  }, []);

  // Re-check on focus so a long-running app notices the expiry.
  useEffect(() => {
    check();
    window.addEventListener("focus", check);
    return () => window.removeEventListener("focus", check);
  }, [check]);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const value = token.trim();
    if (!value) return;
    setBusy(true);
    setError(null);
    try {
      await api.validateToken(value);
      await api.saveToken(value);
      toast.success("GitHub token updated");
      // ponytail: full reload refetches every page; per-query invalidation if state loss hurts.
      window.location.reload();
    } catch (err) {
      setError(
        String(err).includes("401")
          ? "GitHub rejected this token. Check that you copied all of it."
          : String(err),
      );
      setBusy(false);
    }
  }

  return (
    <>
      {days !== null && days <= WARN_DAYS && !expired ? (
        <div
          role="status"
          className="bg-warning-container text-warning text-body-sm flex flex-wrap items-center justify-center gap-x-3 gap-y-1 px-4 py-2"
        >
          <span>
            Your GitHub token expires{" "}
            {days <= 0 ? "today" : `in ${days} day${days === 1 ? "" : "s"}`}.
          </span>
          <a
            href={NEW_TOKEN_URL}
            target="_blank"
            rel="noreferrer"
            className="font-semibold underline underline-offset-2"
          >
            Create a new token
          </a>
          <button
            type="button"
            className="font-semibold underline underline-offset-2"
            onClick={() => setExpired(true)}
          >
            Paste it here
          </button>
        </div>
      ) : null}

      <Dialog open={expired} onOpenChange={setExpired}>
        <DialogContent
          side="center"
          className="max-w-md p-0"
          onInteractOutside={(e) => e.preventDefault()}
        >
          <DialogHeader>
            <DialogTitle>
              {days !== null && days > 0
                ? "Update your GitHub token"
                : "Your GitHub token has expired"}
            </DialogTitle>
            <DialogDescription>
              Create a new token (scopes <code>repo</code> and{" "}
              <code>read:user</code> are pre-selected), copy it, and paste it
              below. You'll stay on this page.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={onSubmit} className="space-y-3 px-5 py-4">
            <Button asChild variant="outline" className="w-full">
              <a href={NEW_TOKEN_URL} target="_blank" rel="noreferrer">
                <ExternalLink className="h-4 w-4" aria-hidden />
                1. Create a new token on GitHub
              </a>
            </Button>
            <label htmlFor="renew-pat" className="block space-y-1.5">
              <span className="text-label-sm text-on-surface-variant">
                2. Paste the new token
              </span>
              <Input
                id="renew-pat"
                type="password"
                autoFocus
                placeholder="ghp_…"
                value={token}
                onChange={(e) => {
                  setToken(e.currentTarget.value);
                  if (error) setError(null);
                }}
                disabled={busy}
                autoComplete="off"
                spellCheck={false}
                aria-invalid={Boolean(error)}
              />
            </label>
            {error ? (
              <div
                role="alert"
                className="border-error/30 bg-error-container text-body-sm text-on-error-container rounded-lg border px-3 py-2"
              >
                {error}
              </div>
            ) : null}
            <Button
              type="submit"
              variant="accent"
              disabled={busy || !token.trim()}
              className="w-full"
            >
              {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
              {busy ? "Validating…" : "Save token"}
            </Button>
          </form>
        </DialogContent>
      </Dialog>
    </>
  );
}
