import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ThemeToggle, THEME_KEY, themeScript } from "@/components/ThemeToggle";

describe("ThemeToggle", () => {
  beforeEach(() => {
    document.documentElement.classList.remove("dark");
    localStorage.clear();
  });

  it("switches to dark, saves the choice and updates its label", async () => {
    render(<ThemeToggle />);
    const button = screen.getByRole("button", { name: "Switch to dark theme" });

    await userEvent.click(button);

    expect(document.documentElement).toHaveClass("dark");
    expect(localStorage.getItem(THEME_KEY)).toBe("dark");
    expect(button).toHaveAccessibleName("Switch to light theme");
  });

  it("switches back to light", async () => {
    document.documentElement.classList.add("dark");
    render(<ThemeToggle />);

    await userEvent.click(screen.getByRole("button", { name: "Switch to light theme" }));

    expect(document.documentElement).not.toHaveClass("dark");
    expect(localStorage.getItem(THEME_KEY)).toBe("light");
  });
});

describe("themeScript", () => {
  beforeEach(() => document.documentElement.classList.remove("dark"));

  it("applies a saved dark preference before paint", () => {
    localStorage.setItem(THEME_KEY, "dark");
    new Function(themeScript)();
    expect(document.documentElement).toHaveClass("dark");
  });

  it("falls back to the system setting when nothing is saved", () => {
    localStorage.clear();
    window.matchMedia = jest.fn().mockReturnValue({ matches: true }) as never;
    new Function(themeScript)();
    expect(document.documentElement).toHaveClass("dark");
  });
});
