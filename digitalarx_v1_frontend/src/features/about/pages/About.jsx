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
              <article key={office.id} className={styles.card}>
                <h3 className={styles.cardTitle}>Office {index + 1}</h3>
                <dl className={styles.details}>
                  {office.address && (
                    <div className={styles.detail}>
                      <dt>Address</dt>
                      <dd>{office.address}</dd>
                    </div>
                  )}
                  {office.phone != null && (
                    <div className={styles.detail}>
                      <dt>Phone</dt>
                      <dd>
                        <a href={`tel:${office.phone}`}>{office.phone}</a>
                      </dd>
                    </div>
                  )}
                  {office.email && (
                    <div className={styles.detail}>
                      <dt>Email</dt>
                      <dd>
                        <a href={`mailto:${office.email}`}>{office.email}</a>
                      </dd>
                    </div>
                  )}
                  {office.web_page && (
                    <div className={styles.detail}>
                      <dt>Website</dt>
                      <dd>
                        <a
                          href={
                            /^https?:\/\//i.test(office.web_page)
                              ? office.web_page
                              : `https://${office.web_page}`
                          }
                          target="_blank"
                          rel="noreferrer"
                        >
                          {office.web_page}
                        </a>
                      </dd>
                    </div>
                  )}
                </dl>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default About;
