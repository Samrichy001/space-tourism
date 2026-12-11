import { useState } from "react";
import logo from "/assets/shared/logo.svg";
import hamburger from "/assets/shared/icon-hamburger.svg";
import close from "/assets/shared/icon-close.svg";
import styles from "./nav.module.css";

export default function Nav({ setPage, page }) {
  const [isOpen, setIsOpen] = useState(false);
  function handleClick() {
    setIsOpen(!isOpen);
  }

  return (
    <div>
      {isOpen && (
        <div className={styles.overlay} onClick={() => setIsOpen(false)}></div>
      )}
      <div className={styles.navbar}>
        <img src={logo} alt="Logo" />
        <div className={styles.line}></div>
        <button
          className={styles.image}
          onClick={handleClick}
          aria-label="Menu"
          aria-expanded={isOpen}
        >
          <img src={isOpen ? close : hamburger} alt="Toggle navigation" />
        </button>
        <div className={`${styles.navMenu} ${isOpen ? styles.active : ""}`}>
          <ul>
            <li>
              <button
                type="button"
                className={`${styles.listed} ${page === "home" ? styles.activeNav : ""}`}
                onClick={() => setPage("home")}
              >
                <strong className={styles.numbers}>00</strong> Home
              </button>
            </li>
            <li>
              <button
                type="button"
                className={`${styles.listed} ${page === "destination" ? styles.activeNav : ""}`}
                onClick={() => setPage("destination")}
              >
                <strong className={styles.numbers}>01</strong> Destination
              </button>
            </li>
            <li>
              <button
                type="button"
                className={`${styles.listed} ${page === "crew" ? styles.activeNav : ""}`}
                onClick={() => setPage("crew")}
              >
                <strong className={styles.numbers}>02</strong> Crew
              </button>
            </li>
            <li>
              <button
                type="button"
                className={`${styles.listed} ${page === "technology" ? styles.activeNav : ""}`}
                onClick={() => setPage("technology")}
              >
                <strong className={styles.numbers}>03</strong> Technology
              </button>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
