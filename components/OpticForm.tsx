import styles from "./OpticForm.module.css";

const letters = ["A", "B", "C", "D", "E"];
// -1 = boş bırakılmış soru
const answers = [2, 0, 3, 1, 4, -1, 1, 0, 3, 2];

export default function OpticForm() {
  let order = 0;

  return (
    <figure className={styles.sheet} aria-label="Örnek optik form: TYT Matematik, 10 soru">
      <div className={styles.head}>
        <div>
          <span className={styles.small}>Deneme sınavı</span>
          <strong>TYT Matematik</strong>
        </div>
        <div className={styles.nameBox}>
          <span className={styles.small}>Ad soyad</span>
          <span className={styles.hand}>Örnek Öğrenci</span>
        </div>
      </div>

      <ol className={styles.grid}>
        {answers.map((a, i) => (
          <li key={i} className={styles.row}>
            <span className={styles.num}>{i + 1}</span>
            {letters.map((l, j) => {
              const filled = a === j;
              const style = filled ? { animationDelay: `${0.35 + order++ * 0.12}s` } : undefined;
              return (
                <span key={l} className={styles.bubble} data-filled={filled} style={style}>
                  {l}
                </span>
              );
            })}
          </li>
        ))}
      </ol>

      <dl className={styles.result}>
        <div><dt>Doğru</dt><dd>8</dd></div>
        <div><dt>Yanlış</dt><dd>1</dd></div>
        <div><dt>Boş</dt><dd>1</dd></div>
        <div className={styles.net}><dt>Net</dt><dd>7,75</dd></div>
      </dl>

      <figcaption className={styles.caption}>
        Her cumartesi ÖSYM formatında deneme yapılır. Sonuçlar aynı akşam öğrenciye ve veliye gönderilir.
      </figcaption>
    </figure>
  );
}
