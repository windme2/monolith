"use client";
import Link from "next/link";
import { ArrowRight, Download } from "lucide-react";
import { serviceDetails } from "@/data/serviceDetails";
import { useSite } from "./Language";

type Pair = readonly [string, string];

/* ------------------------------------------------------------------ */
/* Industries: what changes by sector                                  */
/* ------------------------------------------------------------------ */

const sectorRows: readonly (readonly [Pair, Pair, Pair, Pair])[] = [
  [
    ["Banking", "ธนาคาร"],
    [
      "Payments stay available during failures",
      "ระบบชำระเงินใช้งานได้แม้เกิดความขัดข้อง",
    ],
    ["PCI DSS, ISO/IEC 27001", "PCI DSS, ISO/IEC 27001"],
    ["Two-site design and a rehearsed failover", "ออกแบบสองศูนย์และซ้อมสลับระบบ"],
  ],
  [
    ["Manufacturing", "โรงงาน"],
    ["Production lines keep running", "สายการผลิตต้องไม่หยุด"],
    ["IEC 62443, ISO/IEC 27001", "IEC 62443, ISO/IEC 27001"],
    [
      "Separate plant and office networks, add a second carrier",
      "แยกเครือข่ายโรงงานกับสำนักงาน เพิ่มวงจรสำรอง",
    ],
  ],
  [
    ["Healthcare", "โรงพยาบาล"],
    ["Protect patient data and imaging", "ปกป้องข้อมูลผู้ป่วยและภาพตรวจ"],
    ["ISO/IEC 27001, PDPA", "ISO/IEC 27001, PDPA"],
    [
      "Zone the network and log every access",
      "แบ่งโซนเครือข่ายและบันทึกการเข้าถึงทุกครั้ง",
    ],
  ],
  [
    ["Telecom", "โทรคมนาคม"],
    ["Open sites on time with room to grow", "เปิดไซต์ตามกำหนดและเผื่อการขยาย"],
    ["TIA-942, ISO/IEC 27001", "TIA-942, ISO/IEC 27001"],
    [
      "Settle power, cooling and optical routes before equipment",
      "วางไฟ ความเย็น และเส้นทางไฟเบอร์ก่อนติดตั้งอุปกรณ์",
    ],
  ],
  [
    ["Retail & Logistics", "ค้าปลีกและขนส่ง"],
    ["Stock counts stay correct at every site", "ยอดสต็อกถูกต้องทุกคลัง"],
    ["PCI DSS where cards are used", "PCI DSS เมื่อมีการรับบัตร"],
    [
      "Process locally at each warehouse and sync when online",
      "ประมวลผลที่คลังแล้ว sync เมื่อออนไลน์",
    ],
  ],
  [
    ["Public Sector & Energy", "ภาครัฐและพลังงาน"],
    ["Remote critical sites keep reporting", "ไซต์สำคัญที่ห่างไกลรายงานได้ต่อเนื่อง"],
    [
      "IEC 62443, national security frameworks",
      "IEC 62443, กรอบความมั่นคงปลอดภัยของประเทศ",
    ],
    [
      "Buffer data on site and restrict remote access",
      "เก็บข้อมูลที่ไซต์และจำกัดการเข้าถึงระยะไกล",
    ],
  ],
];

