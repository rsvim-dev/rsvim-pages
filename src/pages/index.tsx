import Link from "@docusaurus/Link";
import useDocusaurusContext from "@docusaurus/useDocusaurusContext";
import Layout from "@theme/Layout";
import Heading from "@theme/Heading";
import HomepageFeatures from "@site/src/components/HomepageFeatures";
import HomepageEditor from "@site/src/components/HomepageEditor";
import Logo from "@site/src/components/HomepageFeatures/logo";

import styles from "./index.module.css";

function HomepageHeader() {
  return (
    <header className={styles.hero}>
      <div className="container">
        <div className={styles.heroGrid}>
          <div className={styles.heroCopy}>
            <div className={styles.brandMark} aria-hidden="true">
              <Logo />
            </div>
            <Heading as="h1" className={styles.title}>
              The VIM editor, reinvented in Rust and JavaScript.
            </Heading>
            <p className={styles.lead}>
              Built from scratch on Rust, Tokio, and QuickJS. Keep modal
              editing, script your configuration in JavaScript, and extend
              RSVIM with ES modules and npm packages.
            </p>
            <div className={styles.actions}>
              <Link className={styles.primaryAction} to="/docs/manual/get_started">
                Get Started
              </Link>
              <Link
                className={styles.secondaryAction}
                to="/docs/api/introduction"
              >
                API References
              </Link>
            </div>
            <dl className={styles.facts}>
              <div className={styles.fact}>
                <dt>Runtime</dt>
                <dd>Rust + Tokio</dd>
              </div>
              <div className={styles.fact}>
                <dt>Scripting</dt>
                <dd>QuickJS / ES modules</dd>
              </div>
              <div className={styles.fact}>
                <dt>License</dt>
                <dd>Vim License</dd>
              </div>
            </dl>
          </div>
          <div className={styles.heroVisual}>
            <HomepageEditor />
          </div>
        </div>
      </div>
    </header>
  );
}

export default function Home() {
  const { siteConfig } = useDocusaurusContext();
  return (
    <Layout
      title="Home"
      description={`${siteConfig.title}: ${siteConfig.tagline}`}
    >
      <div className={styles.page}>
        <HomepageHeader />
        <main>
          <HomepageFeatures />
        </main>
      </div>
    </Layout>
  );
}
