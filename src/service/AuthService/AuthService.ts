import { api } from "../apiService";

class AuthService {
  static async register(username: string, password: string) {
    const response = await api.post("/api/register", {
      username,
      password,
    });
    return response.data;
  }
}

export default AuthService;
