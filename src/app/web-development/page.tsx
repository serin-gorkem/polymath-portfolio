import type { Metadata } from "next";

import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Frontend Engineering | Görkem Serin",
  description:
    "Görkem Serin tarafından tasarlanan, geliştirilen ve yayına alınan seçili dijital ürünler.",
};

const evidence = [
  {
    value: "02",
    label: "Canlı QR menü",
  },
  {
    value: "440",
    label: "CMS dokümanı",
  },
  {
    value: "34",
    label: "Aktif kategori",
  },
  {
    value: "04",
    label: "Adımlı rezervasyon",
  },
  {
    value: "03",
    label: "Para birimi",
  },
  {
    value: "03",
    label: "Dashboard rolü",
  },
];

const archiveProjects = [
  {
    id: "04",
    title: "PickPoint Travel",
    category: "Travel Experience",
    description:
      "Turizm ve transfer hizmetlerini mobil öncelikli bir kullanıcı akışı içinde sunan kurumsal web deneyimi.",
    image: "/images/web-development/pickpoint-travel.webp",
    href: "https://pickpointtravel.com/",
    stack: "React · Responsive UI · SEO",
  },
  {
    id: "05",
    title: "Kuşadası VIP Taxi",
    category: "Local Service",
    description:
      "Yerel transfer taleplerini doğrudan iletişime dönüştürmek üzere tasarlanmış mobil uyumlu hizmet platformu.",
    image: "/images/web-development/kusadasi-vip-taxi.webp",
    href: "https://kusadasiviptaxi.com/",
    stack: "Frontend · Mobile UX · Conversion",
  },
  {
    id: "06",
    title: "WeatherPulse",
    category: "API Product",
    description:
      "Hava durumu verilerini sade, hızlı taranabilir ve responsive bir arayüze dönüştüren API uygulaması.",
    image: "/images/web-development/weather-pulse.webp",
    href: "https://weatherpulse.onrender.com/",
    stack: "JavaScript · Weather API · Data UI",
  },
  {
    id: "07",
    title: "RRRated",
    category: "Discovery Interface",
    description:
      "İçerik keşfini ve karşılaştırmayı kolaylaştırmak üzere geliştirilmiş görsel odaklı arayüz çalışması.",
    image: "/images/web-development/rrated.webp",
    href: "https://rrated.netlify.app/",
    stack: "JavaScript · CSS · Interaction",
  },
];

const skills = [
  {
    number: "01",
    title: "Frontend",
    items: "React, Next.js, TypeScript, JavaScript, Tailwind CSS",
  },
  {
    number: "02",
    title: "Product UI",
    items:
      "Responsive behavior, accessibility, component systems, information architecture",
  },
  {
    number: "03",
    title: "Backend",
    items:
      "Node.js, PostgreSQL, Neon, Supabase, authentication, REST APIs",
  },
  {
    number: "04",
    title: "Integrations",
    items:
      "Google Maps, payment systems, transactional email, Sanity CMS",
  },
];

function ProductImage({
  src,
  alt,
  priority = false,
  className = "",
}: {
  src: string;
  alt: string;
  priority?: boolean;
  className?: string;
}) {
  return (
    <div
      className={`relative overflow-hidden border border-white/20 bg-[#090909] ${className}`}
    >
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes="(max-width: 768px) 100vw, 1200px"
        className="object-cover object-top"
      />
    </div>
  );
}

function SectionLabel({
  number,
  children,
}: {
  number: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-center gap-4 font-mono text-[10px] uppercase tracking-[0.2em]">
      <span className="text-blue-400">{number}</span>
      <span className="h-px w-8 bg-blue-400" />
      <span className="text-white/65">{children}</span>
    </div>
  );
}

