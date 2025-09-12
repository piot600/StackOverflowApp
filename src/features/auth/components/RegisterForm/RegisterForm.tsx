import { useState } from "react";
import AuthService from "../../services/AuthService";
import { registerFromValidation } from "../../validation/validation";
import { useNavigate } from "react-router-dom";
import type { CredentialsDto } from "../../types/userTypes";
import styles from "./RegisterFrom.module.css";

function RegisterForm() {
  const [form, setForm] = useState<CredentialsDto>({
    username: "",
    password: "",
  });
  const [passwordConfirm, setPasswordConfirm] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  async function handleSumbit(e: React.FormEvent) {
    e.preventDefault();

    const validationError = registerFromValidation(
      form.username,
      form.password,
      passwordConfirm
    );
    if (validationError) {
      setError(validationError);
      return;
    }

    try {
      const response = await AuthService.register(form.username, form.password);
      console.log("Registered", response);
      navigate("/login", { state: { message: response.message } });
    } catch (err) {
      setError((err as Error).message);
    }
  }

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  return (
    <form className={styles.form} onSubmit={handleSumbit}>
      <label className={styles.label} htmlFor="username">
        Username
      </label>
      <input
        id="username"
        className={styles.input}
        name="username"
        type="text"
        onChange={(e) => handleChange(e)}
      />

      <label className={styles.label} htmlFor="password">
        Password
      </label>
      <input
        id="password"
        className={styles.input}
        name="password"
        type="password"
        onChange={(e) => handleChange(e)}
      />

      <label className={styles.label} htmlFor="passwordConfirm">
        Confirm Password
      </label>
      <input
        id="passwordConfirm"
        className={styles.input}
        type="password"
        onChange={(e) => setPasswordConfirm(e.target.value)}
      />

      <button className={styles.button} type="submit">
        submit
      </button>

      {error && <p className={styles.error}>{error}</p>}
    </form>
  );
}

export default RegisterForm;
