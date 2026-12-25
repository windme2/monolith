import { DEPLOYMENTS } from "./site-content";
const cases = [
  [
    "Banking",
    "ธนาคาร",
    "ย้ายระบบบัญชีออกจากศูนย์ข้อมูลแห่งเดียว",
    "ธนาคารมีเวลากู้ระบบเพียงสี่ชั่วโมง และต้องให้บริการชำระเงินระหว่างเปลี่ยนเซิร์ฟเวอร์",
    "ทำงานพร้อมกันสองศูนย์|เชื่อมข้อมูลผ่านไฟเบอร์เฉพาะ|ย้ายบริการ 140 ระบบทีละกลุ่มพร้อมแผนย้อนกลับ",
    "แยกศูนย์หนึ่งออกขณะซ้อม แล้วตรวจว่าทุกรายการปรากฏในบัญชีครั้งเดียว",
    "ศูนย์หลัก 2 แห่ง",
    "Replication map|Service cutover and rollback plan|Payment reconciliation report",
    "ผังการจำลองข้อมูลระหว่างศูนย์|แผนย้ายและย้อนกลับรายบริการ|รายงานกระทบยอดธุรกรรม",
    "hybrid-cloud",
  ],
  [
    "Manufacturing",
    "โรงงาน",
    "เชื่อมโรงงาน 11 แห่งให้ทำงานต่อเมื่อวงจรขัดข้อง",
    "แต่ละโรงงานใช้เครือข่ายแยกกัน เมื่อวงจรล่มการหาจุดเสียล่าช้าจนสายการผลิตต้องหยุด",
    "แยกอุปกรณ์โรงงานออกจากสำนักงาน|ใช้ SD-WAN สลับระหว่างสองผู้ให้บริการ|ส่งชื่อโรงงาน switch และพอร์ตที่ขัดข้องไปยังทีมกลาง",
    "ทดสอบปิดวงจรหลักในช่วงบำรุงรักษา ตรวจว่าคำสั่งผลิตยังส่งได้และทีมระบุจุดขัดข้องได้",
    "2 วงจรต่อโรงงาน",
    "WAN circuit register by plant|Production and office VLAN map|Failover results for each carrier",
    "ทะเบียนวงจรแยกตามโรงงาน|ผัง VLAN ฝ่ายผลิตและสำนักงาน|ผลทดสอบสลับวงจรของแต่ละผู้ให้บริการ",
    "core-networking",
  ],
  [
    "Healthcare",
    "โรงพยาบาล",
    "แยกเครื่องถ่ายภาพทางการแพทย์ออกจาก Wi‑Fi ผู้เยี่ยม",
    "แพทย์ต้องเปิดภาพตรวจได้ แต่เครื่องในสำนักงานและอุปกรณ์ผู้เยี่ยมไม่ควรเข้าถึงคลังภาพ",
    "แบ่งเครือข่ายออกเป็นสี่โซน|จำกัดสิทธิ์ผู้ดูแลและบันทึกการใช้งาน|รวมเหตุการณ์เพื่อแจ้งเตือนทีมโรงพยาบาล",
    "ใช้ภาพทดสอบเพื่อยืนยันสิทธิ์แพทย์ ตรวจว่าผู้เยี่ยมเข้าไม่ได้และระบบบันทึกเหตุการณ์",
    "เครือข่าย 4 โซน",
    "Clinical network zone diagram|PACS access matrix|Access test and audit log samples",
    "ผังโซนเครือข่ายโรงพยาบาล|ตารางสิทธิ์เข้าถึงคลังภาพ PACS|ผลทดสอบสิทธิ์และตัวอย่างบันทึกการเข้าถึง",
    "zero-trust",
  ],
  [
    "Telecom",
    "โทรคมนาคม",
    "เชื่อมศูนย์ข้อมูลปลายทางสามแห่ง",
    "ผู้ให้บริการต้องเปิดสามไซต์ก่อนเริ่มให้บริการ มีเวลาติดตั้งและกำลังไฟจำกัด",
    "ออกแบบไฟสำรอง N+1|เชื่อมไซต์ผ่าน DWDM|แยกทางเดินลมร้อนและทดสอบตู้ล่วงหน้า",
    "ทดสอบสองเส้นทางขณะมีโหลด ตัดไฟหนึ่งเส้นและตรวจอุณหภูมิตู้",
    "40 Gbps ต่อความยาวคลื่น",
    "Rack elevation and power allocation|Optical route drawings|Power and temperature test report",
    "แบบจัดวางตู้และการแบ่งโหลดไฟฟ้า|ผังเส้นทางไฟเบอร์|รายงานทดสอบไฟและอุณหภูมิ",
    "data-center",
  ],
  [
    "Retail & Logistics",
    "ค้าปลีกและขนส่ง",
    "Sync สต็อกระหว่างคลังสินค้า 40 แห่ง",
    "เครื่องสแกนใช้เซิร์ฟเวอร์ในคลัง เมื่อวงจรขาดข้อมูลซ้ำและยอดล่าช้าทำให้จัดส่งไม่ทัน",
    "ติดตั้งระบบประมวลผลในแต่ละคลัง|ส่งเหตุการณ์เข้าศูนย์กลางเมื่อเชื่อมต่อได้|ติดตามความล่าช้าแยกแต่ละคลัง",
    "ทดลองส่งคำสั่งซื้อซ้ำหลังต่อเครือข่าย ตรวจว่าสต็อกถูกตัดครั้งเดียว",
    "เชื่อมคลัง 40 แห่ง",
    "Warehouse device inventory|Offline queue recovery procedure|Stock reconciliation test report",
    "ทะเบียนอุปกรณ์ประจำคลัง|ขั้นตอนกู้คิวเมื่อระบบกลับมาออนไลน์|รายงานทดสอบกระทบยอดสต็อก",
    "hybrid-cloud",
  ],
  [
    "Public Sector & Energy",
    "ภาครัฐและพลังงาน",
    "เก็บค่าพลังงานระหว่างสัญญาณขาด",
    "หน่วยงานต้องเก็บข้อมูลผลิตไฟฟ้าจากโซลาร์ฟาร์มห่างไกลแม้สัญญาณมือถือหายระหว่างพายุ",
    "บันทึกค่าพร้อมเวลาที่ gateway|แยกวงจรตรวจวัดออกจากระบบควบคุม|ส่งข้อมูลค้างเมื่อสัญญาณกลับมา",
    "ตัดการเชื่อมต่อ gateway ทดสอบหนึ่งรอบรายงาน แล้วเทียบค่ามิเตอร์กับข้อมูลส่วนกลาง",
    "เก็บข้อมูลที่ไซต์",
    "Meter and gateway register|Site data buffering policy|Readings reconciliation after reconnection",
    "ทะเบียนมิเตอร์และ gateway|ข้อกำหนดเก็บข้อมูลระหว่างสัญญาณขาด|ผลเทียบค่ามิเตอร์หลังเชื่อมต่ออีกครั้ง",
    "core-networking",
  ],
];
export const slugs = [
  "banking",
  "manufacturing",
  "healthcare",
  "telecom",
  "retail",
  "energy",
];
// Example sizing for the simulated projects, shared by the counters and briefs.
export const projectSizes = [
  ["banking", 140, "Banking services migrated", "บริการธนาคารที่ย้ายระบบ"],
  ["manufacturing", 11, "Connected factories", "โรงงานที่เชื่อมต่อ"],
  ["retail", 40, "Synced warehouses", "คลังสินค้าที่ sync สต็อก"],
  ["healthcare", 4, "Isolated hospital zones", "โซนเครือข่ายโรงพยาบาล"],
] as const;

export const formatCount = new Intl.NumberFormat("en-US").format;

// Standards stay as written; only the descriptive words are translated.
const thaiCompliance = (s: string) =>
  s
    .replace(/ aligned$/, " (สอดคล้อง)")
    .replace("Site data retention policy", "นโยบายเก็บข้อมูลที่ไซต์");

export function scenarios(th: boolean) {
  return DEPLOYMENTS.map((project, i) => {
    const [
      en,
      sector,
      title,
      challenge,
      steps,
      test,
      outcome,
      documents,
      documentsThai,
      service,
    ] = cases[i];
    const size = projectSizes.find(([slug]) => slug === slugs[i]);
    return {
      ...project,
      scale: size
        ? formatCount(size[1]) + " " + (th ? size[3] : size[2].toLowerCase())
        : null,
      ...(th
        ? {
            sector,
            title,
            challenge,
            architecture: steps.split("|"),
            test,
            outcome,
          }
        : { sector: en }),
      compliance: th
        ? project.compliance.map(thaiCompliance)
        : project.compliance,
      documents: (th ? documentsThai : documents).split("|"),
      service,
      slug: slugs[i],
    };
  });
}
