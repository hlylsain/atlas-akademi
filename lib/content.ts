// Sitedeki tüm metinler burada. Gerçek kurum bilgileri geldiğinde sadece bu dosya güncellenir.

export const site = {
  name: "Atlas Akademi",
  city: "Çankaya, Ankara",
  address: "Kızılay Mah. Örnek Cad. No: 12, Çankaya / Ankara",
  phoneDisplay: "0 (312) 000 00 00",
  phoneHref: "tel:+903120000000",
  whatsappHref: "https://wa.me/903120000000",
  hours: [
    { day: "Hafta içi", time: "09.00 – 21.00" },
    { day: "Cumartesi", time: "10.00 – 18.00" },
  ],
  url: "https://atlas-akademi-demo.vercel.app",
};

export type Program = {
  name: string;
  forWho: string;
  duration: string;
  schedule: string;
  includes: string[];
};

export type ProgramGroup = {
  id: string;
  label: string;
  intro: string;
  programs: Program[];
};

export const programGroups: ProgramGroup[] = [
  {
    id: "hazirlik",
    label: "Üniversite hazırlık",
    intro:
      "TYT ve AYT için konu anlatımı, haftalık deneme ve birebir soru saatleri. Her öğrencinin bir rehber öğretmeni var.",
    programs: [
      {
        name: "Sayısal, 12. sınıf ve mezun",
        forWho: "Tıp, mühendislik, sağlık bilimleri hedefleyenler",
        duration: "Eylül – Haziran",
        schedule: "Hafta içi 5 gün",
        includes: ["Matematik, fizik, kimya, biyoloji", "Cumartesi deneme sınavı", "Haftada 2 saat birebir soru"],
      },
      {
        name: "Eşit ağırlık, 12. sınıf ve mezun",
        forWho: "Hukuk, işletme, psikoloji hedefleyenler",
        duration: "Eylül – Haziran",
        schedule: "Hafta içi 5 gün",
        includes: ["Matematik, edebiyat, tarih, coğrafya", "Cumartesi deneme sınavı", "Tercih dönemi danışmanlığı"],
      },
      {
        name: "11. sınıf erken başlangıç",
        forWho: "Okulla birlikte temelini sağlamlaştırmak isteyenler",
        duration: "Ekim – Mayıs",
        schedule: "Hafta sonu 2 gün",
        includes: ["TYT temel matematik ve Türkçe", "Ayda iki deneme", "Dönem sonu veli görüşmesi"],
      },
    ],
  },
  {
    id: "dil",
    label: "Yabancı dil",
    intro:
      "Seviye tespitinden sonra size uygun gruba yerleşirsiniz. Kurlar 8 hafta sürer, her kurun sonunda ölçme yapılır.",
    programs: [
      {
        name: "Genel İngilizce",
        forWho: "A1'den C1'e her seviye",
        duration: "8 haftalık kurlar",
        schedule: "Akşam veya hafta sonu",
        includes: ["Konuşma ağırlıklı dersler", "Haftalık konuşma kulübü", "Kur sonu seviye raporu"],
      },
      {
        name: "Almanca",
        forWho: "Almanya'da okumak veya çalışmak isteyenler",
        duration: "A1 – B2, kur başına 8 hafta",
        schedule: "Akşam grupları",
        includes: ["Goethe sınav formatında çalışma", "En fazla 10 kişilik sınıf", "Başvuru danışmanlığıyla birlikte"],
      },
      {
        name: "İş İngilizcesi",
        forWho: "Çalışanlar ve kurumlar",
        duration: "6 hafta",
        schedule: "Esnek saatler, online da olur",
        includes: ["Toplantı, sunum, e-posta dili", "Kuruma özel grup açılabilir", "Katılım belgesi"],
      },
    ],
  },
  {
    id: "sinav",
    label: "Dil sınavları",
    intro:
      "Hedef puanınızı baştan konuşuruz. Çalışma planı, deneme sonuçlarına göre her hafta güncellenir.",
    programs: [
      {
        name: "IELTS Academic",
        forWho: "Yurt dışı lisans ve yüksek lisans başvuruları",
        duration: "10 hafta",
        schedule: "Haftada 3 akşam",
        includes: ["Writing için birebir geri bildirim", "Speaking prova görüşmeleri", "4 tam deneme sınavı"],
      },
      {
        name: "TOEFL iBT",
        forWho: "ABD ve Kanada başvuruları",
        duration: "10 hafta",
        schedule: "Haftada 3 akşam",
        includes: ["Dört beceri birlikte", "Bilgisayarda deneme sınavları", "Puan hedefli çalışma planı"],
      },
      {
        name: "YDS / YÖKDİL",
        forWho: "Akademisyenler, kadro ve yüksek lisans adayları",
        duration: "8 hafta",
        schedule: "Hafta sonu",
        includes: ["Çıkmış soru analizi", "Kelime ve okuma stratejileri", "Sınav öncesi yoğun kamp"],
      },
    ],
  },
];

