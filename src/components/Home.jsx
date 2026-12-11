import styles from "./home.module.css";
import Nav from "./Nav";

export default function Home({ setPage, page }) {
  return (
    <div>
      <div className={styles.container}>
        <Nav page={page} setPage={setPage} />
        <div>
          <section className={styles.section}>
            <div className={styles.topText}>
              <p>SO, YOU WANT TO TRAVEL TO</p>
            </div>
            <div className={styles.space}>
              <p>SPACE</p>
            </div>
            <div className={styles.bottomText}>
              <p>
                Let’s face it; if you want to go to space, you might as well
                genuinely go to outer space and not hover kind of on the edge of
                it. Well sit back, and relax because we’ll give you a truly out
                of this world experience!
              </p>
            </div>
          </section>
          <div className={styles.explore}>
            <div className={styles.explored}>
              <p>EXPLORE</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
