import { act, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";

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

describe("GoogleGuard reconnect", () => {
  const expire = async () => {
    invoke.mockImplementationOnce(async () => {
      throw new Error('google error 400: {"error":"invalid_grant"}');
    });
    await act(async () => {
      await api.googleCalendarEvents().catch(() => {});
    });
  };
  afterEach(() => vi.restoreAllMocks());

  it("reconnects and reloads", async () => {
    const reload = vi
      .spyOn(window.location, "reload")
      .mockImplementation(() => {});
    vi.spyOn(api, "connectGoogle").mockResolvedValue({
      email: "me@x.com",
      name: "Me",
      access_token: "a",
      refresh_token: "r",
      expiry: 1,
    });
    render(<GoogleGuard />);
    await expire();
    await userEvent.click(
      await screen.findByRole("button", { name: "Reconnect Google" }),
    );
    await waitFor(() => expect(reload).toHaveBeenCalled());
  });

  it("shows failures but stays quiet when the user cancels sign-in", async () => {
    const connect = vi.spyOn(api, "connectGoogle");
    render(<GoogleGuard />);
    await expire();
    connect.mockRejectedValueOnce(new Error("Google sign-in cancelled"));
    await userEvent.click(
      await screen.findByRole("button", { name: "Reconnect Google" }),
    );
    await waitFor(() => expect(connect).toHaveBeenCalledTimes(1));
    expect(screen.queryByRole("alert")).toBeNull();

    connect.mockRejectedValueOnce(new Error("Google is not configured"));
    await userEvent.click(
      await screen.findByRole("button", { name: "Reconnect Google" }),
    );
    expect(await screen.findByRole("alert")).toHaveTextContent(
      /not configured/,
    );
  });

  it("can cancel a pending sign-in", async () => {
    vi.spyOn(api, "connectGoogle").mockReturnValue(new Promise(() => {}));
    const cancel = vi.spyOn(api, "cancelGoogleConnect").mockResolvedValue();
    render(<GoogleGuard />);
    await expire();
    await userEvent.click(
      await screen.findByRole("button", { name: "Reconnect Google" }),
    );
    await userEvent.click(
      await screen.findByRole("button", { name: "Cancel" }),
    );
    expect(cancel).toHaveBeenCalled();
  });
});
