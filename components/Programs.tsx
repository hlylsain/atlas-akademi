"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { programGroups } from "@/lib/content";
import styles from "./Programs.module.css";

export default function Programs() {
  const [active, setActive] = useState(programGroups[0].id);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const group = programGroups.find((g) => g.id === active)!;

  function onKey(e: KeyboardEvent, i: number) {
    const dir = e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : e.key === "ArrowUp" || e.key === "ArrowLeft" ? -1 : 0;
    if (!dir) return;
    e.preventDefault();
    const next = (i + dir + programGroups.length) % programGroups.length;
    setActive(programGroups[next].id);
    tabRefs.current[next]?.focus();
  }

  return (
    <section id="programlar" className={styles.section}>
      <div className={`wrap ${styles.layout}`}>
        <div className={styles.side}>
          <h2 className={styles.title}>Programlar</h2>
          <p className={styles.sub}>
            Başlamadan önce ücretsiz seviye tespiti yapılır. Sonuca göre sizin için doğru grubu birlikte seçeriz.
          </p>
          <div role="tablist" aria-label="Program türleri" aria-orientation="vertical" className={styles.tabs}>
            {programGroups.map((g, i) => (
              <button
                key={g.id}
                ref={(el) => { tabRefs.current[i] = el; }}
                role="tab"
                id={`tab-${g.id}`}
                aria-selected={active === g.id}
                aria-controls={`panel-${g.id}`}
                tabIndex={active === g.id ? 0 : -1}
                className={styles.tab}
                onClick={() => setActive(g.id)}
                onKeyDown={(e) => onKey(e, i)}
              >
                {g.label}
                <span className={styles.count}>{g.programs.length} program</span>
              </button>
            ))}
          </div>
        </div>

        <div role="tabpanel" id={`panel-${group.id}`} aria-labelledby={`tab-${group.id}`} className={styles.panel}>
          <p className={styles.intro}>{group.intro}</p>
          <ul className={styles.list}>
            {group.programs.map((p) => (
              <li key={p.name} className={styles.item}>
                <div className={styles.itemHead}>
                  <h3>{p.name}</h3>
                  <p>{p.forWho}</p>
                </div>
                <dl className={styles.meta}>
                  <div><dt>Süre</dt><dd>{p.duration}</dd></div>
                  <div><dt>Gün</dt><dd>{p.schedule}</dd></div>
                </dl>
                <ul className={styles.includes}>
                  {p.includes.map((x) => <li key={x}>{x}</li>)}
                </ul>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
