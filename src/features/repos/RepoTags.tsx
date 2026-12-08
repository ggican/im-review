import { Tag } from "lucide-react";
import { useState } from "react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import {
  isSlackUrl,
  repoTagsOf,
  setRepoTags,
  setSlackChannel,
  slackChannelOf,
} from "@/lib/settings";
import { useRepoTagOverrides } from "@/lib/use-settings";

export function useRepoTags(repo: string): string[] {
  return repoTagsOf(repo, useRepoTagOverrides());
}

export function RepoTagBadges({ repo }: { repo: string }) {
  return useRepoTags(repo).map((t) => (
    <Badge key={t} variant="accent" size="md">
      {t}
    </Badge>
  ));
}

export function EditTagsButton({ repo }: { repo: string }) {
  const tags = useRepoTags(repo);
  const [open, setOpen] = useState(false);
  const [text, setText] = useState("");
  const [slack, setSlack] = useState("");
  const [error, setError] = useState<string | null>(null);

  return (
    <>
      <Button
        type="button"
        variant="ghost"
        size="icon"
        aria-label="Edit tags"
        onClick={() => {
          setText(tags.join(", "));
          setSlack(slackChannelOf(repo));
          setError(null);
          setOpen(true);
        }}
      >
        <Tag className="h-4 w-4" />
      </Button>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent side="center" className="max-w-md p-0">
          <DialogHeader>
            <DialogTitle>
              Tags & Slack for {repo.split("/")[1] ?? repo}
            </DialogTitle>
            <DialogDescription>
              Separate with commas, e.g. <code>nft, main</code>. Leave empty to
              remove all tags.
            </DialogDescription>
          </DialogHeader>
          <form
            className="space-y-3 px-5 py-4"
            onSubmit={(e) => {
              e.preventDefault();
              if (slack.trim() && !isSlackUrl(slack.trim())) {
                setError(
                  "Use a Slack link like https://tiket.slack.com/archives/C…",
                );
                return;
              }
              setRepoTags(repo, text.split(","));
              setSlackChannel(repo, slack);
              setOpen(false);
            }}
          >
            <Input
              autoFocus
              aria-label="Tags"
              value={text}
              onChange={(e) => setText(e.currentTarget.value)}
            />
            <label htmlFor="repo-slack-link" className="block space-y-1.5">
              <span className="text-label-sm text-on-surface-variant">
                Slack channel link (empty = default channel)
              </span>
              <Input
                id="repo-slack-link"
                value={slack}
                onChange={(e) => {
                  setSlack(e.currentTarget.value);
                  setError(null);
                }}
                aria-invalid={Boolean(error)}
              />
            </label>
            {error ? (
              <p role="alert" className="text-body-sm text-error">
                {error}
              </p>
            ) : null}
            <Button type="submit" variant="accent" className="w-full">
              Save
            </Button>
          </form>
        </DialogContent>
      </Dialog>
    </>
  );
}
