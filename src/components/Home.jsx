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
              <h1>
                so you want to travel <br />
                <br />
                <span className={styles.space}>space</span>
                <br />
              </h1>
            </div>
            <div></div>
            <div className={styles.bottomText}>
              <p>
                Let’s face it; if you want to go to space, you might as well
                genuinely go to outer space and not hover kind of on the edge of
                it. Well sit back, and relax because we’ll give you a truly out
                of this world experience!
              </p>
            </div>
          </section>
          <div>
            <button
              type="button"
              className={styles.explore}
              onClick={() => setPage("destination")}
            >
              EXPLORE
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
