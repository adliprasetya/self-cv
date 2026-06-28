import { useState, useRef, useCallback, useEffect } from "react";
import { cvData } from "../data/cvData";
import styles from "../styles/Contact.module.css";

export default function Contact() {
  const { email, phone, location } = cvData;
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const rippleRef = useRef();
  const sectionRef = useRef();

  const onMove = useCallback((e) => {
    const el = rippleRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    el.style.setProperty("--rx", `${x}%`);
    el.style.setProperty("--ry", `${y}%`);
    el.classList.add(styles.active);
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    section.addEventListener("mousemove", onMove);
    return () => section.removeEventListener("mousemove", onMove);
  }, [onMove]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Pesan terkirim! (demo)");
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <section className={styles.contact} id="contact" ref={sectionRef}>
      <div ref={rippleRef} className={styles.rippleBg} />
      <div className="container">
        <h2 className="section-title">
          <span>Contact</span>
        </h2>
        <div className={styles.contactGrid}>
          <div className={styles.contactInfo}>
            <div className={styles.contactItem}>
              <span className={styles.contactIcon}>&#9993;</span>
              {email}
            </div>
            <div className={styles.contactItem}>
              <span className={styles.contactIcon}>&#9742;</span>
              {phone}
            </div>
            <div className={styles.contactItem}>
              <span className={styles.contactIcon}>&#9873;</span>
              {location}
            </div>
          </div>
          <form className={styles.contactForm} onSubmit={handleSubmit}>
            <div className={styles.formGroup}>
              <label htmlFor="name">Name</label>
              <input id="name" name="name" value={form.name} onChange={handleChange} required />
            </div>
            <div className={styles.formGroup}>
              <label htmlFor="email">Email</label>
              <input id="email" name="email" type="email" value={form.email} onChange={handleChange} required />
            </div>
            <div className={styles.formGroup}>
              <label htmlFor="message">Message</label>
              <textarea id="message" name="message" value={form.message} onChange={handleChange} required />
            </div>
            <button type="submit" className="brutal-btn" style={{ alignSelf: "flex-start" }}>
              Send
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
