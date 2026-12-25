"use client";
import { useState, type CSSProperties } from "react";
import {
  ArrowRight,
  Building2,
  Server,
  Network,
  Cloud,
  ShieldCheck,
  Headphones,
  Cctv,
  Undo2,
} from "lucide-react";
import Link from "next/link";
import { catalog } from "@/data/catalog";
import { useSite } from "./Language";

export const needs = [
  [
    "Opening a new office",
    "เปิดสำนักงานใหม่",
    "core-networking",
    "physical-security",
    "automation-aiops",
  ],
  [
    "Building a server room",
    "สร้างห้องเซิร์ฟเวอร์",
    "data-center",
    "backup-recovery",
    "core-networking",
  ],
  [
    "Frequent network outages",
    "เครือข่ายล่มบ่อย",
    "core-networking",
    "automation-aiops",
    "zero-trust",
  ],
  [
    "Moving to cloud",
    "ย้ายขึ้นคลาวด์",
    "hybrid-cloud",
    "backup-recovery",
    "zero-trust",
  ],
  [
    "Ransomware readiness",
    "รับมือ ransomware",
    "zero-trust",
    "backup-recovery",
    "automation-aiops",
  ],
  [
    "Outsourcing IT support",
    "หาทีมดูแลระบบภายนอก",
    "automation-aiops",
    "zero-trust",
    "backup-recovery",
  ],
  [
    "Securing buildings",
    "เพิ่มความปลอดภัยอาคาร",
    "physical-security",
    "core-networking",
    "backup-recovery",
  ],
];
const icons = [
  Building2,
  Server,
  Network,
  Cloud,
  ShieldCheck,
  Headphones,
  Cctv,
];
const plans = [
  [
    "Workstations → Access switches → Firewall → Internet",
    "เครื่องผู้ใช้ → Switch → Firewall → อินเทอร์เน็ต",
    "Map desks and camera positions before ordering switches. Test coverage and access restrictions before opening.",
    "สำรวจโต๊ะและจุดกล้องก่อนเลือก switch ทดสอบสัญญาณและสิทธิ์ก่อนเปิดสำนักงาน",
  ],
  [
    "Dual power feeds → UPS → Rack → Backup storage",
    "ไฟสองเส้นทาง → UPS → ตู้ rack → พื้นที่สำรอง",
    "Size power and cooling for peak load. Test loss of a power feed before moving production.",
    "คำนวณไฟและความเย็นจากโหลดสูงสุด ทดสอบตัดไฟทีละเส้นทางก่อนย้ายระบบ",
  ],
  [
    "Two carriers → SD-WAN → Branch LAN",
    "สองผู้ให้บริการ → SD-WAN → เครือข่ายสาขา",
    "Measure packet loss on each link. Verify that live sessions recover on the alternate route.",
    "วัดการสูญหายของข้อมูลแต่ละวงจร แล้วทดสอบการเชื่อมต่อผ่านเส้นทางสำรอง",
  ],
  [
    "Local workloads → Private connection → Cloud landing zone",
    "ระบบเดิม → วงจรส่วนตัว → คลาวด์",
    "Map dependencies, migrate a pilot application and rehearse rollback before the next wave.",
    "ตรวจความสัมพันธ์ของระบบ ย้ายแอปนำร่องและซ้อมย้อนกลับก่อนย้ายกลุ่มถัดไป",
  ],
  [
    "Identity controls → Isolated workloads → Offline copy",
    "ยืนยันตัวตน → แยกโซนงาน → สำเนาออฟไลน์",
    "Separate admin access, protect backup copies and rehearse recovery in an isolated environment.",
    "แยกสิทธิ์ผู้ดูแล ป้องกันสำเนาสำรอง และซ้อมกู้คืนในพื้นที่แยก",
  ],
  [
    "Sites → Monitoring → NOC → On-call engineer",
    "หน้างาน → ระบบแจ้งเตือน → ศูนย์ปฏิบัติการ → วิศวกรเวร",
    "List the systems to cover, define severity levels and test escalation with a planned incident.",
    "ระบุระบบที่ต้องดูแล กำหนดระดับความรุนแรง และจำลองเหตุเพื่อทดสอบการประสานงาน",
  ],
  [
    "Cameras & readers → PoE network → Recorder",
    "กล้องและเครื่องอ่านบัตร → เครือข่าย PoE → เครื่องบันทึก",
    "Survey blind spots and doors. Confirm retention, playback and permissions with the site manager.",
    "สำรวจจุดอับและประตู ตรวจระยะเวลาเก็บภาพ การดูย้อนหลัง และสิทธิ์กับผู้ดูแลอาคาร",
  ],
];
export function Finder() {
  const { th, t, url } = useSite();
  const [choice, setChoice] = useState<number | null>(null);
  const [sites, setSites] = useState(1);
  const services = catalog(th);
  const result = choice === null ? null : needs[choice];
  return (
    <section className="frame section finder" id="finder">
      <p className="kicker">{t("Solution Finder", "ค้นหาโซลูชัน")}</p>
      <h2>{t("What are you planning?", "คุณกำลังวางแผนเรื่องไหน")}</h2>
      <p className="lead">
        {t(
          "Choose a priority to see a suggested design and the services it needs.",
          "เลือกโจทย์สำคัญเพื่อดูแนวทางออกแบบและบริการที่เกี่ยวข้อง",
        )}
      </p>
      <div className="finder-layout">
        <div className="need-list">
          {needs.map((need, i) => {
            const Icon = icons[i];
            return (
              <button
                aria-pressed={i === choice}
                key={need[0]}
                onClick={() => {
                  setChoice(i);
                  if (innerWidth <= 900)
                    requestAnimationFrame(() =>
                      document
                        .getElementById("recommendation")
                        ?.scrollIntoView({ block: "start" }),
                    );
                }}
              >
                <Icon size={20} />
                {need[th ? 1 : 0]}
                <ArrowRight size={18} />
              </button>
            );
          })}
        </div>
        <div id="recommendation" className="recommend" aria-live="polite">
          {result && choice !== null ? (
            <div key={choice} className="plan-result">
              <h3>{result[th ? 1 : 0]}</h3>
              <ol className="route-text">
                {plans[choice][th ? 1 : 0].split(" → ").map((point, i) => (
                  <li key={i} style={{ "--n": i } as CSSProperties}>
                    <span className="route-label">{point}</span>
                  </li>
                ))}
              </ol>
              <p>{plans[choice][th ? 3 : 2]}</p>
              <div className="rec-links">
                {result.slice(2).map((id) => (
                  <Link key={id} href={url("solutions/" + id)}>
                    {services.find((s) => s.id === id)?.name}
                  </Link>
                ))}
              </div>
              <label>
                {t("Number of sites", "จำนวนสถานที่")}{" "}
                <input
                  type="number"
                  min={1}
                  max={9999}
                  value={sites || ""}
                  onChange={(e) =>
                    setSites(
                      Math.max(0, Math.min(9999, Math.floor(+e.target.value))),
                    )
                  }
                  onBlur={() => setSites(sites || 1)}
                />
              </label>
              <div className="button-row">
                <Link
                  className="cta"
                  href={
                    url("contact") +
                    `?need=${choice}&sites=${sites || 1}&service=${result[2]}`
                  }
                >
                  {t("Request a quote", "ขอใบเสนอราคา")}
                </Link>
                <button
                  className="text-link"
                  onClick={() => {
                    setChoice(null);
                    setSites(1);
                  }}
                >
                  <Undo2 size={16} />
                  {t("Reset", "เริ่มใหม่")}
                </button>
              </div>
            </div>
          ) : (
            <div className="finder-empty">
              <Network size={56} strokeWidth={1.3} />
              <h3>{t("Your infrastructure plan", "แผนระบบของคุณ")}</h3>
              <p>
                {t(
                  "Pick a project to preview the connection path, review the scope and prepare a quote request.",
                  "เลือกโครงการเพื่อดูเส้นทางเชื่อมต่อ ขอบเขตงาน และเตรียมขอใบเสนอราคา",
                )}
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
