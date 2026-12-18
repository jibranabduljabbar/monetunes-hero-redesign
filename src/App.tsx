import { useEffect, useState, type FormEvent } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  type Variants,
} from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  AudioLines,
  BadgeCheck,
  Disc3,
  Globe2,
  LogIn,
  Menu,
  Moon,
  Music2,
  Radio,
  Search,
  ShieldCheck,
  Sparkles,
  Sun,
  X,
} from "lucide-react";

type Theme = "light" | "dark";

const links = [
  { label: "How it works", href: "https://www.monetunes.com/how-it-works" },
  { label: "For artists", href: "https://www.monetunes.com/for/artists" },
  { label: "Pricing", href: "https://www.monetunes.com/pricing" },
  { label: "Artist stories", href: "https://www.monetunes.com/case-studies" },
];

const creators = [
  "photo-1507003211169-0a1dd7228f2d",
  "photo-1494790108377-be9c29b29330",
  "photo-1500648767791-00dcc994a43e",
  "photo-1534528741775-53994a69daeb",
  "photo-1506794778202-cad84cf45f1d",
];

const artists = [
  { artist: "Rochy RD", mark: "3× Platinum", tier: "platinum" },
  { artist: "Christina Milian", mark: "Gold", tier: "gold" },
  { artist: "Babyface", mark: "Platinum", tier: "platinum" },
];

const unsplash = (id: string) =>
  `https://images.unsplash.com/${id}?w=120&h=120&fit=crop&crop=faces&auto=format&q=80`;

function useTheme() {
  const [theme, setTheme] = useState<Theme>(() =>
    document.documentElement.dataset.theme === "dark" ? "dark" : "light",
  );
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", theme === "dark" ? "#09090b" : "#f7f6f3");
    localStorage.setItem("theme", theme);
  }, [theme]);
  return [
    theme,
    () => setTheme((t) => (t === "dark" ? "light" : "dark")),
  ] as const;
}

function ThemeToggle({
  theme,
  onToggle,
}: {
  theme: Theme;
  onToggle: () => void;
}) {
  const dark = theme === "dark";
  return (
    <button
      type="button"
      role="switch"
      aria-checked={dark}
      aria-label="Toggle dark mode"
      className="theme-toggle"
      onClick={onToggle}
    >
      <Sun className="toggle-track-icon" size={14} strokeWidth={2.2} />
      <Moon className="toggle-track-icon" size={14} strokeWidth={2.2} />
      <motion.span
        className="toggle-knob"
        animate={{ x: dark ? 30 : 0 }}
        transition={{ type: "spring", stiffness: 520, damping: 32 }}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={theme}
            className="flex"
            initial={{ rotate: -90, scale: 0.4, opacity: 0 }}
            animate={{ rotate: 0, scale: 1, opacity: 1 }}
            exit={{ rotate: 90, scale: 0.4, opacity: 0 }}
            transition={{ duration: 0.22 }}
          >
            {dark ? (
              <Moon size={14} strokeWidth={2.4} />
            ) : (
              <Sun size={14} strokeWidth={2.4} />
            )}
          </motion.span>
        </AnimatePresence>
      </motion.span>
    </button>
  );
}

function LogoMark({ size = 30 }: { size?: number }) {
  return (
    <span
      className="logo-mark"
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <AudioLines size={size * 0.58} strokeWidth={2.6} />
    </span>
  );
}

function Logo() {
  return (
    <a
      className="brand"
      href="https://www.monetunes.com/"
      aria-label="Monetunes homepage"
    >
      <LogoMark />
      <span className="brand-name">monetunes</span>
    </a>
  );
}

function Navbar({ theme, onToggle }: { theme: Theme; onToggle: () => void }) {
  const [open, setOpen] = useState(false);
  return (
    <header className="nav-shell">
      <div className="nav-inner">
        <Logo />
        <nav className="desktop-links" aria-label="Main navigation">
          {links.map((link) => (
            <a key={link.label} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>
        <div className="nav-actions">
          <ThemeToggle theme={theme} onToggle={onToggle} />
          <a className="nav-login" href="https://www.monetunes.com/">
            <LogIn size={15} strokeWidth={2.2} /> Log in
          </a>
          <a className="nav-cta" href="https://www.monetunes.com/">
            Get started <ArrowUpRight size={16} strokeWidth={2.4} />
          </a>
          <button
            type="button"
            className="menu-button"
            aria-label={open ? "Close navigation" : "Open navigation"}
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav
            className="mobile-nav"
            id="mobile-nav"
            aria-label="Mobile navigation"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.2, 0.7, 0.1, 1] }}
          >
            <div className="mobile-nav-inner">
              {links.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                  <ArrowUpRight size={16} />
                </a>
              ))}
              <a href="https://www.monetunes.com/">
                Log in <LogIn size={16} />
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

const waveHeights = [
  30, 55, 40, 75, 50, 90, 65, 100, 70, 85, 55, 95, 60, 80, 45, 70, 35, 60, 28,
];

