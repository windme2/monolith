"use client";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Globe2 } from "lucide-react";
import {
  useEffect,
  useState,
  useRef,
  useLayoutEffect,
  type CSSProperties,
} from "react";
import { routes, routeUrl } from "@/data/catalog";
import { useSite } from "./Language";

export function Logo({ onHome }: { onHome?: () => void }) {
  const { url, t } = useSite();
  return (
    <Link
      className="wordmark"
      href={url()}
      aria-label={t("Monolith home", "หน้าแรก Monolith")}
      onNavigate={(event) => {
        onHome?.();
        if (location.pathname !== url()) return;
        event.preventDefault();
        if (location.hash)
          window.history.replaceState(
            null,
            "",
            location.pathname + location.search,
          );
        window.scrollTo({
          top: 0,
          behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
            ? "instant"
            : "smooth",
        });
      }}
    >
      <Image
        src="/monolith-mark.svg"
        width={22}
        height={42}
        unoptimized
        loading="eager"
        alt=""
        aria-hidden
        className="wordmark-mark"
      />
      <span className="wordmark-copy">
        <span className="wordmark-name">
          <strong>MONO</strong>
          <span className="wordmark-lith">
            <span className="wordmark-l">L</span>ITH
          </span>
        </span>
        <span className="wordmark-tagline">SYSTEM INTEGRATION</span>
      </span>
    </Link>
  );
}
// Stagger index for the mobile menu entrance animation.
const step = (i: number) => ({ "--i": i }) as CSSProperties;

export function Navbar({ path }: { path: string }) {
  const { url, t, th } = useSite();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLElement>(null);
  const menu = useRef<HTMLButtonElement>(null);
  const readingPosition = useRef<{ element: Element; top: number } | null>(
    null,
  );
  useLayoutEffect(() => {
    const anchor = readingPosition.current;
    if (!anchor) return;
    readingPosition.current = null;
    if (anchor.element.isConnected) {
      window.scrollBy({
        top: anchor.element.getBoundingClientRect().top - anchor.top,
        behavior: "instant",
      });
    }
  }, [th]);
  function switchLanguage() {
    // Keep the current section in view when translated copy wraps differently.
    const element = document
      .elementFromPoint(innerWidth / 2, innerHeight * 0.35)
      ?.closest("article, section, footer");
    if (element && scrollY > 0)
      readingPosition.current = {
        element,
        top: element.getBoundingClientRect().top,
      };
    window.history.replaceState(
      null,
      "",
      routeUrl(!th, path) + location.search + location.hash,
    );
  }
  const links = [
    "solutions",
    "industries",
    "case-studies",
    "knowledge",
    "about",
  ];
  useEffect(() => {
    const close = () => setOpen(false);
    const out = (e: PointerEvent) => {
      if (!ref.current?.contains(e.target as Node)) close();
    };
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (open) menu.current?.focus();
        close();
      }
    };
    const resize = () => {
      if (innerWidth >= 1100) setOpen(false);
    };
    document.addEventListener("pointerdown", out);
    document.addEventListener("keydown", key);
    window.addEventListener("resize", resize);
    return () => {
      document.removeEventListener("pointerdown", out);
      document.removeEventListener("keydown", key);
      window.removeEventListener("resize", resize);
    };
  }, [open]);
  useEffect(() => {
    // Lock page scroll while the full-height mobile menu is open.
    if (!open) return;
    const root = document.documentElement;
    // Hiding the scrollbar widens the viewport and shifts everything sideways.
    // Pad the page by the scrollbar's width and tell fixed elements about it.
    const gutter = window.innerWidth - root.clientWidth;
    const previous = document.body.style.overflow;
    root.style.setProperty("--sbw", gutter + "px");
    root.style.paddingRight = gutter + "px";
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
      root.style.removeProperty("--sbw");
      root.style.paddingRight = "";
    };
  }, [open]);
  return (
    <header className="mast" ref={ref}>
      <div className="frame mast-inner">
        <Logo onHome={() => setOpen(false)} />
        <nav
          className={open ? "mainnav shown" : "mainnav"}
          id="mainnav"
          aria-label={t("Primary", "เมนูหลัก")}
        >
          {links.map((p, i) => (
            <Link
              key={p}
              style={step(i)}
              aria-current={
                path === p ||
                ((p === "solutions" || p === "knowledge") &&
                  path.startsWith(p + "/"))
                  ? "page"
                  : undefined
              }
              href={url(p)}
            >
              {routes[p][th ? 1 : 0]}
            </Link>
          ))}
          <Link
            className="nav-mobile-quote"
            href={url("contact")}
            style={step(links.length)}
          >
            {t("Request a quote", "ขอใบเสนอราคา")}
          </Link>
          <div className="nav-mobile-meta" style={step(links.length + 1)}>
            <span>{t("Bangkok, Thailand", "กรุงเทพมหานคร ประเทศไทย")}</span>
          </div>
        </nav>
        <div className="mast-actions">
          <button
            type="button"
            className="locale"
            onClick={switchLanguage}
            aria-label={t("EN: switch to Thai", "TH: เปลี่ยนเป็นภาษาอังกฤษ")}
            title={t("Switch to Thai", "เปลี่ยนเป็นภาษาอังกฤษ")}
          >
            <Globe2 size={17} />
            {th ? "TH" : "EN"}
          </button>
          <Link href={url("contact")} className="cta nav-contact">
            {t("Request a quote", "ขอใบเสนอราคา")}
            <ArrowUpRight aria-hidden />
          </Link>
          <button
            ref={menu}
            className="hamb"
            aria-label={t("Menu", "เมนู")}
            aria-controls="mainnav"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            <span aria-hidden />
            <span aria-hidden />
            <span aria-hidden />
          </button>
        </div>
      </div>
    </header>
  );
}
