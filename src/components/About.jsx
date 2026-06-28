import { useEffect, useRef, useCallback } from "react";
import { cvData } from "../data/cvData";
import styles from "../styles/About.module.css";

const REPEL = [
  { size: 20, x: 10, y: 20 },
  { size: 16, x: 25, y: 60 },
  { size: 22, x: 40, y: 15 },
  { size: 14, x: 55, y: 70 },
  { size: 18, x: 70, y: 25 },
  { size: 24, x: 85, y: 50 },
  { size: 15, x: 50, y: 45 },
  { size: 20, x: 30, y: 80 },
  { size: 12, x: 75, y: 75 },
  { size: 18, x: 15, y: 45 },
];

export default function About() {
  const cursorRef = useRef({ x: 0, y: 0 });
  const itemsRef = useRef([]);
  const rafRef = useRef();
  const sectionRef = useRef();

  const animate = useCallback(() => {
    const mx = cursorRef.current.x;
    const my = cursorRef.current.y;
    itemsRef.current.forEach((el, i) => {
      if (!el) return;
      const r = REPEL[i];
      const cx = r.x, cy = r.y;
      const dx = cx - mx;
      const dy = cy - my;
      const dist = Math.sqrt(dx * dx + dy * dy);
      const force = Math.max(0, 30 - dist) * 2;
      const angle = Math.atan2(dy, dx);
      const tx = -Math.cos(angle) * force;
      const ty = -Math.sin(angle) * force;
      const opacity = Math.max(0.2, 1 - force / 100);
      el.style.transform = `translate(${tx}px, ${ty}px)`;
      el.style.opacity = opacity;
    });
    rafRef.current = requestAnimationFrame(animate);
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const onMove = (e) => {
      const rect = section.getBoundingClientRect();
      cursorRef.current.x = ((e.clientX - rect.left) / rect.width) * 100;
      cursorRef.current.y = ((e.clientY - rect.top) / rect.height) * 100;
    };
    section.addEventListener("mousemove", onMove);
    rafRef.current = requestAnimationFrame(animate);
    return () => {
      section.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(rafRef.current);
    };
  }, [animate]);

  const { about, location, email, phone, social } = cvData;

  return (
    <section className={styles.about} id="about" ref={sectionRef}>
      {REPEL.map((r, i) => (
        <div
          key={i}
          ref={(el) => (itemsRef.current[i] = el)}
          className={styles.repelBlock}
          style={{
            width: r.size,
            height: r.size,
            left: `${r.x}%`,
            top: `${r.y}%`,
          }}
        />
      ))}
      <div className="container">
        <h2 className="section-title">
          <span>About</span>
        </h2>
        <div className={styles.aboutGrid}>
          <div className={styles.aboutCard}>
            {about.map((text, i) => (
              <p key={i} style={{ marginBottom: i < about.length - 1 ? "1rem" : 0 }}>
                {text}
              </p>
            ))}
          </div>
          <div className={styles.aboutInfo}>
            <div className={styles.infoItem}>
              <span className={styles.infoLabel}>Location</span>
              {location}
            </div>
            <div className={styles.infoItem}>
              <span className={styles.infoLabel}>Email</span>
              {email}
            </div>
            <div className={styles.infoItem}>
              <span className={styles.infoLabel}>Phone</span>
              {phone}
            </div>
            <div className={styles.socialLinks}>
              <a href={social.github} target="_blank" rel="noreferrer" className={styles.socialLink}>
                GitHub
              </a>
              <a href={social.linkedin} target="_blank" rel="noreferrer" className={styles.socialLink}>
                LinkedIn
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
