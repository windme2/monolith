"use client";
import { useEffect, useRef, useState } from "react";

import {
  Cloud,
  Network,
  DatabaseBackup,
  Server,
  ShieldCheck,
  RadioTower,
  Headset,
  BatteryCharging,
  Cctv,
  Cable,
} from "lucide-react";
import { animate } from "framer-motion";

import { useSite } from "./Language";

const categories = [
  [Server, "Data Center", "ศูนย์ข้อมูล", "#115fce"],
  [Cloud, "Hybrid Cloud", "ไฮบริดคลาวด์", "#0085c2"],
  [Network, "Networking", "เครือข่าย", "#365db5"],
  [ShieldCheck, "Cybersecurity", "ความปลอดภัยไซเบอร์", "#008978"],
  [DatabaseBackup, "Backup", "ระบบสำรองข้อมูล", "#744cbc"],
  [Headset, "IT Operations", "ปฏิบัติการไอที", "#056c91"],
  [Cctv, "Physical Security", "ความปลอดภัยทางกายภาพ", "#1d5990"],
  [BatteryCharging, "Power Systems", "ระบบไฟฟ้า", "#038450"],
  [RadioTower, "Wireless", "ไร้สาย", "#0979d0"],
  [Cable, "Fiber Optics", "ไฟเบอร์ออปติก", "#5569b2"],
] as const;
function TechnologyList({ copy = false }: { copy?: boolean }) {
  const { th } = useSite();
  return (
    <ul aria-hidden={copy}>
      {categories.map(([Icon, name, thai, color]) => (
        <li key={name} className="tech-category">
          <Icon color={color} size={27} strokeWidth={1.8} />
          {th ? thai : name}
        </li>
      ))}
    </ul>
  );
}

export function Ecosystem() {
  const { t } = useSite();
  const track = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  const [focused, setFocused] = useState(false);
  const [hover, setHover] = useState(false);
  const [visible, setVisible] = useState(false);
  const [dragging, setDragging] = useState(false);
  const drag = useRef(0);
  const animation = useRef<Animation | null>(null);
  const slide = useRef<{ stop: () => void } | null>(null);
  const reduced = useRef(false);
  const stepMs = 5200;
  const cycle = stepMs * categories.length;
  useEffect(() => {
    const node = track.current!;
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const preference = () => {
      reduced.current = media.matches;
      setPaused(media.matches);
    };
    preference();
    media.addEventListener("change", preference);
    const observer = new IntersectionObserver(([entry]) =>
      setVisible(entry.isIntersecting),
    );
    observer.observe(node.parentElement!);
    const loop = node.animate(
      [
        { transform: "translate3d(0,0,0)" },
        { transform: "translate3d(-50%,0,0)" },
      ],
      { duration: cycle, iterations: Infinity },
    );
    loop.pause();
    animation.current = loop;
    return () => {
      observer.disconnect();
      media.removeEventListener("change", preference);
      slide.current?.stop();
      loop.cancel();
      animation.current = null;
    };
  }, [cycle]);
  useEffect(() => {
    const loop = animation.current;
    if (!loop) return;
    if (paused || focused || hover || dragging || !visible) loop.pause();
    else loop.play();
  }, [paused, focused, hover, dragging, visible]);
  function shift(ms: number) {
    const loop = animation.current;
    if (loop)
      loop.currentTime =
        (((Number(loop.currentTime) + ms) % cycle) + cycle) % cycle;
  }
  function step(direction: number) {
    slide.current?.stop();
    if (reduced.current) {
      shift(direction * stepMs);
      return;
    }
    let previous = 0;
    slide.current = animate(0, direction * stepMs, {
      duration: 0.42,
      ease: [0.22, 0.68, 0.28, 1],
      onUpdate(value) {
        shift(value - previous);
        previous = value;
      },
    });
  }
  return (
    <section
      className="frame ecosystem"
      id="partners"
      aria-labelledby="ecosystem-title"
    >
      <h2 className="brand-heading" id="ecosystem-title">
        {t("Technology areas", "หมวดเทคโนโลยี")}
      </h2>
      <p className="demo-caption">
        {t(
          "Website demo: illustrative services and projects",
          "เว็บไซต์สาธิต: บริการและโครงการเป็นตัวอย่าง",
        )}
      </p>
      <div
        className="brand-window"
        role="group"
        tabIndex={0}
        aria-label={t(
          "Technologies. Use arrow keys to browse.",
          "เทคโนโลยี ใช้ปุ่มลูกศรเพื่อเลื่อนดู",
        )}
        onFocus={(e) => setFocused(e.currentTarget.matches(":focus-visible"))}
        onBlur={() => setFocused(false)}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
            e.preventDefault();
            step(e.key === "ArrowLeft" ? -1 : 1);
          }
        }}
        onPointerEnter={(e) => {
          if (e.pointerType === "mouse") setHover(true);
        }}
        onPointerLeave={() => setHover(false)}
        onPointerDown={(e) => {
          if (!e.isPrimary || e.button !== 0) return;
          slide.current?.stop();
          e.currentTarget.setPointerCapture(e.pointerId);
          drag.current = e.clientX;
          setDragging(true);
        }}
        onPointerMove={(e) => {
          if (!e.currentTarget.hasPointerCapture(e.pointerId)) return;
          shift(
            ((drag.current - e.clientX) * cycle * 2) /
              track.current!.getBoundingClientRect().width,
          );
          drag.current = e.clientX;
        }}
        onLostPointerCapture={() => setDragging(false)}
      >
        <div className="brand-track" ref={track}>
          <TechnologyList />
          <TechnologyList copy />
        </div>
      </div>
    </section>
  );
}
