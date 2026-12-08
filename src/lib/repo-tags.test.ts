import { describe, expect, it } from "vitest";

import { repoTagsOf, setRepoTags } from "./settings";

describe("repo tags", () => {
  it("falls back to defaults, then edits win and are normalized", () => {
    const repo = "tiket/TIX-NFT-ADMIN-NEXT-FE";
    expect(repoTagsOf(repo)).toEqual(["nft", "main"]);
    setRepoTags(repo, [" NFT ", "nft", "", "Admin"]);
    expect(repoTagsOf(repo)).toEqual(["nft", "admin"]);
    setRepoTags(repo, []);
    expect(repoTagsOf(repo)).toEqual([]);
    expect(repoTagsOf("someone/else")).toEqual([]);
  });
});

import {
  DEFAULT_SLACK_CHANNEL,
  isSlackUrl,
  setSlackChannel,
  slackChannelOf,
} from "./settings";

describe("slack channels", () => {
  it("defaults, overrides, and rejects non-slack urls", () => {
    const repo = "tiket/TIX-CAR-DASHBOARD-FE";
    expect(slackChannelOf(repo)).toBe(DEFAULT_SLACK_CHANNEL);
    setSlackChannel(repo, "https://tiket.slack.com/archives/CCAR");
    expect(slackChannelOf(repo)).toBe("https://tiket.slack.com/archives/CCAR");
    setSlackChannel(repo, "");
    expect(slackChannelOf(repo)).toBe(DEFAULT_SLACK_CHANNEL);
    expect(isSlackUrl(DEFAULT_SLACK_CHANNEL)).toBe(true);
    expect(isSlackUrl("https://evil.example.com/archives/C1")).toBe(false);
    expect(isSlackUrl("javascript:alert(1)")).toBe(false);
  });
});
