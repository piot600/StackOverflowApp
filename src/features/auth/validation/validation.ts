export const regex =
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[^A-Za-z0-9]).{6,}$/;

export function passwordValidation(password: string): boolean {
  return regex.test(password);
}

export function usernameValidation(username: string): boolean {
  return username.length > 4;
}

export function registerFromValidation(
  username: string,
  password: string,
  passwordConfirm: string
): string | null {
  if (!username || !password) {
    return "Username and password are required!";
  }

  if (!usernameValidation(username)) {
    return "Username must contain at least 5 characters!";
  }

  if (!passwordValidation(password)) {
    return "Password must contain at least one lowercase letter, one uppercase letter, one number and one symbol!";
  }

  if (password !== passwordConfirm) {
    return "Passwords are differend!";
  }

  return null;
}
