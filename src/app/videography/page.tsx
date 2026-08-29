import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Videography Archive | Görkem Serin",
  description:
    "Görkem Serin tarafından hazırlanan video kurgu, çekim, motion design ve AI prodüksiyon çalışmaları.",
};

const projects = [
  {
    id: "01",
    title: "BYRON — Kör Sos Testi",
    category: "Uzun-form sosyal medya kurgusu",
    description:
      "Diyalog seçimi, altyazılar, skor arayüzü, reaction insertleri ve komedi ritmiyle hazırlanan 2 dakika 44 saniyelik sosyal medya içeriği.",
    contribution: "Kurgu · Motion Graphics · Altyazı · Ses Tasarımı",
    video: "/videos/videography/byron-sos-test.mp4",
    poster: "/images/videography/byron-sos-test.jpg",
    publishedUrl: "https://www.instagram.com/reel/Db8ejwZqHC8/",
  },
  {
    id: "02",
    title: "MOTOEXPRESS — Mağaza Deneyimi",
    category: "Çekim ve kurgu",
    description:
      "Ürün deneme sürecini kısa bir müşteri hikâyesine dönüştüren, görüntülerini çektiğim ve kurgusunu hazırladığım dikey reklam.",
    contribution: "Çekim · Kurgu · Oyuncu Yönlendirme · Altyazı",
    video: "/videos/videography/motoexpress-live-production.mp4",
    poster: "/images/videography/motoexpress-live-production.jpg",
    publishedUrl: "https://www.instagram.com/reel/DbvUcUQKa0J/",
  },
  {
    id: "03",
    title: "FUYAPI — Sık Sorulan Sorular",
    category: "Bilgi görselleştirme",
    description:
      "Talking-head görüntülerini proje planları, destekleyici görüntüler ve motion grafiklerle dinamik bir kurumsal içeriğe dönüştüren çalışma.",
    contribution: "İçerik Seçimi · Kurgu · Motion Graphics · Görsel Anlatım",
    video: "/videos/videography/fuyapi-questions.mp4",
    poster: "/images/videography/fuyapi-questions.jpg",
    publishedUrl: "https://www.instagram.com/reel/DXwxNwpFbhP/",
  },
  {
    id: "04",
    title: "MOTOEXPRESS — AI Ürün Filmi",
    category: "Tamamen AI prodüksiyon",
    description:
      "Fiziksel çekim kullanılmadan; karakter, ürün ve atmosfer sürekliliği korunarak hazırlanan sinematik ürün reklamı.",
    contribution: "AI Video · Creative Direction · Kurgu · Ürün Sürekliliği",
    video: "/videos/videography/motoexpress-ai-product.mp4",
    poster: "/images/videography/motoexpress-ai-product.jpg",
    publishedUrl: "https://www.instagram.com/reel/DZ7rP76qFYB/",
  },
  {
    id: "05",
    title: "MT PRO — Ford’un Dili",
    category: "Stok görüntü kurgusu",
    description:
      "Araştırılarak seçilen stok görüntülerin gerçek marka görüntüleriyle eşleştirildiği kısa otomotiv reklamı.",
    contribution: "Stock Research · Görsel Seçim · Kurgu · Marka Uyarlaması",
    video: "/videos/videography/mtpro-ford-language.mp4",
    poster: "/images/videography/mtpro-ford-language.jpg",
    publishedUrl: "https://www.instagram.com/reel/DZrpj0NMM9V/",
  },
  {
    id: "06",
    title: "MAIA — Problems",
    category: "Trend adaptasyonu",
    description:
      "Güncel bir sosyal medya video patterninin turizm ve konaklama markasına uyarlanmasıyla hazırlanan kısa içerik.",
    contribution: "Trend Research · Kurgu · Tipografi · Sosyal Medya",
    video: "/videos/videography/maia-problems.mp4",
    poster: "/images/videography/maia-problems.jpg",
  },
  {
    id: "07",
    title: "FUYAPI — Plak",
    category: "AI + gerçek görüntü",
    description:
      "Yapay zekâyla üretilen açılışı gerçek marka görüntüleriyle tek bir görsel akışta birleştiren; senaryosu ve içerik seçimi tarafımdan hazırlanan çalışma.",
    contribution:
      "Senaryo · Creative Direction · AI Video · İçerik Seçimi · Kurgu",
    video: "/videos/videography/fuyapi-ai-live.mp4",
    poster: "/images/videography/fuyapi-ai-live.jpg",
    publishedUrl: "https://www.instagram.com/reel/DYPSj4mAXv2/",
  },
  {
    id: "08",
    title: "BYRON — Konum",
    category: "UI motion design",
    description:
      "Markanın konum bilgisini kendi tasarladığım arayüz paneli, ritmik geçişler ve hava çekimleriyle anlatan sosyal medya içeriği.",
    contribution: "UI Design · Motion Graphics · Kurgu · Bilgi Görselleştirme",
    video: "/videos/videography/byron-location-ui.mp4",
    poster: "/images/videography/byron-location-ui.jpg",
    publishedUrl: "https://www.instagram.com/reel/DZKmYxrqiyC/",
  },
  {
    id: "09",
    title: "ÇAPAR TESİSAT — Su Damlası",
    category: "Blender 3D animasyon",
    description:
      "Gerçek mağaza ve ürün görüntülerini, Blender’da tarafımdan modellenip animasyonu hazırlanan yakın plan musluk ve su damlası sahnesiyle birleştiren reklam filmi.",
    contribution:
      "Blender 3D · 3D Modelleme · Animasyon · Kurgu · Görsel Süreklilik",
    video: "/videos/videography/capar-blender-drop.mp4",
    poster: "/images/videography/capar-blender-drop.jpg",
  },
] as const;
const archiveMetrics = [
  {
    code: "INDEX 01",
    value: "09",
    label: "Seçili çalışma",
  },
  {
    code: "INDEX 02",
    value: "200'E YAKIN",
    label: "Son 6 ayda üretilen video",
  },
  {
    code: "INDEX 03",
    value: "AI + GERÇEK",
    label: "Hibrit prodüksiyon",
  },
  {
    code: "INDEX 04",
    value: "UÇTAN UCA",
    label: "Senaryo, çekim ve kurgu",
  },
] as const;

