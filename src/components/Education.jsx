import { useRef, useCallback, useEffect } from "react";
import { cvData } from "../data/cvData";
import styles from "../styles/Education.module.css";

export default function Education() {
  const stripRef = useRef();
  const sectionRef = useRef();

  const onMove = useCallback((e) => {
    const section = sectionRef.current;
    if (!section || !stripRef.current) return;
    const rect = section.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    stripRef.current.style.backgroundPosition = `${x}% ${y}%`;
    stripRef.current.style.opacity = Math.min(1, 0.1 + (Math.abs(x - 50) + Math.abs(y - 50)) / 200);
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    section.addEventListener("mousemove", onMove);
    return () => section.removeEventListener("mousemove", onMove);
  }, [onMove]);

  const { education } = cvData;

  return (
    <section className={styles.education} id="education" ref={sectionRef}>
      <div ref={stripRef} className={styles.diagonalStrip} />
      <div className="container">
        <h2 className="section-title">
          <span>Education</span>
        </h2>
        <div className={styles.eduGrid}>
          {education.map((edu, i) => (
            <div key={i} className={styles.eduCard}>
              <h3 className={styles.eduDegree}>{edu.degree}</h3>
              <span className={styles.eduSchool}>{edu.school}</span>
              <div className={styles.eduMeta}>
                <span className={styles.eduBadge}>{edu.period}</span>
                {edu.gpa && <span className={styles.eduBadge}>GPA: {edu.gpa}</span>}
                {edu.type && <span className={styles.eduBadge}>{edu.type}</span>}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
