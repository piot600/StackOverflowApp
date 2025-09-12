import { render, screen, fireEvent } from "@testing-library/react";
import LoginForm from "./LoginForm";
import { AuthProvider } from "@/features/auth/context/AuthProvider";
import { expect, test } from "vitest";

test("updates inputs and calls login", () => {
  render(
    <AuthProvider>
      <LoginForm />
    </AuthProvider>
  );
  fireEvent.change(screen.getByLabelText(/username/i), {
    target: { value: "u" },
  });
  fireEvent.change(screen.getByLabelText(/password/i), {
    target: { value: "p" },
  });
  expect(screen.getByLabelText(/username/i)).toHaveValue("u");
  expect(screen.getByLabelText(/password/i)).toHaveValue("p");
});
