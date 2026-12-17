import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import heroImg from "@/assets/hero.webp";
import heroSmall from "@/assets/hero-828.webp";
import heroOgImg from "@/assets/hero.jpg"; // JPEG kept for social/OG previews
import festivalImg from "@/assets/perf-festival.webp";
import festivalSmall from "@/assets/perf-festival-640.webp";
import galaImg from "@/assets/perf-gala.webp";
import galaSmall from "@/assets/perf-gala-640.webp";
import clubImg from "@/assets/perf-club.webp";
import clubSmall from "@/assets/perf-club-640.webp";
import portraitImg from "@/assets/portrait.webp";
import reelFestivalUrl from "@/assets/reel-festival.mp4";
import reelGalaUrl from "@/assets/reel-gala.mp4";
import reelClubUrl from "@/assets/reel-club.mp4";
import reelFestivalMobileUrl from "@/assets/reel-festival-m.mp4";
import reelGalaMobileUrl from "@/assets/reel-gala-m.mp4";
import reelClubMobileUrl from "@/assets/reel-club-m.mp4";
import reelFestivalPoster from "@/assets/reel-festival-poster.webp";
import reelGalaPoster from "@/assets/reel-gala-poster.webp";
import reelClubPoster from "@/assets/reel-club-poster.webp";
import { Hero3D } from "@/components/Hero3D";

import { LangSwitcher, useI18n } from "@/lib/i18n";
import { getPageCopy, localizedHead, resolveLanguage } from "@/lib/seo";
import { Check, Copy, Download } from "lucide-react";
import {
  siApplemusic,
  siDeezer,
  siFacebook,
  siInstagram,
  siSoundcloud,
  siSpotify,
  siTiktok,
  siYoutube,
  type SimpleIcon,
} from "simple-icons";
import kpataCover from "@/assets/kpata-cover.webp";
import { SITE_URL, absoluteUrl } from "@/lib/site";

// Press kit, served as a static file from /public/documents.
const PRESS_KIT_URL = "/documents/LE-H-Press-Kit-FR.pdf";

const BOOKING_EMAIL = "lehbookingpro@gmail.com";

// Latest release (smart link: ditto.fm/kpata)
const RELEASE = {
  title: "Kpata",
  artist: "LE H",
  allPlatforms: "https://ditto.fm/kpata",
  platforms: [
    {
      label: "Spotify",
      url: "https://open.spotify.com/track/4arK3uijL5ZxG7h7G2XOtD",
      icon: siSpotify,
    },
    {
      label: "Apple Music",
      url: "https://geo.music.apple.com/album/kpata/6816675038",
      icon: siApplemusic,
    },
    { label: "YouTube", url: "https://www.youtube.com/watch?v=SwnkYwEBPmk", icon: siYoutube },
    { label: "Deezer", url: "https://www.deezer.com/track/431315856", icon: siDeezer },
    { label: "SoundCloud", url: "https://soundcloud.com/leh45/kpata", icon: siSoundcloud },
  ],
};

// Social profiles shown in the footer (from linktr.ee/lehvibesgiver).
const SOCIAL_LINKS = [
  { label: "Instagram", url: "https://www.instagram.com/leh45_/", icon: siInstagram },
  { label: "TikTok", url: "https://www.tiktok.com/@lehofficiall", icon: siTiktok },
  { label: "YouTube", url: "https://www.youtube.com/@leh4.5", icon: siYoutube },
  {
    label: "Spotify",
    url: "https://open.spotify.com/artist/4tiEE6SwLsiJUmKU2wT5NQ",
    icon: siSpotify,
  },
  { label: "Facebook", url: "https://www.facebook.com/share/1Fqcm7mnyt/", icon: siFacebook },
];

function SocialIcon({ icon }: { icon: SimpleIcon }) {
  return (
    <svg viewBox="0 0 24 24" className="relative size-5" fill="currentColor" aria-hidden="true">
      <path d={icon.path} />
    </svg>
  );
}

export const Route = createFileRoute("/")({
  staticData: { sitemap: true },
  loaderDeps: ({ search }) => ({ lang: resolveLanguage(search.lang) }),
  loader: ({ deps }) => deps,
  head: ({ loaderData }) => ({
    ...localizedHead("home", "/", loaderData?.lang ?? "fr"),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Person",
          name: "LE H",
          jobTitle: getPageCopy("home", loaderData?.lang ?? "fr").h1.replace("LE H · ", ""),
          description: getPageCopy("home", loaderData?.lang ?? "fr").description,
          url: `${SITE_URL}/?lang=${loaderData?.lang ?? "fr"}`,
          email: BOOKING_EMAIL,
          sameAs: SOCIAL_LINKS.map((l) => l.url),
          image: absoluteUrl(heroOgImg),
          knowsLanguage: ["fr", "en", "es"],
          address: {
            "@type": "PostalAddress",
            addressLocality: "Paris",
            addressRegion: "Île-de-France",
            addressCountry: "FR",
          },
          areaServed: [
            { "@type": "City", name: "Paris" },
            { "@type": "AdministrativeArea", name: "Île-de-France" },
            { "@type": "Country", name: "France" },
            "Worldwide",
          ],
        }),
      },
    ],
  }),
  component: Index,
});

function useReveal<T extends HTMLElement>(threshold = 0.15) {
  const ref = useRef<T | null>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => entry.isIntersecting && setVisible(true), {
      threshold,
    });
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return { ref, visible };
}

