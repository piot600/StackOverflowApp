import { Link } from "react-router-dom";
import RegisterForm from "../components/RegisterForm/RegisterForm";
import styles from "./Register.module.css";

function Register() {
  return (
    <div className={styles.register}>
      <h1 className={styles.h1}>Register</h1>
      <RegisterForm />
      <p>
        Have already account ?
        <Link to="/login" className={styles.link}>
          Login
        </Link>
      </p>
    </div>
  );
}

export default Register;
