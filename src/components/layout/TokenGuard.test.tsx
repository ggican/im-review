import { render, screen, waitFor } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("@/lib/api", () => ({
  api: { validateToken: vi.fn(), saveToken: vi.fn() },
}));

import { api } from "@/lib/api";

import { TokenGuard } from "./TokenGuard";

const mockValidate = vi.mocked(api.validateToken);

const inDays = (n: number) =>
  new Date(Date.now() + n * 86_400_000)
    .toISOString()
    .replace("T", " ")
    .replace(/\.\d+Z$/, " UTC");

describe("TokenGuard", () => {
  it("asks for a new token on 401", async () => {
    mockValidate.mockRejectedValueOnce(
      new Error("github error 401: Bad credentials"),
    );
    render(<TokenGuard />);
    expect(
      await screen.findByText("Your GitHub token has expired"),
    ).toBeInTheDocument();
  });

  it("stays quiet on network errors", async () => {
    mockValidate.mockRejectedValueOnce(new Error("http error: offline"));
    render(<TokenGuard />);
    await waitFor(() => expect(mockValidate).toHaveBeenCalled());
    expect(screen.queryByRole("dialog")).toBeNull();
  });

  it("warns when expiry is near", async () => {
    mockValidate.mockResolvedValueOnce({
      login: "a",
      name: null,
      avatar_url: "",
      expires_at: inDays(3),
    });
    render(<TokenGuard />);
    expect(await screen.findByRole("status")).toHaveTextContent(/in [23] days/);
  });

  it("is silent when expiry is far", async () => {
    mockValidate.mockResolvedValueOnce({
      login: "a",
      name: null,
      avatar_url: "",
      expires_at: inDays(20),
    });
    render(<TokenGuard />);
    await waitFor(() => expect(mockValidate).toHaveBeenCalled());
    expect(screen.queryByRole("status")).toBeNull();
  });
});
