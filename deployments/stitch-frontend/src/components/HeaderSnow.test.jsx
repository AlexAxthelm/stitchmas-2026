import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { setConfigForTests } from "../config/env";
import { renderWithQueryClient } from "../test/utils";
import HeaderSnow from "./HeaderSnow";

describe("HeaderSnow", () => {
  it("lets it snow outside production, hidden from assistive tech", () => {
    renderWithQueryClient(<HeaderSnow />);

    expect(screen.getByTestId("header-snow")).toHaveAttribute(
      "aria-hidden",
      "true",
    );
  });

  it.each(["production", " PROD ", ""])("stays clear for %j", (appEnv) => {
    setConfigForTests({ appEnv });

    const { container } = renderWithQueryClient(<HeaderSnow />);

    expect(container).toBeEmptyDOMElement();
  });
});
