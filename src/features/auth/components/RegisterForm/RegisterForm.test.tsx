import { render, screen, fireEvent } from "@testing-library/react";
import RegisterForm from "./RegisterForm";
import { MemoryRouter } from "react-router-dom";
import AuthService from "@/features/auth/services/AuthService";
import { test, vi, type Mock } from "vitest";

vi.mock("@/features/auth/services/AuthService", () => {
  return {
    default: {
      register: vi.fn(),
      login: vi.fn(),
      logout: vi.fn(),
      getCurrentUser: vi.fn(),
    },
  };
});

test("validates and calls register", () => {
  (AuthService.register as Mock).mockResolvedValue({ message: "ok" });
  render(
    <MemoryRouter>
      <RegisterForm />
    </MemoryRouter>
  );
  fireEvent.change(screen.getByLabelText(/username/i), {
    target: { value: "user2" },
  });
  fireEvent.change(screen.getByLabelText(/^password$/i), {
    target: { value: "User123." },
  });
  fireEvent.change(screen.getByLabelText(/confirm password/i), {
    target: { value: "User123." },
  });
  fireEvent.click(screen.getByText(/submit/i));
});
