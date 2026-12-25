"use client";
import { useState } from "react";
import { STAGES } from "@/data/site-content";
import { CropImage } from "./CropImage";
import { useSite } from "./Language";
const crops = ["survey", "design", "installation", "support"] as const;
const thai = [
  [
    "สำรวจ",
    "ตรวจสถานที่ ระบบที่เชื่อมโยงกัน และกำลังรองรับปัจจุบัน",
    "รายการอุปกรณ์และแผนผังแอป|ค่าประสิทธิภาพตั้งต้น|ทะเบียนความเสี่ยงและค่าแก้ไข",
    "เจ้าของระบบรับรองผลสำรวจและความเสี่ยง",
    "2–4 สัปดาห์",
  ],
  [
    "ออกแบบ",
    "กำหนดความจุ ระบบสำรอง และขอบเขตความปลอดภัยก่อนสั่งซื้อ",
    "แบบระบบและผังติดตั้ง|รายการอุปกรณ์พร้อมทางเลือก|แผนขยายระบบสามปี",
    "อนุมัติแบบและแผนย้ายระบบ",
    "3–6 สัปดาห์",
  ],
  [
    "ติดตั้ง",
    "ติดตั้งและย้ายบริการทีละกลุ่ม พร้อมแผนย้อนกลับ",
    "รายงานทดสอบสายและไฟ|ชุดคำสั่งตั้งค่าระบบ|ผลการทดสอบสลับระบบ",
    "บริการทำงานบนระบบใหม่และผ่านการทดสอบ",
    "8–16 สัปดาห์",
  ],
  [
    "ดูแล",
    "อบรมผู้ดูแลและติดตามผลตามระดับบริการที่ตกลง",
    "คู่มือและสายการแจ้งเหตุ|หน้าติดตามระบบ|รายงานระดับบริการรายเดือน",
    "ผ่านเกณฑ์บริการสองรอบติดต่อกัน",
    "ต่อเนื่อง, ขั้นต่ำ 12 เดือน",
  ],
];
export function Methodology() {
  const { t, th } = useSite();
  const [active, setActive] = useState(0);
  const stages = STAGES.map((stage, i) =>
    th
      ? {
          ...stage,
          name: thai[i][0],
          summary: thai[i][1],
          deliverables: thai[i][2].split("|"),
          exit: thai[i][3],
          duration: thai[i][4],
        }
      : stage,
  );
  return (
    <section id="process" className="section frame process">
      <div>
        <p className="kicker">{t("Project delivery", "ขั้นตอนโครงการ")}</p>
        <h2>{t("From survey to handover", "จากสำรวจถึงส่งมอบ")}</h2>
        {stages.map((stage, i) => (
          <div className="phase" key={stage.index}>
            <button
              aria-expanded={active === i}
              aria-controls={`phase-${i}`}
              onClick={() => setActive(i === active ? -1 : i)}
            >
              <small>{stage.index}</small>
              {stage.name.toLowerCase()}
              <span className="phase-toggle" aria-hidden />
            </button>
            <div
              id={`phase-${i}`}
              className="phase-body"
              data-open={active === i}
              aria-hidden={active !== i}
              inert={active !== i}
            >
              <div className="phase-inner">
                <p>{stage.summary}</p>
                <ul>
                  {stage.deliverables.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <p>
                  <strong>{t("Handover criteria", "เกณฑ์ส่งมอบ")}:</strong>{" "}
                  {stage.exit}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="phase-photo">
        <div className="stage-progress" aria-hidden>
          <i
            style={{
              transform: "scaleX(" + (active + 1) / stages.length + ")",
            }}
          />
        </div>
        <CropImage
          key={active}
          crop={crops[Math.max(0, active)]}
          sizes="(min-width: 900px) 42vw, 90vw"
          className="absolute inset-0 phase-crop"
        />
        {active >= 0 && <span>{stages[active].duration}</span>}
      </div>
    </section>
  );
}
