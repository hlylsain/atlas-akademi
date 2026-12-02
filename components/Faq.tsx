import { faqs } from "@/lib/content";
import styles from "./Faq.module.css";

export default function Faq() {
  return (
    <section id="sss" className={styles.section}>
      <div className={`wrap ${styles.layout}`}>
        <h2 className={styles.title}>Sık sorulanlar</h2>
        <div>
          {faqs.map((f) => (
            <details key={f.q} className={styles.item}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
