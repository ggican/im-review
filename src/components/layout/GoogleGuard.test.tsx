import { act, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

const invoke = vi.fn();
vi.mock("@tauri-apps/api/core", () => ({
  invoke: (...a: unknown[]) => invoke(...a),
}));

import { api } from "@/lib/api";
import { isGoogleExpired } from "@/lib/google-errors";

import { GoogleGuard } from "./GoogleGuard";

describe("isGoogleExpired", () => {
  it("matches expired/revoked sessions only", () => {
    expect(
      isGoogleExpired(
        'google error 400: {"error":"invalid_grant","error_description":"Token has been expired or revoked."}',
      ),
    ).toBe(true);
    expect(
      isGoogleExpired(new Error("google error 401: UNAUTHENTICATED")),
    ).toBe(true);
    expect(isGoogleExpired("google error 403: insufficient scope")).toBe(false);
    expect(isGoogleExpired("http error: offline")).toBe(false);
  });
});

describe("GoogleGuard", () => {
  it("opens only when a Google call reports an expired session", async () => {
    render(<GoogleGuard />);
    expect(screen.queryByRole("dialog")).toBeNull();

    invoke.mockImplementationOnce(async () => {
      throw new Error("google error 403: insufficient scope");
    });
    await act(async () => {
      await api.googleCalendarEvents().catch(() => {});
    });
    expect(screen.queryByRole("dialog")).toBeNull();

    invoke.mockImplementationOnce(async () => {
      throw new Error('google error 400: {"error":"invalid_grant"}');
    });
    await act(async () => {
      await api.googleCalendarEvents().catch(() => {});
    });
    expect(
      await screen.findByText("Google session expired"),
    ).toBeInTheDocument();
  });
});
