import { useState } from "react";
import styles from "./crew.module.css";
import Nav from "./Nav";

export default function Crew({ crew, setPage, page }) {
  const [activeIndex, setActiveIndex] = useState(0);

  if (!crew) return <p>Loading...</p>;

  const currentCrew = crew[activeIndex];
  return (
    <div>
      <div className={styles.container}>
        <Nav page={page} setPage={setPage} />
        <div className={styles.title}>
          <strong>02</strong> Meet your crew
        </div>

        <div className={styles.mainContent}>
          <section className={styles.textSection}>
            <h2 className={styles.role}>{currentCrew.role}</h2>
            <h1 className={styles.name}>{currentCrew.name}</h1>
            <p className={styles.bio}>{currentCrew.bio}</p>

            <div className={styles.dotsContainer}>
              {crew.map((member, index) => (
                <button
                  key={member.name}
                  onClick={() => setActiveIndex(index)}
                  className={`${styles.dot} ${index === activeIndex ? styles.activeDot : ""}`}
                  aria-label={`View ${member.name}`}
                ></button>
              ))}
            </div>
          </section>

          <section className={styles.imageSection}>
            <img
              src={currentCrew.images.png}
              alt={currentCrew.name}
              className={styles.crewImage}
            />
          </section>
        </div>
      </div>
    </div>
  );
}
