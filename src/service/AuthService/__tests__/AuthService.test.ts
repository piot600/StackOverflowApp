import { describe, it, expect, vi, type Mock } from "vitest";
import AuthService from "../AuthService";
import { api } from "../../apiService";

vi.mock("../../apiService", () => ({
  api: {
    post: vi.fn(),
  },
}));

describe("AuthService.register", () => {
  it("should call POST /api/register and return user data (201)", async () => {
    const fakeUser = { id: 1, username: "testuser", role: "user" };
    (api.post as Mock).mockResolvedValueOnce({ data: fakeUser });

    const result = await AuthService.register("testuser", "Password123!");

    expect(api.post).toHaveBeenCalledWith("/api/register", {
      username: "testuser",
      password: "Password123!",
    });
    expect(result).toEqual(fakeUser);
  });

  it("should throw validation error if API returns 422", async () => {
    const errorResponse = {
      response: {
        status: 422,
        data: {
          statusCode: 422,
          message: "Validation failed!",
          errors: [
            {
              field: "password",
              failures: [
                "Password must contain at least one lowercase letter, one uppercase letter, one number and one symbol!",
              ],
              recievedValue: "string",
            },
          ],
        },
      },
    };

    (api.post as Mock).mockRejectedValueOnce(errorResponse);

    await expect(AuthService.register("testuser", "string")).rejects.toEqual(
      errorResponse
    );
  });
});
