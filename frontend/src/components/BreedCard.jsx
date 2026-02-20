import styles from "./BreedCard.module.css";

// Energy level dots renderer
function EnergyDots({ level }) {
  return (
    <div className={styles.energyDots}>
      {[1, 2, 3, 4, 5].map((n) => (
        <span key={n} className={`${styles.dot} ${n <= level ? styles.dotFilled : ""}`} />
      ))}
    </div>
  );
}

export default function BreedCard({ result, preview, onReset }) {
  const {
    petType, breed, mixedBreed, breedMix, confidence,
    tagline, personality, energyLevel, size, lifespan,
    goodWith, careTips, funFacts, famousExamples,
    spiritHuman, originCountry, coatDescription,
  } = result;

  const displayBreed = mixedBreed && breedMix ? `${breed} × ${breedMix}` : breed;

  return (
    <article className={styles.card}>
      {/* Header band */}
      <div className={styles.headerBand}>
        <span className={styles.speciesLabel}>{petType} · Field Guide Entry</span>
        <span className={styles.confidenceBadge}>
          <span className={styles.confDot} style={{ background: confidence >= 80 ? "#5a7c3a" : confidence >= 60 ? "#c8971a" : "#8b2c2c" }} />
          {confidence}% match
        </span>
      </div>

      {/* Main grid */}
      <div className={styles.mainGrid}>

        {/* Left column: photo + quick stats */}
        <aside className={styles.aside}>
          <div className={styles.photoFrame}>
            <img src={preview} alt={breed} className={styles.photo} />
            {/* Decorative corner ticks */}
            <span className={`${styles.corner} ${styles.tl}`} />
            <span className={`${styles.corner} ${styles.tr}`} />
            <span className={`${styles.corner} ${styles.bl}`} />
            <span className={`${styles.corner} ${styles.br}`} />
          </div>

          {/* Quick stats */}
          <div className={styles.quickStats}>
            <div className={styles.qstat}>
              <span className={styles.qLabel}>Size</span>
              <span className={styles.qValue}>{size}</span>
            </div>
            <div className={styles.qstat}>
              <span className={styles.qLabel}>Lifespan</span>
              <span className={styles.qValue}>{lifespan}</span>
            </div>
            <div className={styles.qstat}>
              <span className={styles.qLabel}>Origin</span>
              <span className={styles.qValue}>{originCountry}</span>
            </div>
            <div className={styles.qstat}>
              <span className={styles.qLabel}>Energy</span>
              <EnergyDots level={energyLevel} />
            </div>
          </div>
        </aside>

        {/* Right column: main content */}
        <section className={styles.content}>
          {/* Breed title */}
          <div className={styles.titleBlock}>
            <h2 className={styles.breedName}>{displayBreed}</h2>
            {mixedBreed && <span className={styles.mixBadge}>Mixed breed</span>}
            <p className={styles.tagline}>{tagline}</p>
          </div>

          {/* Coat */}
          <p className={styles.coatNote}>
            <span className={styles.coatIcon}>◈</span> {coatDescription}
          </p>

          {/* Personality */}
          <div className={styles.section}>
            <h3 className={styles.sectionTitle}>Personality</h3>
            <div className={styles.tags}>
              {personality?.map((t, i) => (
                <span key={i} className={styles.tag} style={{ animationDelay: `${i * 0.07}s` }}>{t}</span>
              ))}
            </div>
          </div>

          {/* Good with */}
          <div className={styles.section}>
            <h3 className={styles.sectionTitle}>Great With</h3>
            <div className={styles.goodWithList}>
              {goodWith?.map((g, i) => (
                <span key={i} className={styles.goodItem}>
                  <span className={styles.checkmark}>✓</span> {g}
                </span>
              ))}
            </div>
          </div>
        </section>
      </div>

      {/* Divider */}
      <div className={styles.ornamentDivider}>
        <div className={styles.divLine} />
        <span className={styles.divOrnament}>✦</span>
        <div className={styles.divLine} />
      </div>

      {/* Lower three-column section */}
      <div className={styles.lowerGrid}>

        {/* Care tips */}
        <div className={styles.lowerBlock}>
          <h3 className={styles.sectionTitle}>Care Guide</h3>
          {careTips && Object.entries(careTips).map(([key, val]) => (
            <div key={key} className={styles.careTip}>
              <span className={styles.careIcon}>
                {key === "grooming" ? "✂" : key === "exercise" ? "↺" : "⬡"}
              </span>
              <div>
                <span className={styles.careKey}>{key}</span>
                <p className={styles.careVal}>{val}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Fun facts */}
        <div className={styles.lowerBlock}>
          <h3 className={styles.sectionTitle}>Field Notes</h3>
          {funFacts?.map((fact, i) => (
            <p key={i} className={styles.fact}>
              <span className={styles.factNum}>{String(i + 1).padStart(2, "0")}</span>
              {fact}
            </p>
          ))}

          {famousExamples?.length > 0 && (
            <>
              <h3 className={`${styles.sectionTitle} ${styles.mt}`}>Famous Examples</h3>
              <ul className={styles.famousList}>
                {famousExamples.map((ex, i) => (
                  <li key={i} className={styles.famousItem}>◆ {ex}</li>
                ))}
              </ul>
            </>
          )}
        </div>

        {/* Spirit human */}
        <div className={`${styles.lowerBlock} ${styles.spiritBlock}`}>
          <h3 className={styles.sectionTitle}>Spirit Human</h3>
          <div className={styles.spiritCard}>
            <div className={styles.spiritPaw}>🐾</div>
            <p className={styles.spiritText}>{spiritHuman}</p>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className={styles.footer}>
        <button className={styles.resetBtn} onClick={onReset}>← Identify another pet</button>
        <span className={styles.footNote}>Powered by Claude Vision · For reference only</span>
      </div>
    </article>
  );
}
