import { describe, it, expect, vi } from "vitest";
import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useAuth0 } from "@auth0/auth0-react";
import { setConfigForTests } from "../config/env";
import { auth0TestDefaults, renderWithQueryClient } from "../test/utils";
import LoginPage from "./LoginPage";

describe("LoginPage", () => {
  it("renders app name and description", () => {
    renderWithQueryClient(<LoginPage />);

    expect(screen.getByText("Stitch")).toBeInTheDocument();
    expect(
      screen.getByText("oil-and-gas asset data platform"),
    ).toBeInTheDocument();
  });

  it("wishes a merry Stitchmas outside production", () => {
    renderWithQueryClient(<LoginPage />);

    expect(
      screen.getByText("Merry Stitchmas and happy holidays"),
    ).toBeInTheDocument();
  });

  it.each(["production", " PROD ", ""])(
    "keeps the greeting out of %j",
    (appEnv) => {
      setConfigForTests({ appEnv });
      renderWithQueryClient(<LoginPage />);

      expect(
        screen.queryByText("Merry Stitchmas and happy holidays"),
      ).not.toBeInTheDocument();
    },
  );

  it("links to the user guide", () => {
    renderWithQueryClient(<LoginPage />);

    expect(
      screen.getByRole("link", { name: /read the user guide/i }),
    ).toHaveAttribute("href", "/guide.html");
  });

  it("calls loginWithRedirect on button click", async () => {
    const loginWithRedirect = vi.fn();
    vi.mocked(useAuth0).mockReturnValue({
      ...auth0TestDefaults,
      loginWithRedirect,
    });

    const user = userEvent.setup();
    renderWithQueryClient(<LoginPage />);
    await user.click(
      screen.getByRole("button", { name: /log in to continue/i }),
    );

    expect(loginWithRedirect).toHaveBeenCalled();
  });
});
