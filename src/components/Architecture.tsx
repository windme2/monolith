"use client";

import { useState } from "react";
import { ArrowDown, ArrowUp } from "lucide-react";
import { useSite } from "./Language";
import { OSI } from "@/data/site-content";

export function Architecture() {
  const [index, setIndex] = useState(0);
  const { t, th } = useSite();
  const thai = [
    [
      "ส่งบิตผ่านสายทองแดงหรือไฟเบอร์",
      "ตรวจหัวสาย สถานะพอร์ต และระดับแสงทั้งสองด้าน",
      "พอร์ตเชื่อมต่อได้ต่อเนื่องและระดับแสงอยู่ในเกณฑ์",
    ],
    [
      "ส่งเฟรมระหว่างอุปกรณ์ในเครือข่ายท้องถิ่น",
      "ตรวจ VLAN ที่เครื่องผู้ใช้และพอร์ตเชื่อม switch",
      "Switch เรียนรู้ MAC ของเครื่องใน VLAN ที่ถูกต้อง",
    ],
    [
      "กำหนดเส้นทางแพ็กเก็ตจากสาขาไปยังศูนย์ข้อมูล",
      "ตรวจ gateway และเส้นทางไปกลับของทั้งสองฝั่ง",
      "เราเตอร์มีเส้นทางไปยังเครือข่ายปลายทางทั้งคู่",
    ],
    [
      "ส่งข้อมูลไปยังพอร์ตบริการ แอปนี้ใช้ TCP",
      "ตรวจการเริ่มเชื่อมต่อ TCP ไปยังพอร์ต 443",
      "เชื่อมต่อได้โดยไม่มีการหมดเวลาซ้ำ",
    ],
    [
      "จัดการการเริ่ม คงอยู่ และสิ้นสุดเซสชัน ในระบบสมัยใหม่แอปมักจัดการเอง",
      "ตรวจอายุเซสชันและการใช้งานผ่านหลายเซิร์ฟเวอร์",
      "ผู้ใช้เปลี่ยนหน้าได้โดยไม่ต้องเข้าสู่ระบบซ้ำ",
    ],
    [
      "กำหนดรูปแบบข้อมูลเพื่อให้ทั้งสองฝั่งแปลตรงกัน",
      "เทียบรูปแบบและการเข้ารหัสตัวอักษรกับที่แอปรองรับ",
      "แอปแสดงชื่อสินค้า จำนวน และหน่วยถูกต้อง",
    ],
    [
      "แปลงชื่อระบบและเรียกดูข้อมูลสินค้า",
      "ตรวจผล DNS และคำตอบ HTTP ของคำขอทดสอบ",
      "ได้รับข้อมูลสินค้าของคลังที่ระบุ",
    ],
  ][index];
  const thaiNames = [
    ["กายภาพ (Physical)", "ไฟเบอร์, ทองแดง"],
    ["Data Link", "Ethernet, VLAN"],
    ["เครือข่าย (Network)", "IP, การกำหนดเส้นทาง"],
    ["Transport", "TCP, UDP"],
    ["Session", "Session lifecycle"],
    ["Presentation", "การเข้ารหัส, รูปแบบข้อมูล"],
    ["Application", "HTTP, DNS"],
  ];
  const label = (i: number) =>
    th
      ? { name: thaiNames[i][0], example: thaiNames[i][1] }
      : { name: OSI[i].name, example: OSI[i].example };
  const layer = th
    ? {
        ...OSI[index],
        name: label(index).name,
        role: thai[0],
        check: thai[1],
        evidence: thai[2],
      }
    : OSI[index];
  return (
    <section
      id="architecture"
      aria-labelledby="osi-heading"
      className="section osi"
    >
      <div className="frame">
        <p className="kicker">
          {t("Network architecture", "สถาปัตยกรรมเครือข่าย")}
        </p>
        <h2 id="osi-heading">
          {t("The seven layers of the OSI model", "โมเดล OSI ทั้ง 7 ชั้น")}
        </h2>
        <p className="lead">
          {t(
            "A branch office can’t open its inventory app. Follow the request from the cable to the application to narrow down the fault.",
            "เมื่อสาขาเปิดแอปคลังสินค้าไม่ได้ ลองตรวจจากสายสัญญาณไปจนถึงแอปพลิเคชันเพื่อหาจุดขัดข้อง",
          )}
        </p>
        <div className="osi-layout">
          <div
            role="group"
            aria-label={t("OSI layers", "ชั้นของโมเดล OSI")}
            className="layers"
          >
            {OSI.map(({ name: key }, i) => (
              <button
                key={key}
                aria-pressed={index === i}
                aria-controls="layer-detail"
                onClick={() => {
                  setIndex(i);
                  if (window.matchMedia("(max-width:900px)").matches)
                    document
                      .getElementById("layer-detail")
                      ?.scrollIntoView({ block: "nearest" });
                }}
              >
                <b>L{i + 1}</b>
                <span>{label(i).name}</span>
                <small>{label(i).example}</small>
              </button>
            ))}
          </div>
          <div className="layer-panel" id="layer-detail">
            <div key={index} className="layer-copy" aria-live="polite">
              <p className="kicker">
                {t("Layer", "ชั้นที่")} {index + 1} / 7
              </p>
              <h3>{layer.name}</h3>
              <p>{layer.role}</p>
              <h4>{t("What to check", "จุดที่ต้องตรวจ")}</h4>
              <p>{layer.check}</p>
              <h4>{t("Expected evidence", "ผลที่ควรพบ")}</h4>
              <p>{layer.evidence}</p>
            </div>
            <div className="layer-controls">
              <button
                aria-label={t("Previous layer", "ชั้นก่อนหน้า")}
                disabled={index === 0}
                onClick={() => setIndex(index - 1)}
              >
                <ArrowDown size={19} />
              </button>
              <button
                disabled={index === 6}
                onClick={() => setIndex(index + 1)}
              >
                {t("Next layer", "ชั้นถัดไป")} <ArrowUp size={18} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
