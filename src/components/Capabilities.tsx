import Link from "next/link";
import {
  ArrowUpRight,
  Server,
  Network,
  Cloud,
  ShieldCheck,
  DatabaseBackup,
  Cctv,
  Headphones,
} from "lucide-react";
import { catalog } from "@/data/catalog";
import { useSite } from "./Language";
const icons = [
  Server,
  Network,
  Cloud,
  ShieldCheck,
  DatabaseBackup,
  Cctv,
  Headphones,
];
export function Capabilities() {
  const { t, th, url } = useSite();
  return (
    <section className="section frame" id="capabilities">
      <p className="kicker">{t("Solutions", "โซลูชัน")}</p>
      <h2>{t("Infrastructure services", "บริการโครงสร้างพื้นฐานไอที")}</h2>
      <div className="catalog">
        {catalog(th).map((item, i) => {
          const Icon = icons[i];
          return (
            <Link key={item.id} href={url("solutions/" + item.id)}>
              <Icon />
              <div>
                <h3>{item.name}</h3>
                <p>{item.summary}</p>
              </div>
              <ArrowUpRight />
            </Link>
          );
        })}
      </div>
    </section>
  );
}
