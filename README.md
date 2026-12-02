# Atlas Akademi — Demo site (Next.js)

Kurgusal bir eğitim kurumu için hazırlanmış demo web sitesi.

## Çalıştırma
```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # canlı sürüm derlemesi
```

## Yayına alma (Vercel)
1. Klasörü bir GitHub deposuna yükle.
2. vercel.com → Add New → Project → depoyu seç → Deploy.
3. `lib/content.ts` içindeki `site.url` alanını Vercel'in verdiği adresle güncelle.

## Yapı
- `lib/content.ts`: Tüm metinler, programlar, SSS. Kurum bilgileri sadece burada değişir.
- `components/`: Her bölüm ayrı bileşen + CSS Module.
- `app/layout.tsx`: SEO başlıkları, Open Graph, schema.org (EducationalOrganization) verisi.
- `app/sitemap.ts`, `app/robots.ts`: Arama motorları için otomatik dosyalar.

## Gerçek projeye geçerken
- Öğrenci/veli yorumları ve başarı sonuçları gerçek verilerle eklenmeli (demo bilerek boş bırakıldı).
- Başvuru formu bir e-posta servisine (ör. Resend) veya panele bağlanmalı.
- KVKK aydınlatma metni sayfası eklenmeli.
