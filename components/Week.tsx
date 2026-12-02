import { week } from "@/lib/content";
import styles from "./Week.module.css";

export default function Week() {
  return (
    <section className={styles.section} aria-labelledby="hafta">
      <div className="wrap">
        <h2 id="hafta" className={styles.title}>Bir öğrencinin haftası</h2>
        <p className={styles.sub}>Hazırlık programında her hafta aynı düzen işler. Böylece öğrenci de veli de ne zaman ne olacağını bilir.</p>
        <ol className={styles.timeline}>
          {week.map((w) => (
            <li key={w.title} className={styles.step}>
              <span className={styles.day}>{w.day}</span>
              <h3>{w.title}</h3>
              <p>{w.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
