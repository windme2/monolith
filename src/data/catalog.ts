import { CAPABILITIES } from "./site-content";

const categories = [
  [
    "data-center",
    "Data Center",
    "ศูนย์ข้อมูล",
    "facility",
    "ออกแบบผังตู้ rack ระบบไฟฟ้า ความเย็น และทางเดินสาย พร้อมทดสอบก่อนย้ายระบบจริง",
    "สำรวจพื้นที่และคำนวณกำลังไฟ|แบบจัดวาง rack และระบบระบายความร้อน|ผังสายและรายงานทดสอบไฟเบอร์|ทดสอบระบบก่อนส่งมอบพร้อมคู่มือ",
    "กำหนดหลังสำรวจหน้างานและตรวจระยะเวลาจัดส่งอุปกรณ์",
  ],
  [
    "core-networking",
    "Network Infrastructure",
    "โครงสร้างเครือข่าย",
    "fiber",
    "เชื่อมสำนักงาน สาขา และศูนย์ข้อมูลด้วยเครือข่ายสำรองและเส้นทางไฟเบอร์ที่ตรวจสอบได้",
    "ออกแบบเครือข่าย Spine–Leaf|กำหนดเส้นทาง SD-WAN แยกตามแอปพลิเคชัน|ติดตั้งสายไฟเบอร์และทดสอบสัญญาณ|ทดสอบสลับวงจรเมื่อเส้นทางหลักขัดข้อง",
    "ประมาณ 8–16 สัปดาห์ต่อสถานที่",
  ],
  [
    "hybrid-cloud",
    "Cloud & Virtualization",
    "คลาวด์ และ Virtualization",
    "storage",
    "วางแผนย้ายแอปพลิเคชันขึ้นคลาวด์ทีละกลุ่ม เชื่อมระบบเดิม และจัดเตรียมแผนย้อนกลับ",
    "โครงสร้างบัญชีคลาวด์และสิทธิ์|ติดตั้ง VMware หรือ Kubernetes|ระบบสำรองข้ามภูมิภาค|ชุดคำสั่ง Terraform สำหรับติดตั้งซ้ำ",
    "ประมาณ 12–20 สัปดาห์หลังอนุมัติแบบ",
  ],
  [
    "zero-trust",
    "Cybersecurity",
    "ความปลอดภัยไซเบอร์",
    "aisle",
    "แยกเครือข่ายตามความเสี่ยงและกำหนดสิทธิ์การเข้าถึงให้เหมาะกับผู้ใช้และอุปกรณ์",
    "สำรวจสิทธิ์และการเชื่อมต่อ|ติดตั้ง firewall และแบ่งโซน|เชื่อมระบบบันทึกเหตุการณ์กับศูนย์เฝ้าระวัง|ทบทวนสิทธิ์ผู้ดูแลระบบ",
    "ประมาณ 10–24 สัปดาห์ตามขอบเขต",
  ],
  [
    "backup-recovery",
    "Backup & Disaster Recovery",
    "สำรองและกู้คืนข้อมูล",
    "backup-tape",
    "จัดลำดับระบบสำคัญ แยกสำเนาข้อมูล และซ้อมกู้คืนเพื่อวัดเวลาที่ใช้จริง",
    "กำหนดเป้าหมายเวลาและจุดกู้คืน|วางนโยบายเก็บสำเนาแยกจากระบบหลัก|จัดทำขั้นตอนกู้คืนและสลับระบบ|ซ้อมกู้คืนพร้อมรายงานผล",
    "กำหนดหลังประเมินปริมาณข้อมูลและช่วงเวลาบำรุงรักษา",
  ],
  [
    "physical-security",
    "CCTV & Physical Security",
    "กล้องวงจรปิดและควบคุมการเข้าออก",
    "network-installation",
    "วางผังกล้องและจุดควบคุมประตู เชื่อมระบบบันทึกภาพกับเครือข่ายที่แยกจากระบบสำนักงาน",
    "สำรวจมุมกล้องและจุดอับ|คำนวณกำลังไฟ PoE และพื้นที่จัดเก็บ|กำหนดสิทธิ์เข้าออกและสิทธิ์ดูภาพ|ตรวจรับภาพย้อนหลังและเหตุการณ์ที่ประตู",
    "กำหนดหลังสำรวจจำนวนจุดและระยะเดินสาย",
  ],
  [
    "automation-aiops",
    "Managed IT Services",
    "บริการดูแลระบบไอที",
    "hero-corridor",
    "รวมสถานะระบบและบันทึกเหตุการณ์ไว้ในจุดเดียว พร้อมทีมรับแจ้งเหตุและขั้นตอนส่งต่อปัญหาตลอด 24 ชั่วโมง",
    "ตั้งค่าการเฝ้าระวังและแจ้งเตือน|จัดลำดับเหตุขัดข้องและผู้รับผิดชอบ|จัดทำคู่มือแก้ไขปัญหา|ทบทวนผลการให้บริการกับทีมปฏิบัติการ",
    "ประมาณ 6–10 สัปดาห์สำหรับการรับโอนงาน",
  ],
] as const;

