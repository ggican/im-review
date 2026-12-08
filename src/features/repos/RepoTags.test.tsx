import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";

import {
  DEFAULT_SLACK_CHANNEL,
  repoTagsOf,
  slackChannelOf,
} from "@/lib/settings";

import { EditTagsButton, RepoTagBadges } from "./RepoTags";

describe("RepoTags", () => {
  it("shows default tag badges", () => {
    render(<RepoTagBadges repo="tiket/TIX-NFT-VENDOR-NEXT-FE" />);
    expect(screen.getByText("nft")).toBeInTheDocument();
    expect(screen.getByText("main")).toBeInTheDocument();
  });

  it("saves edited tags and a Slack channel", async () => {
    const repo = "tiket/TIX-CAR-VENDOR-FE";
    const user = userEvent.setup();
    render(<EditTagsButton repo={repo} />);
    await user.click(screen.getByRole("button", { name: "Edit tags" }));

    const tags = await screen.findByLabelText("Tags");
    expect(tags).toHaveValue("car, old");
    await user.clear(tags);
    await user.type(tags, "car, vendor");
    const slack = screen.getByLabelText(/Slack channel link/);
    expect(slack).toHaveValue(DEFAULT_SLACK_CHANNEL);
    await user.clear(slack);
    await user.type(slack, "https://tiket.slack.com/archives/CCAR");
    await user.click(screen.getByRole("button", { name: "Save" }));

    expect(repoTagsOf(repo)).toEqual(["car", "vendor"]);
    expect(slackChannelOf(repo)).toBe("https://tiket.slack.com/archives/CCAR");
  });

  it("rejects a non-Slack link and keeps the dialog open", async () => {
    const repo = "tiket/TIX-TRAIN-DASHBOARD-FE";
    const user = userEvent.setup();
    render(<EditTagsButton repo={repo} />);
    await user.click(screen.getByRole("button", { name: "Edit tags" }));
    const slack = await screen.findByLabelText(/Slack channel link/);
    await user.clear(slack);
    await user.type(slack, "https://example.com/x");
    await user.click(screen.getByRole("button", { name: "Save" }));
    expect(await screen.findByRole("alert")).toHaveTextContent(/Slack link/);
    expect(slackChannelOf(repo)).toBe(DEFAULT_SLACK_CHANNEL);
  });
});
