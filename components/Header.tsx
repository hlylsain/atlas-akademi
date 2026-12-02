"use client";

import { useState } from "react";
import styles from "./Header.module.css";

const links = [
  { href: "#programlar", label: "Programlar" },
  { href: "#veliler", label: "Veliler için" },
  { href: "#yurt-disi", label: "Yurt dışı" },
  { href: "#sss", label: "Sorular" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <p className={styles.demo}>
        Bu bir demo sitedir. Atlas Akademi kurgusal bir kurumdur, içerikler örnektir.
      </p>
      <header className={styles.header}>
        <div className={`wrap ${styles.bar}`}>
          <a href="#" className={styles.logo} aria-label="Atlas Akademi ana sayfa">
            <svg width="30" height="30" viewBox="0 0 30 30" aria-hidden="true">
              <circle cx="15" cy="15" r="13" fill="none" stroke="currentColor" strokeWidth="2.5" />
              <circle cx="15" cy="15" r="7" fill="currentColor" />
            </svg>
            Atlas Akademi
          </a>

          <nav id="ana-menu" aria-label="Ana menü" className={open ? `${styles.nav} ${styles.open}` : styles.nav}>
            {links.map((l) => (
              <a key={l.href} href={l.href} onClick={() => setOpen(false)}>
                {l.label}
              </a>
            ))}
            <a href="#basvuru" className={`btn btn-primary ${styles.cta}`} onClick={() => setOpen(false)}>
              Seviye tespiti al
            </a>
          </nav>

          <button
            className={styles.toggle}
            aria-expanded={open}
            aria-controls="ana-menu"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="visually-hidden">{open ? "Menüyü kapat" : "Menüyü aç"}</span>
            <span className={styles.burger} data-open={open} aria-hidden="true" />
          </button>
        </div>
      </header>
    </>
  );
}
