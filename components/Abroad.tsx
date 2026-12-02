import { abroadSteps, countries } from "@/lib/content";
import styles from "./Abroad.module.css";

export default function Abroad() {
  return (
    <section id="yurt-disi" className={styles.section}>
      <div className="wrap">
        <div className={styles.head}>
          <h2 className={styles.title}>Yurt dışında okumak isteyenler için danışmanlık</h2>
          <p>
            Lisans, yüksek lisans ve dil okulu başvurularında ilk görüşmeden vizeye kadar süreci birlikte
            yürütüyoruz. Dil hazırlığını da aynı kurumda yaptığınız için takvim tek elden planlanır.
          </p>
        </div>

        <ol className={styles.steps}>
          {abroadSteps.map((s, i) => (
            <li key={s.title}>
              <span className={styles.n} aria-hidden="true">{i + 1}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>

        <div className={styles.countries}>
          <h3 className={styles.cTitle}>Çalıştığımız ülkeler</h3>
          <ul>
            {countries.map((c) => (
              <li key={c.name}>
                <strong>{c.name}</strong>
                <span>{c.text}</span>
              </li>
            ))}
          </ul>
          <a href="#basvuru" className={`btn ${styles.btn}`}>Ön görüşme ayarla</a>
        </div>
      </div>
    </section>
  );
}
