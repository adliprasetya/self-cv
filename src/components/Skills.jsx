import { useEffect, useRef, useCallback } from "react";
import { cvData } from "../data/cvData";
import styles from "../styles/Skills.module.css";

const BAR_COLS = 12;

export default function Skills() {
  const cursorRef = useRef({ x: 0.5, y: 0.5 });
  const barsRef = useRef([]);
  const rafRef = useRef();
  const sectionRef = useRef();

  const animate = useCallback(() => {
    const cx = cursorRef.current.x;
    const cy = cursorRef.current.y;
    const proximity = 1 - Math.abs(cy - 0.5) * 2;
    barsRef.current.forEach((el, i) => {
      if (!el) return;
      const dist = Math.abs((i / (BAR_COLS - 1)) - cx);
      const height = Math.max(4, (1 - dist) * 60 * proximity);
      el.style.height = `${height}px`;
      el.style.background = height > 40 ? "var(--accent-red)" : "var(--accent-blue)";
    });
    rafRef.current = requestAnimationFrame(animate);
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const onMove = (e) => {
      const rect = section.getBoundingClientRect();
      cursorRef.current.x = (e.clientX - rect.left) / rect.width;
      cursorRef.current.y = (e.clientY - rect.top) / rect.height;
    };
    section.addEventListener("mousemove", onMove);
    rafRef.current = requestAnimationFrame(animate);
    return () => {
      section.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(rafRef.current);
    };
  }, [animate]);

  const { skills } = cvData;

  return (
    <section className={styles.skills} id="skills" ref={sectionRef}>
      <div className={styles.equalizer}>
        {Array.from({ length: BAR_COLS }).map((_, i) => (
          <div
            key={i}
            ref={(el) => (barsRef.current[i] = el)}
            className={styles.eqBar}
          />
        ))}
      </div>
      <div className="container">
        <h2 className="section-title">
          <span>Skills</span>
        </h2>
        <div className={styles.skillsGrid}>
          {skills.map((skill, i) => (
            <div key={i} className={styles.skillItem}>
              <div className={styles.skillHeader}>
                <span className={styles.skillName}>{skill.name}</span>
                <span className={styles.skillPercent}>{skill.level}%</span>
              </div>
              <div className={styles.progressTrack}>
                <div
                  className={styles.progressFill}
                  style={{ width: `${skill.level}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
