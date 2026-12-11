import { useState } from "react";
import styles from "./technology.module.css";
import Nav from "./Nav";

export default function Technology({ technology, setPage, page }) {
  const [activeIndex, setActiveIndex] = useState(0);

  if (!technology) return <p>Loading...</p>;

  const currentTech = technology[activeIndex];

  return (
    <div>
      <div className={styles.container}>
        <Nav page={page} setPage={setPage} />
        <div className={styles.title}>
          <strong>03</strong> Space launch 101
        </div>

        <div className={styles.mainContent}>
          <section className={styles.textSection}>
            <div className={styles.numbers}>
              {technology.map((tech, index) => (
                <button
                  key={tech.name}
                  onClick={() => setActiveIndex(index)}
                  className={`${styles.numButton} ${index === activeIndex ? styles.activeNum : ""}`}
                >
                  {index}
                </button>
              ))}
            </div>

            <div className={styles.textInfo}>
              <h2 className={styles.terminology}>The terminology...</h2>
              <h1 className={styles.name}>{currentTech.name}</h1>
              <p className={styles.description}>{currentTech.description}</p>
            </div>
          </section>

          <section className={styles.imageSection}>
            <picture>
              <source
                media="(max-width: 1024px)"
                srcSet={currentTech.images.landscape}
              />
              <img
                src={currentTech.images.portrait}
                alt={currentTech.name}
                className={styles.techImage}
              />
            </picture>
          </section>
        </div>
      </div>
    </div>
  );
}