function Reveal({
  children,
  delay = 0,
  className = "",
  threshold = 0.15,
  rise = true,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  threshold?: number;
  rise?: boolean;
}) {
  const { ref, visible } = useReveal<HTMLDivElement>(threshold);
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible || !rise ? "translateY(0)" : "translateY(28px)",
        transition: `opacity 0.9s cubic-bezier(0.16,1,0.3,1) ${delay}ms, transform 0.9s cubic-bezier(0.16,1,0.3,1) ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

// Adds `is-visible` to its element the first time it scrolls into view.
// Children using <Words> animate word by word from that class.
function RevealGroup({
  as: Tag = "div",
  className = "",
  children,
}: {
  as?: "div" | "h2" | "p";
  className?: string;
  children: React.ReactNode;
}) {
  const { ref, visible } = useReveal<HTMLElement>(0.2);
  return (
    <Tag ref={ref as React.Ref<never>} className={`${className} ${visible ? "is-visible" : ""}`}>
      {children}
    </Tag>
  );
}

// Splits text into words that slide up one after another (see .split-word in styles.css).
function Words({ text, start = 0 }: { text: string; start?: number }) {
  const words = text.split(" ").filter(Boolean);
  return (
    <>
      {words.map((w, i) => (
        <span key={`${w}-${i}`}>
          <span className="split-word">
            <span style={{ ["--i" as string]: start + i } as React.CSSProperties}>{w}</span>
          </span>
          {i < words.length - 1 ? " " : ""}
        </span>
      ))}
    </>
  );
}

// Image uncovered from bottom to top, once, when it scrolls into view.
function CurtainReveal({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  // Observe an unclipped wrapper: a fully clipped element never reports as intersecting.
  const { ref, visible } = useReveal<HTMLDivElement>(0.2);
  return (
    <div ref={ref}>
      <div className={`curtain ${visible ? "is-visible" : ""} ${className}`}>{children}</div>
    </div>
  );
}

// Orange light sweeping along a section's top edge when it enters the screen.
function SectionWipe() {
  const { ref, visible } = useReveal<HTMLDivElement>(0.05);
  return (
    <div ref={ref} aria-hidden="true" className={`section-wipe ${visible ? "is-visible" : ""}`} />
  );
}

// Cursor-tracking spotlight
function useSpotlight<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const handle = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
      el.style.setProperty("--my", `${e.clientY - rect.top}px`);
    };
    el.addEventListener("mousemove", handle);
    return () => el.removeEventListener("mousemove", handle);
  }, []);
  return ref;
}

// Respect the OS "reduce motion" setting across all animated pieces.
function useReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const m = window.matchMedia("(prefers-reduced-motion: reduce)");
    const on = () => setReduced(m.matches);
    on();
    m.addEventListener?.("change", on);
    return () => m.removeEventListener?.("change", on);
  }, []);
  return reduced;
}

// Pointer-driven 3D tilt with real perspective. Children can lift themselves in
// depth with the `depth-layer` utility (translateZ). Disabled on touch / reduced-motion.
function Tilt3D({
  children,
  className = "",
  max = 9,
}: {
  children: React.ReactNode;
  className?: string;
  max?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  useEffect(() => {
    const el = ref.current;
    if (!el || reduced) return;
    if (window.matchMedia("(hover: none)").matches) return; // skip on touch
    let raf = 0;
    const onMove = (e: MouseEvent) => {
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        el.style.setProperty("--rx", `${((0.5 - py) * max).toFixed(2)}deg`);
        el.style.setProperty("--ry", `${((px - 0.5) * max).toFixed(2)}deg`);
        el.style.setProperty("--gx", `${(px * 100).toFixed(1)}%`);
        el.style.setProperty("--gy", `${(py * 100).toFixed(1)}%`);
      });
    };
    const onLeave = () => {
      cancelAnimationFrame(raf);
      el.style.setProperty("--rx", "0deg");
      el.style.setProperty("--ry", "0deg");
    };
    el.addEventListener("mousemove", onMove);
    el.addEventListener("mouseleave", onLeave);
    return () => {
      el.removeEventListener("mousemove", onMove);
      el.removeEventListener("mouseleave", onLeave);
      cancelAnimationFrame(raf);
    };
  }, [reduced, max]);
  return (
    <div ref={ref} className={`tilt3d ${className}`}>
      {children}
    </div>
  );
}

// Thin accent bar that tracks reading progress down the page.
function ScrollProgress() {
  const [p, setP] = useState(0);
  useEffect(() => {
    const on = () => {
      const el = document.documentElement;
      const max = el.scrollHeight - el.clientHeight;
      setP(max > 0 ? el.scrollTop / max : 0);
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
    };
  }, []);
  return (
    <div
      className="fixed top-0 left-0 z-[60] h-0.5 bg-accent glow-accent"
      style={{ width: `${(p * 100).toFixed(2)}%` }}
      aria-hidden="true"
    />
  );
}

// Navbar dims when scrolling down, restores at the top / on scroll-up / on hover.
function useNavDim() {
  const [dim, setDim] = useState(false);
  useEffect(() => {
    let last = window.scrollY;
    let raf = 0;
    const on = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const y = window.scrollY;
        if (y < 80) setDim(false);
        else if (y > last + 4) setDim(true);
        else if (y < last - 4) setDim(false);
        last = y;
      });
    };
    window.addEventListener("scroll", on, { passive: true });
    return () => {
      window.removeEventListener("scroll", on);
      cancelAnimationFrame(raf);
    };
  }, []);
  return dim;
}

// Vertical parallax + fade driven by scroll position (no re-render, reduced-motion safe).
function useParallax<T extends HTMLElement>(factor = 0.16) {
  const ref = useRef<T | null>(null);
  const reduced = useReducedMotion();
  useEffect(() => {
    const el = ref.current;
    if (!el || reduced) return;
    let raf = 0;
    const on = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const y = window.scrollY;
        el.style.transform = `translate3d(0, ${(y * factor).toFixed(1)}px, 0)`;
        el.style.opacity = String(Math.max(0, 1 - y / 620));
      });
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => {
      window.removeEventListener("scroll", on);
      cancelAnimationFrame(raf);
    };
  }, [factor, reduced]);
  return ref;
}

// Fires once when the element scrolls into view.
function useInView<T extends HTMLElement>(threshold = 0.4) {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return { ref, inView };
}

// Animated number that counts up from 0 the first time it appears.
// Handles strings like "300+", "50K", "12", "08" (keeps prefix/suffix + zero-pad).
function CountUp({ value, duration = 1400 }: { value: string; duration?: number }) {
  const { ref, inView } = useInView<HTMLSpanElement>(0.5);
  const [display, setDisplay] = useState(value);
  const reduced = useReducedMotion();

  useEffect(() => {
    const m = value.match(/^(\D*)(\d+)(.*)$/);
    if (!m) {
      setDisplay(value);
      return;
    }
    const prefix = m[1];
    const numStr = m[2];
    const suffix = m[3];
    const target = parseInt(numStr, 10);
    const pad = numStr.startsWith("0") ? numStr.length : 0;
    const fmtNum = (n: number) => String(n).padStart(pad, "0");

    if (!inView || reduced) {
      setDisplay(reduced ? value : `${prefix}${fmtNum(0)}${suffix}`);
      if (reduced) return;
    }
    if (!inView) return;

    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplay(`${prefix}${fmtNum(Math.round(eased * target))}${suffix}`);
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value, duration, reduced]);

  return <span ref={ref}>{display}</span>;
}

// Button/link that is subtly pulled toward the cursor (magnetic effect).
function Magnetic({
  children,
  className = "",
  strength = 0.35,
}: {
  children: React.ReactNode;
  className?: string;
  strength?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduced = useReducedMotion();
  useEffect(() => {
    const el = ref.current;
    if (!el || reduced) return;
    if (window.matchMedia("(hover: none)").matches) return;
    let raf = 0;
    const onMove = (e: MouseEvent) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - (r.left + r.width / 2)) * strength;
      const y = (e.clientY - (r.top + r.height / 2)) * strength;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        el.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
      });
    };
    const onLeave = () => {
      cancelAnimationFrame(raf);
      el.style.transform = "translate(0px, 0px)";
    };
    el.addEventListener("mousemove", onMove);
    el.addEventListener("mouseleave", onLeave);
    return () => {
      el.removeEventListener("mousemove", onMove);
      el.removeEventListener("mouseleave", onLeave);
      cancelAnimationFrame(raf);
    };
  }, [reduced, strength]);
  return (
    <span
      ref={ref}
      className={`inline-block will-change-transform transition-transform duration-300 ${className}`}
    >
      {children}
    </span>
  );
}

// One vertical reel tile. Playback is driven by the parent ReelGrid: only the
// "active" tile plays; when its video ends the parent hands off to the next tile.
// Tap the video (or the speaker) to toggle sound for the whole relay.
function ReelCard({
  src,
  loop = false,
  poster,
  tag,
  n,
  active,
  muted,
  preload,
  onEnded,
  onToggleMute,
}: {
  src: string | undefined;
  loop?: boolean;
  poster: string;
  tag: string;
  n: string;
  active: boolean;
  muted: boolean;
  preload: "auto" | "metadata" | "none";
  onEnded: () => void;
  onToggleMute: () => void;
}) {
  const { t } = useI18n();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [progress, setProgress] = useState(0);

  // Play / restart when this tile becomes active; pause + rewind otherwise.
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    if (active) {
      try {
        v.currentTime = 0;
      } catch {
        /* ignore */
      }
      v.play().catch(() => {});
    } else {
      v.pause();
      try {
        v.currentTime = 0;
      } catch {
        /* ignore */
      }
      setProgress(0);
    }
  }, [active, src]);

  useEffect(() => {
    const v = videoRef.current;
    if (v) v.muted = muted;
  }, [muted]);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    const onTime = () => setProgress(v.duration ? v.currentTime / v.duration : 0);
    const onEnd = () => onEnded();
    v.addEventListener("timeupdate", onTime);
    v.addEventListener("ended", onEnd);
    return () => {
      v.removeEventListener("timeupdate", onTime);
      v.removeEventListener("ended", onEnd);
    };
  }, [onEnded]);

  return (
    <Tilt3D max={10}>
      <div
        className={`group relative overflow-hidden bg-surface border transition-all duration-500 ${
          active ? "border-accent glow-accent" : "border-white/10"
        }`}
      >
        <div className="relative aspect-[9/16] w-full overflow-hidden">
          <video
            ref={videoRef}
            src={src}
            poster={poster}
            loop={loop}
            muted={muted}
            playsInline
            preload={preload}
            onClick={onToggleMute}
            className={`w-full h-full object-cover cursor-pointer scale-105 transition-all duration-700 ${
              active ? "grayscale-0" : "grayscale opacity-60 group-hover:opacity-90"
            }`}
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background via-background/25 to-transparent" />
          <div className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-t from-accent/25 via-transparent to-transparent mix-blend-overlay" />
          <span className="pointer-events-none absolute top-4 left-4 size-3 border-t border-l border-accent" />
          <span className="pointer-events-none absolute top-4 right-4 size-3 border-t border-r border-accent opacity-60" />
          <span className="pointer-events-none absolute top-4 right-4 text-xs text-accent font-mono pr-5">
            {n}
          </span>

          {/* Now-playing / paused pill */}
          <span className="pointer-events-none absolute top-4 left-9 flex items-center gap-1.5 text-xs uppercase tracking-[0.25em] text-white/70">
            <span
              className={`size-1.5 rounded-full bg-accent ${active ? "animate-pulse-dot" : "opacity-40"}`}
            />
            {active ? "On Air" : "Reel"}
          </span>

          {/* Mute / unmute */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleMute();
            }}
            aria-label={muted ? t("reel.unmute") : t("reel.mute")}
            className="absolute bottom-5 right-4 z-10 size-11 rounded-full cursor-pointer active:scale-95 bg-black/50 backdrop-blur border border-white/20 text-white flex items-center justify-center hover:bg-accent hover:text-accent-foreground hover:border-accent transition-colors"
          >
            {muted ? (
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M16.5 12A4.5 4.5 0 0014 8.05v2.13l2.45 2.45c.03-.21.05-.42.05-.63zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.17v2.06a8.99 8.99 0 003.69-1.81L19.73 21 21 19.73 4.27 3zM12 4L9.91 6.09 12 8.18V4z" />
              </svg>
            ) : (
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3A4.5 4.5 0 0014 8.05v7.9A4.5 4.5 0 0016.5 12zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z" />
              </svg>
            )}
          </button>

          {/* Playback progress (active tile only) */}
          <div className="pointer-events-none absolute bottom-0 inset-x-0 h-1 bg-white/10">
            <div
              className="h-full bg-accent transition-[width] duration-150"
              style={{ width: `${(active ? progress : 0) * 100}%` }}
            />
          </div>
        </div>

        <div className="pointer-events-none absolute inset-x-0 bottom-0 p-6 pb-4 depth-layer">
          <span className="text-accent text-xs font-bold uppercase tracking-[0.3em] mb-2 block">
            {tag}
          </span>
          <h3 className="font-display text-xl md:text-2xl uppercase leading-none">Live Cut</h3>
        </div>
      </div>
    </Tilt3D>
  );
}

// Coordinates the reel relay: one tile plays at a time, and each `ended` event
// advances to the next tile, looping. Only runs while the grid is on-screen.
// Index of the card centred in a horizontal scroll-snap row (mobile carousels).
function useSnapIndex(ref: React.RefObject<HTMLElement | null>, count: number) {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const onScroll = () => {
      const first = el.children[0] as HTMLElement | undefined;
      if (!first) return;
      const step = first.offsetWidth + parseFloat(getComputedStyle(el).columnGap || "0");
      setIndex(Math.max(0, Math.min(count - 1, Math.round(el.scrollLeft / step))));
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, [ref, count]);
  const goTo = (i: number) => {
    const el = ref.current;
    const child = el?.children[i] as HTMLElement | undefined;
    if (el && child)
      el.scrollTo({
        left: child.offsetLeft - el.offsetLeft - (el.clientWidth - child.offsetWidth) / 2,
        behavior: "smooth",
      });
  };
  return [index, goTo] as const;
}

// Dots under a mobile carousel: show position and let users jump to a card.
function SnapDots({
  count,
  index,
  onSelect,
}: {
  count: number;
  index: number;
  onSelect: (i: number) => void;
}) {
  const { t } = useI18n();
  return (
    <div className="md:hidden mt-5 flex justify-center gap-1">
      {Array.from({ length: count }).map((_, i) => (
        <button
          key={i}
          type="button"
          onClick={() => onSelect(i)}
          aria-label={`${t("carousel.goto")} ${i + 1}`}
          aria-current={i === index}
          className="flex h-11 w-8 items-center justify-center cursor-pointer"
        >
          <span
            className={`block h-1.5 rounded-full transition-all duration-300 ${i === index ? "w-6 bg-accent" : "w-1.5 bg-white/30"}`}
          />
        </button>
      ))}
    </div>
  );
}

// Mobile: horizontal swipe row with snap; desktop: regular 3-column grid.
const CAROUSEL_ROW =
  "flex md:grid md:grid-cols-3 gap-4 md:gap-6 overflow-x-auto md:overflow-visible snap-x snap-mandatory no-scrollbar -mx-6 px-6 md:mx-0 md:px-0";
const CAROUSEL_ITEM = "shrink-0 basis-[80%] snap-center md:basis-auto";

function ReelGrid({
  reels,
}: {
  reels: { n: string; src: string; srcMobile?: string; poster: string; tag: string }[];
}) {
  const [active, setActive] = useState(0);
  const [muted, setMuted] = useState(true);
  const [inView, setInView] = useState(false);
  // Videos stay unloaded (poster only) until the grid comes near the screen, and the
  // file is chosen on the client so phones never fetch the heavy desktop clip.
  const [armed, setArmed] = useState(false);
  const [mobile, setMobile] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMobile(window.matchMedia("(max-width: 767px)").matches);
    const el = wrapRef.current;
    if (!el) return;
    const near = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setArmed(true);
          near.disconnect();
        }
      },
      { rootMargin: "400px 0px" },
    );
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.25 });
    near.observe(el);
    io.observe(el);
    return () => {
      near.disconnect();
      io.disconnect();
    };
  }, []);

  // On mobile the centred card plays (and loops); on desktop the tiles relay one after another.
  const [snapIndex, goTo] = useSnapIndex(wrapRef, reels.length);
  useEffect(() => {
    if (mobile) setActive(snapIndex);
  }, [mobile, snapIndex]);
  const advance = () => {
    if (!mobile) setActive((i) => (i + 1) % reels.length);
  };
  const toggleMute = () => setMuted((m) => !m);

  return (
    <Reveal rise={false}>
      <div ref={wrapRef} className={CAROUSEL_ROW}>
        {reels.map((r, i) => (
          <div key={r.n} className={CAROUSEL_ITEM}>
            <ReelCard
              loop={mobile}
              src={armed ? (mobile && r.srcMobile ? r.srcMobile : r.src) : undefined}
              poster={r.poster}
              tag={r.tag}
              n={r.n}
              active={i === active && inView}
              muted={muted}
              preload={i === active && inView ? "auto" : "none"}
              onEnded={advance}
              onToggleMute={toggleMute}
            />
          </div>
        ))}
      </div>
      <SnapDots count={reels.length} index={snapIndex} onSelect={goTo} />
    </Reveal>
  );
}

function Index() {
  const { t, lang } = useI18n();
  const spotRef = useSpotlight<HTMLDivElement>();
  const navDim = useNavDim();
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 80);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  const heroTitleRef = useParallax<HTMLDivElement>(0.18);

  const PRESTATIONS = [
    {
      n: "01",
      tag: t("prest.1.tag"),
      title: t("prest.1.title"),
      desc: t("prest.1.desc"),
      img: festivalImg,
      imgSmall: festivalSmall,
      offset: "",
    },
    {
      n: "02",
      tag: t("prest.2.tag"),
      title: t("prest.2.title"),
      desc: t("prest.2.desc"),
      img: galaImg,
      imgSmall: galaSmall,
      offset: "md:mt-24",
    },
    {
      n: "03",
      tag: t("prest.3.tag"),
      title: t("prest.3.title"),
      desc: t("prest.3.desc"),
      img: clubImg,
      imgSmall: clubSmall,
      offset: "",
    },
  ];

  const REELS = [
    {
      n: "01",
      src: reelFestivalUrl,
      srcMobile: reelFestivalMobileUrl,
      poster: reelFestivalPoster,
      tag: "Fête de la Musique",
    },
    {
      n: "02",
      src: reelGalaUrl,
      srcMobile: reelGalaMobileUrl,
      poster: reelGalaPoster,
      tag: "Amapiano",
    },
    {
      n: "03",
      src: reelClubUrl,
      srcMobile: reelClubMobileUrl,
      poster: reelClubPoster,
      tag: "Club · Paris",
    },
  ];

  const STATS = [
    { v: "300+", l: t("stats.events") },
    { v: "12", l: t("stats.countries") },
    { v: "50K", l: t("stats.pax") },
    { v: "03", l: t("stats.years") },
  ];

  // Stages, festivals and brands named in the bio.
  // Display order; `k` points to the stages.<k>.type / .detail texts in i18n.
  const STAGES = [
    { name: "Afro Nation", k: "v1" },
    { name: "Yardland", k: "v6" },
    { name: "WECANDANCE", k: "v2" },
    { name: "Mother Africa", k: "v7" },
    { name: "Accor Arena", k: "v3" },
    { name: "Ziggo Dome", k: "v4" },
    { name: "Fête de la Musique", k: "v5" },
  ];
  const BRANDS = ["JD Sports", "Salomon"];
  const [storyOpen, setStoryOpen] = useState(false);
  const prestRef = useRef<HTMLDivElement>(null);
  const [prestIndex, prestGoTo] = useSnapIndex(prestRef, 3);

  // Booking e-mail opens with a subject and a short brief to fill in.
  const bookingHref = `mailto:${BOOKING_EMAIL}?subject=${encodeURIComponent(t("cta.mail.subject"))}&body=${encodeURIComponent(t("cta.mail.body"))}`;
  const [copied, setCopied] = useState(false);
  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(BOOKING_EMAIL);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = BOOKING_EMAIL;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };
  const introParas = t("about.intro").split("\n\n");

  return (
    <div
      id="top"
      className="min-h-screen bg-background text-foreground font-sans overflow-x-hidden"
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:bg-accent focus:text-accent-foreground focus:px-4 focus:py-3 focus:font-bold focus:uppercase focus:text-xs focus:tracking-[0.2em]"
      >
        {t("a11y.skip")}
      </a>
      <ScrollProgress />
      {/* ====== Navigation ====== */}
      <nav
        aria-label="Navigation"
        className={`fixed top-0 inset-x-0 z-50 flex justify-between items-center px-4 md:px-12 transition-[transform,background-color,padding] duration-300 ease-out focus-within:translate-y-0 ${
          scrolled
            ? "py-2 bg-background/85 backdrop-blur-md border-b border-white/10"
            : "py-4 md:py-5"
        } ${navDim ? "-translate-y-full" : "translate-y-0"}`}
      >
        <a
          href="#top"
          aria-label="LE H, haut de page"
          className="font-display text-xl tracking-tighter text-white inline-flex items-center min-h-11 px-1 sm:px-2 whitespace-nowrap shrink-0"
        >
          LE H<span className="text-accent animate-flicker">.</span>
        </a>
        <div className="hidden md:flex gap-8 text-xs font-bold uppercase tracking-[0.2em] text-white absolute left-1/2 -translate-x-1/2">
          <a
            href="#about"
            className="nav-link inline-flex items-center min-h-11 hover:text-accent transition-colors"
          >
            {t("nav.about")}
          </a>
          <a
            href="#showreel"
            className="nav-link inline-flex items-center min-h-11 hover:text-accent transition-colors"
          >
            {t("nav.showreel")}
          </a>
          <a
            href="#prestations"
            className="nav-link inline-flex items-center min-h-11 hover:text-accent transition-colors"
          >
            {t("nav.prestations")}
          </a>
        </div>
        <div className="flex items-center gap-2 sm:gap-4">
          <LangSwitcher />
          <a
            href={bookingHref}
            className="inline-flex items-center min-h-11 text-xs font-bold uppercase tracking-[0.15em] sm:tracking-[0.2em] bg-accent text-accent-foreground px-3 sm:px-4 rounded-sm whitespace-nowrap hover:bg-white active:scale-[0.97] transition-[background-color,transform] duration-200"
          >
            {t("nav.booking")}
          </a>
        </div>
      </nav>

      <main id="main" tabIndex={-1} className="outline-none">
        {/* ====== Hero ====== */}
        <section
          ref={spotRef}
          className="relative min-h-svh md:h-screen md:min-h-[700px] flex flex-col justify-end p-6 pt-32 pb-20 md:p-16 md:pb-24 overflow-hidden noise"
          style={{ ["--mx" as string]: "50%", ["--my" as string]: "50%" } as React.CSSProperties}
        >
          {/* Photo: full screen on mobile, right-hand editorial panel on desktop */}
          <div className="absolute inset-0 md:left-[38%] z-0" aria-hidden="true">
            <img
              src={heroImg}
              srcSet={`${heroSmall} 828w, ${heroImg} 1170w`}
              sizes="(min-width: 768px) 62vw, 100vw"
              alt=""
              width={1170}
              height={1561}
              fetchPriority="high"
              className="hero-photo w-full h-full object-cover"
              style={{ objectPosition: "50% 30%" }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/10 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-r from-background via-background/40 md:via-background/10 to-transparent" />
          </div>

          {/* Mobile scrim: keeps the headline readable over the photo */}
          <div
            className="md:hidden pointer-events-none absolute inset-x-0 bottom-0 h-[72%] z-[3] bg-gradient-to-t from-background via-background/85 to-transparent"
            aria-hidden="true"
          />

          {/* Scanline accent */}
          <div className="absolute inset-y-0 left-0 w-px bg-gradient-to-b from-transparent via-accent/40 to-transparent" />

          {/* Top meta */}
          <div className="absolute top-24 md:top-32 left-6 md:left-16 z-10 flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-white/70">
            <span className="size-2 rounded-full bg-accent" />
            {t("hero.status")}
          </div>

          {/* Rotating badge top-right */}
          <div className="hidden md:block absolute top-28 right-16 z-10">
            <div className="relative size-24">
              <svg viewBox="0 0 100 100" className="w-full h-full text-accent">
                <defs>
                  <path id="circ" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" />
                </defs>
                <text
                  fontSize="9"
                  letterSpacing="3"
                  fill="currentColor"
                  fontFamily="var(--font-display)"
                >
                  <textPath href="#circ">LE H • LIVE • BOOKING • 2026 • </textPath>
                </text>
              </svg>
              <span className="absolute inset-0 flex items-center justify-center text-accent text-xl">
                ✦
              </span>
            </div>
          </div>

          <div className="relative z-10 w-full max-w-6xl">
            <div className="flex items-center gap-4 mb-6">
              <span className="h-px w-10 bg-accent" />
              <h1 className="text-sm md:text-base uppercase tracking-normal text-accent font-bold">
                {getPageCopy("home", lang).h1}
              </h1>
            </div>

            <div
              ref={heroTitleRef}
              className="font-display uppercase text-[11vw] md:text-[7vw] lg:text-[6.25vw] leading-[0.9] tracking-[-0.03em] will-change-transform text-balance"
            >
              <span className="hero-line block">If you don't</span>
              <span className="hero-line block">know you</span>
              <span className="hero-line hero-line-hit block shimmer-text shimmer-static">
                gonna know
              </span>
            </div>

            <p className="mt-6 max-w-2xl text-sm leading-relaxed text-foreground/75">
              {t("hero.desc")}
            </p>

            <div className="mt-6 md:mt-8 flex flex-col md:flex-row md:items-center gap-6 md:gap-10">
              <div className="flex flex-wrap gap-4">
                <Magnetic>
                  <a
                    href={bookingHref}
                    className="group relative flex items-center gap-3 min-h-12 px-8 bg-accent text-accent-foreground font-bold uppercase tracking-[0.2em] text-xs hover:bg-white active:scale-[0.97] transition-[background-color,transform] duration-200"
                  >
                    <span
                      className="absolute -inset-1 bg-accent opacity-30 blur-md transition-opacity group-hover:opacity-60 -z-10"
                      aria-hidden="true"
                    />
                    {t("hero.cta.book")}
                    <span
                      className="transition-transform duration-300 group-hover:translate-x-1"
                      aria-hidden="true"
                    >
                      →
                    </span>
                  </a>
                </Magnetic>
                <Magnetic>
                  <a
                    href="#showreel"
                    className="flex items-center gap-3 min-h-12 px-8 border border-white/20 text-white font-bold uppercase tracking-[0.2em] text-xs hover:border-accent hover:text-accent active:scale-[0.97] transition-[color,border-color,transform] duration-200"
                  >
                    <svg
                      width="10"
                      height="12"
                      viewBox="0 0 10 12"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path d="M0 0l10 6-10 6z" />
                    </svg>
                    {t("hero.cta.showreel")}
                  </a>
                </Magnetic>
              </div>
            </div>
          </div>

          {/* Bottom strip */}
          <div className="absolute bottom-0 inset-x-0 border-t border-white/5 px-6 md:px-16 py-4 flex justify-between items-center text-xs uppercase tracking-[0.3em] text-white/55 z-10">
            <span>↓ {t("hero.scroll")}</span>
            <span className="hidden md:block">{t("hero.location")}</span>
          </div>
        </section>

        {/* ====== Marquee ====== */}
        <div
          className="border-y border-white/10 py-6 overflow-hidden bg-background marquee-mask"
          aria-hidden="true"
        >
          <div className="animate-marquee flex whitespace-nowrap gap-12 items-center">
            {Array.from({ length: 2 }).map((_, k) => (
              <div key={k} className="flex items-center gap-12 pr-12">
                {[
                  "LE H",
                  "THE VOICE",
                  "LE H",
                  "THE VIBEGIVER",
                  "LE H",
                  "THE ENERGY",
                  "LE H",
                  "THE HOST",
                ].map((w, i) => (
                  <span
                    key={i}
                    className={`font-display text-3xl md:text-5xl uppercase ${
                      i % 2 === 0 ? "text-white/40" : "text-accent"
                    }`}
                  >
                    {w}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* ====== About ====== */}
        <section id="about" className="relative py-24 md:py-40 px-6 md:px-12">
          <div className="max-w-7xl mx-auto">
            <span className="text-accent font-bold uppercase tracking-[0.3em] text-xs block mb-4">
              {t("about.eyebrow")}
            </span>
            <RevealGroup
              as="h2"
              className="text-balance font-display text-4xl md:text-6xl lg:text-7xl uppercase leading-[0.95] tracking-tight max-w-5xl text-balance"
            >
              <Words text={t("about.title")} />
            </RevealGroup>

            {/* Three facts that sum him up */}
            <Reveal rise={false} className="mt-14 md:mt-20">
              <div className="grid grid-cols-1 md:grid-cols-3 border-y border-white/10 divide-y md:divide-y-0 md:divide-x divide-white/10">
                {[1, 2, 3].map((k) => (
                  <div key={k} className="py-8 md:py-10 md:px-8 first:md:pl-0">
                    <p className="font-display text-3xl md:text-4xl lg:text-5xl uppercase leading-none text-foreground">
                      {t(`about.fact.${k}`)}
                    </p>
                    <p className="mt-3 text-xs uppercase tracking-[0.3em] text-white/55">
                      {t(`about.fact.${k}.l`)}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>

            <div className="mt-16 md:mt-24 grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-16 items-start">
              {/* Portrait — large, sticky on desktop */}
              <div className="md:col-span-5 md:sticky md:top-24">
                <CurtainReveal className="relative aspect-[3/4] overflow-hidden border border-foreground/10">
                  <img
                    src={portraitImg}
                    alt="LE H allongé dans le sable noir, manteau en fourrure blanche"
                    loading="lazy"
                    width={1100}
                    height={1467}
                    className="w-full h-full object-cover object-top"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent" />
                  <span className="absolute bottom-5 left-5 text-xs uppercase tracking-[0.25em] font-mono text-accent">
                    // LE H
                  </span>
                  <span className="absolute top-5 left-5 size-3 border-t-2 border-l-2 border-accent" />
                  <span className="absolute top-5 right-5 size-3 border-t-2 border-r-2 border-accent" />
                </CurtainReveal>
              </div>

              {/* Story */}
              <Reveal rise={false} className="md:col-span-7 min-w-0 [overflow-wrap:anywhere]">
                <p className="text-lg md:text-2xl leading-relaxed text-foreground/85">
                  {introParas[0]}
                </p>

                <blockquote className="mt-12 relative pl-6 md:pl-8 border-l-2 border-accent">
                  <p className="font-display text-2xl md:text-4xl uppercase leading-[1.05] text-foreground">
                    {t("about.vibe.quote")}
                  </p>
                </blockquote>

                {/* Full story, folded by default (still in the page for search engines) */}
                <div
                  id="about-story"
                  className={`grid transition-[grid-template-rows,opacity] ease-out ${storyOpen ? "duration-500" : "duration-300"} ${
                    storyOpen
                      ? "grid-rows-[1fr] opacity-100 mt-12"
                      : "grid-rows-[0fr] opacity-0 mt-0"
                  }`}
                  aria-hidden={!storyOpen}
                >
                  <div className="overflow-hidden">
                    <div className="space-y-5 text-sm md:text-base leading-[1.8] text-foreground/70">
                      {introParas.slice(1).map((para, i) => (
                        <p key={`i${i}`}>{para}</p>
                      ))}
                      {t("about.vibe.p1")
                        .split("\n\n")
                        .map((para, i) => (
                          <p key={`v${i}`}>{para}</p>
                        ))}
                      <span className="block pt-4 text-accent font-bold uppercase tracking-[0.35em] text-xs">
                        {t("about.versatility.title")}
                      </span>
                      {[t("about.versatility.p1"), t("about.versatility.p2")]
                        .flatMap((x) => x.split("\n\n"))
                        .map((para, i) => (
                          <p key={`x${i}`}>{para}</p>
                        ))}
                    </div>
                  </div>
                </div>

                <div>
                  <button
                    type="button"
                    onClick={() => setStoryOpen((o) => !o)}
                    aria-expanded={storyOpen}
                    aria-controls="about-story"
                    className="group mt-10 inline-flex items-center min-h-11 gap-3 text-xs uppercase tracking-[0.3em] font-bold text-accent cursor-pointer"
                  >
                    <span className="relative">
                      {storyOpen ? t("about.less") : t("about.more")}
                      <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-50 bg-accent transition-transform duration-500 group-hover:scale-x-100" />
                    </span>
                    <span
                      className={`transition-transform duration-500 ${storyOpen ? "rotate-45" : ""}`}
                      aria-hidden="true"
                    >
                      +
                    </span>
                  </button>

                  <p className="mt-12 font-display text-xl md:text-2xl uppercase text-accent leading-tight">
                    {t("about.conclusion")}
                  </p>

                  <div className="mt-8 flex flex-wrap gap-2 text-xs uppercase tracking-[0.2em] font-bold leading-[1.7]">
                    {[t("about.tag.2"), t("about.tag.3"), t("about.tag.4"), t("about.tag.5")].map(
                      (tag) => (
                        <span
                          key={tag}
                          className="max-w-full border border-foreground/15 px-3 py-1.5 text-foreground/70"
                        >
                          {tag}
                        </span>
                      ),
                    )}
                  </div>

                  {/* Bonus: his own release, kept compact (the site is about the MC) */}
                  <div className="release-mini group mt-10 flex items-center gap-8 max-w-md border border-white/10 bg-surface/40 p-4 pr-5">
                    <a
                      href={RELEASE.allPlatforms}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="relative block size-20 shrink-0"
                      aria-label={`${t("music.listen")} ${RELEASE.title} (${t("footer.newtab")})`}
                    >
                      <span className="mini-vinyl" aria-hidden="true">
                        <img src={kpataCover} alt="" width={600} height={600} loading="lazy" />
                      </span>
                      <img
                        src={kpataCover}
                        alt={`${RELEASE.title}, ${RELEASE.artist}`}
                        width={600}
                        height={600}
                        loading="lazy"
                        decoding="async"
                        className="relative size-20 object-cover border border-white/10"
                      />
                    </a>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs uppercase tracking-[0.25em] font-bold text-accent">
                        {t("music.eyebrow")}
                      </p>
                      <p className="font-display text-2xl uppercase leading-none mt-1">
                        {RELEASE.title}
                      </p>
                      <p className="mt-1 text-xs text-white/60">{t("music.mini")}</p>
                      <div className="mt-3 flex flex-wrap items-center gap-2">
                        {RELEASE.platforms.slice(0, 3).map((pl) => (
                          <a
                            key={pl.label}
                            href={pl.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            title={pl.label}
                            aria-label={`${t("music.listen")} ${pl.label} (${t("footer.newtab")})`}
                            className="relative flex size-11 items-center justify-center overflow-hidden border border-white/15 text-white/80 hover:bg-accent hover:border-accent hover:text-accent-foreground active:scale-95 transition-[color,background-color,border-color,transform] duration-200"
                          >
                            <SocialIcon icon={pl.icon} />
                          </a>
                        ))}
                        <a
                          href={RELEASE.allPlatforms}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="basis-full inline-flex items-center gap-1 min-h-11 whitespace-nowrap text-xs uppercase tracking-[0.15em] font-bold text-accent hover:text-white transition-colors"
                        >
                          {t("music.all")} <span aria-hidden="true">→</span>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ====== Showreel ====== */}
        <section id="showreel" className="relative py-24 md:py-32 overflow-hidden">
          <div className="aurora-bg" aria-hidden="true" style={{ opacity: 0.25 }} />
          <Hero3D
            variant="wave"
            className="hidden md:block pointer-events-none absolute inset-0 z-0 mix-blend-screen opacity-30"
          />
          <div className="px-6 md:px-16 max-w-7xl mx-auto relative">
            <Reveal>
              <div className="mb-12 flex items-end justify-between flex-wrap gap-6">
                <div>
                  <span className="text-accent font-bold uppercase tracking-[0.3em] text-xs block mb-4">
                    {t("show.eyebrow")}
                  </span>
                  <RevealGroup
                    as="h2"
                    className="text-balance font-display text-3xl md:text-6xl uppercase"
                  >
                    <Words text={t("show.title1")} /> <br />
                    <span className="shimmer-text italic">
                      <Words text={t("show.title2")} start={t("show.title1").split(" ").length} />
                    </span>
                  </RevealGroup>
                </div>
                <div className="flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-white/60">
                  <span className="size-2 rounded-full bg-accent animate-pulse-dot" />
                  {t("show.live")}
                </div>
              </div>
            </Reveal>

            <ReelGrid reels={REELS} />

            <div className="mt-16 grid grid-cols-2 md:grid-cols-4 border-y border-white/10 divide-x divide-white/10">
              {STATS.map((s, i) => (
                <Reveal key={s.l} delay={i * 40}>
                  <div className="px-6 py-8 md:py-10 group">
                    <div className="font-display text-4xl md:text-6xl text-accent glow-text tabular-nums group-hover:animate-glow">
                      <CountUp value={s.v} />
                    </div>
                    <div className="mt-2 text-xs uppercase tracking-[0.3em] text-white/60">
                      {s.l}
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ====== Prestations ====== */}
        <section id="prestations" className="py-24 md:py-40 px-6 md:px-8 relative">
          <div className="max-w-7xl mx-auto">
            <Reveal>
              <div className="flex justify-between items-end mb-16 flex-wrap gap-6">
                <div>
                  <span className="text-accent font-bold uppercase tracking-[0.3em] text-xs block mb-4">
                    {t("prest.eyebrow")}
                  </span>
                  <RevealGroup
                    as="h2"
                    className="text-balance font-display text-3xl md:text-5xl uppercase"
                  >
                    <Words text={t("prest.title")} />
                  </RevealGroup>
                </div>
                <div className="hidden md:block h-px flex-1 bg-white/10 mx-12 mb-4" />
                <p className="text-white/60 text-sm max-w-xs">{t("prest.intro")}</p>
              </div>
            </Reveal>

            <Reveal rise={false}>
              <div ref={prestRef} className={CAROUSEL_ROW}>
                {PRESTATIONS.map((p) => (
                  <div key={p.n} className={CAROUSEL_ITEM}>
                    <Tilt3D max={10} className={p.offset}>
                      <div className="group relative block overflow-hidden bg-surface">
                        <div className="relative aspect-[9/16] w-full overflow-hidden">
                          <img
                            src={p.img}
                            srcSet={`${p.imgSmall} 640w, ${p.img} 1080w`}
                            sizes="(min-width: 768px) 33vw, 100vw"
                            alt={p.tag}
                            loading="lazy"
                            decoding="async"
                            width={1080}
                            height={1440}
                            className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 scale-105 group-hover:scale-110"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />
                          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-t from-accent/30 via-transparent to-transparent mix-blend-overlay" />
                          <span className="absolute top-4 left-4 size-3 border-t border-l border-accent" />
                          <span className="absolute top-4 right-4 size-3 border-t border-r border-accent opacity-60" />
                          <span className="absolute top-4 right-4 text-xs text-accent font-mono pr-5">
                            {p.n}
                          </span>
                        </div>
                        <div className="absolute inset-x-0 bottom-0 p-6 md:p-8 depth-layer">
                          <span className="text-accent text-xs font-bold uppercase tracking-[0.3em] mb-3 block">
                            {p.tag}
                          </span>
                          <h3 className="font-display text-2xl md:text-3xl uppercase leading-[0.95] whitespace-pre-line mb-4">
                            {p.title}
                          </h3>
                          <p className="text-white/55 text-sm leading-relaxed max-w-[28ch]">
                            {p.desc}
                          </p>
                        </div>
                      </div>
                    </Tilt3D>
                  </div>
                ))}
              </div>
              <SnapDots count={PRESTATIONS.length} index={prestIndex} onSelect={prestGoTo} />
            </Reveal>
          </div>
        </section>

        {/* ====== Stages & brands — tour line-up ====== */}
        <section className="relative py-24 md:py-36 px-6 md:px-16 overflow-hidden">
          <div className="max-w-7xl mx-auto">
            {/* Header: title left, tour counters right */}
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-10 mb-12 md:mb-16">
              <div>
                <span className="text-accent font-bold uppercase tracking-[0.3em] text-xs block mb-4">
                  {t("stages.eyebrow")}
                </span>
                <RevealGroup
                  as="h2"
                  className="text-balance font-display text-4xl md:text-6xl uppercase max-w-3xl leading-[0.95]"
                >
                  <Words text={t("stages.title")} />
                </RevealGroup>
              </div>
              <Reveal rise={false}>
                <dl className="grid grid-cols-2 border border-white/10 divide-x divide-white/10">
                  {[
                    { v: String(STAGES.length).padStart(2, "0"), l: t("stages.venues") },
                    { v: String(BRANDS.length).padStart(2, "0"), l: t("stages.brands") },
                  ].map((c) => (
                    <div key={c.l} className="px-5 md:px-7 py-4 flex flex-col-reverse">
                      <dt className="mt-1 text-xs uppercase tracking-[0.25em] text-white/55">
                        {c.l}
                      </dt>
                      <dd className="font-display text-3xl md:text-4xl text-accent tabular-nums leading-none">
                        {c.v}
                      </dd>
                    </div>
                  ))}
                </dl>
              </Reveal>
            </div>

            {/* Line-up: one row per stage, like a tour poster */}
            <RevealGroup as="div" className="lineup">
              <ol className="border-b border-white/10">
                {STAGES.map((stage, i) => (
                  <li
                    key={stage.name}
                    style={{ ["--i" as string]: i } as React.CSSProperties}
                    className="lineup-row group relative"
                  >
                    <div className="lineup-content relative z-10 grid grid-cols-[2.5rem_1fr] md:grid-cols-[4.5rem_minmax(0,1fr)_13rem_15rem_1.5rem] items-center gap-x-4 md:gap-x-8 gap-y-2 py-5 md:py-7">
                      <span className="font-mono text-xs text-accent">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="font-display text-3xl md:text-5xl lg:text-6xl uppercase tracking-tight leading-none transition-[color,transform] duration-300 ease-out group-hover:text-accent md:group-hover:translate-x-3">
                        {stage.name}
                      </span>
                      <span className="col-start-2 md:col-start-auto text-xs uppercase tracking-[0.25em] font-bold text-accent">
                        {t(`stages.${stage.k}.type`)}
                        <span className="md:hidden text-white/55 font-normal tracking-normal normal-case">
                          {" "}
                          · {t(`stages.${stage.k}.detail`)}
                        </span>
                      </span>
                      <span className="hidden md:block text-sm text-white/60">
                        {t(`stages.${stage.k}.detail`)}
                      </span>
                      <span
                        className="hidden md:block text-accent text-lg transition-transform duration-500 group-hover:rotate-90"
                        aria-hidden="true"
                      >
                        ✦
                      </span>
                    </div>
                  </li>
                ))}
              </ol>
            </RevealGroup>

            {/* Brands + cities, framed like the reel cards */}
            <div className="mt-12 md:mt-16 grid grid-cols-1 md:grid-cols-[1fr_2fr] gap-6">
              {[
                { key: "brands", label: t("stages.brands"), items: BRANDS, more: "", big: true },
                {
                  key: "cities",
                  label: t("stages.cities"),
                  items: t("stages.cities.list").split(" · "),
                  more: t("stages.more"),
                  big: false,
                },
              ].map((card, ci) => (
                <Reveal key={card.key} rise={false} delay={ci * 80}>
                  <div className="relative h-full border border-white/10 bg-surface/40 p-6 md:p-8 hover:border-accent/50 transition-colors duration-300">
                    <span
                      className="absolute top-3 left-3 size-3 border-t border-l border-accent"
                      aria-hidden="true"
                    />
                    <span
                      className="absolute top-3 right-3 size-3 border-t border-r border-accent opacity-60"
                      aria-hidden="true"
                    />
                    <div className="flex items-center justify-between mb-6">
                      <span className="text-accent font-bold uppercase tracking-[0.3em] text-xs">
                        {card.label}
                      </span>
                      <span className="font-mono text-xs text-white/55">
                        // {String(card.items.length).padStart(2, "0")}
                        {card.more ? "+" : ""}
                      </span>
                    </div>
                    <ul
                      className={`flex flex-wrap items-baseline gap-x-4 md:gap-x-5 gap-y-2 font-display uppercase tracking-tight ${card.big ? "text-3xl md:text-4xl" : "text-xl md:text-3xl"}`}
                    >
                      {card.items.map((it, k) => (
                        <li key={it} className="flex items-baseline gap-x-4 md:gap-x-5">
                          {it}
                          {(k < card.items.length - 1 || card.more) && (
                            <span className="text-accent/70 font-sans text-base" aria-hidden="true">
                              /
                            </span>
                          )}
                        </li>
                      ))}
                      {card.more && (
                        <li className="font-sans normal-case tracking-normal text-base md:text-lg text-white/55">
                          {card.more}
                        </li>
                      )}
                    </ul>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ====== CTA / Contact ====== */}
        <section id="contact" className="relative py-24 md:py-36 px-6 md:px-16 overflow-hidden">
          <SectionWipe />
          <Hero3D
            variant="rings"
            className="pointer-events-none absolute inset-0 z-[1] mix-blend-screen opacity-20"
          />
          <div className="relative z-10 max-w-5xl mx-auto text-center">
            <span className="text-accent font-bold uppercase tracking-[0.3em] text-xs block mb-8">
              {t("cta.eyebrow")}
            </span>
            <RevealGroup
              as="h2"
              className="text-balance font-display text-5xl md:text-7xl lg:text-9xl leading-[0.9] uppercase mb-10"
            >
              <Words text={t("cta.title")} />
            </RevealGroup>
            <Reveal rise={false}>
              <p className="text-white/70 max-w-xl mx-auto mb-12">{t("cta.desc")}</p>

              {/* Two actions, same weight: book (primary) and press kit (secondary) */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-4">
                <Magnetic strength={0.35}>
                  <a
                    href={bookingHref}
                    className="group relative flex items-center justify-center gap-4 min-h-16 px-10 bg-accent text-accent-foreground font-display text-lg md:text-xl uppercase tracking-tight hover:bg-white active:scale-[0.97] transition-[background-color,transform] duration-200"
                  >
                    <span
                      className="absolute -inset-1 bg-accent opacity-35 blur-lg transition-opacity group-hover:opacity-70 -z-10"
                      aria-hidden="true"
                    />
                    {t("cta.book")}
                    <span
                      className="transition-transform duration-300 group-hover:translate-x-2"
                      aria-hidden="true"
                    >
                      →
                    </span>
                  </a>
                </Magnetic>
                <a
                  href={PRESS_KIT_URL}
                  download
                  className="group flex items-center justify-center gap-4 min-h-16 px-6 md:px-8 border border-white/20 text-left hover:border-accent active:scale-[0.97] transition-[border-color,transform] duration-200"
                >
                  <span className="relative flex size-9 items-center justify-center overflow-hidden border border-white/15 text-accent transition-colors group-hover:bg-accent group-hover:text-accent-foreground group-hover:border-accent">
                    <Download className="size-4 download-icon" aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block font-display text-base uppercase tracking-tight text-foreground group-hover:text-accent transition-colors">
                      {t("docs.press")}
                    </span>
                    <span className="block text-xs text-white/60">{t("docs.press.info")}</span>
                  </span>
                </a>
              </div>

              {/* Readable e-mail + copy, for visitors without a mail app */}
              <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
                <span className="text-base md:text-lg text-white/80 select-all">
                  {BOOKING_EMAIL}
                </span>
                <button
                  type="button"
                  onClick={copyEmail}
                  className="inline-flex items-center gap-2 min-h-11 px-3 border border-white/15 text-xs uppercase tracking-[0.2em] font-bold text-white/70 hover:border-accent hover:text-accent active:scale-[0.97] transition-[color,border-color,transform] duration-200 cursor-pointer"
                >
                  {copied ? (
                    <Check className="size-4 text-accent" aria-hidden="true" />
                  ) : (
                    <Copy className="size-4" aria-hidden="true" />
                  )}
                  <span aria-live="polite">{copied ? t("cta.copied") : t("cta.copy")}</span>
                </button>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      {/* ====== Footer ====== */}
      <footer className="border-t border-white/10 px-6 md:px-16 pt-14 pb-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-end md:justify-between gap-10">
          <div className="text-center md:text-left">
            <a
              href="#top"
              className="inline-block font-display text-5xl md:text-6xl tracking-tighter text-white leading-none"
            >
              LE H<span className="text-accent">.</span>
            </a>
            <p className="mt-3 text-xs uppercase tracking-[0.3em] text-white/55">
              {t("hero.location")}
            </p>
          </div>

          <div className="text-center md:text-right">
            <p className="text-accent font-bold uppercase tracking-[0.3em] text-xs mb-4">
              {t("footer.follow")}
            </p>
            <ul className="flex flex-wrap justify-center md:justify-end gap-3">
              {SOCIAL_LINKS.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${l.label} (${t("footer.newtab")})`}
                    title={l.label}
                    className="group relative flex size-12 items-center justify-center overflow-hidden border border-white/15 text-white/80 transition-[color,border-color,transform] duration-300 hover:border-accent hover:text-accent-foreground active:scale-95"
                  >
                    {/* orange fill rising on hover */}
                    <span
                      className="absolute inset-0 bg-accent translate-y-full transition-transform duration-300 ease-out group-hover:translate-y-0"
                      aria-hidden="true"
                    />
                    <SocialIcon icon={l.icon} />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="max-w-7xl mx-auto mt-12 pt-6 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-3 text-xs uppercase tracking-[0.25em] text-white/45">
          <p className="text-center md:text-left">{t("footer.rights")}</p>
          <a
            href={bookingHref}
            className="inline-flex items-center min-h-11 hover:text-accent transition-colors normal-case tracking-normal text-sm"
          >
            {BOOKING_EMAIL}
          </a>
        </div>
      </footer>
    </div>
  );
}
