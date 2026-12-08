import { Loader2 } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { api, onGoogleExpired } from "@/lib/api";
import { saveGooglePublic } from "@/lib/settings";

/** Asks the user to sign in to Google again once Gmail/Calendar calls report an expired session. */
export function GoogleGuard() {
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => onGoogleExpired(() => setOpen(true)), []);

  async function reconnect() {
    setBusy(true);
    setError(null);
    try {
      const account = await api.connectGoogle();
      saveGooglePublic({ email: account.email, name: account.name });
      toast.success("Google reconnected");
      // ponytail: full reload refetches Gmail/Calendar everywhere; targeted refetch if it hurts.
      window.location.reload();
    } catch (err) {
      const message = String(err);
      if (!/sign-in cancelled/i.test(message)) setError(message);
      setBusy(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={(v) => !busy && setOpen(v)}>
      <DialogContent
        side="center"
        className="max-w-md p-0"
        onInteractOutside={(e) => e.preventDefault()}
      >
        <DialogHeader>
          <DialogTitle>Google session expired</DialogTitle>
          <DialogDescription>
            Gmail and Calendar need you to sign in to Google again. Your browser
            opens for a quick approval, then you come back here.
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-3 px-5 py-4">
          {error ? (
            <div
              role="alert"
              className="border-error/30 bg-error-container text-body-sm text-on-error-container rounded-lg border px-3 py-2"
            >
              {error}
            </div>
          ) : null}
          <Button
            type="button"
            variant="accent"
            className="w-full"
            disabled={busy}
            onClick={() => void reconnect()}
          >
            {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
            {busy ? "Waiting for Google…" : "Reconnect Google"}
          </Button>
          {busy ? (
            <Button
              type="button"
              variant="ghost"
              className="w-full"
              onClick={() => void api.cancelGoogleConnect().catch(() => {})}
            >
              Cancel
            </Button>
          ) : null}
        </div>
      </DialogContent>
    </Dialog>
  );
}
