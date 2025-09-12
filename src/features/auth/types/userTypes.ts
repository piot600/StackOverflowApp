export interface CredentialsDto {
  username: string;
  password: string;
}

export interface UserDto {
  id: number;
  username: string;
  role: "admin" | "user";
}

export interface ApiResponse<T> {
  data: T;
  message: string;
}
