import Link from "next/link";
import Image from "next/image";
import {
  Landmark,
  Factory,
  HeartPulse,
  RadioTower,
  Truck,
  Sun,
  ArrowUpRight,
} from "lucide-react";
import { scenarios } from "@/data/scenarios";
import { useSite } from "./Language";
const icons = [Landmark, Factory, HeartPulse, RadioTower, Truck, Sun];
export function Industries({
  selected,
  onSelect,
}: {
  selected: number;
  onSelect: (i: number) => void;
}) {
  const { th, t } = useSite();
  return (
    <div
      id="sectors"
      className="sectors"
      role="group"
      aria-label={t("Choose an industry", "เลือกอุตสาหกรรม")}
    >
      {scenarios(th).map(({ sector, slug }, i) => {
        const Icon = icons[i];
        return (
          <button
            key={slug}
            aria-pressed={selected === i}
            aria-controls="scenario"
            onClick={() => onSelect(i)}
          >
            <Icon size={20} strokeWidth={1.7} />
            {sector}
          </button>
        );
      })}
    </div>
  );
}
export function IndustriesDirectory() {
  const { th, t, url } = useSite();
  const projects = scenarios(th);
  const caseUrl = (slug: string) => url("case-studies") + "?industry=" + slug;
  return (
    <section className="frame section industry-directory">
      <p className="kicker">{t("Industries", "อุตสาหกรรม")}</p>
      <h2>
        {t(
          "Six environments, six design challenges",
          "โจทย์การออกแบบใน 6 อุตสาหกรรม",
        )}
      </h2>
      <div className="industry-bento">
        {projects.map(({ slug, sector, title, image }, i) => (
          <Link key={slug} href={caseUrl(slug)}>
            <Image
              fill
              alt=""
              quality={90}
              src={"/images/" + image + ".webp"}
              sizes={`(max-width:560px) 94vw, (max-width:960px) 48vw, ${i === 0 || i === 5 ? 50 : 30}vw`}
            />
            <ArrowUpRight aria-hidden />
            <h3>{sector}</h3>
            <div className="bento-desc">
              <div>
                <p>{title}</p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
