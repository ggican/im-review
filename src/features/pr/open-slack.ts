import { openUrl } from "@tauri-apps/plugin-opener";
import { toast } from "sonner";

import { slackChannelOf } from "@/lib/settings";

export async function openSlack(repo: string): Promise<void> {
  try {
    await openUrl(slackChannelOf(repo));
  } catch (err) {
    toast.error(String(err));
  }
}
