import { site } from "@/lib/content";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="wrap">
        <div className={styles.grid}>
        <div>
          <p className={styles.name}>{site.name}</p>
          <p className={styles.desc}>Çankaya'da üniversite hazırlık, yabancı dil eğitimi ve yurt dışı danışmanlık.</p>
        </div>
        <nav aria-label="Alt menü" className={styles.links}>
          <a href="#programlar">Programlar</a>
          <a href="#veliler">Veliler için</a>
          <a href="#yurt-disi">Yurt dışı danışmanlık</a>
          <a href="#basvuru">Başvuru</a>
        </nav>
        <div className={styles.links}>
          <a href="#">Instagram</a>
          <a href="#">YouTube</a>
          <a href="#">KVKK aydınlatma metni</a>
        </div>
        </div>
        <p className={styles.copy}>© 2026 {site.name}. Demo çalışmadır, kurum ve içerikler kurgusaldır.</p>
      </div>

      <a href={site.whatsappHref} className={styles.wa} aria-label="WhatsApp'tan yazın">
        <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true">
          <path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.7-1.2 2.2 2.2 0 0 0 .2-1.2c-.1-.1-.3-.2-.5-.3Z"/>
        </svg>
      </a>
    </footer>
  );
}
