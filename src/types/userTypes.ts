export interface RegisterUserRequest {
  username: string;
  password: string;
}

export interface UserDto {
  id: number;
  username: string;
  role: "admin" | "user";
}
