import { report } from "@/lib/content";
import styles from "./Parents.module.css";

const fmt = (n: number) => n.toLocaleString("tr-TR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export default function Parents() {
  return (
    <section id="veliler" className={styles.section}>
      <div className={`wrap ${styles.layout}`}>
        <div className={styles.copy}>
          <h2 className={styles.title}>Veliler her pazar bu raporu alır</h2>
          <p>
            Deneme netleri, derse katılım ve öğretmenin kısa notu tek mesajda telefonunuza gelir. Bir sorun
            görürseniz rehber öğretmenle aynı hafta görüşebilirsiniz.
          </p>
          <ul className={styles.points}>
            <li>Derse gelmediğinde aynı gün SMS ile bilgi</li>
            <li>Her öğrenci için tek bir rehber öğretmen</li>
            <li>Dönemde iki kez yüz yüze veli görüşmesi</li>
          </ul>
          <a href="#basvuru" className="btn btn-secondary">Veli görüşmesi iste</a>
        </div>

        <article className={styles.report} aria-label="Örnek haftalık veli raporu">
          <header className={styles.rHead}>
            <div>
              <h3>{report.student}</h3>
              <p>{report.group}</p>
            </div>
            <span className={styles.week}>{report.week}</span>
          </header>
          <table className={styles.table}>
            <thead>
              <tr>
                <th scope="col">Ders</th>
                <th scope="col">Geçen hafta</th>
                <th scope="col">Bu hafta</th>
              </tr>
            </thead>
            <tbody>
              {report.rows.map((r) => {
                const diff = r.now - r.prev;
                return (
                  <tr key={r.subject}>
                    <td>{r.subject}</td>
                    <td>{fmt(r.prev)}</td>
                    <td>
                      <strong>{fmt(r.now)}</strong>
                      <span className={diff >= 0 ? styles.up : styles.down}>
                        {diff >= 0 ? "+" : "−"}{fmt(Math.abs(diff))}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          <dl className={styles.extra}>
            <div><dt>Devam</dt><dd>{report.attendance}</dd></div>
            <div><dt>Öğretmen notu</dt><dd>{report.note}</dd></div>
          </dl>
          <p className={styles.sample}>Örnek rapor. Gerçek raporlar öğrenciye özeldir.</p>
        </article>
      </div>
    </section>
  );
}
