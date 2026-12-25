"use client";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { useState, useEffect, useRef } from "react";
import { SystemStack } from "./SystemStack";
import { HERO } from "@/data/site-content";
import { useSite } from "./Language";

const thai = [
  {
    label: "Enterprise Storage",
    title: ["Data Center &", "System Integration"],
    description:
      "ออกแบบและติดตั้งระบบจัดเก็บข้อมูล เชื่อมเครือข่ายและคลาวด์ พร้อมดูแลระบบสำคัญตลอด 24 ชั่วโมง",
  },
  {
    label: "Network Integration",
    title: ["Fiber & Enterprise", "Networking"],
    description:
      "วางเส้นทางไฟเบอร์ เชื่อมคลาวด์ และทดสอบการสลับวงจรเมื่อเครือข่ายหลักขัดข้อง",
  },
  {
    label: "Managed IT",
    title: ["Managed IT", "Operations"],
    description: "ตรวจจับเหตุผิดปกติ ประสานทีมแก้ไข และซ้อมกู้คืนบริการร่วมกับทีมของคุณ",
  },
];
function HeroVideo({ clip, active }: { clip: string; active: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const video = ref.current;
    if (!active || !video) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    function sync() {
      if (!video) return;
      if (!visible || document.hidden || reduced.matches) {
        video.pause();
        return;
      }
      if (!video.hasAttribute("src")) video.src = "/videos/" + clip + ".mp4";
      video.muted = true;
      void video.play().catch(() => {
        /* Keep the poster when playback is blocked. */
      });
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(video);
    reduced.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      observer.disconnect();
      reduced.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
      video.pause();
    };
  }, [clip, active]);
  return (
    <video
      ref={ref}
      className={active ? "in-view" : ""}
      muted
      playsInline
      loop
      preload="none"
      poster={"/videos/" + clip + ".webp"}
      disablePictureInPicture
      aria-hidden
    />
  );
}
export function Hero() {
  const { th, t, url } = useSite();
  const [index, setIndex] = useState(0);
  const items = HERO.views.map((v, i) => (th ? { ...v, ...thai[i] } : v));
  const current = items[index];
  return (
    <section id="top" data-view={index} aria-labelledby="hero-heading">
      <div className="hero-footage" aria-hidden>
        {items.map(({ clip }, i) => (
          <HeroVideo key={clip} clip={clip} active={index === i} />
        ))}
      </div>
      <div className="pitch frame">
        <div aria-live="polite" aria-atomic="true">
          <div key={index} className="facility-copy">
            <h1 id="hero-heading" lang="en">
              {current.title[0]}
              <br />
              <span>{current.title[1]}</span>
            </h1>
            <p className="summary">{current.description}</p>
          </div>
        </div>
        <div className="actions">
          <Link className="cta" href={url("finder")}>
            {t("Find a solution", "ค้นหาโซลูชัน")}
          </Link>
          <Link className="cta secondary" href={url("case-studies")}>
            {t("Explore case studies", "ดูกรณีศึกษา")}
            <ArrowRight size={18} />
          </Link>
        </div>
      </div>
      <div
        className="facility-switch frame"
        role="group"
        aria-label={t("Choose service", "เลือกบริการ")}
      >
        {items.map(({ label, serviceId }, i) => (
          <div className="slide-option" key={serviceId}>
            <button aria-pressed={i === index} onClick={() => setIndex(i)}>
              <span className="view-index">0{i + 1}</span>
              {label}
            </button>
            {index === i && (
              <Link
                href={url("solutions/" + serviceId)}
                aria-label={t("View solution", "ดูรายละเอียด") + " " + label}
              >
                <ArrowUpRight size={20} />
              </Link>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

export function SystemOverview() {
  const { t } = useSite();
  return (
    <section
      className="section systems"
      id="systems"
      aria-labelledby="systems-heading"
    >
      <div className="frame">
        <h2 id="systems-heading">
          {t("How the systems connect", "How the systems connect")}
        </h2>
        <p>
          {t(
            "Select a device to explore a service or open the center stack for a 3D data center tour.",
            "เลือกอุปกรณ์เพื่อดูบริการ หรือกดชุดเซิร์ฟเวอร์ตรงกลางเพื่อสำรวจห้องศูนย์ข้อมูล 3D",
          )}
        </p>
      </div>
      <SystemStack />
    </section>
  );
}
