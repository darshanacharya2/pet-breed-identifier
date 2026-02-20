import { useState, useRef, useCallback } from "react";
import styles from "./PetDropzone.module.css";

const ACCEPTED = ["image/jpeg", "image/png", "image/webp", "image/gif"];
const MAX_MB = 5;

export default function PetDropzone({ onFile, loading }) {
  const [dragging, setDragging]           = useState(false);
  const [validationError, setValidation]  = useState(null);
  const inputRef = useRef(null);

  const validate = (file) => {
    if (!ACCEPTED.includes(file.type)) return "Please upload a JPEG, PNG, WebP, or GIF.";
    if (file.size > MAX_MB * 1024 * 1024) return `File too large. Max ${MAX_MB}MB.`;
    return null;
  };

  const handleFile = useCallback((file) => {
    const err = validate(file);
    if (err) { setValidation(err); return; }
    setValidation(null);
    onFile(file);
  }, [onFile]);

  const onDrop      = (e) => { e.preventDefault(); setDragging(false); const f = e.dataTransfer.files[0]; if (f) handleFile(f); };
  const onDragOver  = (e) => { e.preventDefault(); setDragging(true); };
  const onDragLeave = () => setDragging(false);
  const onInput     = (e) => { if (e.target.files[0]) handleFile(e.target.files[0]); };
  const onClick     = () => { if (!loading) inputRef.current?.click(); };

  return (
    <div className={styles.wrapper}>
      <div
        className={`${styles.zone} ${dragging ? styles.dragging : ""} ${loading ? styles.loading : ""}`}
        onDrop={onDrop}
        onDragOver={onDragOver}
        onDragLeave={onDragLeave}
        onClick={onClick}
        role="button"
        tabIndex={0}
        aria-label="Upload a pet photo"
        onKeyDown={(e) => e.key === "Enter" && onClick()}
      >
        <input ref={inputRef} type="file" accept={ACCEPTED.join(",")} onChange={onInput} className={styles.hidden} disabled={loading} />

        {loading ? (
          <div className={styles.loadingState}>
            {/* Animated paw print */}
            <div className={styles.pawWrap}>
              <svg className={styles.pawSvg} viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg">
                <ellipse cx="30" cy="36" rx="12" ry="10" fill="currentColor" opacity="0.9"/>
                <ellipse cx="15" cy="24" rx="5.5" ry="6.5" fill="currentColor" opacity="0.7"/>
                <ellipse cx="45" cy="24" rx="5.5" ry="6.5" fill="currentColor" opacity="0.7"/>
                <ellipse cx="22" cy="16" rx="4" ry="5" fill="currentColor" opacity="0.5"/>
                <ellipse cx="38" cy="16" rx="4" ry="5" fill="currentColor" opacity="0.5"/>
              </svg>
            </div>
            <p className={styles.loadingText}>Consulting the field guide…</p>
            <p className={styles.loadingSubtext}>Identifying breed, traits & history</p>
          </div>
        ) : (
          <div className={styles.idle}>
            {/* Static paw icon */}
            <div className={styles.iconFrame}>
              <svg viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg" width="48" height="48">
                <ellipse cx="30" cy="36" rx="12" ry="10" stroke="currentColor" strokeWidth="2" fill="none"/>
                <ellipse cx="15" cy="24" rx="5.5" ry="6.5" stroke="currentColor" strokeWidth="2" fill="none"/>
                <ellipse cx="45" cy="24" rx="5.5" ry="6.5" stroke="currentColor" strokeWidth="2" fill="none"/>
                <ellipse cx="22" cy="16" rx="4" ry="5" stroke="currentColor" strokeWidth="2" fill="none"/>
                <ellipse cx="38" cy="16" rx="4" ry="5" stroke="currentColor" strokeWidth="2" fill="none"/>
              </svg>
            </div>
            <p className={styles.mainText}>Upload a pet photo</p>
            <p className={styles.subText}>drag & drop or <span className={styles.link}>browse</span></p>
            <p className={styles.hint}>JPEG · PNG · WebP · GIF · max 5 MB</p>
          </div>
        )}
      </div>

      {validationError && <p className={styles.error}>{validationError}</p>}
    </div>
  );
}
