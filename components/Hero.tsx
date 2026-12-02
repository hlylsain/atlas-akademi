import OpticForm from "./OpticForm";
import styles from "./Hero.module.css";

const groups = [
  { name: "YKS Sayısal, hafta içi", start: "8 Eylül", seats: "4 kişilik yer kaldı" },
  { name: "IELTS Academic, akşam", start: "6 Ekim", seats: "Kayıtlar açık" },
  { name: "Almanca A1, akşam", start: "13 Ekim", seats: "Kayıtlar açık" },
  { name: "Genel İngilizce B1, hafta sonu", start: "3 Kasım", seats: "Ön kayıt" },
];

export default function Hero() {
  return (
    <>
      <section className={styles.hero}>
        <div className={`wrap ${styles.grid}`}>
          <div className={styles.copy}>
            <p className={styles.place}>Kızılay, Çankaya</p>
            <h1 className={styles.title}>Sınav yılını tek başına geçirme.</h1>
            <p className={styles.lead}>
              Üniversite hazırlık, yabancı dil kursları ve yurt dışı başvuru danışmanlığı. Sınıflarımız en fazla
              12 kişi, her öğrencinin bir rehber öğretmeni var ve veliler her hafta rapor alır.
            </p>
            <div className={styles.actions}>
              <a href="#basvuru" className="btn btn-primary">Ücretsiz seviye tespiti al</a>
              <a href="#programlar" className="btn btn-secondary">Programlara bak</a>
            </div>
          </div>
          <OpticForm />
        </div>
      </section>

      <section className={styles.groups} aria-labelledby="yeni-gruplar">
        <div className="wrap">
          <h2 id="yeni-gruplar" className={styles.groupsTitle}>Yeni dönemde açılan gruplar</h2>
          <table className={styles.table}>
            <thead>
              <tr>
                <th scope="col">Grup</th>
                <th scope="col">Başlangıç</th>
                <th scope="col">Durum</th>
              </tr>
            </thead>
            <tbody>
              {groups.map((g) => (
                <tr key={g.name}>
                  <td>{g.name}</td>
                  <td>{g.start}</td>
                  <td>{g.seats}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}
