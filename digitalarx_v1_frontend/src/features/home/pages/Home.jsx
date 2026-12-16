import styles from "./Home.module.css";

function Home() {
  return (
    <section className={styles.page}>
      <p className={styles.eyebrow}>Software consultancy</p>
      <h1>We help teams ship software that holds up.</h1>
      <p className={styles.lead}>
        digitalarx designs, builds, and improves web products for companies that
        need a clear plan and a team that can deliver it.
      </p>

      <ul className={styles.services}>
        <li>
          <h2>Product engineering</h2>
          <p>Web apps, APIs, and the day-to-day work of getting them live.</p>
        </li>
        <li>
          <h2>Technical consulting</h2>
          <p>Architecture, reviews, and a practical path when a system is stuck.</p>
        </li>
        <li>
          <h2>Team support</h2>
          <p>Engineers who join your team for a release, a rewrite, or a gap.</p>
        </li>
      </ul>
    </section>
  );
}

export default Home;
