import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi, type Mock } from "vitest";
import Register from "../Register";
import AuthService from "../../../service/AuthService/AuthService";

vi.mock("../../../service/AuthService/AuthService", () => ({
  default: {
    register: vi.fn(),
  },
}));

describe("Register component", () => {
  it("shows error when password is too weak", async () => {
    render(<Register />);

    fireEvent.change(screen.getByLabelText(/Username/i), {
      target: { value: "testuser" },
    });
    fireEvent.change(screen.getByLabelText(/^Password$/i), {
      target: { value: "weakpass" },
    });
    fireEvent.change(screen.getByLabelText(/Confirm Password/i), {
      target: { value: "weakpass" },
    });

    fireEvent.click(screen.getByRole("button", { name: /submit/i }));

    expect(
      screen.getByText(/Password must contain at least/i)
    ).toBeInTheDocument();
  });

  it("shows error when passwords do not match", async () => {
    render(<Register />);
    const user = userEvent.setup();

    await user.type(screen.getByLabelText(/Username/i), "testuser");
    await user.type(screen.getByLabelText(/^Password$/i), "Strong1!");
    await user.type(screen.getByLabelText(/Confirm Password/i), "Wrong1!");

    await user.click(screen.getByRole("button", { name: /submit/i }));

    expect(screen.getByText(/Passwords are differend!/i)).toBeInTheDocument();
  });

  it("calls AuthService.register on valid data", async () => {
    (AuthService.register as Mock).mockResolvedValueOnce({
      id: 1,
      username: "testuser",
      role: "user",
    });

    render(<Register />);
    const user = userEvent.setup();

    await user.type(screen.getByLabelText(/Username/i), "testuser");
    await user.type(screen.getByLabelText(/^Password$/i), "Strong1!");
    await user.type(screen.getByLabelText(/Confirm Password/i), "Strong1!");
    await user.click(screen.getByRole("button", { name: /submit/i }));

    expect(AuthService.register).toHaveBeenCalledWith("testuser", "Strong1!");
  });
});