export default function WebDevelopmentPage() {
  return (
    <main
      lang="tr"
      className="min-h-screen overflow-x-clip bg-black text-white"
    >
      <section className="relative isolate min-h-[100svh] border-b border-white/20 px-5 pb-10 pt-6 sm:px-8 lg:px-12">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 opacity-30"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.055) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.055) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
            maskImage:
              "linear-gradient(to bottom, black, transparent 88%)",
          }}
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-32 top-32 -z-10 size-[420px] rounded-full bg-blue-600/20 blur-[140px] sm:size-[650px]"
        />

        <div className="mx-auto flex min-h-[calc(100svh-64px)] max-w-[1500px] flex-col">
          <nav className="flex items-center justify-between border-b border-white/20 pb-5">
            <Link
              href="/"
              className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/70 transition hover:text-white"
            >
              ← Polymath
            </Link>

            <div className="flex items-center gap-3 font-mono text-[9px] uppercase tracking-[0.18em] text-white/65">
              <span className="size-1.5 animate-pulse rounded-full bg-blue-400" />
              Available for opportunities
            </div>
          </nav>

          <div className="flex flex-1 flex-col justify-center py-16 sm:py-24">
            <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-9">
                <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-blue-400">
                  Frontend Engineer / Product-minded Developer
                </p>

                <h1 className="mt-7 max-w-6xl text-[clamp(3.2rem,9vw,8.5rem)] font-light leading-[0.88] tracking-[-0.075em]">
                  İş gereksinimlerini
                  <span className="block text-white/35">
                    çalışan dijital
                  </span>
                  <span className="block text-blue-400">ürünlere</span>
                  dönüştürüyorum.
                </h1>
              </div>

              <div className="lg:col-span-3">
                <p className="max-w-md text-sm leading-7 text-white/70">
                  React, Next.js ve TypeScript ile kullanıcı odaklı
                  arayüzler, üretim sistemleri ve müşteri karşısına çıkan
                  ürünler geliştiriyorum.
                </p>

                <div className="mt-8 flex flex-col gap-3">
                  <a
                    href="#selected-work"
                    className="flex min-h-12 items-center justify-between bg-blue-500 px-5 text-sm font-medium text-black transition hover:bg-blue-400"
                  >
                    Seçili projeleri incele
                    <span aria-hidden="true">↓</span>
                  </a>

                  <a
                    href="/documents/gorkem-serin-frontend-engineer-cv.pdf"
                    target="_blank"
                    rel="noreferrer"
                    className="flex min-h-12 items-center justify-between border border-white/30 px-5 text-sm text-white transition hover:border-white"
                  >
                    CV’yi görüntüle
                    <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-x-8 gap-y-3 border-t border-white/20 pt-5 font-mono text-[9px] uppercase tracking-[0.17em] text-white/60">
            <span>Kuşadası, Türkiye</span>
            <span>Remote</span>
            <span>Open to relocation</span>
            <span>React · Next.js · TypeScript</span>
          </div>
        </div>
      </section>

      <section
        aria-label="Üretim kanıtları"
        className="border-b border-white/20 bg-blue-500 text-black"
      >
        <div className="mx-auto flex max-w-[1500px] snap-x snap-mandatory overflow-x-auto px-5 sm:px-8 lg:px-12">
          {evidence.map((item, index) => (
            <div
              key={item.label}
              className={`min-w-[190px] snap-start py-7 sm:min-w-[220px] ${
                index > 0 ? "border-l border-black/25 px-6" : "pr-6"
              }`}
            >
              <span className="font-mono text-3xl tracking-[-0.05em]">
                {item.value}
              </span>

              <p className="mt-2 text-xs font-medium uppercase tracking-[0.08em] text-black/65">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section
        id="selected-work"
        className="relative px-5 py-24 sm:px-8 sm:py-32 lg:px-12"
      >
        <div className="mx-auto max-w-[1500px]">
          <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-4">
              <div className="lg:sticky lg:top-10">
                <SectionLabel number="01">Shipped / Scaled</SectionLabel>

                <h2 className="mt-7 text-5xl font-light leading-[0.95] tracking-[-0.06em] sm:text-6xl">
                  Cafe Roma
                  <span className="block text-white/35">
                    Mobile QR Product
                  </span>
                </h2>

                <p className="mt-8 max-w-md text-sm leading-7 text-white/70">
                  Cafe Roma’nın AVM ve Sahil lokasyonları için iki ayrı
                  mobile-first QR menü uygulaması geliştirdim. Tekrarlanan
                  frontend değişikliklerini içerik yönetim sistemine
                  taşıyarak operasyonu sadeleştirdim.
                </p>

                <div className="mt-10 grid grid-cols-2 gap-px bg-white/20">
                  <div className="bg-black p-5">
                    <strong className="font-mono text-3xl font-normal text-blue-400">
                      440
                    </strong>
                    <span className="mt-2 block text-xs leading-5 text-white/60">
                      Sanity CMS dokümanı
                    </span>
                  </div>

                  <div className="bg-black p-5">
                    <strong className="font-mono text-3xl font-normal text-blue-400">
                      34
                    </strong>
                    <span className="mt-2 block text-xs leading-5 text-white/60">
                      Canlı menü kategorisi
                    </span>
                  </div>
                </div>

                <div className="mt-8 border-l-2 border-blue-400 pl-5">
                  <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-blue-400">
                    Solved
                  </span>

                  <p className="mt-3 text-sm leading-6 text-white/80">
                    Menü değişiklikleri artık frontend kodu veya yeniden
                    deploy gerektirmiyor.
                  </p>
                </div>

                <p className="mt-8 font-mono text-[9px] uppercase leading-6 tracking-[0.16em] text-white/55">
                  Next.js · TypeScript · Sanity CMS
                  <br />
                  Information Architecture · Responsive UI
                </p>
              </div>
            </div>

            <div className="relative lg:col-span-8">
              <div
                aria-hidden="true"
                className="absolute -left-6 top-20 h-[70%] w-px bg-gradient-to-b from-blue-400 via-blue-400/40 to-transparent"
              />

              <a
                href="https://www.caferoma.com.tr/"
                target="_blank"
                rel="noreferrer"
                className="group block sm:mr-16"
              >
                <div className="mb-3 flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.16em] text-white/60">
                  <span>01-A / AVM</span>
                  <span className="text-blue-400">Live ↗</span>
                </div>

                <ProductImage
                  src="/images/web-development/caferoma-avm-clean.jpg"
                  alt="Cafe Roma AVM mobil QR menü uygulaması"
                  priority
                  className="aspect-[4/3] transition duration-300 group-hover:border-blue-400 sm:aspect-[16/10]"
                />
              </a>

              <a
                href="https://www.caferomasahil.com/"
                target="_blank"
                rel="noreferrer"
                className="group ml-8 mt-8 block sm:ml-20 sm:mt-[-5rem]"
              >
                <div className="mb-3 flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.16em] text-white/60">
                  <span>01-B / SAHİL</span>
                  <span className="text-blue-400">Live ↗</span>
                </div>

                <ProductImage
                  src="/images/web-development/caferoma-sahil-clean.jpg"
                  alt="Cafe Roma Sahil mobil QR menü uygulaması"
                  className="aspect-[4/3] transition duration-300 group-hover:border-blue-400 sm:aspect-[16/10]"
                />
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-white/20 bg-[#050505] px-5 py-24 sm:px-8 sm:py-32 lg:px-12">
        <div className="mx-auto max-w-[1500px]">
          <SectionLabel number="02">Architected / Shipped</SectionLabel>

          <div className="mt-8 grid gap-12 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <h2 className="text-5xl font-light leading-[0.95] tracking-[-0.06em] sm:text-7xl">
                AirportToHotels
                <span className="block text-white/35">
                  Booking Architecture
                </span>
              </h2>
            </div>

            <div className="lg:col-span-5">
              <p className="max-w-xl text-sm leading-7 text-white/70">
                Rota seçiminden ödeme ve rezervasyon yönetimine kadar bütün
                ticari akışı kapsayan üretim ortamındaki havalimanı
                transfer platformu.
              </p>
            </div>
          </div>

          <div className="mt-14 grid grid-cols-2 border-y border-white/20 sm:grid-cols-4">
            {[
              ["01", "Route", "Google Maps validation"],
              ["02", "Vehicle", "Dynamic pricing"],
              ["03", "Passenger", "Authentication"],
              ["04", "Payment", "Confirmation + email"],
            ].map(([number, title, detail], index) => (
              <div
                key={number}
                className={`relative min-h-40 p-5 sm:min-h-48 sm:p-7 ${
                  index > 0 ? "border-l border-white/20" : ""
                } ${index > 1 ? "border-t sm:border-t-0" : ""}`}
              >
                <span className="font-mono text-[10px] text-blue-400">
                  {number}
                </span>

                <h3 className="mt-8 text-xl font-light">{title}</h3>

                <p className="mt-2 text-xs leading-5 text-white/55">
                  {detail}
                </p>

                {index < 3 && (
                  <span
                    aria-hidden="true"
                    className="absolute -right-2 top-1/2 z-10 hidden size-4 items-center justify-center bg-blue-400 text-[10px] text-black sm:flex"
                  >
                    →
                  </span>
                )}
              </div>
            ))}
          </div>

          <a
            href="https://www.airporttohotels.com/"
            target="_blank"
            rel="noreferrer"
            className="group mt-12 block"
          >
            <div className="mb-4 flex flex-wrap items-center justify-between gap-4">
              <p className="font-mono text-[9px] uppercase tracking-[0.17em] text-white/60">
                Next.js · TypeScript · PostgreSQL · Neon · Vercel
              </p>

              <span className="text-sm text-blue-400">
                Canlı sistemi incele ↗
              </span>
            </div>

            <ProductImage
              src="/images/web-development/airport-to-hotels.webp"
              alt="AirportToHotels rezervasyon platformu"
              className="aspect-[4/3] transition duration-300 group-hover:border-blue-400 sm:aspect-[16/8]"
            />
          </a>

          <div className="mt-10 grid gap-px bg-white/20 sm:grid-cols-3">
            {[
              ["03", "Desteklenen para birimi"],
              ["FULL", "Ürün akışı sahipliği"],
              ["LIVE", "Production booking system"],
            ].map(([value, label]) => (
              <div key={label} className="bg-[#050505] p-6">
                <strong className="font-mono text-2xl font-normal text-blue-400">
                  {value}
                </strong>
                <p className="mt-2 text-xs text-white/60">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-24 sm:px-8 sm:py-32 lg:px-12">
        <div className="mx-auto max-w-[1500px]">
          <div className="grid gap-14 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-7">
              <a
                href="https://fion-dashboard.vercel.app/"
                target="_blank"
                rel="noreferrer"
                className="group block lg:sticky lg:top-10"
              >
                <div className="mb-4 flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.17em]">
                  <span className="text-white/60">
                    Internal operations tool
                  </span>
                  <span className="text-blue-400">Open dashboard ↗</span>
                </div>

                <ProductImage
                  src="/images/web-development/fion-dashboard.jpg"
                  alt="FION içerik planlama dashboard arayüzü"
                  className="aspect-[4/3] transition duration-300 group-hover:border-blue-400 sm:aspect-[16/10]"
                />
              </a>
            </div>

            <div className="lg:col-span-5">
              <SectionLabel number="03">Built / Internal Tool</SectionLabel>

              <h2 className="mt-7 text-5xl font-light leading-[0.95] tracking-[-0.06em] sm:text-6xl">
                FION
                <span className="block text-white/35">
                  Role-based workflow
                </span>
              </h2>

              <p className="mt-8 max-w-lg text-sm leading-7 text-white/70">
                Ajans içindeki hatırlatmaları, günlük planlamayı ve üretim
                görünürlüğünü üç farklı kullanıcı rolüne göre merkezileştiren
                responsive operasyon aracı.
              </p>

              <div className="mt-12 space-y-3">
                {[
                  {
                    number: "01",
                    role: "Manager",
                    detail:
                      "Şirketler, görevler ve deadline görünürlüğü.",
                  },
                  {
                    number: "02",
                    role: "Videographer",
                    detail:
                      "Çekim ve içerik üretim planlarının takibi.",
                  },
                  {
                    number: "03",
                    role: "Designer",
                    detail:
                      "Tasarım işlerinin ve teslim süreçlerinin yönetimi.",
                  },
                ].map((item) => (
                  <div
                    key={item.role}
                    className="group grid grid-cols-[48px_1fr] border border-white/20 transition hover:border-blue-400"
                  >
                    <div className="flex items-center justify-center border-r border-white/20 font-mono text-[10px] text-blue-400">
                      {item.number}
                    </div>

                    <div className="p-5">
                      <h3 className="text-lg font-light">{item.role}</h3>
                      <p className="mt-2 text-xs leading-5 text-white/55">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 border-l-2 border-blue-400 pl-5">
                <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-blue-400">
                  Built
                </span>

                <p className="mt-3 text-sm leading-6 text-white/80">
                  Üç kullanıcı rolü için ayrı bilgi hiyerarşisi ve
                  role-specific ekranlar.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-white/20 bg-[#050505] py-24">
        <div className="mx-auto max-w-[1500px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <SectionLabel number="04">Selected Archive</SectionLabel>

              <h2 className="mt-6 text-4xl font-light tracking-[-0.05em] sm:text-5xl">
                Diğer çalışmalar
              </h2>
            </div>

            <p className="max-w-md text-sm leading-7 text-white/60">
              Farklı sektörler, kullanıcı ihtiyaçları ve teknik kapsamlar
              için geliştirilmiş seçili arayüz çalışmaları.
            </p>
          </div>
        </div>

        <div className="mx-auto mt-12 flex max-w-[1600px] snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 sm:px-8 lg:grid lg:grid-cols-4 lg:overflow-visible lg:px-12">
          {archiveProjects.map((project) => (
            <a
              key={project.id}
              href={project.href}
              target="_blank"
              rel="noreferrer"
              className="group min-w-[82vw] snap-center border border-white/20 bg-black transition hover:border-blue-400 sm:min-w-[420px] lg:min-w-0"
            >
              <div className="relative aspect-[16/10] overflow-hidden border-b border-white/20">
                <Image
                  src={project.image}
                  alt={`${project.title} arayüzü`}
                  fill
                  sizes="(max-width: 768px) 82vw, 25vw"
                  className="object-cover object-top transition duration-500 group-hover:scale-[1.025]"
                />
              </div>

              <div className="p-5">
                <div className="flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.16em]">
                  <span className="text-blue-400">{project.id}</span>
                  <span className="text-white/50">{project.category}</span>
                </div>

                <h3 className="mt-6 text-2xl font-light tracking-[-0.03em]">
                  {project.title}
                </h3>

                <p className="mt-4 min-h-16 text-sm leading-6 text-white/60">
                  {project.description}
                </p>

                <div className="mt-7 flex items-end justify-between gap-4 border-t border-white/15 pt-4">
                  <span className="font-mono text-[8px] uppercase leading-5 tracking-[0.13em] text-white/45">
                    {project.stack}
                  </span>

                  <span className="shrink-0 text-blue-400">↗</span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </section>

      <section className="px-5 py-24 sm:px-8 sm:py-32 lg:px-12">
        <div className="mx-auto max-w-[1500px]">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <SectionLabel number="05">Engineering Scope</SectionLabel>

              <h2 className="mt-6 text-4xl font-light leading-tight tracking-[-0.05em] sm:text-5xl">
                Tasarımdan
                <br />
                production’a.
              </h2>
            </div>

            <div className="border-t border-white/20 lg:col-span-8">
              {skills.map((skill) => (
                <div
                  key={skill.number}
                  className="grid gap-4 border-b border-white/20 py-7 sm:grid-cols-[70px_180px_1fr] sm:items-start"
                >
                  <span className="font-mono text-[10px] text-blue-400">
                    {skill.number}
                  </span>

                  <h3 className="text-lg font-light">{skill.title}</h3>

                  <p className="text-sm leading-6 text-white/60">
                    {skill.items}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-blue-500 px-5 py-20 text-black sm:px-8 sm:py-24 lg:px-12">
        <div className="mx-auto max-w-[1500px]">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-black/60">
            Open to opportunities / 2026
          </p>

          <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:items-end">
            <h2 className="text-5xl font-light leading-[0.9] tracking-[-0.065em] sm:text-7xl lg:col-span-8 lg:text-8xl">
              Bir sonraki ürünü
              <br />
              birlikte geliştirelim.
            </h2>

            <div className="flex flex-col gap-3 lg:col-span-4">
              <a
                href="mailto:gorkemserin@outlook.com"
                className="flex min-h-14 items-center justify-between bg-black px-5 text-sm text-white transition hover:bg-black/80"
              >
                İletişime geç
                <span>↗</span>
              </a>

              <a
                href="/documents/gorkem-serin-frontend-engineer-cv.pdf"
                target="_blank"
                rel="noreferrer"
                className="flex min-h-14 items-center justify-between border border-black/40 px-5 text-sm transition hover:border-black"
              >
                CV’yi görüntüle
                <span>↗</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className="px-5 py-8 sm:px-8 lg:px-12">
        <div className="mx-auto flex max-w-[1500px] flex-col gap-4 font-mono text-[9px] uppercase tracking-[0.16em] text-white/55 sm:flex-row sm:items-center sm:justify-between">
          <p>Görkem Serin — Frontend Engineer</p>

          <div className="flex flex-wrap gap-6">
            <a
              href="mailto:gorkemserin@outlook.com"
              className="transition hover:text-white"
            >
              Email
            </a>

            <Link href="/" className="transition hover:text-white">
              Polymath Archive
            </Link>
          </div>
        </div>
      </footer>
    </main>
  );
}