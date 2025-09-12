import { useEffect } from "react";
import styles from "./HomePage.module.css";

function HomePage() {
  useEffect(() => {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href =
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/devicon.min.css";
    document.head.appendChild(link);

    return () => {
      document.head.removeChild(link);
    };
  }, []);

  return (
    <main className={styles.main}>
      <header className={styles.header}>
        <h1 className={styles.h1}>
          Welcome to <strong>StackOverflowApp</strong>
        </h1>
        <h2>
          A community-driven platform where developers ask questions, share
          knowledge, and grow their skills.
        </h2>
      </header>

      <div className={styles.sections}>
        <section className={styles.s1}>
          <h3>Get Started</h3>
          <ul>
            <li>Search for answers to your coding problems.</li>
            <li>Post your own questions.</li>
            <li>Help others by sharing solutions.</li>
          </ul>
          <p>Join discussions and become part of a global developer network.</p>
        </section>

        <section className={styles.s1}>
          <h3>Why StackOverflowApp?</h3>
          <ul>
            <li>Thousands of developers ready to help.</li>
            <li>Trusted answers with voting and reputation.</li>
          </ul>
          <p>
            Explore topics from JavaScript and Python to Databases, DevOps, and
            more.
          </p>
        </section>
      </div>

      <aside>
        <ul className={styles.ul}>
          <li>
            <i className="devicon-javascript-plain colored"></i>
          </li>
          <li>
            <i className="devicon-react-original colored"></i>
          </li>
          <li>
            <i className="devicon-python-plain colored"></i>
          </li>
          <li>
            <i className="devicon-css3-plain colored"></i>
          </li>
          <li>
            <i className="devicon-nodejs-plain colored"></i>
          </li>
          <li>
            <i className="devicon-angularjs-plain colored"></i>
          </li>
          <li>
            <i className="devicon-java-plain-wordmark colored"></i>
          </li>
        </ul>
      </aside>
    </main>
  );
}

export default HomePage;