// Tag lines made of product names stay in English; descriptive ones are translated.
const thaiTags: Record<string, string> = {
  "data-center": "Colocation, ไซต์ Edge, ไฟเบอร์",
  "backup-recovery": "สำรองข้อมูลแบบแก้ไขไม่ได้, ระบบสลับสำรอง, ซ้อมกู้ระบบ",
  "physical-security": "กล้อง IP, PoE, ควบคุมการเข้าออก, NVR",
};

export function catalog(th: boolean) {
  return categories.map(([id, en, thai, image, desc, steps, duration]) => {
    const item = CAPABILITIES.find((c) => c.id === id);
    return {
      id,
      name: th ? thai : en,
      image,
      summary: th
        ? desc
        : (item?.summary ??
          "Plan camera coverage and door access, then isolate video traffic from the office network."),
      tags: th
        ? (thaiTags[id] ?? item?.tags ?? "")
        : (item?.tags ?? "IP cameras, PoE, Access control, NVR"),
      deliverables: th
        ? steps.split("|")
        : (item?.deliverables ?? [
            "Camera coverage survey and blind spot review",
            "PoE budget and recording storage plan",
            "Door permissions and video access policy",
            "Playback and access event acceptance tests",
          ]),
      timeline: th
        ? duration
        : (item?.timeline ??
          "Scheduled after reviewing the number of doors, cameras and cable routes."),
    };
  });
}

export const routes: Record<string, [string, string]> = {
  "": ["Home", "หน้าแรก"],
  solutions: ["Solutions", "โซลูชัน"],
  industries: ["Industries", "อุตสาหกรรม"],
  "case-studies": ["Case studies", "กรณีศึกษา"],
  partners: ["Technology ecosystem", "เทคโนโลยี"],
  knowledge: ["Knowledge center", "ศูนย์ความรู้"],
  "knowledge/osi": ["The OSI model", "โมเดล OSI"],
  "knowledge/checklists": ["Planning checklists", "เช็กลิสต์วางแผน"],
  "knowledge/glossary": ["Glossary", "อภิธานศัพท์"],
  "knowledge/faq": ["Common questions", "คำถามที่พบบ่อย"],
  "knowledge/priorities": ["Priorities by sector", "ลำดับความสำคัญตามอุตสาหกรรม"],
  about: ["About", "เกี่ยวกับเรา"],
  contact: ["Request a quote", "ขอใบเสนอราคา"],
  privacy: ["Privacy policy", "นโยบายความเป็นส่วนตัว"],
  finder: ["Solution Finder", "ค้นหาโซลูชัน"],
  "data-center-tour": ["Interactive data center", "สำรวจศูนย์ข้อมูล 3D"],
  ...Object.fromEntries(
    categories.map(([id, en, th]) => ["solutions/" + id, [en, th]]),
  ),
};
export const routeUrl = (th: boolean, path = "") =>
  (th ? "/th" : "") + (path ? "/" + path : "") || "/";
