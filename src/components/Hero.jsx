import { useEffect, useRef, useCallback } from "react";
import { cvData } from "../data/cvData";
import styles from "../styles/Hero.module.css";

const FLOATING = [
  { size: 50, x: 5, y: 20, delay: 0, color: "var(--accent-yellow)" },
  { size: 35, x: 90, y: 10, delay: 1.5, color: "var(--accent-red)" },
  { size: 40, x: 80, y: 70, delay: 0.8, color: "var(--accent-blue)" },
  { size: 28, x: 15, y: 75, delay: 2.2, color: "var(--white)" },
  { size: 45, x: 50, y: 5, delay: 0.3, color: "var(--accent-yellow)" },
  { size: 30, x: 60, y: 80, delay: 1.8, color: "var(--accent-red)" },
];

export default function Hero() {
  const cursorRef = useRef({ x: 0.5, y: 0.5 });
  const itemsRef = useRef([]);
  const rafRef = useRef();
  const sectionRef = useRef();

  const animate = useCallback(() => {
    const cx = cursorRef.current.x;
    const cy = cursorRef.current.y;
    itemsRef.current.forEach((el, i) => {
      if (!el) return;
      const d = FLOATING[i];
      const dx = (cx - 0.5) * 30 * (d.size / 30);
      const dy = (cy - 0.5) * 30 * (d.size / 30);
      el.style.transform = `translate(${dx}px, ${dy}px)`;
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

  const { name, title, tagline, photo } = cvData;

  return (
    <section className={styles.hero} ref={sectionRef}>
      {FLOATING.map((f, i) => (
        <div
          key={i}
          ref={(el) => (itemsRef.current[i] = el)}
          className={styles.floatShape}
          style={{
            width: f.size,
            height: f.size,
            left: `${f.x}%`,
            top: `${f.y}%`,
            background: f.color,
            animationDelay: `${f.delay}s`,
          }}
        />
      ))}
      <div className="container">
        <div className={styles.heroGrid}>
          <div className={styles.heroContent}>
            <span className={styles.badge}>Available for work</span>
            <h1 className={styles.heroName}>{name}</h1>
            <p className={styles.heroTitle}>{title}</p>
            <p className={styles.heroTagline}>{tagline}</p>
            <div className={styles.heroCta}>
              <a href="#contact" className="brutal-btn">Hire Me</a>
              <a href="#experience" className={styles.btnSecondary}>Experience</a>
            </div>
          </div>
          <div className={styles.heroImage}>
            <div className={styles.heroImageWrapper}>
              <img src={photo} alt={name} />
              <span className={styles.heroImageBadge}>3+ Years Exp</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