function WaveUnderline() {
  const reduced = useReducedMotion();
  return (
    <span className="wave-underline" aria-hidden="true">
      {waveHeights.map((h, i) => (
        <motion.i
          key={i}
          style={{ height: `${h}%` }}
          initial={{ scaleY: 0, opacity: 0 }}
          animate={
            reduced
              ? { scaleY: 1, opacity: 1 }
              : { scaleY: [0, 1, 0.45, 0.9, 0.6, 1], opacity: 1 }
          }
          transition={{
            scaleY: {
              duration: 2.4,
              delay: 0.9 + i * 0.035,
              repeat: reduced ? 0 : Infinity,
              repeatType: "mirror",
              ease: "easeInOut",
            },
            opacity: { duration: 0.3, delay: 0.9 + i * 0.035 },
          }}
        />
      ))}
    </span>
  );
}

function AudioBars() {
  const heights = [
    17, 27, 14, 33, 22, 39, 20, 30, 16, 36, 23, 47, 21, 35, 14, 25, 43, 31, 20,
    36, 18, 27, 40, 23, 17, 31, 24, 41, 19, 32, 15, 26, 36, 21, 30, 17, 25, 39,
    22, 30, 14, 28, 20, 35,
  ];
  const reduced = useReducedMotion();
  return (
    <div className="audio-bars" aria-hidden="true">
      {heights.map((h, i) => (
        <motion.span
          key={i}
          style={{ height: h }}
          initial={{ scaleY: 0.3 }}
          animate={reduced ? { scaleY: 1 } : { scaleY: [0.5, 1, 0.65, 1] }}
          transition={{
            duration: 2.6 + (i % 4) * 0.23,
            repeat: reduced ? 0 : Infinity,
            ease: "easeInOut",
            delay: i * 0.048,
            repeatType: "mirror",
          }}
        />
      ))}
    </div>
  );
}

function OrbitGraphic() {
  const reduced = useReducedMotion();
  const float = (d: number) =>
    reduced
      ? undefined
      : {
          y: [0, -8, 0],
          transition: {
            duration: 5 + d,
            repeat: Infinity,
            ease: "easeInOut" as const,
          },
        };
  return (
    <div className="orbit-scene" aria-hidden="true">
      <div className="orbit-glow" />
      <motion.div
        className="orbit-ring orbit-ring-out"
        animate={reduced ? undefined : { rotate: 360 }}
        transition={{ repeat: Infinity, duration: 45, ease: "linear" }}
      >
        <span className="orbit-pin orbit-pin-a" />
        <span className="orbit-pin orbit-pin-b" />
      </motion.div>
      <motion.div
        className="orbit-ring orbit-ring-mid"
        animate={reduced ? undefined : { rotate: -360 }}
        transition={{ repeat: Infinity, duration: 36, ease: "linear" }}
      >
        <span className="orbit-pin orbit-pin-c" />
      </motion.div>
      <div className="orbit-ring orbit-ring-in" />
      <motion.div
        className="record"
        animate={reduced ? undefined : { rotate: 360 }}
        transition={{ repeat: Infinity, duration: 24, ease: "linear" }}
      >
        <div className="record-label">
          <AudioLines size={30} strokeWidth={2.6} />
          <small>
            YOUR MUSIC
            <br />
            YOUR MONEY
          </small>
        </div>
      </motion.div>
      <motion.div className="orbit-tag orbit-tag-a" animate={float(0)}>
        <span className="tag-icon">
          <Globe2 size={14} />
        </span>
        200+ societies
      </motion.div>
      <motion.div className="orbit-tag orbit-tag-b" animate={float(1)}>
        <span className="tag-icon">
          <ShieldCheck size={14} />
        </span>
        100% ownership
      </motion.div>
      <motion.div className="orbit-tag orbit-tag-c" animate={float(0.5)}>
        <span className="tag-icon">
          <Radio size={14} />
        </span>
        Worldwide collection
      </motion.div>
    </div>
  );
}

function RoyaltyPanel() {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className="dashboard-card"
      initial={reduced ? false : { opacity: 0, y: 26, rotate: 2 }}
      animate={{ opacity: 1, y: 0, rotate: 0 }}
      transition={{ duration: 0.85, delay: 0.45, ease: [0.2, 0.7, 0.1, 1] }}
    >
      <div className="dashboard-top">
        <div className="dashboard-top-left">
          <LogoMark size={20} />
          <span>Royalty overview</span>
        </div>
        <span className="preview-badge">ILLUSTRATIVE PREVIEW</span>
      </div>
      <div className="dashboard-content">
        <div className="dashboard-kicker">
          A clearer view of your music <ArrowUpRight size={17} />
        </div>
        <div className="dashboard-title">
          Every play has
          <br />
          <em>a story.</em>
        </div>
        <AudioBars />
        <div className="dashboard-divider" />
        <div className="dashboard-stats">
          <div>
            <small>GLOBAL COVERAGE</small>
            <strong>
              200<span>+</span>
            </strong>
            <span className="mini-desc">collection societies</span>
          </div>
          <div className="stat-divider" />
          <div>
            <small>YOUR MUSIC RIGHTS</small>
            <strong>
              100<span>%</span>
            </strong>
            <span className="mini-desc">ownership retained</span>
          </div>
        </div>
      </div>
      <div className="dashboard-bottom">
        <span>
          <span className="pulse-dot" /> Worldwide royalty coverage
        </span>
        <span>MONETUNES / 01</span>
      </div>
    </motion.div>
  );
}

