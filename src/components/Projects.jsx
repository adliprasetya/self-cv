import { useEffect, useRef, useCallback } from "react";
import { cvData } from "../data/cvData";
import styles from "../styles/Experience.module.css";

const CORNER = [
  { x: 2, y: 2 },
  { x: 2, y: 82 },
  { x: 78, y: 2 },
  { x: 78, y: 82 },
];

export default function Projects() {
  const cursorRef = useRef({ x: 0.5, y: 0.5 });
  const cornersRef = useRef([]);
  const rafRef = useRef();
  const sectionRef = useRef();

  const animate = useCallback(() => {
    const cx = cursorRef.current.x;
    const cy = cursorRef.current.y;
    cornersRef.current.forEach((el, i) => {
      if (!el) return;
      const c = CORNER[i];
      const dx = (c.x / 80 - cx) * 40;
      const dy = (c.y / 80 - cy) * 40;
      const dist = Math.sqrt(dx * dx + dy * dy);
      const scale = 1 + Math.max(0, 1 - dist / 50) * 0.5;
      el.style.transform = `translate(${-dx * 0.3}px, ${-dy * 0.3}px) scale(${scale})`;
      el.style.background = scale > 1.3 ? "var(--accent-red)" : "var(--accent-yellow)";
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

  const { projects } = cvData;

  return (
    <section className={styles.experience} id="projects" ref={sectionRef}>
      <div className={styles.dotsBar}>
        {CORNER.map((c, i) => (
          <div
            key={i}
            ref={(el) => (cornersRef.current[i] = el)}
            className={styles.pulseDot}
            style={{ left: `${c.x}%`, top: `${c.y}%` }}
          />
        ))}
      </div>
      <div className="container">
        <h2 className="section-title">
          <span>Projects</span>
        </h2>
        <div className={styles.timeline}>
          {projects.map((proj, i) => (
            <div key={i} className={styles.timelineItem}>
              <div className={styles.timelineHeader}>
                <div>
                  <h3 className={styles.timelineRole}>{proj.name}</h3>
                  <span className={styles.timelineCompany}>{proj.client}</span>
                </div>
                <span className={styles.timelinePeriod}>{proj.period}</span>
              </div>
              <ul className={styles.timelineItems}>
                {proj.items.map((item, j) => (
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
