import Heading from "@theme/Heading";
import styles from "./styles.module.css";

function SpeedIcon() {
  return (
    <svg className={styles.icon} viewBox="0 0 28 28" fill="none" aria-hidden="true">
      <rect x="3" y="6" width="22" height="3" rx="1.5" fill="currentColor" />
      <rect
        x="3"
        y="12.5"
        width="12"
        height="3"
        rx="1.5"
        fill="currentColor"
        opacity="0.45"
      />
      <rect
        x="18"
        y="12.5"
        width="7"
        height="3"
        rx="1.5"
        fill="currentColor"
        opacity="0.45"
      />
      <rect
        x="3"
        y="19"
        width="18"
        height="3"
        rx="1.5"
        fill="currentColor"
        opacity="0.7"
      />
    </svg>
  );
}

function FlexibleIcon() {
  return (
    <svg className={styles.icon} viewBox="0 0 28 28" fill="none" aria-hidden="true">
      <rect
        x="3.5"
        y="4.5"
        width="21"
        height="19"
        rx="3"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <path
        d="M11.5 4.5v19M11.5 14h13"
        stroke="currentColor"
        strokeWidth="1.8"
      />
    </svg>
  );
}

function MultiplayerIcon() {
  return (
    <svg className={styles.icon} viewBox="0 0 28 28" fill="none" aria-hidden="true">
      <path
        d="M6.5 5.5 13 10l-3 1.2-1.4 3.3z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M15.5 12.5 22 17l-3 1.2-1.4 3.3z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function IntegrableIcon() {
  return (
    <svg className={styles.icon} viewBox="0 0 28 28" fill="none" aria-hidden="true">
      <rect
        x="3.5"
        y="5"
        width="21"
        height="18"
        rx="3"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <path
        d="M8 11l4 3-4 3M14.5 17H20"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const SecondaryFeatures = [
  {
    title: "Flexible",
    description:
      "Powerful TUI engine with widgets, event handlers, layouts, etc.",
    Icon: FlexibleIcon,
  },
  {
    title: "Multiplayer",
    description: "Multiple users access remotely and work together.",
    Icon: MultiplayerIcon,
  },
  {
    title: "Integrable",
    description: "Integrate with the shell environment.",
    Icon: IntegrableIcon,
  },
];

export default function HomepageFeatures() {
  return (
    <section className={styles.features} aria-labelledby="features-title">
      <div className="container">
        <div className={styles.header}>
          <Heading as="h2" id="features-title" className={styles.title}>
            Why RSVIM
          </Heading>
          <p className={styles.intro}>
            Every layer is rebuilt around a multi-threaded Rust core and a
            JavaScript runtime: input handling, plugins, layouts, and async
            tasks.
          </p>
        </div>
        <div className={styles.grid}>
          <article className={styles.lead}>
            <div className={styles.leadHead}>
              <span className={styles.leadIcon}>
                <SpeedIcon />
              </span>
              <Heading as="h3" className={styles.leadTitle}>
                Speed
              </Heading>
            </div>
            <p className={styles.leadBody}>
              Fully utilizes all CPU cores and never freezes. Tokio's runtime
              processes input alongside file I/O, network, and CPU-intensive
              tasks.
            </p>
            <div className={styles.lanes} aria-hidden="true">
              <div className={styles.lane}>
                <span className={styles.laneLabel}>input</span>
                <span className={styles.track}>
                  <span
                    className={`${styles.segment} ${styles.segmentAccent}`}
                    style={{ left: "0%", width: "84%" }}
                  />
                </span>
              </div>
              <div className={styles.lane}>
                <span className={styles.laneLabel}>file I/O</span>
                <span className={styles.track}>
                  <span
                    className={styles.segment}
                    style={{ left: "8%", width: "26%" }}
                  />
                  <span
                    className={styles.segment}
                    style={{ left: "58%", width: "16%" }}
                  />
                </span>
              </div>
              <div className={styles.lane}>
                <span className={styles.laneLabel}>network</span>
                <span className={styles.track}>
                  <span
                    className={styles.segment}
                    style={{ left: "22%", width: "24%" }}
                  />
                  <span
                    className={styles.segment}
                    style={{ left: "64%", width: "22%" }}
                  />
                </span>
              </div>
              <div className={styles.lane}>
                <span className={styles.laneLabel}>CPU</span>
                <span className={styles.track}>
                  <span
                    className={styles.segment}
                    style={{ left: "8%", width: "30%" }}
                  />
                  <span
                    className={styles.segment}
                    style={{ left: "48%", width: "30%" }}
                  />
                </span>
              </div>
            </div>
          </article>
          <div className={styles.stack}>
            {SecondaryFeatures.map(({ title, description, Icon }) => (
              <article className={styles.item} key={title}>
                <span className={styles.itemIcon} aria-hidden="true">
                  <Icon />
                </span>
                <div>
                  <Heading as="h3" className={styles.itemTitle}>
                    {title}
                  </Heading>
                  <p className={styles.itemBody}>{description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
