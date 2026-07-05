import React, { useState, useEffect, useRef } from "react";
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  BarChart,
  Bar,
  XAxis,
  YAxis,
} from "recharts";
import {
  Menu,
  X,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Users,
  Home,
  GraduationCap,
  Heart,
  Phone,
  Mail,
  MessageCircle,
  ArrowDown,
  Clock,
  Navigation,
  Store,
  FileText,
  Search,
} from "lucide-react";

// ─── HOOKS ──────────────────────────────────────────────────────────────────

function useScrollY() {
  const [scrollY, setScrollY] = useState(0);
  useEffect(() => {
    const handler = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);
  return scrollY;
}

function useInView(threshold = 0.12) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setInView(true);
      },
      { threshold }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, inView };
}

function useCountUp(target: number, inView: boolean, duration = 1800) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const steps = Math.ceil(duration / 16);
    let current = 0;
    const inc = target / steps;
    const timer = setInterval(() => {
      current += inc;
      if (current >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [inView, target, duration]);
  return count;
}

// ─── IMAGES ──────────────────────────────────────────────────────────────────

const IMG = {
  hero: "https://images.unsplash.com/photo-1638002586640-58c116064b41?w=1920&h=1080&fit=crop&auto=format",
  villageLake: "https://images.unsplash.com/photo-1781859690654-7d9c750634c4?w=800&h=600&fit=crop&auto=format",
  greenHills: "https://images.unsplash.com/photo-1781859690315-3adc61c79975?w=800&h=600&fit=crop&auto=format",
  windingRoad: "https://images.unsplash.com/photo-1781859690459-9c18c568a926?w=800&h=600&fit=crop&auto=format",
  riceTerraces: "https://images.unsplash.com/photo-1779384584382-76ebca93f83a?w=800&h=600&fit=crop&auto=format",
  aerialView: "https://images.unsplash.com/photo-1548741395-2ac0057be631?w=800&h=600&fit=crop&auto=format",
  communityWomen: "https://images.unsplash.com/photo-1658061927500-7c55a64af6c5?w=800&h=600&fit=crop&auto=format",
  communityGroup: "https://images.unsplash.com/photo-1722252799188-87e1db708544?w=800&h=600&fit=crop&auto=format",
  greenPond: "https://images.unsplash.com/photo-1688742010517-73038ef0ddfc?w=800&h=600&fit=crop&auto=format",
  whiteBuilding: "https://images.unsplash.com/photo-1777819754504-29b6876a654c?w=800&h=600&fit=crop&auto=format",
  mountainStairs: "https://images.unsplash.com/photo-1780287529485-b4198cd69dd4?w=800&h=600&fit=crop&auto=format",
  greenMountain: "https://images.unsplash.com/photo-1568516475772-498b4379829c?w=800&h=600&fit=crop&auto=format",
  mistVillage: "https://images.unsplash.com/photo-1770122611224-3a0db751b387?w=800&h=600&fit=crop&auto=format",
};

// ─── SHARED COMPONENTS ───────────────────────────────────────────────────────

function SectionTitle({
  badge,
  title,
  subtitle,
  light = false,
}: {
  badge?: string;
  title: string;
  subtitle?: string;
  light?: boolean;
}) {
  return (
    <div className="text-center mb-12">
      {badge && (
        <span
          className="inline-block px-4 py-1 rounded-full text-sm font-semibold mb-4"
          style={{
            backgroundColor: light
              ? "rgba(232,170,61,0.2)"
              : "rgba(181,101,46,0.1)",
            color: light ? "#E8AA3D" : "#B5652E",
          }}
        >
          {badge}
        </span>
      )}
      <h2
        className="text-4xl md:text-5xl font-bold mb-4 leading-tight"
        style={{
          fontFamily: "'Fraunces', serif",
          color: light ? "#FAF6EC" : "#1F4D36",
        }}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className="text-base md:text-lg max-w-2xl mx-auto leading-relaxed"
          style={{
            color: light ? "rgba(250,246,236,0.72)" : "rgba(35,43,36,0.65)",
          }}
        >
          {subtitle}
        </p>
      )}
      <div className="mt-5 flex items-center justify-center gap-2">
        <div
          className="h-px w-10"
          style={{
            backgroundColor: light ? "#E8AA3D" : "#1F4D36",
            opacity: 0.35,
          }}
        />
        <div
          className="w-2 h-2 rounded-full"
          style={{ backgroundColor: light ? "#E8AA3D" : "#B5652E" }}
        />
        <div
          className="h-px w-10"
          style={{
            backgroundColor: light ? "#E8AA3D" : "#1F4D36",
            opacity: 0.35,
          }}
        />
      </div>
    </div>
  );
}

function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const { ref, inView } = useInView();
  return (
    <div
      ref={ref}
      className={className}
      style={{
        transition: `opacity 0.65s ease ${delay}s, transform 0.65s ease ${delay}s`,
        opacity: inView ? 1 : 0,
        transform: inView ? "translateY(0)" : "translateY(26px)",
      }}
    >
      {children}
    </div>
  );
}

// ─── NAVBAR ──────────────────────────────────────────────────────────────────

const NAV = [
  { label: "Beranda", href: "#beranda" },
  { label: "Profil Desa", href: "#profil" },
  { label: "Data & Statistik", href: "#statistik" },
  { label: "Pemerintahan", href: "#pemerintahan" },
  { label: "Wisata", href: "#wisata" },
  { label: "UMKM", href: "#umkm" },
  { label: "Berita", href: "#berita" },
  { label: "Galeri", href: "#galeri" },
  { label: "Layanan", href: "#layanan" },
];

