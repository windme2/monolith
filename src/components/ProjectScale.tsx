import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { projectSizes, formatCount } from "@/data/scenarios";
import { useSite } from "./Language";

export function ProjectScale() {
  const { t, url } = useSite();
  const ref = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(1);
  useEffect(() => {
    if (
      !ref.current ||
      !window.IntersectionObserver ||
      matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    let frame = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        function tick(now: number) {
          const elapsed = Math.min(1, Math.max(0, (now - start) / 1900));
          setProgress(1 - (1 - elapsed) ** 2);
          if (elapsed < 1) frame = requestAnimationFrame(tick);
        }
        frame = requestAnimationFrame(tick);
      },
      { rootMargin: "-20px 0px" },
    );
    observer.observe(ref.current);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);
  return (
    <section ref={ref} className="project-scale frame">
      <h2 className="kicker">
        {t("Simulated projects in numbers", "ตัวเลขจากโครงการจำลอง")}
      </h2>
      <div>
        {projectSizes.map(([slug, n, en, th]) => (
          <Link key={slug} href={url("case-studies") + "?industry=" + slug}>
            <strong aria-hidden>{formatCount(Math.round(n * progress))}</strong>
            <span className="sr-only">{formatCount(n)} </span>
            <span>{t(en, th)}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