const sectorQuestions: readonly (readonly [Pair, Pair])[] = [
  [
    ["What can never go down?", "ระบบใดที่หยุดไม่ได้"],
    [
      "We rank services by the cost of an hour offline, so redundancy goes where it matters.",
      "เราจัดลำดับบริการตามความเสียหายต่อชั่วโมง เพื่อลงทุนสำรองระบบในจุดที่สำคัญจริง",
    ],
  ],
  [
    ["Who needs access, and who must not?", "ใครต้องเข้าถึง และใครต้องเข้าไม่ได้"],
    [
      "Zones and permissions follow people and devices, not just cables.",
      "การแบ่งโซนและสิทธิ์ยึดตามผู้ใช้และอุปกรณ์ ไม่ใช่แค่ตามสายสัญญาณ",
    ],
  ],
  [
    ["What does the site allow?", "หน้างานรองรับอะไรได้บ้าง"],
    [
      "Power, space, cooling and carrier routes set the limits before any design starts.",
      "กำลังไฟ พื้นที่ ความเย็น และเส้นทางผู้ให้บริการ คือข้อจำกัดที่ต้องรู้ก่อนออกแบบ",
    ],
  ],
  [
    ["How will we prove it works?", "จะพิสูจน์ว่าใช้งานได้อย่างไร"],
    [
      "Each project ends with an acceptance test you can watch, not a promise.",
      "ทุกโครงการจบด้วยการทดสอบรับมอบที่คุณเห็นผลได้ ไม่ใช่แค่คำสัญญา",
    ],
  ],
];

const sectorDetail: readonly (readonly [Pair, readonly Pair[], Pair])[] = [
  [
    ["Banking", "ธนาคารและการเงิน"],
    [
      [
        "Payments stay available through a failure",
        "ระบบชำระเงินยังใช้งานได้แม้มีจุดขัดข้อง",
      ],
      ["Every change leaves an audit trail", "ทุกการเปลี่ยนแปลงมีร่องรอยให้ตรวจสอบ"],
      ["Card data sits in its own zone", "ข้อมูลบัตรอยู่ในโซนของตัวเอง"],
    ],
    [
      "Fail one site during a live-like payment run and time the switch to the other.",
      "ทำให้ไซต์หนึ่งขัดข้องระหว่างจำลองการชำระเงิน แล้ววัดเวลาที่สลับไปอีกไซต์",
    ],
  ],
  [
    ["Manufacturing", "โรงงาน"],
    [
      ["Lines keep running when a link fails", "สายการผลิตเดินต่อได้เมื่อวงจรขัดข้อง"],
      ["Plant and office networks are separate", "เครือข่ายโรงงานแยกจากสำนักงาน"],
      [
        "Vendors reach machines only when approved",
        "ผู้ขายเข้าถึงเครื่องจักรเมื่อได้รับอนุมัติเท่านั้น",
      ],
    ],
    [
      "Unplug one carrier while a line controller keeps reporting, and confirm nothing drops.",
      "ถอดวงจรหนึ่งเส้นขณะตัวควบคุมสายการผลิตยังรายงานอยู่ แล้วยืนยันว่าไม่มีข้อมูลหาย",
    ],
  ],
  [
    ["Healthcare", "โรงพยาบาล"],
    [
      [
        "Imaging and records stay reachable",
        "ระบบภาพตรวจและเวชระเบียนเข้าถึงได้ต่อเนื่อง",
      ],
      ["Every access to patient data is logged", "ทุกการเข้าถึงข้อมูลผู้ป่วยถูกบันทึก"],
      [
        "Guest and medical devices stay apart",
        "อุปกรณ์ของแขกแยกจากอุปกรณ์ทางการแพทย์",
      ],
    ],
    [
      "Check that guest Wi-Fi cannot reach imaging equipment, and that access logs show who opened what.",
      "ตรวจว่า Wi-Fi ของแขกเข้าถึงอุปกรณ์ภาพตรวจไม่ได้ และบันทึกแสดงว่าใครเปิดอะไร",
    ],
  ],
  [
    ["Telecom", "โทรคมนาคม"],
    [
      ["Sites open on the agreed date", "เปิดไซต์ตามวันที่ตกลง"],
      ["Power and cooling have room to grow", "ไฟและความเย็นเผื่อการขยายได้"],
      [
        "Optical routes are clean and documented",
        "เส้นทางไฟเบอร์สะอาดและมีเอกสาร",
      ],
    ],
    [
      "Measure optical loss on each path against the agreed budget before traffic is added.",
      "วัดการสูญเสียสัญญาณแสงของแต่ละเส้นทางเทียบงบที่ตกลงไว้ ก่อนเพิ่ม traffic",
    ],
  ],
  [
    ["Retail & Logistics", "ค้าปลีกและขนส่ง"],
    [
      ["Stock counts are correct everywhere", "ยอดสต็อกถูกต้องทุกที่"],
      ["Each warehouse keeps working offline", "แต่ละคลังทำงานต่อได้เมื่อออฟไลน์"],
      [
        "Card payments are kept in scope and apart",
        "ระบบรับบัตรแยกและจำกัดขอบเขตชัดเจน",
      ],
    ],
    [
      "Cut a warehouse uplink, keep scanning, then confirm every count syncs after reconnection.",
      "ตัดการเชื่อมต่อของคลังหนึ่ง สแกนต่อไป แล้วยืนยันว่ายอดทั้งหมด sync หลังเชื่อมต่อใหม่",
    ],
  ],
  [
    ["Public Sector & Energy", "ภาครัฐและพลังงาน"],
    [
      ["Remote sites keep reporting", "ไซต์ห่างไกลรายงานได้ต่อเนื่อง"],
      ["Data survives a network outage", "ข้อมูลไม่หายเมื่อเครือข่ายล่ม"],
      ["Remote access is narrow and recorded", "การเข้าถึงระยะไกลจำกัดและมีบันทึก"],
    ],
    [
      "Drop the link at a remote site and confirm buffered readings arrive intact when it returns.",
      "ตัดการเชื่อมต่อที่ไซต์ห่างไกล แล้วยืนยันว่าค่าที่พักไว้ส่งมาครบเมื่อกลับมาเชื่อมต่อ",
    ],
  ],
];