function ProofStrip() {
  return (
    <div className="proof-row">
      <div className="proof-creators">
        <div className="avatar-stack">
          {creators.map((id, i) => (
            <motion.img
              key={id}
              src={unsplash(id)}
              alt=""
              loading="lazy"
              width={44}
              height={44}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1 + i * 0.08, duration: 0.4 }}
            />
          ))}
          <span className="avatar-more">
            <Music2 size={16} />
          </span>
        </div>
        <div className="proof-copy">
          <span className="proof-eyebrow">THE TRACK RECORD</span>
          <span>Trusted by artists, songwriters &amp; labels worldwide</span>
        </div>
      </div>
      <div className="artist-list">
        {artists.map((item) => (
          <div className="artist-item" key={item.artist}>
            <span className={`artist-disc ${item.tier}`}>
              <Disc3 size={20} strokeWidth={1.8} />
            </span>
            <div>
              <strong>{item.artist}</strong>
              <small>
                <BadgeCheck size={12} /> {item.mark}
              </small>
            </div>
          </div>
        ))}
      </div>
      <a
        className="artist-link"
        href="https://www.monetunes.com/case-studies"
        aria-label="Explore artist stories"
      >
        <ArrowUpRight size={18} />
      </a>
    </div>
  );
}

function SearchForm() {
  const [query, setQuery] = useState("");
  const submit = (e: FormEvent) => {
    e.preventDefault();
    window.location.href = "https://www.monetunes.com/";
  };
  return (
    <form className="search-form" onSubmit={submit} role="search">
      <label className="search-field">
        <Search size={18} strokeWidth={2.2} aria-hidden="true" />
        <span className="sr-only">Artist name or Spotify link</span>
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Artist name or Spotify link"
          autoComplete="off"
        />
      </label>
      <button type="submit" className="primary-button">
        Find my royalties <ArrowRight size={18} strokeWidth={2.4} />
      </button>
    </form>
  );
}

function App() {
  const [theme, toggleTheme] = useTheme();
  const reduced = useReducedMotion();
  const reveal: Variants = {
    hidden: { opacity: 0, y: reduced ? 0 : 28 },
    shown: (index: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        duration: reduced ? 0 : 0.72,
        delay: 0.11 * index,
        ease: [0.2, 0.74, 0.16, 1] as const,
      },
    }),
  };
  return (
    <main className="page antialiased">
      <Navbar theme={theme} onToggle={toggleTheme} />
      <section className="hero" aria-label="Monetunes royalty collection">
        <div className="hero-grid" aria-hidden="true" />
        <div className="hero-container">
          <div className="hero-left">
            <motion.div
              className="eyebrow"
              variants={reveal}
              initial="hidden"
              animate="shown"
              custom={0}
            >
              <Sparkles size={14} /> Scanning 200+ collection societies
            </motion.div>
            <motion.h1
              variants={reveal}
              initial="hidden"
              animate="shown"
              custom={1}
            >
              Find royalties
              <br />
              <span>
                you&apos;re{" "}
                <span className="owed-word">
                  owed
                  <WaveUnderline />
                </span>
                .
              </span>
            </motion.h1>
            <motion.p
              className="hero-subtitle"
              variants={reveal}
              initial="hidden"
              animate="shown"
              custom={2}
            >
              Monetunes scans 200+ collection societies to find black box
              royalties that belong to you. Keep 100% ownership.
            </motion.p>
            <motion.div
              variants={reveal}
              initial="hidden"
              animate="shown"
              custom={3}
            >
              <SearchForm />
              <p className="demo-line">
                Label, publisher or manager?
                <a href="https://www.monetunes.com/">
                  Book a demo <ArrowRight size={14} />
                </a>
              </p>
            </motion.div>
            <motion.div
              className="benefit-row"
              variants={reveal}
              initial="hidden"
              animate="shown"
              custom={4}
            >
              <div>
                <ShieldCheck size={16} /> Keep 100% ownership
              </div>
              <div>
                <BadgeCheck size={16} /> No upfront fees
              </div>
              <div>
                <Globe2 size={16} /> Worldwide coverage
              </div>
            </motion.div>
          </div>
          <div className="hero-right">
            <OrbitGraphic />
            <RoyaltyPanel />
          </div>
        </div>
        <motion.div
          className="proof-shell"
          initial={{ opacity: 0, y: reduced ? 0 : 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.6 }}
        >
          <ProofStrip />
        </motion.div>
      </section>
    </main>
  );
}

export default App;