// Hafta gerçekten bir sıra olduğu için günlere göre gösteriliyor.
export const week = [
  { day: "Pazartesi – Cuma", title: "Dersler", text: "Sabah veya öğleden sonra grupları. Sınıflar en fazla 12 kişi." },
  { day: "Çarşamba", title: "Soru saati", text: "Takıldığın soruları öğretmeninle birebir çözersin." },
  { day: "Cumartesi", title: "Deneme sınavı", text: "ÖSYM formatında, optik formla. Sonuçlar aynı akşam sistemde." },
  { day: "Pazar", title: "Veliye rapor", text: "Netler, devam durumu ve öğretmen notu velinin telefonuna gider." },
];

export const report = {
  student: "Örnek Öğrenci",
  group: "Sayısal, 12-S2 grubu",
  week: "11. hafta",
  rows: [
    { subject: "TYT Matematik", prev: 24.5, now: 28.0 },
    { subject: "TYT Türkçe", prev: 31.25, now: 32.5 },
    { subject: "AYT Fizik", prev: 6.75, now: 9.0 },
    { subject: "AYT Kimya", prev: 7.5, now: 7.25 },
  ],
  attendance: "Tam katılım",
  note: "Fizikte elektrik konusunu bitirdik, çözümlü test sayısı arttı. Kimyada organik tekrarı gelecek hafta.",
};

export const abroadSteps = [
  { title: "Ön görüşme", text: "Hedefinizi, bütçenizi ve dil seviyenizi konuşuruz. Ücretsizdir." },
  { title: "Ülke ve okul seçimi", text: "Not ortalamanıza ve hedefinize uygun 5–8 okulluk bir liste çıkarırız." },
  { title: "Belgeler", text: "Motivasyon mektubu, CV, referans mektupları ve çeviriler birlikte hazırlanır." },
  { title: "Başvuru", text: "Başvuruları siz onayladıktan sonra gönderir, sonuçları takip ederiz." },
  { title: "Vize ve yerleşme", text: "Vize dosyası, randevu ve yurt veya ev arama sürecinde destek oluruz." },
];

export const countries = [
  { name: "Almanya", text: "Devlet üniversitelerinde harç yok. Almanca veya İngilizce programlar." },
  { name: "İngiltere", text: "Lisans 3, yüksek lisans 1 yıl. IELTS puanı belirleyici." },
  { name: "Kanada", text: "Mezuniyet sonrası çalışma izni imkânı." },
  { name: "İrlanda", text: "Dil okulu ile birlikte yarı zamanlı çalışma hakkı." },
];

export const faqs = [
  {
    q: "Seviye tespiti ücretli mi?",
    a: "Hayır. Seviye tespiti ve ilk deneme dersi ücretsizdir, kayıt zorunluluğu yoktur.",
  },
  {
    q: "Sınıflar kaç kişilik?",
    a: "Üniversite hazırlık grupları en fazla 12, dil grupları en fazla 10 kişidir.",
  },
  {
    q: "Ödeme nasıl yapılıyor?",
    a: "Kredi kartına taksit veya kurum içi aylık ödeme planı seçebilirsiniz.",
  },
  {
    q: "Dersi kaçırırsam ne olur?",
    a: "Rehber öğretmeniniz kaçırdığınız konu için telafi saati ayarlar. Veliye de bilgi verilir.",
  },
  {
    q: "Online katılabilir miyim?",
    a: "Dil kurslarının bir kısmı online veya karma yapılabilir. Üniversite hazırlık yüz yüzedir.",
  },
];
