// Bonus: Eget test som kollar om antal favoriter nollställs och att favoritmarkering försvinner från prylkortet
import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "./App.tsx";

describe("Bonus – nollställ favoriter", () => {
  it("kan nollställa alla favoriter", async () => {
    const user = userEvent.setup();

    render(<App />);
    // Börja på noll
    expect(screen.getByText("Favoriter: 0")).toBeInTheDocument();
    // Lägg till favoriter
    await user.click(screen.getByRole("button", { name: "Favorit: Borrmaskin" }));
    await user.click(screen.getByRole("button", { name: "Favorit: Stege" }));
    expect(screen.getByText("Favoriter: 2")).toBeInTheDocument();
    // Nollställ
    await user.click(screen.getByRole("button", { name: "Nollställ Favoriter" }));
    // Kolla att favoriter = 0, favoritknapparna är avaktiverade
    expect(screen.getByText("Favoriter: 0")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Favorit: Borrmaskin" })).toHaveAttribute("aria-pressed", "false");
    expect(screen.getByRole("button", { name: "Favorit: Stege" })).toHaveAttribute("aria-pressed", "false");
  });
});