export default function VideographyPage() {
  return (
    <main
      lang="tr"
      className="min-h-screen bg-black px-5 py-6 text-white sm:px-8 lg:px-12"
    >
      <div className="mx-auto max-w-[1440px]">
        <header className="border-b border-white/15 pb-14 pt-4 sm:pb-20">
          <Link
            href="/"
            className="font-mono text-[10px] uppercase tracking-[0.24em] text-white/55 transition hover:text-white"
          >
            ← Polymath arşivine dön
          </Link>

          <div className="mt-16 grid gap-10 lg:grid-cols-[1fr_360px] lg:items-end">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-white/65">
                Archive 01 / Videography
              </p>

              <h1 className="mt-5 max-w-4xl text-5xl font-light tracking-[-0.06em] sm:text-7xl lg:text-8xl">
                Fikirden yayına.
              </h1>
            </div>

            <p className="max-w-md text-sm leading-7 text-white/55 sm:text-base">
              Senaryo, çekim, kurgu, motion design, yapay zekâ ve sosyal medya
              formatlarında hazırladığım seçili ticari çalışmalar.
            </p>
          </div>

          <div className="mt-12">
            <div className="mb-3 flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.2em] text-white/60">
              <span className="h-px w-8 bg-white/30" />
              <span>Productıon ındex</span>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {archiveMetrics.map((metric) => (
                <div
                  key={metric.code}
                  className="relative flex min-h-40 flex-col border border-white/20 bg-white/[0.015] p-5"
                >
                  <div className="flex items-center justify-between border-b border-white/15 pb-3 font-mono text-[10px] uppercase tracking-[0.16em] text-white/60">
                    <span>{metric.code}</span>
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 bg-white/70"
                    />
                  </div>

                  <p className="mt-7 font-mono text-2xl tracking-[-0.04em] text-white">
                    {metric.value}
                  </p>

                  <p className="mt-auto pt-5 text-sm leading-6 text-white/75">
                    {metric.label}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-3 flex flex-col gap-3 border border-white/20 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/60">
                Design / Development
              </span>

              <p className="text-sm text-white/75">
                Bu portfolyo sayfasının tasarımı ve geliştirilmesi de bana
                aittir.
              </p>
            </div>
          </div>
        </header>

        <section
          aria-label="Seçili video çalışmaları"
          className="grid gap-x-6 gap-y-16 py-16 sm:grid-cols-2 lg:grid-cols-3"
        >
          {projects.map((project) => (
            <article key={project.id} className="group">
              <div className="mb-5 flex items-center justify-between border-b border-white/20 pb-3 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-white/80">
                <span>{project.id}</span>
                <span>{project.category}</span>
              </div>

              <div className="relative aspect-[9/16] overflow-hidden border border-white/10 bg-white/[0.03] transition duration-300 group-hover:border-white/30">
                <video
                  controls
                  playsInline
                  preload="none"
                  poster={project.poster}
                  className="h-full w-full object-cover"
                  aria-label={`${project.title} videosu`}
                >
                  <source src={project.video} type="video/mp4" />
                  Tarayıcınız video oynatmayı desteklemiyor.
                </video>
              </div>

              <h2 className="mt-6 text-xl font-light tracking-[-0.02em]">
                {project.title}
              </h2>

              <p className="mt-3 text-sm leading-6 text-white/50">
                {project.description}
              </p>

              <p className="mt-5 font-mono text-[9px] uppercase leading-5 tracking-[0.16em] text-white/35">
                {project.contribution}
              </p>

              {"publishedUrl" in project && (
                <a
                  href={project.publishedUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-5 inline-block border-b border-white/25 pb-1 text-xs text-white/60 transition hover:border-white hover:text-white"
                >
                  Yayınlanan içeriği aç ↗
                </a>
              )}
            </article>
          ))}
        </section>

        <footer className="flex flex-col gap-5 border-t border-white/15 py-10 text-sm text-white/40 sm:flex-row sm:items-center sm:justify-between">
          <p>Görkem Serin — Video Editor & Creative Producer</p>

          <a
            href="mailto:gorkemserin@outlook.com"
            className="text-white/65 transition hover:text-white"
          >
            gorkemserin@outlook.com ↗
          </a>
        </footer>
      </div>
    </main>
  );
}
