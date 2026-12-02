"use client";

import { useState, type FormEvent } from "react";
import { programGroups, site } from "@/lib/content";
import styles from "./Contact.module.css";

type Errors = Partial<Record<"name" | "phone" | "program" | "kvkk", string>>;

export default function Contact() {
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const next: Errors = {};
    const phone = String(data.get("phone") || "").replace(/\D/g, "");

    if (!String(data.get("name") || "").trim()) next.name = "Adınızı ve soyadınızı yazın.";
    if (phone.length < 10) next.phone = "Telefon numarası en az 10 haneli olmalı.";
    if (!data.get("program")) next.program = "İlgilendiğiniz programı seçin.";
    if (!data.get("kvkk")) next.kvkk = "Devam etmek için aydınlatma metnini onaylayın.";

    setErrors(next);
    if (Object.keys(next).length === 0) setSent(true);
  }

  return (
    <section id="basvuru" className={styles.section}>
      <div className={`wrap ${styles.layout}`}>
        <div className={styles.info}>
          <h2 className={styles.title}>Ücretsiz seviye tespiti için başvurun</h2>
          <p className={styles.lead}>
            Formu doldurun, eğitim danışmanımız bir iş günü içinde sizi arasın. Seviye tespiti yaklaşık 45 dakika sürer.
          </p>
          <dl className={styles.contact}>
            <div><dt>Adres</dt><dd>{site.address}</dd></div>
            <div><dt>Telefon</dt><dd><a href={site.phoneHref}>{site.phoneDisplay}</a></dd></div>
            {site.hours.map((h) => (
              <div key={h.day}><dt>{h.day}</dt><dd>{h.time}</dd></div>
            ))}
          </dl>
        </div>

        <div className={styles.formWrap}>
          {sent ? (
            <div className={styles.done} role="status">
              <h3>Başvurunuz gönderildi</h3>
              <p>Bir iş günü içinde sizi arayacağız. Bu bir demo olduğu için form gerçek bir yere gönderilmedi.</p>
              <button className="btn btn-secondary" onClick={() => setSent(false)}>Yeni başvuru yap</button>
            </div>
          ) : (
            <form noValidate onSubmit={onSubmit} className={styles.form}>
              <label className={styles.field}>
                <span>Ad soyad</span>
                <input name="name" autoComplete="name" aria-invalid={!!errors.name} />
                {errors.name && <em>{errors.name}</em>}
              </label>

              <label className={styles.field}>
                <span>Telefon</span>
                <input name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="05xx xxx xx xx" aria-invalid={!!errors.phone} />
                {errors.phone && <em>{errors.phone}</em>}
              </label>

              <fieldset className={styles.who}>
                <legend>Başvuran</legend>
                <label><input type="radio" name="who" value="ogrenci" defaultChecked /> Öğrenciyim</label>
                <label><input type="radio" name="who" value="veli" /> Veliyim</label>
              </fieldset>

              <label className={styles.field}>
                <span>Program</span>
                <select name="program" defaultValue="" aria-invalid={!!errors.program}>
                  <option value="" disabled>Seçin</option>
                  {programGroups.map((g) => (
                    <optgroup key={g.id} label={g.label}>
                      {g.programs.map((p) => <option key={p.name}>{p.name}</option>)}
                    </optgroup>
                  ))}
                  <option>Yurt dışı danışmanlık</option>
                </select>
                {errors.program && <em>{errors.program}</em>}
              </label>

              <label className={styles.check}>
                <input type="checkbox" name="kvkk" aria-invalid={!!errors.kvkk} />
                <span>KVKK aydınlatma metnini okudum, iletişim bilgilerimin başvuru için kullanılmasını onaylıyorum.</span>
              </label>
              {errors.kvkk && <em className={styles.checkErr}>{errors.kvkk}</em>}

              <button type="submit" className="btn btn-primary">Başvuruyu gönder</button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