export function SectorPriorities() {
  const { t, th } = useSite();
  const i = th ? 1 : 0;
  const head = [
    t("Sector", "อุตสาหกรรม"),
    t("Top priority", "สิ่งที่สำคัญที่สุด"),
    t("Common standards", "มาตรฐานที่พบบ่อย"),
    t("Where we start", "จุดเริ่มต้นของเรา"),
  ];
  return (
    <section id="priorities" className="frame section insight">
      <p className="kicker">{t("By sector", "แยกตามอุตสาหกรรม")}</p>
      <h2>
        {t(
          "What changes from one sector to the next",
          "อะไรที่ต่างกันในแต่ละอุตสาหกรรม",
        )}
      </h2>
      <p className="lead">
        {t(
          "The same building blocks serve every sector. The order we put them in, and what we test, depends on the priority.",
          "องค์ประกอบพื้นฐานเหมือนกัน แต่ลำดับการออกแบบและสิ่งที่ทดสอบขึ้นกับเรื่องที่สำคัญที่สุดของแต่ละงาน",
        )}
      </p>
      <table className="compare">
        <thead>
          <tr>
            {head.map((h) => (
              <th key={h} scope="col">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {sectorRows.map((row) => (
            <tr key={row[0][0]}>
              <th scope="row">{row[0][i]}</th>
              {row.slice(1).map((cell, c) => (
                <td key={c} data-label={head[c + 1]}>
                  {cell[i]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <p className="note">
        {t(
          "Illustrative. The standards that apply depend on each project and its regulator.",
          "ตัวอย่างเพื่อประกอบการวางแผน มาตรฐานที่ใช้จริงขึ้นกับแต่ละโครงการและหน่วยกำกับดูแล",
        )}
      </p>
      <h3 className="detail-title">
        {t(
          "Priorities in order, and how we test them",
          "ลำดับความสำคัญ และวิธีที่เราทดสอบ",
        )}
      </h3>
      <div className="insight-grid cols-3">
        {sectorDetail.map(([sector, ranked, test]) => (
          <article key={sector[0]} className="insight-card">
            <h4>{sector[i]}</h4>
            <ol>
              {ranked.map((r) => (
                <li key={r[0]}>{r[i]}</li>
              ))}
            </ol>
            <p>
              <strong>{t("How we test: ", "วิธีทดสอบ: ")}</strong>
              {test[i]}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}

export function IndustryInsights() {
  const { t, th, url } = useSite();
  const i = th ? 1 : 0;
  return (
    <section id="priorities" className="frame section insight">
      <p className="kicker">{t("Every project", "ทุกโครงการ")}</p>
      <h2>
        {t("Four questions we ask in every sector", "สี่คำถามที่เราถามทุกอุตสาหกรรม")}
      </h2>
      <ol className="insight-grid numbered">
        {sectorQuestions.map(([q, a]) => (
          <li key={q[0]} className="insight-card">
            <h3>{q[i]}</h3>
            <p>{a[i]}</p>
          </li>
        ))}
      </ol>
      <Link className="text-link" href={url("knowledge/priorities")}>
        {t("See priorities by sector", "ดูลำดับความสำคัญตามอุตสาหกรรม")}
        <ArrowRight size={16} />
      </Link>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Knowledge center: checklists, glossary, FAQ                         */
/* ------------------------------------------------------------------ */

const checklists: readonly (readonly [Pair, readonly Pair[]])[] = [
  [
    ["Data center readiness", "ความพร้อมของห้องศูนย์ข้อมูล"],
    [
      ["Confirm power per rack and a second feed", "ยืนยันกำลังไฟต่อตู้และไฟเส้นที่สอง"],
      [
        "Check cooling load and hot-aisle containment",
        "ตรวจภาระความเย็นและการแยกทางลมร้อน",
      ],
      [
        "Verify floor loading and rack delivery routes",
        "ตรวจน้ำหนักพื้นและเส้นทางขนย้ายตู้",
      ],
      [
        "Map fibre and copper pathways between rooms",
        "ผังเส้นทางสายไฟเบอร์และสายทองแดงระหว่างห้อง",
      ],
      [
        "Agree access control and visitor procedure",
        "กำหนดการควบคุมการเข้าออกและขั้นตอนผู้มาติดต่อ",
      ],
      [
        "Schedule power-loss and cooling-failure tests",
        "นัดทดสอบไฟดับและระบบความเย็นขัดข้อง",
      ],
    ],
  ],
  [
    ["Network cutover", "การย้ายเครือข่าย"],
    [
      [
        "Record the current configuration and back it up",
        "บันทึกค่าตั้งปัจจุบันและสำรองไว้",
      ],
      [
        "List every service that depends on the link",
        "รายการบริการทั้งหมดที่พึ่งพาวงจรนี้",
      ],
      [
        "Agree the change window and who approves rollback",
        "ตกลงช่วงเวลาเปลี่ยนระบบและผู้อนุมัติการย้อนกลับ",
      ],
      [
        "Stage and test the new equipment off-line",
        "เตรียมและทดสอบอุปกรณ์ใหม่แยกจากระบบจริง",
      ],
      [
        "Define pass and fail checks for each service",
        "กำหนดเกณฑ์ผ่านและไม่ผ่านของแต่ละบริการ",
      ],
      [
        "Keep the rollback plan ready until sign-off",
        "เก็บแผนย้อนกลับไว้จนกว่าจะลงนามรับมอบ",
      ],
    ],
  ],
  [
    ["Backup restore test", "การทดสอบกู้ข้อมูลสำรอง"],
    [
      [
        "List applications with recovery time and point goals",
        "รายการแอปพร้อมเป้าหมายเวลากู้และข้อมูลที่ยอมสูญเสียได้",
      ],
      [
        "Confirm backups are isolated from production credentials",
        "ยืนยันว่าข้อมูลสำรองแยกจากรหัสผ่านของระบบจริง",
      ],
      [
        "Restore one application into a clean environment",
        "กู้หนึ่งแอปลงสภาพแวดล้อมใหม่ที่สะอาด",
      ],
      [
        "Time the restore and compare it with the goal",
        "จับเวลาการกู้แล้วเทียบกับเป้าหมาย",
      ],
      [
        "Record gaps and fix them before the next test",
        "จดช่องว่างและแก้ก่อนการทดสอบครั้งถัดไป",
      ],
      [
        "Repeat on a schedule, not only after incidents",
        "ทำซ้ำตามกำหนด ไม่ใช่เฉพาะหลังเกิดเหตุ",
      ],
    ],
  ],
];

const glossary: readonly (readonly [string, Pair])[] = [
  [
    "BOQ",
    [
      "Bill of quantities: the itemised list of equipment, cabling and labour in a quote.",
      "รายการวัสดุและอุปกรณ์ สายสัญญาณ และแรงงานทั้งหมดในใบเสนอราคา",
    ],
  ],
  [
    "SLA",
    [
      "Service level agreement: the response and recovery times a provider commits to.",
      "ข้อตกลงระดับบริการ ระบุเวลาตอบสนองและกู้คืนที่ผู้ให้บริการรับประกัน",
    ],
  ],
  [
    "RTO",
    [
      "Recovery time objective: how long a service may stay down.",
      "เวลาสูงสุดที่ยอมให้บริการหยุดได้ก่อนต้องกลับมาใช้งาน",
    ],
  ],
  [
    "RPO",
    [
      "Recovery point objective: how much recent data you can afford to lose.",
      "ปริมาณข้อมูลล่าสุดที่ยอมสูญเสียได้ วัดเป็นช่วงเวลา",
    ],
  ],
  [
    "VLAN",
    [
      "A virtual network that separates traffic on shared switches.",
      "เครือข่ายเสมือนที่แยก traffic บน switch ตัวเดียวกัน",
    ],
  ],
  [
    "SD-WAN",
    [
      "Software-defined WAN: picks the best link between sites automatically.",
      "เครือข่ายกว้างที่ซอฟต์แวร์เลือกเส้นทางที่ดีที่สุดระหว่างสาขาให้อัตโนมัติ",
    ],
  ],
  [
    "N+1",
    [
      "One spare unit beyond what the load needs, so a single failure is absorbed.",
      "มีอุปกรณ์สำรองเกินกว่าที่ใช้งานอยู่หนึ่งชุด เพื่อรองรับความเสียหายหนึ่งจุด",
    ],
  ],
  [
    "NOC",
    [
      "Network operations centre: the team that monitors systems around the clock.",
      "ศูนย์ปฏิบัติการเครือข่าย ทีมที่เฝ้าระบบตลอดเวลา",
    ],
  ],
];

const faqs: readonly (readonly [Pair, Pair])[] = [
  [
    [
      "Do you work with the equipment we already have?",
      "ทำงานกับอุปกรณ์เดิมที่เรามีได้ไหม",
    ],
    [
      "Yes. The site survey records what you run today, and we design around it wherever it still meets your needs.",
      "ได้ เราสำรวจและบันทึกสิ่งที่ใช้อยู่ แล้วออกแบบให้ใช้ของเดิมต่อในส่วนที่ยังตอบโจทย์",
    ],
  ],
  [
    ["How long does a typical project take?", "โครงการโดยทั่วไปใช้เวลานานแค่ไหน"],
    [
      "From a few weeks for a single-site network refresh to several months for a data center build. The survey gives a firm estimate.",
      "ตั้งแต่ไม่กี่สัปดาห์สำหรับปรับเครือข่ายหนึ่งสาขา จนถึงหลายเดือนสำหรับสร้างศูนย์ข้อมูล หลังสำรวจเราจะให้ระยะเวลาที่ชัดเจน",
    ],
  ],
  [
    ["Can you migrate without stopping services?", "ย้ายระบบโดยไม่หยุดบริการได้ไหม"],
    [
      "Most migrations move services in groups with a tested rollback plan, so users see little or no downtime. We agree the window beforehand.",
      "ส่วนใหญ่ย้ายทีละกลุ่มบริการพร้อมแผนย้อนกลับที่ทดสอบแล้ว ผู้ใช้จึงแทบไม่รู้สึกว่าระบบหยุด และเราตกลงช่วงเวลากันล่วงหน้า",
    ],
  ],
  [
    ["What happens after handover?", "หลังส่งมอบแล้วจะเป็นอย่างไร"],
    [
      "You receive runbooks, as-built drawings and training. Optional support covers monitoring, maintenance and incident response under an agreed SLA.",
      "คุณจะได้คู่มือปฏิบัติงาน แบบติดตั้งจริง และการอบรม ส่วนบริการดูแลหลังส่งมอบ (เลือกเพิ่มได้) ครอบคลุมการเฝ้าระบบ บำรุงรักษา และรับแจ้งเหตุตาม SLA ที่ตกลง",
    ],
  ],
  [
    ["How do you price a project?", "คิดราคาโครงการอย่างไร"],
    [
      "After the survey we provide a bill of quantities and options by budget, so you can see what each choice costs.",
      "หลังสำรวจเราส่งรายการ BOQ พร้อมทางเลือกตามงบ เพื่อให้เห็นว่าแต่ละตัวเลือกมีต้นทุนเท่าไร",
    ],
  ],
  [
    ["Is the information on this website real?", "ข้อมูลในเว็บไซต์นี้เป็นของจริงหรือไม่"],
    [
      "No. This is a demo: the company, case studies and figures are fictional examples.",
      "ไม่ใช่ นี่คือเว็บไซต์สาธิต บริษัท กรณีศึกษา และตัวเลขเป็นตัวอย่างสมมติทั้งหมด",
    ],
  ],
];

export function PlanningChecklists() {
  const { t, th } = useSite();
  const i = th ? 1 : 0;
  return (
    <section id="checklists" className="frame section insight">
      <p className="kicker">{t("Checklists", "เช็กลิสต์")}</p>
      <h2>{t("Plan with a checklist", "วางแผนด้วยเช็กลิสต์")}</h2>
      <p className="lead">
        {t(
          "Short, practical lists you can adapt before a survey or a change window. Download one as a text file.",
          "รายการสั้น ๆ ที่นำไปปรับใช้ก่อนสำรวจหน้างานหรือก่อนช่วงเปลี่ยนระบบ ดาวน์โหลดเป็นไฟล์ข้อความได้",
        )}
      </p>
      <div className="insight-grid">
        {checklists.map(([title, items]) => {
          const text = [
            title[i],
            "",
            ...items.map((x, n) => `${n + 1}. ${x[i]}`),
          ].join("\r\n");
          return (
            <article key={title[0]} className="insight-card">
              <h3>{title[i]}</h3>
              <ol>
                {items.map((x) => (
                  <li key={x[0]}>{x[i]}</li>
                ))}
              </ol>
              <a
                className="text-link"
                download={
                  "checklist-" +
                  title[0].toLowerCase().replace(/[^a-z]+/g, "-") +
                  ".txt"
                }
                href={
                  "data:text/plain;charset=utf-8," +
                  encodeURIComponent("\uFEFF" + text)
                }
              >
                <Download size={16} />
                {t("Download checklist", "ดาวน์โหลดเช็กลิสต์")}
              </a>
            </article>
          );
        })}
      </div>
    </section>
  );
}

export function Glossary() {
  const { t, th } = useSite();
  const i = th ? 1 : 0;
  return (
    <section id="glossary" className="frame section insight">
      <p className="kicker">{t("Glossary", "อภิธานศัพท์")}</p>
      <h2>{t("Terms you will hear in a project", "คำศัพท์ที่จะได้ยินในโครงการ")}</h2>
      <dl className="glossary">
        {glossary.map(([term, def]) => (
          <div key={term}>
            <dt>{term}</dt>
            <dd>{def[i]}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

/** The shared FAQ design: heading on the left, one card of questions on the right. */
function FaqBlock({
  id,
  kicker,
  heading,
  items,
  href,
  label,
}: {
  id: string;
  kicker: string;
  heading: string;
  items: readonly (readonly [Pair, Pair])[];
  href: string;
  label: string;
}) {
  const { th } = useSite();
  const i = th ? 1 : 0;
  return (
    <section
      id={id}
      className="frame section insight project-faq"
      aria-labelledby={id + "-heading"}
    >
      <header>
        <p className="kicker">{kicker}</p>
        <h2 id={id + "-heading"}>{heading}</h2>
      </header>
      <div className="faq">
        {items.map(([q, a], index) => (
          <details key={q[0]} open={index === 0}>
            <summary>
              {q[i]}
              <span className="phase-toggle" aria-hidden />
            </summary>
            <p>{a[i]}</p>
          </details>
        ))}
      </div>
      <Link className="text-link project-faq-link" href={href}>
        {label}
        <ArrowRight size={16} />
      </Link>
    </section>
  );
}

export function ProjectFaq({ preview = false }: { preview?: boolean }) {
  const { t, url } = useSite();
  return (
    <FaqBlock
      id="faq"
      kicker={t("FAQ", "คำถามที่พบบ่อย")}
      heading={t("Common questions", "เรื่องที่ลูกค้ามักถามก่อนเริ่มโครงการ")}
      items={preview ? faqs.slice(0, 4) : faqs}
      href={url(preview ? "knowledge/faq" : "contact")}
      label={
        preview
          ? t("View all questions", "ดูคำถามทั้งหมด")
          : t("Ask us something else", "ถามเรื่องอื่นกับเรา")
      }
    />
  );
}

/* ------------------------------------------------------------------ */
/* About: how we work, who is on the team                              */
/* ------------------------------------------------------------------ */

const principles: readonly (readonly [Pair, Pair])[] = [
  [
    ["Survey before we specify", "สำรวจก่อนกำหนดสเปก"],
    [
      "We look at the site, the equipment and the people who run it before choosing anything to buy.",
      "เราดูหน้างาน อุปกรณ์ และทีมที่ใช้ระบบก่อนเลือกสิ่งที่จะซื้อ",
    ],
  ],
  [
    ["Design for the failure you expect", "ออกแบบรับความขัดข้องที่คาดไว้"],
    [
      "Every design names what can fail, what happens next and who is told.",
      "ทุกแบบระบุว่าอะไรอาจเสีย จะเกิดอะไรต่อ และใครจะได้รับแจ้ง",
    ],
  ],
  [
    ["Prove it before go-live", "พิสูจน์ก่อนเปิดใช้งาน"],
    [
      "We rehearse cutover and failure with your team, then record the results.",
      "เราซ้อมการย้ายและการล้มเหลวร่วมกับทีมของคุณ แล้วบันทึกผลไว้",
    ],
  ],
  [
    ["Hand over what you can run", "ส่งมอบสิ่งที่คุณดูแลต่อได้"],
    [
      "Drawings, runbooks and training are part of the project, not an extra.",
      "แบบ คู่มือ และการอบรม เป็นส่วนหนึ่งของโครงการ ไม่ใช่ของแถม",
    ],
  ],
];

const roles: readonly (readonly [Pair, Pair])[] = [
  [
    ["Project manager", "ผู้จัดการโครงการ"],
    [
      "One contact for schedule, scope and changes.",
      "ผู้ประสานงานหลักเรื่องกำหนดการ ขอบเขต และการเปลี่ยนแปลง",
    ],
  ],
  [
    ["Network engineer", "วิศวกรเครือข่าย"],
    [
      "Switching, routing, WAN and optical links.",
      "Switch การกำหนดเส้นทาง WAN และไฟเบอร์",
    ],
  ],
  [
    ["Systems engineer", "วิศวกรระบบ"],
    [
      "Servers, storage, virtualization and backup.",
      "เซิร์ฟเวอร์ storage virtualization และระบบสำรอง",
    ],
  ],
  [
    ["Security engineer", "วิศวกรความปลอดภัยไซเบอร์"],
    [
      "Segmentation, access control and monitoring.",
      "การแบ่งโซน การควบคุมสิทธิ์ และการเฝ้าระวัง",
    ],
  ],
  [
    ["Operations engineer", "วิศวกรปฏิบัติการ"],
    [
      "Monitoring, maintenance and incident response.",
      "การเฝ้าระบบ บำรุงรักษา และรับแจ้งเหตุ",
    ],
  ],
];

export function AboutInsights() {
  const { t, th, url } = useSite();
  const i = th ? 1 : 0;
  return (
    <>
      <section className="frame section insight">
        <p className="kicker">{t("How we work", "วิธีทำงาน")}</p>
        <h2>
          {t("Four habits behind every project", "สี่หลักที่อยู่เบื้องหลังทุกโครงการ")}
        </h2>
        <ol className="insight-grid numbered">
          {principles.map(([title, body]) => (
            <li key={title[0]} className="insight-card">
              <h3>{title[i]}</h3>
              <p>{body[i]}</p>
            </li>
          ))}
        </ol>
      </section>
      <section className="frame section insight">
        <p className="kicker">{t("Your project team", "ทีมโครงการของคุณ")}</p>
        <h2>{t("Who you will work with", "คุณจะได้ทำงานกับใคร")}</h2>
        <ul className="roles">
          {roles.map(([role, scope]) => (
            <li key={role[0]}>
              <h3>{role[i]}</h3>
              <p>{scope[i]}</p>
            </li>
          ))}
        </ul>
        <p className="lead">
          {t(
            "Based in Bangkok, with on-site work across Thailand and remote monitoring around the clock.",
            "ประจำที่กรุงเทพฯ ให้บริการหน้างานทั่วประเทศไทย และเฝ้าระบบจากระยะไกลตลอดเวลา",
          )}
        </p>
        <Link className="text-link" href={url("contact")}>
          {t("Talk to an engineer", "คุยกับวิศวกร")}
          <ArrowRight size={16} />
        </Link>
      </section>
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Service pages: problems, delivery steps, fit and questions          */
/* ------------------------------------------------------------------ */

export function ServiceInsights({ id }: { id: string }) {
  const { t, th, url } = useSite();
  const d = serviceDetails[id];
  if (!d) return null;
  const i = th ? 1 : 0;
  return (
    <>
      <section className="frame section insight">
        <p className="kicker">{t("Why it matters", "ทำไมจึงสำคัญ")}</p>
        <h2>{t("Problems we are asked to solve", "ปัญหาที่ลูกค้ามักขอให้เราแก้")}</h2>
        <div className="insight-grid">
          {d.problems.map(([title, text]) => (
            <article key={title[0]} className="insight-card">
              <h3>{title[i]}</h3>
              <p>{text[i]}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="frame section insight">
        <p className="kicker">{t("How we deliver", "วิธีทำงาน")}</p>
        <h2>
          {t(
            "Four steps, each with a result you can check",
            "สี่ขั้นตอน ทุกขั้นมีผลลัพธ์ที่ตรวจได้",
          )}
        </h2>
        <ol className="insight-grid numbered">
          {d.steps.map(([title, text]) => (
            <li key={title[0]} className="insight-card">
              <h3>{title[i]}</h3>
              <p>{text[i]}</p>
            </li>
          ))}
        </ol>
        <p className="lead fit">{d.fit[i]}</p>
      </section>
      <FaqBlock
        id="service-faq"
        kicker={t("FAQ", "คำถามที่พบบ่อย")}
        heading={t("Questions about this service", "คำถามเกี่ยวกับบริการนี้")}
        items={d.faq}
        href={url("contact") + "?service=" + id}
        label={t("Discuss this service", "ปรึกษาเรื่องบริการนี้")}
      />
    </>
  );
}
