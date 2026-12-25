import { catalog } from "@/data/catalog";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { scenarios } from "@/data/scenarios";
import { useSite } from "./Language";
export type Scenario = ReturnType<typeof scenarios>[number];
export function ScenarioBrief({ project: p }: { project: Scenario }) {
  const { t, url, th } = useSite();
  const service = catalog(th).find((s) => s.id === p.service);
  return (
    <div className="scenario-copy">
      <h3>{p.title}</h3>
      <p>{p.challenge}</p>
      {p.scale && (
        <p className="case-scale">
          <strong>
            {t("Simulated project numbers:", "ตัวเลขโครงการจำลอง:")}
          </strong>{" "}
          {p.scale}
        </p>
      )}
      <h4>{t("Proposed design", "แนวทางออกแบบ")}</h4>
      <ul>
        {p.architecture.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <h4>{t("Acceptance test", "เกณฑ์ทดสอบและตรวจรับ")}</h4>
      <p>{p.test}</p>
      <h4>{t("Indicative service timeline", "กรอบเวลาบริการหลักโดยประมาณ")}</h4>
      <p>{service?.timeline}</p>
      <h4>{t("Technology", "เทคโนโลยี")}</h4>
      <p>{p.stack.join(", ")}</p>
      <h4>{t("Standards", "มาตรฐานอ้างอิง")}</h4>
      <p>{p.compliance.join(", ")}</p>
      <Link
        href={url("contact") + "?service=" + p.service + "&industry=" + p.slug}
        className="text-link"
      >
        {t("Discuss a similar project", "ปรึกษาโครงการลักษณะนี้")}{" "}
        <ArrowRight size={17} />
      </Link>
    </div>
  );
}
