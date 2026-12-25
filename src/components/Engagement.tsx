import Image from "next/image";
import { useState } from "react";
import Link from "next/link";
import { ClipboardList, Cable, Headset } from "lucide-react";
import { useSite } from "./Language";

export const engagements = [
  {
    id: "survey",
    icon: ClipboardList,
    name: ["Site survey & design", "Site survey & design"],
    scope: [
      "Review site constraints, existing equipment and expected growth before setting a budget.",
      "สำรวจพื้นที่ เช็กอุปกรณ์เดิมและปริมาณใช้งานที่คาดไว้ เพื่อประเมินงบก่อนสั่งซื้อ",
    ],
    output: [
      "Network design, bill of quantities (BOQ) and budget options",
      "แบบระบบ รายการวัสดุและอุปกรณ์ (BOQ) และทางเลือกตามงบ",
    ],
  },
  {
    id: "turnkey",
    icon: Cable,
    name: ["Procurement & installation", "Procurement & installation"],
    scope: [
      "Coordinate equipment orders and installation. Schedule cutover with users and rehearse the rollback plan.",
      "จัดหาอุปกรณ์และติดตั้ง นัดช่วงเปลี่ยนระบบกับทีมผู้ใช้ และซ้อมย้อนกลับหากย้ายไม่สำเร็จ",
    ],
    output: [
      "As-built drawings, asset register and signed acceptance tests",
      "แบบติดตั้งจริง ทะเบียนอุปกรณ์ และผลทดสอบสำหรับลงนามตรวจรับ",
    ],
  },
  {
    id: "maintenance",
    icon: Headset,
    name: ["Maintenance & support", "Maintenance & support"],
    scope: [
      "Agree on coverage hours, incident priorities and escalation contacts in a service level agreement (SLA).",
      "ตกลงช่วงเวลาให้บริการ ระดับความเร่งด่วน และผู้รับผิดชอบแต่ละขั้นในข้อตกลงระดับบริการ (SLA)",
    ],
    output: [
      "Preventive maintenance schedule, incident log and service reports",
      "ตารางบำรุงรักษาเชิงป้องกัน บันทึกเหตุขัดข้อง และรายงานบริการ",
    ],
  },
] as const;
export function Engagement() {
  const { th, t, url } = useSite();
  const [active, setActive] = useState(1);
  const lang = th ? 1 : 0;
  return (
    <section className="frame section engagement">
      <p className="kicker" lang="en">
        System integration
      </p>
      <h2>{t("Where do you need our team?", "เลือกขอบเขตงานที่ต้องการ")}</h2>
      <div className="engagement-options">
        {engagements.map(({ id, icon: Icon, name, scope, output }, i) => (
          <article
            key={id}
            data-open={active === i}
            onPointerEnter={(e) => {
              if (
                e.pointerType === "mouse" &&
                !e.currentTarget.parentElement?.contains(document.activeElement)
              )
                setActive(i);
            }}
          >
            <Image
              alt=""
              fill
              quality={90}
              sizes="(max-width:900px) 94vw, 55vw"
              src={
                "/images/" +
                ["facility", "network-installation", "fiber"][i] +
                ".webp"
              }
            />
            <h3>
              <button
                type="button"
                aria-expanded={active === i}
                aria-controls={"scope-" + id}
                onClick={() => setActive(i)}
              >
                <span>0{i + 1}</span>
                <Icon size={30} strokeWidth={1.6} aria-hidden />
                {name[lang]}
              </button>
            </h3>
            <div
              className="scope-details"
              id={"scope-" + id}
              aria-hidden={active !== i}
              inert={active !== i}
            >
              <div className="scope-inner">
                <p>{scope[lang]}</p>
                <h4>{t("Deliverables", "สิ่งที่ส่งมอบ")}</h4>
                <p>{output[lang]}</p>
                <Link
                  className="text-link"
                  href={url("contact") + "?scope=" + id}
                >
                  {
                    [
                      t("Plan a survey", "นัดสำรวจหน้างาน"),
                      t("Discuss your BOQ", "ปรึกษารายการอุปกรณ์"),
                      t("Discuss support coverage", "ปรึกษาสัญญาดูแลระบบ"),
                    ][i]
                  }
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
