import Nav from "./Nav";
import { useState } from "react";
import styles from "./destination.module.css";

import moonImg from "/assets/destination/image-moon.png";
import marsImg from "/assets/destination/image-mars.png";
import europaImg from "/assets/destination/image-europa.png";
import titanImg from "/assets/destination/image-titan.png";

const planetImages = {
  Moon: moonImg,
  Mars: marsImg,
  Europa: europaImg,
  Titan: titanImg,
};

export default function Destination({ destinations, setPage, page }) {
  const [activeIndex, setActiveIndex] = useState(0);

  const currentPlanet = destinations[activeIndex];

  return (
    <div>
      <div className={styles.container}>
        <Nav page={page} setPage={setPage} />
        <div className={styles.miniContainer}>
          <section className={styles.firstSection}>
            <p>
              <strong>01</strong> PICK YOUR DESTINATION
            </p>
            <div className={styles.images}>
              <img
                src={planetImages[currentPlanet.name]}
                alt={currentPlanet.name}
              />
            </div>
          </section>
          <section className={styles.secondSection}>
            <div>
              <ul className={styles.miniNav}>
                {destinations.map((planet, index) => (
                  <li>
                    <button
                      type="button"
                      key={planet.name}
                      onClick={() => setActiveIndex(index)}
                      className={index === activeIndex ? styles.activeMini : ""}
                    >
                      {planet.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
            <div className={styles.planetName}>
              <h2>{currentPlanet.name}</h2>
            </div>
            <div className={styles.description}>
              <p>{currentPlanet.description}</p>
            </div>
            <div className={styles.line}></div>
            <div className={styles.distanceContainer}>
              <div className={styles.distance}>
                <p className={styles.top}>Avg. distance</p>
                <p className={styles.bottom}>{currentPlanet.distance}</p>
              </div>
              <div className={styles.travelTime}>
                <p className={styles.top}>Est. travel time</p>
                <p className={styles.bottom}>{currentPlanet.travel}</p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
