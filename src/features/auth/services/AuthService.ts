import { api } from "@/services/apiService";
import type { ApiResponse, UserDto } from "../types/userTypes";
import axios from "axios";

class AuthService {
  static async register(
    username: string,
    password: string
  ): Promise<ApiResponse<UserDto>> {
    try {
      const response = await api.post<ApiResponse<UserDto>>("/register", {
        username,
        password,
      });
      return response.data;
    } catch (err) {
      if (axios.isAxiosError(err)) {
        throw new Error(err.response?.data.message);
      }
      throw err;
    }
  }

  static async login(
    username: string,
    password: string
  ): Promise<ApiResponse<UserDto>> {
    try {
      const response = await api.post<ApiResponse<UserDto>>("/auth/login", {
        username,
        password,
      });
      return response.data;
    } catch (err) {
      if (axios.isAxiosError(err)) {
        throw new Error(err.response?.data.message);
      }
      throw err;
    }
  }

  static async logout(): Promise<void> {
    try {
      await api.post("/auth/logout");
      console.log("logout");
    } catch (err) {
      if (axios.isAxiosError(err)) {
        throw new Error(err.response?.data.message);
      }
      throw err;
    }
  }

  static async getCurrentUser(): Promise<UserDto | null> {
    try {
      const response = await api.get<UserDto>("/auth");
      return response.data;
    } catch {
      return null;
    }
  }
}

export default AuthService;
