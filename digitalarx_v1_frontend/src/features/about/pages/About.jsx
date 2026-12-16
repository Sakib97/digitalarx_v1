import { useQuery } from "@tanstack/react-query";
import { aboutOfficesQueryOptions } from "../../../config/api";
import styles from "./About.module.css";

function About() {
  const {
    data: offices = [],
    isPending,
    isError,
    error,
  } = useQuery(aboutOfficesQueryOptions);

  return (
    <section className={styles.page}>
      <p className={styles.eyebrow}>About</p>
      <h1>A small consultancy for software that has to work.</h1>
      <p className={styles.lead}>
        digitalarx is a software consultancy. We work with product teams that
        need help building, fixing, or finishing software without adding a
        large internal department.
      </p>

      <div className={styles.block}>
        <h2>How we work</h2>
        <p>
          We start with the problem, agree on a scope, and stay close to the
          people who will use the result. Most engagements are a mix of
          building and advising, so the work stays understandable after we
          leave.
        </p>
      </div>

      <div className={styles.block}>
        <h2>What we take on</h2>
        <p>
          New products, existing codebases, and short technical reviews. We
          prefer work where the outcome is a working system, not a slide deck.
        </p>
      </div>

      <div className={styles.block}>
        <h2>Offices</h2>
        {isPending && <p>Loading offices...</p>}
        {isError && <p>Unable to load offices: {error.message}</p>}
        {!isPending && !isError && offices.length === 0 && (
          <p>No offices found.</p>
        )}
        {!isPending && !isError && offices.length > 0 && (
          <div className={styles.offices}>
            {offices.map((office, index) => (
              <div key={office.id}>
                <h3>Office {index + 1}</h3>
                {office.address && <p>{office.address}</p>}
                {office.phone != null && (
                  <p>
                    <a href={`tel:${office.phone}`}>{office.phone}</a>
                  </p>
                )}
                {office.email && (
                  <p>
                    <a href={`mailto:${office.email}`}>{office.email}</a>
                  </p>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default About;
