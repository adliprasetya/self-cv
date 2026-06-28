import { useEffect, useRef, useCallback } from "react";
import { cvData } from "../data/cvData";
import styles from "../styles/Experience.module.css";

const DOTS = [
  { top: 8, left: 10 },
  { top: 8, left: 35 },
  { top: 8, left: 55 },
  { top: 8, left: 78 },
];

export default function Experience() {
  const cursorRef = useRef({ x: 0.5, y: 0.5 });
  const dotsRef = useRef([]);
  const rafRef = useRef();
  const sectionRef = useRef();

  const animate = useCallback(() => {
    const cx = cursorRef.current.x;
    const cy = cursorRef.current.y;
    dotsRef.current.forEach((el, i) => {
      if (!el) return;
      const dx = (cx - 0.5) * 20;
      const dy = (cy - 0.5) * 20;
      const scale = 1 + Math.max(0, 0.6 - Math.abs((i / 3) - cy) * 2) * 2;
      el.style.transform = `translate(${dx}px, ${dy}px) scale(${scale})`;
      el.style.borderColor = scale > 1.8 ? "#e85d04" : "#1a1a1a";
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

  const { experience } = cvData;

  return (
    <section className={styles.experience} id="experience" ref={sectionRef}>
      <div className={styles.dotsBar}>
        {DOTS.map((d, i) => (
          <div
            key={i}
            ref={(el) => (dotsRef.current[i] = el)}
            className={styles.pulseDot}
            style={{ left: `${d.left}%`, top: `${d.top}%` }}
          />
        ))}
      </div>
      <div className="container">
        <h2 className="section-title">
          <span>Experience</span>
        </h2>
        <div className={styles.timeline}>
          {experience.map((exp, i) => (
            <div key={i} className={styles.timelineItem}>
              <div className={styles.timelineHeader}>
                <div>
                  <h3 className={styles.timelineRole}>{exp.role}</h3>
                  <span className={styles.timelineCompany}>{exp.company}</span>
                </div>
                <span className={styles.timelinePeriod}>{exp.period}</span>
              </div>
              <ul className={styles.timelineItems}>
                {exp.items.map((item, j) => (
                  <li key={j}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
