import { describe, it, expect, vi, type Mock } from "vitest";
import AuthService from "./AuthService";
import { api } from "@/services/apiService";

vi.mock("@/services/apiService", () => ({
  api: {
    post: vi.fn(),
    get: vi.fn(),
  },
}));

//register unit tests
describe("AuthService.register", () => {
  it("should call POST /api/register and return user data (201)", async () => {
    const fakeUser = { id: 1, username: "testuser", role: "user" };
    (api.post as Mock).mockResolvedValueOnce({ data: fakeUser });

    const result = await AuthService.register("testuser", "Password123!");

    expect(api.post).toHaveBeenCalledWith("/register", {
      username: "testuser",
      password: "Password123!",
    });
    expect(result).toEqual(fakeUser);
  });

  it("should throw an error if API call fails", async () => {
    (api.post as Mock).mockRejectedValueOnce({
      isAxiosError: true,
      response: { data: { message: "Registration failed" } },
    });

    await expect(
      AuthService.register("testuser", "Password123!")
    ).rejects.toThrow("Registration failed");
  });
});

//login unit tests
describe("login", () => {
  it("should call POST /auth/login and return user data", async () => {
    const fakeUser = { id: 1, username: "testuser", role: "user" };
    (api.post as Mock).mockResolvedValueOnce({ data: { data: fakeUser } });

    const result = await AuthService.login("testuser", "Password123!");

    expect(api.post).toHaveBeenCalledWith("/auth/login", {
      username: "testuser",
      password: "Password123!",
    });
    expect(result.data).toEqual(fakeUser);
  });

  it("should throw an error if login fails", async () => {
    (api.post as Mock).mockRejectedValueOnce({
      isAxiosError: true,
      response: { data: { message: "Login failed" } },
    });

    await expect(AuthService.login("testuser", "Password123!")).rejects.toThrow(
      "Login failed"
    );
  });
});

//logout unit tests
describe("logout", () => {
  it("should call POST /auth/logout", async () => {
    (api.post as Mock).mockResolvedValueOnce({});

    await AuthService.logout();

    expect(api.post).toHaveBeenCalledWith("/auth/logout");
  });

  it("should throw an error if logout fails", async () => {
    (api.post as Mock).mockRejectedValueOnce({
      isAxiosError: true,
      response: { data: { message: "Logout failed" } },
    });

    await expect(AuthService.logout()).rejects.toThrow("Logout failed");
  });
});

//get current user unit tests
describe("getCurrentUser", () => {
  it("should return user data if API succeeds", async () => {
    const fakeUser = { id: 1, username: "testuser", role: "user" };
    (api.get as Mock).mockResolvedValueOnce({ data: fakeUser });

    const result = await AuthService.getCurrentUser();

    expect(api.get).toHaveBeenCalledWith("/auth");
    expect(result).toEqual(fakeUser);
  });

  it("should return null if API fails", async () => {
    (api.get as Mock).mockRejectedValueOnce(new Error("Network error"));

    const result = await AuthService.getCurrentUser();

    expect(result).toBeNull();
  });
});
