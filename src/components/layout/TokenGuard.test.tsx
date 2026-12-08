import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";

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

  describe("renewing the token", () => {
    const user = userEvent.setup();
    const expiredThenOk = () => {
      mockValidate.mockRejectedValueOnce(new Error("github error 401: bad"));
      return vi.spyOn(window.location, "reload").mockImplementation(() => {});
    };
    afterEach(() => vi.restoreAllMocks());

    it("saves a valid new token and reloads", async () => {
      const reload = expiredThenOk();
      mockValidate.mockResolvedValueOnce({
        login: "a",
        name: null,
        avatar_url: "",
      });
      render(<TokenGuard />);
      await user.type(
        await screen.findByLabelText(/Paste the new token/),
        " ghp_new ",
      );
      await user.click(screen.getByRole("button", { name: "Save token" }));
      await waitFor(() => expect(reload).toHaveBeenCalled());
      expect(api.saveToken).toHaveBeenCalledWith("ghp_new");
    });

    it("explains a rejected token", async () => {
      expiredThenOk();
      mockValidate.mockRejectedValueOnce(new Error("github error 401: bad"));
      render(<TokenGuard />);
      await user.type(
        await screen.findByLabelText(/Paste the new token/),
        "nope",
      );
      await user.click(screen.getByRole("button", { name: "Save token" }));
      expect(await screen.findByRole("alert")).toHaveTextContent(
        /GitHub rejected this token/,
      );
    });

    it("shows other errors as-is", async () => {
      expiredThenOk();
      mockValidate.mockRejectedValueOnce(new Error("http error: offline"));
      render(<TokenGuard />);
      await user.type(await screen.findByLabelText(/Paste the new token/), "x");
      await user.click(screen.getByRole("button", { name: "Save token" }));
      expect(await screen.findByRole("alert")).toHaveTextContent(/offline/);
    });
  });

  it("opens the dialog from the banner and says 'today' on the last day", async () => {
    mockValidate.mockResolvedValueOnce({
      login: "a",
      name: null,
      avatar_url: "",
      expires_at: inDays(-0.2),
    });
    render(<TokenGuard />);
    expect(await screen.findByRole("status")).toHaveTextContent(
      /expires today/,
    );
    await userEvent.click(
      screen.getByRole("button", { name: "Paste it here" }),
    );
    expect(
      await screen.findByText("Your GitHub token has expired"),
    ).toBeInTheDocument();
  });

  it("titles the dialog 'Update' while the token is still valid", async () => {
    mockValidate.mockResolvedValueOnce({
      login: "a",
      name: null,
      avatar_url: "",
      expires_at: inDays(2),
    });
    render(<TokenGuard />);
    await userEvent.click(
      await screen.findByRole("button", { name: "Paste it here" }),
    );
    expect(
      await screen.findByText("Update your GitHub token"),
    ).toBeInTheDocument();
  });
});
