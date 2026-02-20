import { useAnalyze } from "./hooks/useAnalyze.js";
import PetDropzone from "./components/PetDropzone.jsx";
import BreedCard from "./components/BreedCard.jsx";
import styles from "./App.module.css";

export default function App() {
  const { result, loading, error, preview, analyze, reset } = useAnalyze();

  return (
    <div className={styles.app}>
      {/* Background botanical pattern */}
      <div className={styles.bgPattern} aria-hidden="true" />

      <main className={styles.main}>
        {/* Header */}
        <header className={styles.header}>
          {/* Top classification row */}
          <div className={styles.classRow}>
            <div className={styles.classLine} />
            <span className={styles.classText}>Animalia · Vertebrata · Mammalia</span>
            <div className={styles.classLine} />
          </div>

          {/* Title */}
          <div className={styles.titleWrap}>
            {/* Decorative leaf left */}
            <span className={styles.leafLeft} aria-hidden="true">
              <svg width="36" height="56" viewBox="0 0 36 56" fill="none">
                <path d="M18 54 C18 54 2 40 2 22 C2 10 10 2 18 2 C18 2 18 54 18 54Z" fill="currentColor" opacity="0.18"/>
                <path d="M18 54 C18 54 34 40 34 22 C34 10 26 2 18 2 C18 2 18 54 18 54Z" fill="currentColor" opacity="0.1"/>
                <line x1="18" y1="2" x2="18" y2="54" stroke="currentColor" strokeWidth="1" opacity="0.3"/>
              </svg>
            </span>

            <div className={styles.titleCenter}>
              <p className={styles.superTitle}>AI · Field Guide</p>
              <h1 className={styles.title}>Pet Breed<br /><em>Identifier</em></h1>
              <p className={styles.subtitle}>
                Upload any pet photo. Receive a complete breed profile — 
                personality, care guide, fun facts & more.
              </p>
            </div>

            {/* Decorative leaf right */}
            <span className={styles.leafRight} aria-hidden="true">
              <svg width="36" height="56" viewBox="0 0 36 56" fill="none">
                <path d="M18 54 C18 54 2 40 2 22 C2 10 10 2 18 2 C18 2 18 54 18 54Z" fill="currentColor" opacity="0.18"/>
                <path d="M18 54 C18 54 34 40 34 22 C34 10 26 2 18 2 C18 2 18 54 18 54Z" fill="currentColor" opacity="0.1"/>
                <line x1="18" y1="2" x2="18" y2="54" stroke="currentColor" strokeWidth="1" opacity="0.3"/>
              </svg>
            </span>
          </div>

          {/* Bottom rule */}
          <div className={styles.headerRule}>
            <div className={styles.ruleOuter} />
            <div className={styles.ruleInner} />
          </div>
        </header>

        {/* Upload zone */}
        {!result && (
          <section className={styles.uploadSection}>
            <PetDropzone onFile={analyze} loading={loading} />

            {error && (
              <div className={styles.errorBox}>
                <span>⚠</span>
                <span>{error}</span>
              </div>
            )}

            {!loading && (
              <p className={styles.disclaimer}>
                Photos are analyzed in memory and never stored. Works with dogs, cats, and most pets.
              </p>
            )}
          </section>
        )}

        {/* Result */}
        {result && preview && (
          <section className={styles.resultSection}>
            <BreedCard result={result} preview={preview} onReset={reset} />
          </section>
        )}
      </main>

      <footer className={styles.footer}>
        <span>Pet Breed Identifier</span>
        <span className={styles.sep}>·</span>
        <span>Powered by Claude Vision AI</span>
        <span className={styles.sep}>·</span>
        <span>For educational purposes only</span>
      </footer>
    </div>
  );
}
