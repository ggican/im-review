import { beforeEach, describe, expect, it, vi } from "vitest";

const openUrl = vi.fn();
vi.mock("@tauri-apps/plugin-opener", () => ({
  openUrl: (...a: unknown[]) => openUrl(...a),
}));
const toastError = vi.fn();
vi.mock("sonner", () => ({
  toast: { error: (...a: unknown[]) => toastError(...a) },
}));

import { DEFAULT_SLACK_CHANNEL } from "@/lib/settings";

import { openSlack } from "./open-slack";

describe("openSlack", () => {
  beforeEach(() => {
    openUrl.mockReset();
    toastError.mockReset();
  });

  it("opens the repo's channel", async () => {
    openUrl.mockResolvedValue(undefined);
    await openSlack("tiket/TIX-HOTEL-NEXT-FE");
    expect(openUrl).toHaveBeenCalledWith(DEFAULT_SLACK_CHANNEL);
  });

  it("reports failures", async () => {
    openUrl.mockRejectedValue(new Error("blocked"));
    await openSlack("tiket/TIX-HOTEL-NEXT-FE");
    expect(toastError).toHaveBeenCalledWith("Error: blocked");
  });
});
