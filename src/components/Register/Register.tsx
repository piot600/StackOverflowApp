import { useState } from "react";
import AuthService from "../../service/AuthService/AuthService";
import { passwordValidation } from "../../utils/passwordValidation/passwordValidation";

function Register() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [passwordConfirm, setPasswordConfirm] = useState("");
  const [error, setError] = useState("");

  function handleSumbit(e: React.FormEvent) {
    e.preventDefault();
    if (!passwordValidation(password)) {
      setError(
        "Password must contain at least one lowercase letter, one uppercase letter, one number and one symbol!"
      );
      return;
    }

    if (password !== passwordConfirm) {
      setError("Passwords are differend!");
      return;
    }

    try {
      const user = AuthService.register(username, password);
      console.log("Registered", user);
    } catch (err) {
      console.log("Error", err);
    }
  }

  return (
    <>
      <p>Register</p>
      <form onSubmit={handleSumbit}>
        <label htmlFor="username">Username</label>
        <input
          id="username"
          type="text"
          onChange={(e) => setUsername(e.target.value)}
        />
        <label htmlFor="password">Password</label>
        <input
          id="password"
          type="password"
          onChange={(e) => setPassword(e.target.value)}
        />
        <label htmlFor="passwordConfirm">Confirm Password</label>
        <input
          id="passwordConfirm"
          type="password"
          onChange={(e) => setPasswordConfirm(e.target.value)}
        />
        <button type="submit">submit</button>
      </form>
      {error && <p>{error}</p>}
    </>
  );
}

export default Register;
