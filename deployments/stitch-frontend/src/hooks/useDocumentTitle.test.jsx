import { describe, expect, it } from "vitest";
import { setConfigForTests } from "../config/env";
import { renderWithQueryClient } from "../test/utils";
import { useDocumentTitle } from "./useDocumentTitle";

function TitledPage({ title }) {
  useDocumentTitle(title);
  return null;
}

describe("useDocumentTitle", () => {
  it("adds a tree to the app name outside production", () => {
    renderWithQueryClient(<TitledPage title="Resources" />);

    expect(document.title).toBe("Resources - Stitch 🎄");
  });

  it("keeps the plain app name in production", () => {
    setConfigForTests({ appEnv: "production" });

    renderWithQueryClient(<TitledPage title="Resources" />);

    expect(document.title).toBe("Resources - Stitch");
  });

  it("uses the app name alone when no page title is given", () => {
    setConfigForTests({ appEnv: "production" });

    renderWithQueryClient(<TitledPage />);

    expect(document.title).toBe("Stitch");
  });
});