function Navbar() {
  const scrollY = useScrollY();
  const [open, setOpen] = useState(false);
  const solid = scrollY > 60;

  const go = (href: string) => {
    setOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <nav
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
        style={{
          backgroundColor: solid ? "rgba(250,246,236,0.97)" : "transparent",
          backdropFilter: solid ? "blur(12px)" : "none",
          boxShadow: solid ? "0 2px 24px rgba(31,77,54,0.1)" : "none",
        }}
      >
        <div className="max-w-7xl mx-auto px-4 md:px-8 h-16 flex items-center justify-between">
          <button
            onClick={() => go("#beranda")}
            className="flex items-center gap-3 flex-shrink-0"
          >
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center"
              style={{
                background: "linear-gradient(135deg, #1F4D36 0%, #3E7A56 100%)",
              }}
            >
              <svg
                viewBox="0 0 32 32"
                className="w-5 h-5"
                fill="none"
                stroke="#FAF6EC"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M16 4 L6 18 H26 Z" />
                <path d="M10 18 L6 26 H26 L22 18" />
                <ellipse cx="16" cy="11" rx="2.5" ry="1.5" fill="#E8AA3D" stroke="none" />
              </svg>
            </div>
            <div className="leading-tight">
              <div
                className="font-bold text-sm"
                style={{
                  fontFamily: "'Fraunces', serif",
                  color: solid ? "#1F4D36" : "#FAF6EC",
                }}
              >
                Desa Cibodas
              </div>
              <div
                className="text-xs"
                style={{ color: solid ? "#B5652E" : "#E8AA3D" }}
              >
                Sukatani · Purwakarta
              </div>
            </div>
          </button>

          <div className="hidden xl:flex items-center gap-1">
            {NAV.map((item) => (
              <button
                key={item.label}
                onClick={() => go(item.href)}
                className="px-3 py-2 rounded-lg text-sm font-medium relative group transition-colors"
                style={{ color: solid ? "#232B24" : "#FAF6EC" }}
              >
                {item.label}
                <span
                  className="absolute bottom-1 left-1/2 -translate-x-1/2 h-0.5 w-0 group-hover:w-4/5 transition-all duration-300 rounded-full"
                  style={{
                    backgroundColor: solid ? "#1F4D36" : "#E8AA3D",
                  }}
                />
              </button>
            ))}
          </div>

          <div className="hidden xl:block">
            <button
              onClick={() => go("#kontak")}
              className="px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-200 hover:scale-105 active:scale-95"
              style={{ backgroundColor: "#1F4D36", color: "#FAF6EC" }}
            >
              Hubungi Kami
            </button>
          </div>

          <button
            onClick={() => setOpen(true)}
            className="xl:hidden p-2 rounded-lg"
            style={{ color: solid ? "#1F4D36" : "#FAF6EC" }}
            aria-label="Buka menu navigasi"
          >
            <Menu size={24} />
          </button>
        </div>
      </nav>

      {open && (
        <div className="fixed inset-0 z-[100]">
          <div
            className="absolute inset-0 bg-black/40"
            onClick={() => setOpen(false)}
          />
          <div
            className="absolute right-0 top-0 bottom-0 w-72 flex flex-col shadow-2xl"
            style={{ backgroundColor: "#FAF6EC" }}
          >
            <div
              className="flex items-center justify-between px-5 py-4 border-b"
              style={{ borderColor: "rgba(31,77,54,0.1)" }}
            >
              <span
                className="font-bold"
                style={{
                  fontFamily: "'Fraunces', serif",
                  color: "#1F4D36",
                }}
              >
                Menu Navigasi
              </span>
              <button
                onClick={() => setOpen(false)}
                style={{ color: "#1F4D36" }}
                aria-label="Tutup menu"
              >
                <X size={22} />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-1">
              {NAV.map((item) => (
                <button
                  key={item.label}
                  onClick={() => go(item.href)}
                  className="text-left px-4 py-3 rounded-xl font-medium text-sm transition-colors hover:bg-green-50"
                  style={{ color: "#232B24" }}
                >
                  {item.label}
                </button>
              ))}
              <button
                onClick={() => go("#kontak")}
                className="mt-4 px-4 py-3 rounded-xl font-semibold text-sm text-center transition-all hover:opacity-90"
                style={{ backgroundColor: "#1F4D36", color: "#FAF6EC" }}
              >
                Hubungi Kami
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

// ─── HERO ────────────────────────────────────────────────────────────────────

function Hero() {
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 80);
    return () => clearTimeout(t);
  }, []);

  const goTo = (href: string) =>
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section
      id="beranda"
      className="relative flex flex-col"
      style={{ minHeight: "92vh" }}
    >
      <div
        className="absolute inset-0"
        style={{ backgroundColor: "#1a3d2b" }}
      >
        <img
          src={IMG.hero}
          alt="Pemandangan perbukitan hijau Desa Cibodas yang asri"
          className="w-full h-full object-cover"
          style={{ opacity: 0.65, objectPosition: "center 35%" }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to top, #1F4D36 0%, rgba(31,77,54,0.55) 45%, rgba(10,20,14,0.25) 100%)",
          }}
        />
      </div>

      <div className="relative flex-1 flex flex-col items-center justify-center text-center px-4 pt-20">
        <div
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-medium mb-6"
          style={{
            backgroundColor: "rgba(232,170,61,0.18)",
            color: "#E8AA3D",
            border: "1px solid rgba(232,170,61,0.32)",
            opacity: loaded ? 1 : 0,
            transition: "opacity 0.8s ease 0.05s",
          }}
        >
          <MapPin size={13} />
          Kecamatan Sukatani, Kabupaten Purwakarta, Jawa Barat 41167
        </div>

        <h1
          className="text-5xl md:text-6xl lg:text-7xl font-bold mb-5 leading-tight max-w-4xl"
          style={{
            fontFamily: "'Fraunces', serif",
            color: "#FAF6EC",
            opacity: loaded ? 1 : 0,
            transform: loaded ? "translateY(0)" : "translateY(22px)",
            transition: "opacity 0.85s ease 0.15s, transform 0.85s ease 0.15s",
          }}
        >
          Selamat Datang di{" "}
          <span style={{ color: "#E8AA3D" }}>Desa Cibodas</span>
        </h1>

        <p
          className="text-lg md:text-xl mb-10 max-w-2xl leading-relaxed"
          style={{
            color: "rgba(250,246,236,0.82)",
            opacity: loaded ? 1 : 0,
            transform: loaded ? "translateY(0)" : "translateY(18px)",
            transition: "opacity 0.85s ease 0.3s, transform 0.85s ease 0.3s",
          }}
        >
          Desa Wisata di Kaki Bukit Sukatani, Purwakarta — Sejuk, Asri, dan
          Penuh Cerita
        </p>

        <div
          className="flex flex-wrap justify-center gap-4"
          style={{
            opacity: loaded ? 1 : 0,
            transform: loaded ? "translateY(0)" : "translateY(14px)",
            transition: "opacity 0.85s ease 0.45s, transform 0.85s ease 0.45s",
          }}
        >
          <button
            onClick={() => goTo("#profil")}
            className="px-7 py-3.5 rounded-full font-semibold text-sm transition-all duration-200 hover:scale-105 active:scale-95"
            style={{
              backgroundColor: "rgba(250,246,236,0.12)",
              color: "#FAF6EC",
              border: "2px solid rgba(250,246,236,0.45)",
              backdropFilter: "blur(8px)",
            }}
          >
            Jelajahi Desa
          </button>
          <button
            onClick={() => goTo("#wisata")}
            className="px-7 py-3.5 rounded-full font-semibold text-sm transition-all duration-200 hover:scale-105 active:scale-95"
            style={{ backgroundColor: "#E8AA3D", color: "#1F4D36" }}
          >
            Kunjungi Hidden Valley Hills
          </button>
        </div>
      </div>

      <div className="relative z-10 px-4 pb-8 mt-8">
        <div
          className="max-w-3xl mx-auto rounded-2xl overflow-hidden"
          style={{
            backgroundColor: "rgba(10,26,17,0.7)",
            backdropFilter: "blur(14px)",
            border: "1px solid rgba(232,170,61,0.22)",
          }}
        >
          <div
            className="grid grid-cols-2 md:grid-cols-4"
            style={{ borderColor: "rgba(232,170,61,0.14)" }}
          >
            {[
              { label: "Total Penduduk", value: "4.478", unit: " jiwa" },
              { label: "Kepala Keluarga", value: "1.505", unit: " KK" },
              { label: "Kepadatan", value: "550", unit: " jiwa/km²" },
              { label: "Masa Jabatan", value: "2021–2027", unit: "" },
            ].map((s, i) => (
              <div
                key={s.label}
                className="flex flex-col items-center py-4 px-3"
                style={{
                  borderRight:
                    i < 3
                      ? "1px solid rgba(232,170,61,0.14)"
                      : undefined,
                }}
              >
                <span
                  className="text-xl md:text-2xl font-bold"
                  style={{
                    fontFamily: "'Fraunces', serif",
                    color: "#E8AA3D",
                  }}
                >
                  {s.value}
                  {s.unit}
                </span>
                <span
                  className="text-xs mt-1 text-center"
                  style={{ color: "rgba(250,246,236,0.6)" }}
                >
                  {s.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <button
        onClick={() => goTo("#profil")}
        className="absolute bottom-36 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5"
        style={{ color: "rgba(250,246,236,0.5)" }}
        aria-label="Scroll ke bawah"
      >
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <div className="animate-bounce">
          <ArrowDown size={18} />
        </div>
      </button>
    </section>
  );
}

// ─── PROFIL DESA ─────────────────────────────────────────────────────────────

function ProfilDesa() {
  const [tab, setTab] = useState(0);
  const tabs = ["Sejarah Singkat", "Letak Geografis", "Visi & Misi", "Batas Wilayah"];

  const placeholder = (title: string, hint: string) => (
    <div
      className="rounded-2xl p-5 border-2 border-dashed mb-5"
      style={{
        borderColor: "#B5652E",
        backgroundColor: "rgba(181,101,46,0.05)",
      }}
    >
      <div className="flex items-start gap-3">
        <div
          className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 text-white text-xs font-bold"
          style={{ backgroundColor: "#B5652E" }}
        >
          !
        </div>
        <div>
          <p className="font-semibold text-sm mb-1" style={{ color: "#B5652E" }}>
            {title}
          </p>
          <p
            className="text-sm leading-relaxed"
            style={{ color: "rgba(35,43,36,0.65)" }}
          >
            {hint}
          </p>
        </div>
      </div>
    </div>
  );

  const contents = [
    <div key="sejarah">
      {placeholder(
        "Placeholder — Sejarah Desa",
        "[Isi dengan sejarah singkat Desa Cibodas dari kantor desa atau sumber resmi setempat: asal-usul nama, tokoh pendiri, peristiwa penting, dan perkembangan desa dari masa ke masa.]"
      )}
      <div
        className="rounded-2xl p-5"
        style={{ backgroundColor: "rgba(79,132,168,0.08)" }}
      >
        <h3
          className="font-bold mb-2 text-base"
          style={{ fontFamily: "'Fraunces', serif", color: "#1F4D36" }}
        >
          Fakta Menarik
        </h3>
        <p className="text-sm leading-relaxed" style={{ color: "rgba(35,43,36,0.75)" }}>
          Nama <strong>Cibodas</strong> berakar dari bahasa Sunda — kata{" "}
          <em>"Ci"</em> yang lekat dengan makna sumber air atau sungai kecil.
          Pola penamaan ini sangat umum di desa-desa Jawa Barat dan
          mencerminkan kekayaan alam berupa sumber air yang menjadi sumber
          kehidupan warga sejak lama.
        </p>
      </div>
    </div>,

    <div key="geo" className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {[
          { e: "📍", l: "Kecamatan", v: "Sukatani" },
          { e: "🏛️", l: "Kabupaten", v: "Purwakarta" },
          { e: "🌐", l: "Provinsi", v: "Jawa Barat" },
          { e: "📮", l: "Kode Pos", v: "41167" },
          { e: "⛰️", l: "Topografi", v: "Berbukit (±333 mdpl)" },
          { e: "🚗", l: "Tol Jatiluhur", v: "±13 km" },
          { e: "🚗", l: "Tol Sadang", v: "±22 km" },
          { e: "🏔️", l: "Gunung Terdekat", v: "Bongkok, Parang, Lembu, Cupu" },
        ].map((r) => (
          <div
            key={r.l}
            className="flex items-center gap-3 p-4 rounded-xl"
            style={{ backgroundColor: "rgba(31,77,54,0.06)" }}
          >
            <span className="text-2xl leading-none">{r.e}</span>
            <div>
              <p
                className="text-xs font-semibold"
                style={{ color: "#B5652E" }}
              >
                {r.l}
              </p>
              <p className="text-sm font-medium" style={{ color: "#232B24" }}>
                {r.v}
              </p>
            </div>
          </div>
        ))}
      </div>
      <div
        className="rounded-2xl overflow-hidden h-44 relative"
        style={{ backgroundColor: "#7ba88a" }}
      >
        <img
          src={IMG.villageLake}
          alt="Pemandangan desa dan danau di perbukitan Cibodas"
          className="w-full h-full object-cover"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to top, rgba(31,77,54,0.65) 0%, transparent 55%)",
          }}
        />
        <div
          className="absolute bottom-3 left-4 text-sm font-medium"
          style={{ color: "#FAF6EC" }}
        >
          Kawasan Desa Cibodas & Waduk Jatiluhur
        </div>
      </div>
    </div>,

    <div key="visimisi">
      {placeholder(
        "Placeholder — Visi & Misi Resmi",
        "[Isi dengan visi dan misi resmi Pemerintah Desa Cibodas periode 2021–2027 sesuai dokumen RPJMDes atau peraturan desa yang ditetapkan oleh Kepala Desa Cep Supriatna.]"
      )}
      <div
        className="rounded-2xl p-6 text-center"
        style={{ backgroundColor: "rgba(232,170,61,0.08)" }}
      >
        <p
          className="text-base italic leading-relaxed"
          style={{ color: "rgba(35,43,36,0.7)" }}
        >
          "Mari bersama membangun Desa Cibodas yang maju, transparan, dan
          sejahtera."
        </p>
        <p className="text-sm mt-3" style={{ color: "#B5652E" }}>
          — Cep Supriatna, Kepala Desa Cibodas 2021–2027
        </p>
      </div>
    </div>,

    <div key="batas" className="space-y-3">
      {[
        { dir: "↑ Utara", v: "Berbatasan dengan desa/kelurahan di Kecamatan Sukatani" },
        { dir: "↓ Selatan", v: "Berbatasan dengan desa/kelurahan di Kecamatan Sukatani" },
        { dir: "→ Timur", v: "Berbatasan dengan desa/kelurahan di Kecamatan Sukatani" },
        { dir: "← Barat", v: "Berbatasan dengan desa/kelurahan di Kecamatan Sukatani" },
      ].map((b) => (
        <div
          key={b.dir}
          className="flex items-start gap-4 p-4 rounded-xl"
          style={{ backgroundColor: "rgba(31,77,54,0.06)" }}
        >
          <span
            className="text-sm font-bold w-20 flex-shrink-0 pt-0.5"
            style={{ color: "#1F4D36" }}
          >
            {b.dir}
          </span>
          <span className="text-sm" style={{ color: "rgba(35,43,36,0.7)" }}>
            {b.v}{" "}
            <span
              className="text-xs italic"
              style={{ color: "#B5652E" }}
            >
              [konfirmasi ke kantor desa]
            </span>
          </span>
        </div>
      ))}
      <div
        className="rounded-2xl overflow-hidden h-44 mt-3"
        style={{ backgroundColor: "#9dc4a8" }}
      >
        <img
          src={IMG.aerialView}
          alt="Pemandangan aerial kawasan Desa Cibodas"
          className="w-full h-full object-cover"
        />
      </div>
    </div>,
  ];

  return (
    <section
      id="profil"
      className="py-20 px-4"
      style={{ backgroundColor: "#FAF6EC" }}
    >
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <SectionTitle
            badge="Mengenal Desa"
            title="Profil Desa Cibodas"
            subtitle="Desa berbukit yang sejuk di kaki Gunung Bongkok dan Gunung Parang, dikelilingi alam yang kaya dan budaya Sunda yang hangat."
          />
        </Reveal>

        <Reveal delay={0.1}>
          <div className="flex flex-col lg:flex-row gap-6">
            <div className="flex flex-row lg:flex-col gap-2 lg:w-52 flex-shrink-0 overflow-x-auto">
              {tabs.map((t, i) => (
                <button
                  key={t}
                  onClick={() => setTab(i)}
                  className="text-left px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 flex-shrink-0"
                  style={{
                    backgroundColor:
                      tab === i ? "#1F4D36" : "rgba(31,77,54,0.06)",
                    color: tab === i ? "#FAF6EC" : "#232B24",
                    borderLeft:
                      tab === i
                        ? "4px solid #E8AA3D"
                        : "4px solid transparent",
                  }}
                >
                  {t}
                </button>
              ))}
            </div>
            <div className="flex-1">
              <div
                key={tab}
                style={{ animation: "fadeSlideIn 0.3s ease" }}
              >
                {contents[tab]}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

// ─── STATISTIK ────────────────────────────────────────────────────────────────

function StatCard({
  icon,
  label,
  target,
  suffix = "",
  color,
}: {
  icon: React.ReactNode;
  label: string;
  target: number;
  suffix?: string;
  color: string;
}) {
  const { ref, inView } = useInView();
  const count = useCountUp(target, inView);
  return (
    <div
      ref={ref}
      className="rounded-2xl p-5 flex flex-col items-center text-center transition-all duration-300 hover:-translate-y-1.5"
      style={{
        backgroundColor: "#fff",
        boxShadow: "0 4px 20px rgba(31,77,54,0.08)",
        border: "1px solid rgba(31,77,54,0.07)",
      }}
    >
      <div
        className="w-11 h-11 rounded-xl flex items-center justify-center mb-3"
        style={{ backgroundColor: `${color}18`, color }}
      >
        {icon}
      </div>
      <div
        className="text-3xl md:text-4xl font-bold mb-1.5"
        style={{ fontFamily: "'Fraunces', serif", color }}
      >
        {count.toLocaleString("id")}
        {suffix}
      </div>
      <div
        className="text-xs leading-tight"
        style={{ color: "rgba(35,43,36,0.55)" }}
      >
        {label}
      </div>
    </div>
  );
}

function Statistik() {
  const { ref: chartRef, inView: chartIn } = useInView();

  const genderData = [
    { name: "Laki-laki", value: 2318, color: "#1F4D36" },
    { name: "Perempuan", value: 2160, color: "#B5652E" },
  ];
  const eduData = [
    { name: "SD (Negeri)", murid: 551 },
    { name: "TK (Swasta)", murid: 102 },
  ];

  return (
    <section
      id="statistik"
      className="py-20 px-4"
      style={{ backgroundColor: "#F0EBE0" }}
    >
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <SectionTitle
            badge="Data & Statistik"
            title="Desa Cibodas dalam Angka"
            subtitle="Kependudukan, pendidikan, dan fasilitas kesehatan berdasarkan data Prodeskel Kemendagri."
          />
        </Reveal>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
          <StatCard
            icon={<Users size={20} />}
            label="Total Penduduk"
            target={4478}
            suffix=" jiwa"
            color="#1F4D36"
          />
          <StatCard
            icon={<Home size={20} />}
            label="Kepala Keluarga"
            target={1505}
            suffix=" KK"
            color="#B5652E"
          />
          <StatCard
            icon={<Users size={20} />}
            label="Penduduk Laki-laki"
            target={2318}
            suffix=" jiwa"
            color="#1F4D36"
          />
          <StatCard
            icon={<Users size={20} />}
            label="Penduduk Perempuan"
            target={2160}
            suffix=" jiwa"
            color="#B5652E"
          />
          <StatCard
            icon={<GraduationCap size={20} />}
            label="Murid SD"
            target={551}
            color="#E8AA3D"
          />
          <StatCard
            icon={<Heart size={20} />}
            label="Unit Posyandu"
            target={5}
            color="#4F84A8"
          />
        </div>

        <div ref={chartRef} className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div
            className="rounded-2xl p-6"
            style={{
              backgroundColor: "#fff",
              boxShadow: "0 4px 20px rgba(31,77,54,0.08)",
            }}
          >
            <h3
              className="font-bold mb-1 text-lg"
              style={{ fontFamily: "'Fraunces', serif", color: "#1F4D36" }}
            >
              Rasio Penduduk
            </h3>
            <p
              className="text-xs mb-4"
              style={{ color: "rgba(35,43,36,0.5)" }}
            >
              Laki-laki vs Perempuan
            </p>
            <div className="h-48">
              {chartIn && (
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={genderData}
                      cx="50%"
                      cy="50%"
                      innerRadius={52}
                      outerRadius={82}
                      paddingAngle={3}
                      dataKey="value"
                    >
                      {genderData.map((entry, i) => (
                        <Cell key={i} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip
                      formatter={(v: number) => [
                        `${v.toLocaleString("id")} jiwa`,
                      ]}
                    />
                  </PieChart>
                </ResponsiveContainer>
              )}
            </div>
            <div className="flex justify-center gap-6 mt-2">
              {genderData.map((d) => (
                <div key={d.name} className="flex items-center gap-2 text-xs">
                  <div
                    className="w-3 h-3 rounded-sm"
                    style={{ backgroundColor: d.color }}
                  />
                  <span style={{ color: "rgba(35,43,36,0.65)" }}>
                    {d.name}: {d.value.toLocaleString("id")}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div
            className="rounded-2xl p-6"
            style={{
              backgroundColor: "#fff",
              boxShadow: "0 4px 20px rgba(31,77,54,0.08)",
            }}
          >
            <h3
              className="font-bold mb-1 text-lg"
              style={{ fontFamily: "'Fraunces', serif", color: "#1F4D36" }}
            >
              Jumlah Murid
            </h3>
            <p
              className="text-xs mb-4"
              style={{ color: "rgba(35,43,36,0.5)" }}
            >
              Per jenjang pendidikan
            </p>
            <div className="h-48">
              {chartIn && (
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={eduData} barSize={48}>
                    <XAxis
                      dataKey="name"
                      tick={{ fontSize: 11, fill: "rgba(35,43,36,0.55)" }}
                    />
                    <YAxis tick={{ fontSize: 11, fill: "rgba(35,43,36,0.55)" }} />
                    <Tooltip
                      formatter={(v: number) => [`${v} murid`]}
                    />
                    <Bar dataKey="murid" fill="#1F4D36" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              )}
            </div>
          </div>
        </div>

        <p
          className="text-center text-xs mt-5"
          style={{ color: "rgba(35,43,36,0.4)" }}
        >
          Data per 20 Januari 2022 — sumber Prodeskel Kemendagri.{" "}
          <button
            onClick={() =>
              document
                .querySelector("#kontak")
                ?.scrollIntoView({ behavior: "smooth" })
            }
            className="underline"
            style={{ color: "#B5652E" }}
          >
            Perlu data terbaru? Hubungi kantor desa.
          </button>
        </p>
      </div>
    </section>
  );
}

// ─── PETA WILAYAH ─────────────────────────────────────────────────────────────

interface Pin {
  id: string;
  x: number;
  y: number;
  label: string;
  cat: string;
  color: string;
}

function PetaWilayah() {
  const [active, setActive] = useState<string | null>(null);

  const pins: Pin[] = [
    { id: "kantor", x: 50, y: 50, label: "Kantor Desa Cibodas", cat: "Pemerintahan", color: "#1F4D36" },
    { id: "sd", x: 33, y: 42, label: "SD Negeri Cibodas (551 murid)", cat: "Pendidikan", color: "#4F84A8" },
    { id: "tk", x: 62, y: 38, label: "TK (2 unit, 102 murid)", cat: "Pendidikan", color: "#4F84A8" },
    { id: "posyandu", x: 41, y: 63, label: "Posyandu Teratai 2", cat: "Kesehatan", color: "#B5652E" },
    { id: "hvh", x: 71, y: 27, label: "Hidden Valley Hills ★", cat: "Wisata", color: "#E8AA3D" },
    { id: "lapangan", x: 51, y: 60, label: "Lapangan Desa", cat: "Fasilitas", color: "#3E7A56" },
    { id: "bumdes", x: 44, y: 53, label: "BUMDes Cibodas", cat: "Ekonomi", color: "#B5652E" },
  ];

  const legendItems = [
    { color: "#1F4D36", label: "Pemerintahan" },
    { color: "#4F84A8", label: "Pendidikan" },
    { color: "#B5652E", label: "Kesehatan/Ekonomi" },
    { color: "#E8AA3D", label: "Wisata" },
    { color: "#3E7A56", label: "Fasilitas" },
  ];

  return (
    <section
      id="peta"
      className="py-20 px-4"
      style={{ backgroundColor: "#FAF6EC" }}
    >
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <SectionTitle
            badge="Peta Wilayah"
            title="Peta Desa Cibodas"
            subtitle="Titik-titik penting di wilayah Desa Cibodas — klik pin untuk informasi detail."
          />
        </Reveal>
        <Reveal delay={0.1}>
          <div
            className="rounded-3xl overflow-hidden relative"
            style={{
              border: "2px solid rgba(31,77,54,0.12)",
              height: "420px",
            }}
          >
            <div
              className="w-full h-full relative"
              style={{
                background:
                  "linear-gradient(140deg, #8fba9c 0%, #b8d4bc 25%, #a4c9aa 50%, #90b898 75%, #7da886 100%)",
              }}
            >
              <svg
                viewBox="0 0 100 75"
                className="absolute inset-0 w-full h-full"
                preserveAspectRatio="none"
              >
                <ellipse cx="18" cy="18" rx="16" ry="13" fill="#5e9470" opacity="0.45" />
                <ellipse cx="76" cy="16" rx="21" ry="15" fill="#4e8462" opacity="0.45" />
                <ellipse cx="85" cy="58" rx="14" ry="10" fill="#5e9470" opacity="0.35" />
                <ellipse cx="10" cy="60" rx="10" ry="8" fill="#4e8462" opacity="0.3" />
                <path
                  d="M 8 38 Q 28 32 50 42 Q 72 52 92 46"
                  stroke="#4F84A8"
                  strokeWidth="1.2"
                  fill="none"
                  opacity="0.55"
                />
                <path
                  d="M 0 52 L 100 52"
                  stroke="#FAF6EC"
                  strokeWidth="0.5"
                  fill="none"
                  opacity="0.4"
                  strokeDasharray="3 1.5"
                />
                <path
                  d="M 50 0 L 50 75"
                  stroke="#FAF6EC"
                  strokeWidth="0.5"
                  fill="none"
                  opacity="0.4"
                  strokeDasharray="3 1.5"
                />
                <path
                  d="M 12 6 Q 50 2 88 7 Q 97 26 95 58 Q 78 72 50 72 Q 22 72 6 58 Q 3 38 12 6 Z"
                  fill="none"
                  stroke="#1F4D36"
                  strokeWidth="1.2"
                  opacity="0.55"
                  strokeDasharray="4 2"
                />
                <text
                  x="50"
                  y="70"
                  textAnchor="middle"
                  fontSize="3"
                  fill="#1F4D36"
                  opacity="0.6"
                  fontFamily="sans-serif"
                >
                  Desa Cibodas, Kec. Sukatani
                </text>
              </svg>

              {pins.map((pin) => (
                <button
                  key={pin.id}
                  className="absolute flex flex-col items-center"
                  style={{
                    left: `${pin.x}%`,
                    top: `${pin.y}%`,
                    transform: "translate(-50%, -100%)",
                    zIndex: active === pin.id ? 20 : 10,
                  }}
                  onClick={() => setActive(active === pin.id ? null : pin.id)}
                  aria-label={pin.label}
                >
                  <div className="relative">
                    <div
                      className="w-8 h-8 rounded-full flex items-center justify-center shadow-lg transition-transform hover:scale-110"
                      style={{
                        backgroundColor: pin.color,
                        border: "2.5px solid #FAF6EC",
                      }}
                    >
                      <MapPin size={14} color="#FAF6EC" />
                    </div>
                    <div
                      className="absolute inset-0 rounded-full animate-ping opacity-25"
                      style={{ backgroundColor: pin.color }}
                    />
                  </div>
                  {active === pin.id && (
                    <div
                      className="absolute bottom-full mb-2 w-52 rounded-xl shadow-xl p-3 text-left pointer-events-none"
                      style={{
                        backgroundColor: "#FAF6EC",
                        border: `2px solid ${pin.color}`,
                        zIndex: 30,
                      }}
                    >
                      <div
                        className="font-bold text-xs mb-1.5"
                        style={{ color: "#1F4D36" }}
                      >
                        {pin.label}
                      </div>
                      <div
                        className="text-xs px-2 py-0.5 rounded-full inline-block"
                        style={{
                          backgroundColor: `${pin.color}18`,
                          color: pin.color,
                        }}
                      >
                        {pin.cat}
                      </div>
                    </div>
                  )}
                </button>
              ))}

              <div
                className="absolute bottom-4 left-4 rounded-xl p-3"
                style={{ backgroundColor: "rgba(250,246,236,0.92)" }}
              >
                <p
                  className="text-xs font-bold mb-2"
                  style={{ color: "#1F4D36" }}
                >
                  Keterangan
                </p>
                {legendItems.map((l) => (
                  <div
                    key={l.label}
                    className="flex items-center gap-2 text-xs mb-1"
                  >
                    <div
                      className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                      style={{ backgroundColor: l.color }}
                    />
                    <span style={{ color: "#232B24" }}>{l.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-4 text-center">
            <a
              href="https://maps.google.com/?q=Desa+Cibodas+Sukatani+Purwakarta"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-semibold transition-all hover:scale-105"
              style={{ backgroundColor: "#1F4D36", color: "#FAF6EC" }}
            >
              <Navigation size={16} />
              Lihat di Google Maps
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

// ─── PEMERINTAHAN DESA ───────────────────────────────────────────────────────

interface Official {
  id: string;
  name: string;
  role: string;
  level: number;
  note?: string;
}

const OFFICIALS: Official[] = [
  { id: "kades", name: "Cep Supriatna", role: "Kepala Desa", level: 0 },
  { id: "sekdes", name: "[Nama Sekretaris Desa]", role: "Sekretaris Desa", level: 1, note: "placeholder" },
  { id: "bpd", name: "[Ketua BPD]", role: "Ketua BPD", level: 1, note: "placeholder" },
  { id: "kaur-keu", name: "[Nama Kaur]", role: "Kaur Keuangan", level: 2, note: "placeholder" },
  { id: "kaur-umum", name: "[Nama Kaur]", role: "Kaur Umum & Perencanaan", level: 2, note: "placeholder" },
  { id: "kasi-pem", name: "[Nama Kasi]", role: "Kasi Pemerintahan", level: 2, note: "placeholder" },
  { id: "kasi-kese", name: "[Nama Kasi]", role: "Kasi Kesejahteraan", level: 2, note: "placeholder" },
  { id: "kasi-pel", name: "[Nama Kasi]", role: "Kasi Pelayanan", level: 2, note: "placeholder" },
  { id: "kadus", name: "[Nama Kepala Dusun]", role: "Kepala Dusun", level: 3, note: "placeholder" },
];

function OfficialCard({
  official,
  size = "md",
  onClick,
}: {
  official: Official;
  size?: "lg" | "md" | "sm";
  onClick?: () => void;
}) {
  const isPlaceholder = official.note === "placeholder";
  return (
    <button
      onClick={onClick}
      className="flex flex-col items-center text-center transition-all duration-200 hover:-translate-y-1 rounded-2xl p-4"
      style={{
        backgroundColor: "rgba(250,246,236,0.1)",
        border: "1px solid rgba(232,170,61,0.2)",
        minWidth: size === "lg" ? "200px" : size === "md" ? "160px" : "130px",
      }}
    >
      <div
        className={`rounded-full flex items-center justify-center mb-3 ${size === "lg" ? "w-20 h-20" : size === "md" ? "w-14 h-14" : "w-11 h-11"}`}
        style={{
          backgroundColor: isPlaceholder
            ? "rgba(250,246,236,0.08)"
            : "rgba(232,170,61,0.15)",
          border: "2px solid rgba(232,170,61,0.3)",
        }}
      >
        <span
          className={
            size === "lg" ? "text-4xl" : size === "md" ? "text-3xl" : "text-2xl"
          }
        >
          {isPlaceholder ? "👤" : "👤"}
        </span>
      </div>
      <div
        className={`font-semibold mb-0.5 ${size === "lg" ? "text-base" : "text-sm"}`}
        style={{ color: "#FAF6EC" }}
      >
        {official.name}
      </div>
      <div
        className="text-xs"
        style={{ color: isPlaceholder ? "rgba(232,170,61,0.6)" : "#E8AA3D" }}
      >
        {official.role}
      </div>
    </button>
  );
}

function Pemerintahan() {
  const [carouselIdx, setCarouselIdx] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [modal, setModal] = useState<Official | null>(null);

  const carouselOfficials = OFFICIALS.slice(1);

  useEffect(() => {
    if (hovered) return;
    const t = setInterval(() => {
      setCarouselIdx((i) => (i + 1) % carouselOfficials.length);
    }, 4000);
    return () => clearInterval(t);
  }, [hovered, carouselOfficials.length]);

  const visible = Array.from({ length: 3 }, (_, i) =>
    carouselOfficials[(carouselIdx + i) % carouselOfficials.length]
  );

  return (
    <section
      id="pemerintahan"
      className="py-20 px-4"
      style={{ backgroundColor: "#1F4D36" }}
    >
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <SectionTitle
            badge="Pemerintahan Desa"
            title="Struktur Pemerintahan Desa Cibodas"
            subtitle="Masa Jabatan 2021–2027"
            light
          />
        </Reveal>

        <Reveal delay={0.08}>
          <div className="flex justify-center mb-10">
            <OfficialCard
              official={OFFICIALS[0]}
              size="lg"
              onClick={() => setModal(OFFICIALS[0])}
            />
          </div>
        </Reveal>

        <Reveal delay={0.12}>
          <div className="hidden md:block mb-10 overflow-x-auto">
            <div
              className="flex flex-col items-center gap-5"
              style={{ minWidth: "600px" }}
            >
              <div className="flex justify-center gap-4 w-full">
                {OFFICIALS.filter((o) => o.level === 1).map((o) => (
                  <button
                    key={o.id}
                    onClick={() => setModal(o)}
                    className="rounded-xl px-5 py-3 text-center text-sm transition-all hover:scale-105"
                    style={{
                      backgroundColor: "rgba(250,246,236,0.1)",
                      border: "1px solid rgba(232,170,61,0.25)",
                      minWidth: "180px",
                    }}
                  >
                    <div className="text-xs mb-1" style={{ color: "#E8AA3D" }}>
                      {o.role}
                    </div>
                    <div
                      className="text-xs opacity-60"
                      style={{ color: "#FAF6EC" }}
                    >
                      {o.name}
                    </div>
                  </button>
                ))}
              </div>
              <div className="flex flex-wrap justify-center gap-2">
                {OFFICIALS.filter((o) => o.level === 2).map((o) => (
                  <button
                    key={o.id}
                    onClick={() => setModal(o)}
                    className="rounded-xl px-4 py-2.5 text-center text-xs transition-all hover:scale-105"
                    style={{
                      backgroundColor: "rgba(250,246,236,0.07)",
                      border: "1px solid rgba(250,246,236,0.1)",
                      minWidth: "140px",
                    }}
                  >
                    <div
                      className="text-xs mb-0.5"
                      style={{ color: "#B5652E" }}
                    >
                      {o.role}
                    </div>
                    <div
                      className="opacity-55"
                      style={{ color: "#FAF6EC" }}
                    >
                      {o.name}
                    </div>
                  </button>
                ))}
              </div>
              <div className="flex gap-2">
                {OFFICIALS.filter((o) => o.level === 3).map((o) => (
                  <button
                    key={o.id}
                    onClick={() => setModal(o)}
                    className="rounded-xl px-4 py-2.5 text-center text-xs transition-all hover:scale-105"
                    style={{
                      backgroundColor: "rgba(250,246,236,0.05)",
                      border: "1px solid rgba(79,132,168,0.3)",
                      minWidth: "140px",
                    }}
                  >
                    <div
                      className="text-xs mb-0.5"
                      style={{ color: "#4F84A8" }}
                    >
                      {o.role}
                    </div>
                    <div
                      className="opacity-55"
                      style={{ color: "#FAF6EC" }}
                    >
                      {o.name}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.16}>
          <h3
            className="text-center font-bold text-lg mb-5"
            style={{ fontFamily: "'Fraunces', serif", color: "#FAF6EC" }}
          >
            Perangkat Desa
          </h3>
          <div
            className="relative"
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
          >
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {visible.map((o, i) => (
                <OfficialCard
                  key={`${o.id}-${i}`}
                  official={o}
                  size="md"
                  onClick={() => setModal(o)}
                />
              ))}
            </div>
            <div className="flex justify-center items-center gap-4 mt-6">
              <button
                onClick={() =>
                  setCarouselIdx(
                    (i) => (i - 1 + carouselOfficials.length) % carouselOfficials.length
                  )
                }
                className="w-8 h-8 rounded-full flex items-center justify-center transition-colors hover:bg-white/10"
                style={{ border: "1px solid rgba(250,246,236,0.25)", color: "#FAF6EC" }}
                aria-label="Sebelumnya"
              >
                <ChevronLeft size={16} />
              </button>
              <div className="flex gap-1.5">
                {carouselOfficials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCarouselIdx(i)}
                    className="w-1.5 h-1.5 rounded-full transition-all"
                    style={{
                      backgroundColor:
                        i === carouselIdx
                          ? "#E8AA3D"
                          : "rgba(250,246,236,0.25)",
                    }}
                    aria-label={`Slide ${i + 1}`}
                  />
                ))}
              </div>
              <button
                onClick={() =>
                  setCarouselIdx((i) => (i + 1) % carouselOfficials.length)
                }
                className="w-8 h-8 rounded-full flex items-center justify-center transition-colors hover:bg-white/10"
                style={{ border: "1px solid rgba(250,246,236,0.25)", color: "#FAF6EC" }}
                aria-label="Selanjutnya"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        </Reveal>
      </div>

      {modal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50"
          onClick={() => setModal(null)}
        >
          <div
            className="rounded-2xl p-8 max-w-xs w-full text-center shadow-2xl"
            style={{ backgroundColor: "#FAF6EC" }}
            onClick={(e) => e.stopPropagation()}
          >
            <div
              className="w-24 h-24 rounded-full mx-auto mb-4 flex items-center justify-center text-5xl"
              style={{ backgroundColor: "rgba(31,77,54,0.08)" }}
            >
              👤
            </div>
            <h3
              className="text-xl font-bold mb-1"
              style={{ fontFamily: "'Fraunces', serif", color: "#1F4D36" }}
            >
              {modal.name}
            </h3>
            <p className="text-sm mb-5" style={{ color: "#B5652E" }}>
              {modal.role}
            </p>
            {modal.note === "placeholder" && (
              <p
                className="text-xs mb-4 italic"
                style={{ color: "rgba(35,43,36,0.5)" }}
              >
                Foto dan nama resmi akan diisi oleh tim desa.
              </p>
            )}
            <button
              onClick={() => setModal(null)}
              className="px-5 py-2 rounded-full text-sm font-medium"
              style={{ backgroundColor: "#1F4D36", color: "#FAF6EC" }}
            >
              Tutup
            </button>
          </div>
        </div>
      )}
    </section>
  );
}

// ─── WISATA ───────────────────────────────────────────────────────────────────

const HVH_SLIDES = [
  { src: IMG.whiteBuilding, alt: "Arsitektur bergaya Eropa di Hidden Valley Hills" },
  { src: IMG.greenPond, alt: "Area taman dan kolam di Hidden Valley Hills" },
  { src: IMG.mountainStairs, alt: "Tangga batu menuju area wisata Hidden Valley Hills" },
  { src: IMG.greenHills, alt: "Pemandangan perbukitan sekitar Hidden Valley Hills" },
];

function WisataPotensi() {
  const [hvhIdx, setHvhIdx] = useState(0);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    if (hovered) return;
    const t = setInterval(
      () => setHvhIdx((i) => (i + 1) % HVH_SLIDES.length),
      4500
    );
    return () => clearInterval(t);
  }, [hovered]);

  return (
    <section
      id="wisata"
      className="py-20 px-4"
      style={{ backgroundColor: "#FAF6EC" }}
    >
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <SectionTitle
            badge="Potensi & Wisata"
            title="Destinasi Unggulan Cibodas"
            subtitle="Hidden Valley Hills dan kekayaan alam desa yang menanti untuk dijelajahi."
          />
        </Reveal>

        <Reveal delay={0.08}>
          <div
            className="rounded-3xl overflow-hidden mb-10"
            style={{ border: "2px solid rgba(31,77,54,0.1)" }}
          >
            <div className="grid grid-cols-1 lg:grid-cols-2">
              <div
                className="relative h-80 lg:h-auto"
                style={{ backgroundColor: "#2d5e40", minHeight: "320px" }}
                onMouseEnter={() => setHovered(true)}
                onMouseLeave={() => setHovered(false)}
              >
                <img
                  src={HVH_SLIDES[hvhIdx].src}
                  alt={HVH_SLIDES[hvhIdx].alt}
                  className="w-full h-full object-cover transition-opacity duration-500"
                />
                <div
                  className="absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-bold"
                  style={{ backgroundColor: "#E8AA3D", color: "#1F4D36" }}
                >
                  ★ Wisata Unggulan Desa
                </div>
                <button
                  onClick={() =>
                    setHvhIdx(
                      (i) => (i - 1 + HVH_SLIDES.length) % HVH_SLIDES.length
                    )
                  }
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full flex items-center justify-center text-white transition-colors hover:bg-black/40"
                  style={{ backgroundColor: "rgba(0,0,0,0.35)" }}
                  aria-label="Foto sebelumnya"
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  onClick={() =>
                    setHvhIdx((i) => (i + 1) % HVH_SLIDES.length)
                  }
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full flex items-center justify-center text-white transition-colors hover:bg-black/40"
                  style={{ backgroundColor: "rgba(0,0,0,0.35)" }}
                  aria-label="Foto selanjutnya"
                >
                  <ChevronRight size={18} />
                </button>
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5">
                  {HVH_SLIDES.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setHvhIdx(i)}
                      className="w-2 h-2 rounded-full transition-all"
                      style={{
                        backgroundColor:
                          i === hvhIdx
                            ? "#E8AA3D"
                            : "rgba(255,255,255,0.45)",
                      }}
                      aria-label={`Foto ${i + 1}`}
                    />
                  ))}
                </div>
              </div>

              <div className="p-7 md:p-9" style={{ backgroundColor: "#fff" }}>
                <h3
                  className="text-3xl font-bold mb-3"
                  style={{
                    fontFamily: "'Fraunces', serif",
                    color: "#1F4D36",
                  }}
                >
                  Hidden Valley Hills
                </h3>
                <p
                  className="text-sm leading-relaxed mb-5"
                  style={{ color: "rgba(35,43,36,0.68)" }}
                >
                  Resort & taman wisata alam bernuansa Eropa di ketinggian ±333
                  mdpl. Dikelilingi Gunung Bongkok, Parang, Lembu, dan Cupu
                  dengan pemandangan Waduk Jatiluhur yang memukau. Digagas sejak
                  2014 dan dibuka untuk umum sejak 2019.
                </p>
                <div className="grid grid-cols-2 gap-2 mb-5">
                  {[
                    { e: "🏛️", t: "7 Pilar Bersejarah (Kisah Prabu Siliwangi)" },
                    { e: "🏊", t: "Kolam Renang & Spot Sunset" },
                    { e: "🏨", t: "Resort Menginap" },
                    { e: "💍", t: "Venue Outdoor Wedding" },
                    { e: "🏄", t: "Flying Fox & Sepeda Air" },
                    { e: "🚵", t: "ATV & Gazebo" },
                  ].map((f) => (
                    <div
                      key={f.t}
                      className="flex items-start gap-2 text-xs"
                      style={{ color: "rgba(35,43,36,0.75)" }}
                    >
                      <span className="text-base leading-none flex-shrink-0">
                        {f.e}
                      </span>
                      <span>{f.t}</span>
                    </div>
                  ))}
                </div>
                <div
                  className="rounded-xl p-4 mb-5"
                  style={{ backgroundColor: "rgba(232,170,61,0.08)" }}
                >
                  <p
                    className="text-xs font-semibold mb-1"
                    style={{ color: "#B5652E" }}
                  >
                    Info Akses
                  </p>
                  <p className="text-xs" style={{ color: "rgba(35,43,36,0.7)" }}>
                    ±13 km dari Pintu Tol Jatiluhur &nbsp;·&nbsp; ±22 km dari
                    Pintu Tol Sadang
                  </p>
                  <p
                    className="text-xs mt-1.5 italic"
                    style={{ color: "rgba(35,43,36,0.45)" }}
                  >
                    * Harga tiket & jam operasional dapat berubah. Cek info
                    terbaru sebelum berkunjung.
                  </p>
                </div>
                <button
                  onClick={() =>
                    document
                      .querySelector("#kontak")
                      ?.scrollIntoView({ behavior: "smooth" })
                  }
                  className="w-full py-3 rounded-xl font-semibold text-sm transition-all hover:opacity-90 active:scale-95"
                  style={{ backgroundColor: "#1F4D36", color: "#FAF6EC" }}
                >
                  Rencanakan Kunjungan →
                </button>
              </div>
            </div>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {[
            {
              e: "🌾",
              title: "Pertanian",
              desc: "Padi sawah dan kebun warga yang menjadi tulang punggung ketahanan pangan dan sumber penghidupan utama masyarakat Cibodas.",
              img: IMG.riceTerraces,
              alt: "Sawah padi di kawasan Desa Cibodas",
            },
            {
              e: "🐄",
              title: "Peternakan",
              desc: "Usaha peternakan skala rumahan yang digeluti warga sebagai sumber penghasilan tambahan keluarga.",
              img: IMG.communityGroup,
              alt: "Kegiatan warga Desa Cibodas",
            },
            {
              e: "🎨",
              title: "Kerajinan & UMKM",
              desc: "Produk lokal hasil kreativitas warga yang siap dipasarkan dan dikembangkan bersama BUMDes Desa Cibodas.",
              img: IMG.communityWomen,
              alt: "Warga desa dengan produk kerajinan lokal",
            },
          ].map((item, i) => (
            <Reveal key={item.title} delay={i * 0.07}>
              <div
                className="rounded-2xl overflow-hidden group transition-all duration-300 hover:-translate-y-2"
                style={{
                  boxShadow: "0 4px 24px rgba(31,77,54,0.09)",
                  border: "1px solid rgba(31,77,54,0.07)",
                }}
              >
                <div
                  className="relative h-44 overflow-hidden"
                  style={{ backgroundColor: "#7ba88a" }}
                >
                  <img
                    src={item.img}
                    alt={item.alt}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(to top, rgba(31,77,54,0.5), transparent 60%)",
                    }}
                  />
                  <div className="absolute top-3 left-3 text-2xl">{item.e}</div>
                </div>
                <div className="p-5" style={{ backgroundColor: "#fff" }}>
                  <h4
                    className="font-bold mb-2"
                    style={{
                      fontFamily: "'Fraunces', serif",
                      color: "#1F4D36",
                    }}
                  >
                    {item.title}
                  </h4>
                  <p
                    className="text-sm leading-relaxed"
                    style={{ color: "rgba(35,43,36,0.65)" }}
                  >
                    {item.desc}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── UMKM ─────────────────────────────────────────────────────────────────────

const CATS = ["Semua", "Kebutuhan Rumah Tangga", "Peternakan", "Makanan & Minuman", "Kerajinan Lokal"];

const PRODUCTS = [
  { id: 1, name: "Anyaman Bambu", cat: "Kerajinan Lokal", price: "Rp 25.000 – Rp 150.000", img: IMG.communityWomen },
  { id: 2, name: "Beras Organik Cibodas", cat: "Makanan & Minuman", price: "Rp 18.000/kg", img: IMG.riceTerraces },
  { id: 3, name: "Telur Ayam Kampung", cat: "Peternakan", price: "Rp 3.000/butir", img: IMG.greenMountain },
  { id: 4, name: "Sapu Ijuk", cat: "Kebutuhan Rumah Tangga", price: "Rp 20.000 – Rp 45.000", img: IMG.mountainStairs },
  { id: 5, name: "Keripik Singkong", cat: "Makanan & Minuman", price: "Rp 15.000/bungkus", img: IMG.greenPond },
  { id: 6, name: "Madu Hutan Cibodas", cat: "Makanan & Minuman", price: "Rp 80.000/250ml", img: IMG.windingRoad },
];

function UMKM() {
  const [filter, setFilter] = useState("Semua");
  const filtered =
    filter === "Semua" ? PRODUCTS : PRODUCTS.filter((p) => p.cat === filter);

  return (
    <section
      id="umkm"
      className="py-20 px-4"
      style={{ backgroundColor: "#F0EBE0" }}
    >
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <SectionTitle
            badge="UMKM & Produk Lokal"
            title="Produk Unggulan Desa Cibodas"
            subtitle="Dukung UMKM lokal dan produk asli Desa Cibodas yang dikembangkan bersama BUMDes."
          />
        </Reveal>

        <Reveal delay={0.05}>
          <div className="flex flex-wrap justify-center gap-2 mb-8">
            {CATS.map((c) => (
              <button
                key={c}
                onClick={() => setFilter(c)}
                className="px-4 py-2 rounded-full text-sm font-medium transition-all duration-200"
                style={{
                  backgroundColor: filter === c ? "#1F4D36" : "#fff",
                  color: filter === c ? "#FAF6EC" : "#232B24",
                  border: `1px solid ${filter === c ? "#1F4D36" : "rgba(31,77,54,0.15)"}`,
                }}
              >
                {c}
              </button>
            ))}
          </div>
        </Reveal>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-5">
          {filtered.map((p, i) => (
            <Reveal key={p.id} delay={i * 0.04}>
              <div
                className="rounded-2xl overflow-hidden group transition-all duration-300 hover:-translate-y-1.5"
                style={{
                  backgroundColor: "#fff",
                  boxShadow: "0 4px 20px rgba(31,77,54,0.08)",
                  border: "1px solid rgba(31,77,54,0.06)",
                }}
              >
                <div
                  className="relative h-40 overflow-hidden"
                  style={{ backgroundColor: "#9dc4a8" }}
                >
                  <img
                    src={p.img}
                    alt={`Produk UMKM Desa Cibodas: ${p.name}`}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div
                    className="absolute top-2 right-2 px-2.5 py-0.5 rounded-full text-xs font-medium"
                    style={{
                      backgroundColor: "rgba(31,77,54,0.88)",
                      color: "#FAF6EC",
                    }}
                  >
                    {p.cat}
                  </div>
                </div>
                <div className="p-4">
                  <h4
                    className="font-bold mb-1 text-sm"
                    style={{ color: "#1F4D36" }}
                  >
                    {p.name}
                  </h4>
                  <p
                    className="text-sm mb-3 font-semibold"
                    style={{
                      color: "#B5652E",
                      fontFamily: "'Fraunces', serif",
                    }}
                  >
                    {p.price}
                  </p>
                  <a
                    href="https://wa.me/6281234567890"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-medium transition-all hover:opacity-90 active:scale-95"
                    style={{ backgroundColor: "#25D366", color: "#fff" }}
                  >
                    <MessageCircle size={14} />
                    Pesan via WhatsApp
                  </a>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <div
            className="mt-10 rounded-2xl p-6 md:p-8 flex flex-col md:flex-row items-center gap-5"
            style={{ backgroundColor: "#1F4D36" }}
          >
            <div className="flex-1">
              <h3
                className="text-xl font-bold mb-2"
                style={{
                  fontFamily: "'Fraunces', serif",
                  color: "#FAF6EC",
                }}
              >
                BUMDes Desa Cibodas
              </h3>
              <p
                className="text-sm leading-relaxed"
                style={{ color: "rgba(250,246,236,0.72)" }}
              >
                Badan Usaha Milik Desa (BUMDes) Cibodas hadir sebagai motor
                penggerak ekonomi desa, memfasilitasi warga dalam memasarkan
                produk dan mengembangkan usaha lokal secara berkelanjutan.
              </p>
            </div>
            <button
              onClick={() =>
                document
                  .querySelector("#kontak")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              className="px-6 py-3 rounded-xl font-semibold text-sm whitespace-nowrap transition-all hover:scale-105 active:scale-95 flex-shrink-0"
              style={{ backgroundColor: "#E8AA3D", color: "#1F4D36" }}
            >
              Hubungi BUMDes →
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

// ─── BERITA ───────────────────────────────────────────────────────────────────

const TAG_COLOR: Record<string, string> = {
  Kegiatan: "#1F4D36",
  Sosial: "#B5652E",
  UMKM: "#E8AA3D",
  Kesehatan: "#4F84A8",
  Infrastruktur: "#3E7A56",
};

const NEWS = [
  {
    id: 1,
    title: "Gotong Royong Bersih Lingkungan Bersama Warga dan Perangkat Desa",
    date: "15 Maret 2024",
    tag: "Kegiatan",
    excerpt:
      "Seluruh aparatur desa, Linmas, RT/RW, BPD, dan ratusan warga bergotong royong membersihkan lingkungan desa untuk menjaga kebersihan dan keindahan Cibodas.",
    img: IMG.communityGroup,
  },
  {
    id: 2,
    title: "Penyaluran BLT Dana Desa Tahap I kepada Warga Penerima Manfaat",
    date: "2 Februari 2024",
    tag: "Sosial",
    excerpt:
      "Pemerintah Desa Cibodas menyalurkan Bantuan Langsung Tunai Dana Desa (BLT-DD) kepada warga yang berhak sebagai bentuk kepedulian sosial pemerintah desa.",
    img: IMG.communityWomen,
  },
  {
    id: 3,
    title: "Seminar Pemasaran Digital UMKM Bersama Mahasiswa KKN",
    date: "20 Januari 2024",
    tag: "UMKM",
    excerpt:
      "Mahasiswa KKN mengadakan seminar strategi pemasaran digital untuk membantu pelaku UMKM Desa Cibodas memasarkan produk secara online dengan jangkauan lebih luas.",
    img: IMG.windingRoad,
  },
  {
    id: 4,
    title: "Posyandu Teratai 2 Raih Prestasi di Lomba Posyandu Tingkat Kecamatan",
    date: "8 Desember 2023",
    tag: "Kesehatan",
    excerpt:
      "Posyandu Teratai 2 berhasil tampil membanggakan dalam lomba posyandu tingkat Kecamatan Sukatani berkat dedikasi kader posyandu dan dukungan warga.",
    img: IMG.greenHills,
  },
  {
    id: 5,
    title: "Penyaluran Bantuan Pangan untuk Pencegahan Stunting",
    date: "5 November 2023",
    tag: "Kesehatan",
    excerpt:
      "Desa Cibodas menyalurkan paket bantuan pangan bergizi kepada balita dan ibu hamil dalam rangka program nasional pencegahan stunting.",
    img: IMG.villageLake,
  },
  {
    id: 6,
    title: "Pemasangan Bronjong Selesai — Jalan Desa Kini Lebih Aman",
    date: "22 Oktober 2023",
    tag: "Infrastruktur",
    excerpt:
      "Proyek perbaikan jalan desa dengan pemasangan bronjong berhasil diselesaikan, meningkatkan aksesibilitas warga dan mendukung sektor pariwisata.",
    img: IMG.aerialView,
  },
];

function Berita() {
  const [shown, setShown] = useState(4);
  const [modal, setModal] = useState<typeof NEWS[0] | null>(null);

  return (
    <section
      id="berita"
      className="py-20 px-4"
      style={{ backgroundColor: "#FAF6EC" }}
    >
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <SectionTitle
            badge="Berita & Kegiatan"
            title="Kabar Terbaru dari Cibodas"
            subtitle="Informasi kegiatan, program, dan pencapaian terkini Pemerintah dan warga Desa Cibodas."
          />
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {NEWS.slice(0, shown).map((n, i) => (
            <Reveal key={n.id} delay={i * 0.04}>
              <button
                className="w-full text-left rounded-2xl overflow-hidden group transition-all duration-300 hover:-translate-y-1.5"
                style={{
                  backgroundColor: "#fff",
                  boxShadow: "0 4px 20px rgba(31,77,54,0.07)",
                  border: "1px solid rgba(31,77,54,0.06)",
                }}
                onClick={() => setModal(n)}
              >
                <div
                  className="relative h-44 overflow-hidden"
                  style={{ backgroundColor: "#7ba88a" }}
                >
                  <img
                    src={n.img}
                    alt={`Berita: ${n.title}`}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div
                    className="absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-semibold"
                    style={{
                      backgroundColor: TAG_COLOR[n.tag] || "#1F4D36",
                      color: n.tag === "UMKM" ? "#1F4D36" : "#FAF6EC",
                    }}
                  >
                    {n.tag}
                  </div>
                </div>
                <div className="p-5">
                  <p
                    className="text-xs mb-2"
                    style={{ color: "#B5652E" }}
                  >
                    {n.date}
                  </p>
                  <h4
                    className="font-bold mb-2 leading-snug"
                    style={{
                      fontFamily: "'Fraunces', serif",
                      color: "#1F4D36",
                    }}
                  >
                    {n.title}
                  </h4>
                  <p
                    className="text-sm leading-relaxed mb-3"
                    style={{
                      color: "rgba(35,43,36,0.62)",
                      display: "-webkit-box",
                      WebkitLineClamp: 2,
                      WebkitBoxOrient: "vertical",
                      overflow: "hidden",
                    }}
                  >
                    {n.excerpt}
                  </p>
                  <span
                    className="text-sm font-semibold"
                    style={{ color: "#1F4D36" }}
                  >
                    Baca Selengkapnya →
                  </span>
                </div>
              </button>
            </Reveal>
          ))}
        </div>

        {shown < NEWS.length && (
          <div className="text-center mt-8">
            <button
              onClick={() => setShown((s) => s + 4)}
              className="px-7 py-3 rounded-full text-sm font-semibold transition-all hover:scale-105 active:scale-95"
              style={{
                border: "2px solid #1F4D36",
                color: "#1F4D36",
                backgroundColor: "transparent",
              }}
            >
              Muat Lebih Banyak
            </button>
          </div>
        )}
      </div>

      {modal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/55"
          onClick={() => setModal(null)}
        >
          <div
            className="rounded-2xl overflow-hidden max-w-lg w-full shadow-2xl"
            style={{ backgroundColor: "#FAF6EC", maxHeight: "90vh", overflowY: "auto" }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-52" style={{ backgroundColor: "#7ba88a" }}>
              <img
                src={modal.img}
                alt={modal.title}
                className="w-full h-full object-cover"
              />
              <button
                onClick={() => setModal(null)}
                className="absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center text-white transition-colors hover:bg-black/50"
                style={{ backgroundColor: "rgba(0,0,0,0.4)" }}
                aria-label="Tutup"
              >
                <X size={16} />
              </button>
            </div>
            <div className="p-6">
              <div className="flex items-center gap-2 mb-3">
                <span
                  className="px-3 py-1 rounded-full text-xs font-semibold"
                  style={{
                    backgroundColor: TAG_COLOR[modal.tag],
                    color: modal.tag === "UMKM" ? "#1F4D36" : "#FAF6EC",
                  }}
                >
                  {modal.tag}
                </span>
                <span className="text-xs" style={{ color: "#B5652E" }}>
                  {modal.date}
                </span>
              </div>
              <h3
                className="text-xl font-bold mb-3 leading-snug"
                style={{ fontFamily: "'Fraunces', serif", color: "#1F4D36" }}
              >
                {modal.title}
              </h3>
              <p
                className="text-sm leading-relaxed"
                style={{ color: "rgba(35,43,36,0.72)" }}
              >
                {modal.excerpt}
              </p>
              <p
                className="text-xs mt-4 italic"
                style={{ color: "rgba(35,43,36,0.42)" }}
              >
                [Konten berita lengkap dapat diisi oleh tim pengelola website
                desa]
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

// ─── GALERI ───────────────────────────────────────────────────────────────────

const GALLERY = [
  { id: 1, img: IMG.hero, tab: "Wisata", alt: "Pemandangan bukit hijau Desa Cibodas yang menakjubkan" },
  { id: 2, img: IMG.villageLake, tab: "Wisata", alt: "Danau dan desa di perbukitan Cibodas" },
  { id: 3, img: IMG.whiteBuilding, tab: "Wisata", alt: "Bangunan bergaya Eropa di Hidden Valley Hills" },
  { id: 4, img: IMG.communityGroup, tab: "Kegiatan", alt: "Warga Desa Cibodas dalam kegiatan bersama" },
  { id: 5, img: IMG.communityWomen, tab: "Kegiatan", alt: "Ibu-ibu warga Desa Cibodas berkumpul" },
  { id: 6, img: IMG.riceTerraces, tab: "Alam", alt: "Sawah berundak di kawasan Desa Cibodas" },
  { id: 7, img: IMG.aerialView, tab: "Alam", alt: "Pemandangan aerial kawasan Desa Cibodas" },
  { id: 8, img: IMG.mountainStairs, tab: "Wisata", alt: "Tangga batu menuju area wisata" },
  { id: 9, img: IMG.greenPond, tab: "Alam", alt: "Kolam dan taman hijau di kawasan wisata" },
];

function Galeri() {
  const [activeTab, setActiveTab] = useState("Semua");
  const [lightbox, setLightbox] = useState<number | null>(null);
  const tabs = ["Semua", "Wisata", "Kegiatan", "Alam"];
  const filtered =
    activeTab === "Semua"
      ? GALLERY
      : GALLERY.filter((g) => g.tab === activeTab);

  const nav = (dir: number) => {
    if (lightbox === null) return;
    const idx = filtered.findIndex((g) => g.id === lightbox);
    setLightbox(
      filtered[(idx + dir + filtered.length) % filtered.length].id
    );
  };

  const lightboxItem = filtered.find((g) => g.id === lightbox);

  return (
    <section
      id="galeri"
      className="py-20 px-4"
      style={{ backgroundColor: "#F0EBE0" }}
    >
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <SectionTitle
            badge="Galeri"
            title="Momen Desa Cibodas"
            subtitle="Foto kegiatan warga, keindahan alam, dan destinasi wisata Desa Cibodas."
          />
        </Reveal>

        <Reveal delay={0.04}>
          <div className="flex justify-center gap-2 mb-8">
            {tabs.map((t) => (
              <button
                key={t}
                onClick={() => setActiveTab(t)}
                className="px-4 py-2 rounded-full text-sm font-medium transition-all duration-200"
                style={{
                  backgroundColor: activeTab === t ? "#1F4D36" : "#fff",
                  color: activeTab === t ? "#FAF6EC" : "#232B24",
                  border: `1px solid ${activeTab === t ? "#1F4D36" : "rgba(31,77,54,0.15)"}`,
                }}
              >
                {t}
              </button>
            ))}
          </div>
        </Reveal>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {filtered.map((item, i) => (
            <Reveal key={item.id} delay={i * 0.04}>
              <button
                className="w-full rounded-2xl overflow-hidden group relative aspect-square transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
                style={{ backgroundColor: "#7ba88a" }}
                onClick={() => setLightbox(item.id)}
                aria-label={`Lihat foto: ${item.alt}`}
              >
                <img
                  src={item.img}
                  alt={item.alt}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div
                  className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ backgroundColor: "rgba(31,77,54,0.45)" }}
                >
                  <Search size={28} color="#FAF6EC" />
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      {lightbox !== null && lightboxItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/92"
          onClick={() => setLightbox(null)}
        >
          <button
            onClick={() => setLightbox(null)}
            className="absolute top-4 right-4 text-white opacity-70 hover:opacity-100 transition-opacity"
            aria-label="Tutup galeri"
          >
            <X size={28} />
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); nav(-1); }}
            className="absolute left-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full flex items-center justify-center text-white transition-colors hover:bg-white/15"
            style={{ backgroundColor: "rgba(255,255,255,0.1)" }}
            aria-label="Foto sebelumnya"
          >
            <ChevronLeft size={24} />
          </button>
          <img
            src={lightboxItem.img.replace("w=800&h=600", "w=1200&h=800")}
            alt={lightboxItem.alt}
            className="max-h-[82vh] max-w-[88vw] object-contain rounded-xl"
            onClick={(e) => e.stopPropagation()}
          />
          <button
            onClick={(e) => { e.stopPropagation(); nav(1); }}
            className="absolute right-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full flex items-center justify-center text-white transition-colors hover:bg-white/15"
            style={{ backgroundColor: "rgba(255,255,255,0.1)" }}
            aria-label="Foto selanjutnya"
          >
            <ChevronRight size={24} />
          </button>
          <p
            className="absolute bottom-4 left-1/2 -translate-x-1/2 text-xs text-center px-4"
            style={{ color: "rgba(255,255,255,0.5)" }}
          >
            {lightboxItem.alt}
          </p>
        </div>
      )}
    </section>
  );
}

// ─── LAYANAN PUBLIK ───────────────────────────────────────────────────────────

function LayananPublik() {
  const services = [
    { Icon: FileText, label: "Surat-Menyurat Online", desc: "Pengajuan surat keterangan, domisili, dan dokumen resmi lainnya secara digital.", href: "#kontak" },
    { Icon: MessageCircle, label: "Pengaduan Warga", desc: "Sampaikan keluhan atau masukan untuk kemajuan dan pembangunan desa.", href: "#kontak" },
    { Icon: Heart, label: "Info Bantuan Sosial", desc: "Informasi program BLT, PKH, dan bantuan sosial lainnya dari pemerintah.", href: "#kontak" },
    { Icon: Clock, label: "Jadwal Posyandu", desc: "Cek jadwal 5 unit Posyandu aktif di lingkungan Anda.", href: "#kontak" },
    { Icon: Store, label: "Info BUMDes", desc: "Produk, layanan, dan informasi seputar BUMDes Desa Cibodas.", href: "#umkm" },
    { Icon: Phone, label: "Hotline WhatsApp", desc: "Hubungi langsung kantor desa via WhatsApp untuk respons cepat.", href: "https://wa.me/6281234567890" },
  ];

  return (
    <section
      id="layanan"
      className="py-20 px-4"
      style={{ backgroundColor: "#1F4D36" }}
    >
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <SectionTitle
            badge="Layanan Publik"
            title="Akses Layanan Desa"
            subtitle="Semua layanan pemerintahan desa kini lebih mudah dan cepat diakses oleh warga."
            light
          />
        </Reveal>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {services.map(({ Icon, label, desc, href }, i) => (
            <Reveal key={label} delay={i * 0.05}>
              <a
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                className="flex flex-col p-5 md:p-6 rounded-2xl transition-all duration-300 hover:-translate-y-2 group"
                style={{
                  backgroundColor: "rgba(250,246,236,0.07)",
                  border: "1px solid rgba(232,170,61,0.15)",
                }}
                onClick={
                  href.startsWith("#")
                    ? (e) => {
                        e.preventDefault();
                        document
                          .querySelector(href)
                          ?.scrollIntoView({ behavior: "smooth" });
                      }
                    : undefined
                }
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-transform group-hover:scale-110"
                  style={{
                    backgroundColor: "rgba(232,170,61,0.14)",
                    color: "#E8AA3D",
                  }}
                >
                  <Icon size={22} />
                </div>
                <h4
                  className="font-bold text-sm mb-2"
                  style={{ color: "#FAF6EC" }}
                >
                  {label}
                </h4>
                <p
                  className="text-xs leading-relaxed"
                  style={{ color: "rgba(250,246,236,0.55)" }}
                >
                  {desc}
                </p>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── KONTAK & FOOTER ─────────────────────────────────────────────────────────

function KontakFooter() {
  const year = new Date().getFullYear();

  return (
    <>
      <section
        id="kontak"
        className="py-20 px-4"
        style={{ backgroundColor: "#FAF6EC" }}
      >
        <div className="max-w-6xl mx-auto">
          <Reveal>
            <SectionTitle
              badge="Kontak & Lokasi"
              title="Hubungi Kami"
              subtitle="Kantor Desa Cibodas siap melayani warga dan menjawab pertanyaan Anda."
            />
          </Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <Reveal delay={0.08}>
              <div className="space-y-4">
                <div
                  className="rounded-2xl p-6"
                  style={{
                    backgroundColor: "#fff",
                    boxShadow: "0 4px 20px rgba(31,77,54,0.08)",
                  }}
                >
                  <h3
                    className="text-lg font-bold mb-4"
                    style={{
                      fontFamily: "'Fraunces', serif",
                      color: "#1F4D36",
                    }}
                  >
                    Kantor Desa Cibodas
                  </h3>
                  {[
                    {
                      Icon: MapPin,
                      text: "Desa Cibodas, Kecamatan Sukatani, Kabupaten Purwakarta, Jawa Barat 41167",
                    },
                    {
                      Icon: Phone,
                      text: "+62 [Nomor Telepon Kantor Desa] — placeholder",
                    },
                    {
                      Icon: Mail,
                      text: "desacibodas@purwakartakab.go.id — placeholder",
                    },
                    {
                      Icon: MessageCircle,
                      text: "WhatsApp: +62 [Nomor WA Desa] — placeholder",
                    },
                  ].map(({ Icon, text }) => (
                    <div
                      key={text}
                      className="flex items-start gap-3 mb-3.5"
                    >
                      <div
                        className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5"
                        style={{
                          backgroundColor: "rgba(31,77,54,0.08)",
                          color: "#1F4D36",
                        }}
                      >
                        <Icon size={15} />
                      </div>
                      <p
                        className="text-sm leading-relaxed"
                        style={{ color: "rgba(35,43,36,0.7)" }}
                      >
                        {text}
                      </p>
                    </div>
                  ))}
                </div>
                <div
                  className="rounded-2xl p-5"
                  style={{ backgroundColor: "#1F4D36" }}
                >
                  <p
                    className="text-sm font-semibold mb-3"
                    style={{ color: "#E8AA3D" }}
                  >
                    Ikuti Kami di Media Sosial
                  </p>
                  <div className="flex gap-2">
                    {["Facebook", "Instagram", "YouTube"].map((s) => (
                      <div
                        key={s}
                        className="px-3 py-1.5 rounded-lg text-xs font-medium"
                        style={{
                          backgroundColor: "rgba(250,246,236,0.1)",
                          color: "#FAF6EC",
                        }}
                      >
                        {s}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.12}>
              <div
                className="rounded-2xl overflow-hidden h-80 lg:h-full relative"
                style={{
                  backgroundColor: "#7ba88a",
                  border: "2px solid rgba(31,77,54,0.1)",
                  minHeight: "320px",
                }}
              >
                <img
                  src={IMG.mistVillage}
                  alt="Suasana desa Cibodas yang berkabut di pagi hari"
                  className="w-full h-full object-cover opacity-55"
                />
                <div
                  className="absolute inset-0 flex flex-col items-center justify-center text-center p-6"
                  style={{ backgroundColor: "rgba(31,77,54,0.52)" }}
                >
                  <MapPin size={34} color="#E8AA3D" className="mb-3" />
                  <p
                    className="font-bold text-lg mb-1"
                    style={{
                      fontFamily: "'Fraunces', serif",
                      color: "#FAF6EC",
                    }}
                  >
                    Kantor Desa Cibodas
                  </p>
                  <p
                    className="text-sm mb-5"
                    style={{ color: "rgba(250,246,236,0.78)" }}
                  >
                    Kecamatan Sukatani, Purwakarta 41167
                  </p>
                  <a
                    href="https://maps.google.com/?q=Desa+Cibodas+Sukatani+Purwakarta"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-all hover:scale-105"
                    style={{ backgroundColor: "#E8AA3D", color: "#1F4D36" }}
                  >
                    <Navigation size={15} />
                    Buka di Google Maps
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <footer style={{ backgroundColor: "#111C14" }}>
        <div className="max-w-6xl mx-auto px-4 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div className="md:col-span-2">
              <div className="flex items-center gap-3 mb-4">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center"
                  style={{
                    background:
                      "linear-gradient(135deg, #1F4D36 0%, #3E7A56 100%)",
                  }}
                >
                  <svg
                    viewBox="0 0 32 32"
                    className="w-5 h-5"
                    fill="none"
                    stroke="#FAF6EC"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M16 4 L6 18 H26 Z" />
                    <path d="M10 18 L6 26 H26 L22 18" />
                    <ellipse cx="16" cy="11" rx="2.5" ry="1.5" fill="#E8AA3D" stroke="none" />
                  </svg>
                </div>
                <div>
                  <div
                    className="font-bold text-sm"
                    style={{
                      fontFamily: "'Fraunces', serif",
                      color: "#FAF6EC",
                    }}
                  >
                    Desa Cibodas
                  </div>
                  <div className="text-xs" style={{ color: "#E8AA3D" }}>
                    Sukatani · Purwakarta
                  </div>
                </div>
              </div>
              <p
                className="text-sm leading-relaxed"
                style={{ color: "rgba(250,246,236,0.42)" }}
              >
                Portal resmi Pemerintah Desa Cibodas — melayani warga,
                mempromosikan potensi desa, dan mewujudkan transparansi
                pemerintahan.
              </p>
            </div>
            <div>
              <h4
                className="text-sm font-semibold mb-3"
                style={{ color: "#E8AA3D" }}
              >
                Menu
              </h4>
              {[
                "Profil Desa",
                "Pemerintahan",
                "Wisata",
                "UMKM",
                "Berita",
                "Galeri",
                "Layanan",
              ].map((m) => (
                <div
                  key={m}
                  className="text-sm mb-1.5"
                  style={{ color: "rgba(250,246,236,0.38)" }}
                >
                  {m}
                </div>
              ))}
            </div>
            <div>
              <h4
                className="text-sm font-semibold mb-3"
                style={{ color: "#E8AA3D" }}
              >
                Kontak
              </h4>
              <p
                className="text-sm mb-1.5 leading-relaxed"
                style={{ color: "rgba(250,246,236,0.38)" }}
              >
                Kec. Sukatani, Kab. Purwakarta
              </p>
              <p
                className="text-sm mb-1.5"
                style={{ color: "rgba(250,246,236,0.38)" }}
              >
                Jawa Barat 41167
              </p>
              <p
                className="text-sm"
                style={{ color: "rgba(250,246,236,0.38)" }}
              >
                desacibodas@purwakartakab.go.id
              </p>
            </div>
          </div>
          <div
            className="pt-6 border-t flex flex-col md:flex-row items-center justify-between gap-3"
            style={{ borderColor: "rgba(250,246,236,0.07)" }}
          >
            <p
              className="text-xs text-center md:text-left"
              style={{ color: "rgba(250,246,236,0.28)" }}
            >
              © {year} Pemerintah Desa Cibodas, Kecamatan Sukatani, Kabupaten
              Purwakarta. Hak cipta dilindungi.
            </p>
            <p className="text-xs" style={{ color: "rgba(250,246,236,0.18)" }}>
              Portal Resmi Desa · Dikelola Tim IT Desa Cibodas
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}

// ─── APP ─────────────────────────────────────────────────────────────────────

export default function App() {
  return (
    <div
      style={{
        fontFamily: "'Plus Jakarta Sans', sans-serif",
        backgroundColor: "#FAF6EC",
        color: "#232B24",
      }}
    >
      <style>{`
        @keyframes fadeSlideIn {
          from { opacity: 0; transform: translateY(10px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        html { scroll-behavior: smooth; }
        ::-webkit-scrollbar { width: 5px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: rgba(31,77,54,0.28); border-radius: 4px; }
        ::-webkit-scrollbar-thumb:hover { background: rgba(31,77,54,0.48); }
      `}</style>
      <Navbar />
      <Hero />
      <ProfilDesa />
      <Statistik />
      <PetaWilayah />
      <Pemerintahan />
      <WisataPotensi />
      <UMKM />
      <Berita />
      <Galeri />
      <LayananPublik />
      <KontakFooter />
    </div>
  );
}
