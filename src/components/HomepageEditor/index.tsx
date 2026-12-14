import styles from "./styles.module.css";

export default function HomepageEditor() {
  return (
    <figure
      className={styles.window}
      role="img"
      aria-label="RSVIM editor showing a JavaScript configuration file with a status line and command bar"
    >
      <figcaption className={styles.srOnly}>
        RSVIM editing rsvim.js, a JavaScript configuration file using ES modules
        and Rsvim options.
      </figcaption>
      <div className={styles.titlebar} aria-hidden="true">
        <div className={styles.tabs}>
          <span className={styles.tabActive}>
            <span className={styles.tabDot} />
            rsvim.js
          </span>
          <span className={styles.tab}>first_steps.md</span>
          <span className={styles.tab}>ex.rsvim</span>
        </div>
        <span className={styles.runtime}>tokio / quickjs</span>
      </div>
      <div className={styles.body} aria-hidden="true">
        <aside className={styles.explorer}>
          <span className={styles.explorerPath}>~/.rsvim</span>
          <span className={styles.fileActive}>rsvim.js</span>
          <span className={styles.file}>utils.js</span>
          <span className={styles.file}>utils/</span>
          <span className={styles.file}>package.json</span>
        </aside>
        <div className={styles.buffer}>
          <ol className={styles.lines}>
            <li>
              <span className={styles.kw}>import</span> utils{" "}
              <span className={styles.kw}>from</span>{" "}
              <span className={styles.str}>"./utils.js"</span>
              <span className={styles.punc}>;</span>
            </li>
            <li> </li>
            <li>
              Rsvim<span className={styles.punc}>.</span>opt
              <span className={styles.punc}>.</span>wrap{" "}
              <span className={styles.punc}>=</span>{" "}
              <span className={styles.kw}>false</span>
              <span className={styles.punc}>;</span>
              <span className={styles.cursor} />
            </li>
            <li>
              Rsvim<span className={styles.punc}>.</span>opt
              <span className={styles.punc}>.</span>lineBreak{" "}
              <span className={styles.punc}>=</span>{" "}
              <span className={styles.kw}>true</span>
              <span className={styles.punc}>;</span>
            </li>
            <li> </li>
            <li>
              <span className={styles.kw}>const</span> syntax{" "}
              <span className={styles.punc}>=</span>
            </li>
            <li>
              {"  "}
              <span className={styles.kw}>await</span>{" "}
              <span className={styles.kw}>import</span>
              <span className={styles.punc}>(</span>
              <span className={styles.str}>"./syntax.js"</span>
              <span className={styles.punc}>);</span>
            </li>
            <li>
              syntax<span className={styles.punc}>.</span>
              <span className={styles.fn}>hello</span>
              <span className={styles.punc}>(</span>
              <span className={styles.str}>"rsvim"</span>
              <span className={styles.punc}>);</span>
            </li>
          </ol>
          <div className={styles.tildes}>
            {Array.from({ length: 5 }, (_, index) => (
              <span key={index}>~</span>
            ))}
          </div>
        </div>
      </div>
      <div className={styles.statusline} aria-hidden="true">
        <span className={styles.mode}>NORMAL</span>
        <span className={styles.statusFile}>rsvim.js</span>
        <span className={styles.statusMeta}>JavaScript</span>
        <span className={styles.statusMeta}>UTF-8</span>
        <span className={styles.position}>3:23</span>
      </div>
      <div className={styles.commandline} aria-hidden="true">
        <span className={styles.prompt}>:</span>
        <span>js Rsvim.buf.writeSync(Rsvim.buf.current());</span>
      </div>
    </figure>
  );
}
