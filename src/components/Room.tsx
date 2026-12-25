"use client";
import { useEffect, useRef, useState } from "react";
import {
  Minus,
  Plus,
  RotateCcw,
  ArrowUpRight,
  ArrowRight,
  CircleCheck,
  CircleAlert,
  Activity,
  ZapOff,
  Unplug,
  ServerOff,
} from "lucide-react";
import Link from "next/link";
import { useSite } from "./Language";
import type { mountRoom } from "./room-engine";

const devices = [
  [
    "Server rack",
    "Server rack",
    "The front door opens to show the compute nodes. They share storage and connect to the top-of-rack switch.",
    "ประตูตู้เปิดให้เห็นเครื่องประมวลผลที่ใช้พื้นที่จัดเก็บร่วมกันและเชื่อมกับ switch ด้านบน",
    "data-center",
  ],
  [
    "Switch",
    "Switch",
    "Follow the blue path from the switch to the racks. A secondary uplink keeps traffic moving if the primary link fails.",
    "เส้นสีฟ้าแสดงทางส่งข้อมูลจาก switch ไปยังตู้ rack วงจรสำรองรับช่วงเมื่อเส้นทางหลักขัดข้อง",
    "core-networking",
  ],
  [
    "Firewall",
    "Firewall",
    "The firewall separates network zones. Red packets stop at the firewall. Approved traffic continues along the amber path.",
    "Firewall หยุดข้อมูลสีแดงที่ไม่ผ่านนโยบาย และส่งต่อข้อมูลที่อนุญาตผ่านเส้นสีเหลือง",
    "zero-trust",
  ],
  [
    "UPS",
    "UPS",
    "Battery power bridges the gap between a utility outage and generator start. Runtime depends on load.",
    "แบตเตอรี่จ่ายไฟระหว่างไฟหลักดับและรอเครื่องกำเนิดไฟฟ้าทำงาน ระยะเวลาขึ้นอยู่กับโหลด",
    "data-center",
  ],
  [
    "Cooling",
    "Cooling",
    "The cyan paths show cold air reaching the server intakes. Warm exhaust returns through the hot aisle.",
    "เส้นสีฟ้าแสดงอากาศเย็นที่ไหลเข้าสู่หน้าเครื่อง ลมร้อนด้านหลังระบายผ่านทางเดินร้อน",
    "data-center",
  ],
  [
    "Cloud",
    "Cloud",
    "The private uplink carries selected workloads between this site and a cloud region.",
    "วงจรส่วนตัวเชื่อมงานที่กำหนดระหว่างศูนย์ข้อมูลกับคลาวด์",
    "hybrid-cloud",
  ],
  [
    "NOC",
    "NOC",
    "The operations team correlates alerts with service health and assigns the response to an engineer.",
    "ทีมปฏิบัติการเปรียบเทียบสัญญาณเตือนกับสถานะบริการและส่งงานให้วิศวกร",
    "automation-aiops",
  ],
  [
    "Backup",
    "Backup",
    "An isolated copy is restored to a test host. Verify the recovered records before switching users over.",
    "กู้คืนสำเนาที่แยกเก็บไปยังเครื่องทดสอบ ตรวจสอบข้อมูลก่อนสลับผู้ใช้กลับเข้าระบบ",
    "backup-recovery",
  ],
];
const modes = [
  ["Normal", "Normal", 0, Activity],
  ["Power loss", "Power loss", 3, ZapOff],
  ["WAN outage", "WAN outage", 1, Unplug],
  ["Server failure", "Server failure", 7, ServerOff],
] as const;
export function Room() {
  const { url, t, th } = useSite();
  const host = useRef<HTMLDivElement>(null);
  const engine = useRef<ReturnType<typeof mountRoom> | null>(null);
  const [active, setActive] = useState(0),
    [fault, setFault] = useState(0),
    [state, setState] = useState("loading");
  useEffect(() => {
    const node = host.current!;
    let disposed = false;
    const watch = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        watch.disconnect();
        import("./room-engine")
          .then(({ mountRoom }) => {
            if (disposed) return;
            engine.current = mountRoom(node, setActive);
            setState("ready");
          })
          .catch(() => {
            if (!disposed) setState("error");
          });
      },
      { rootMargin: "350px" },
    );
    watch.observe(node);
    return () => {
      disposed = true;
      watch.disconnect();
      engine.current?.dispose();
      engine.current = null;
    };
  }, []);
  useEffect(() => {
    engine.current?.update(active, fault);
  }, [active, fault, state]);
  const current = devices[active];
  const steps = [
    [
      t("All systems online", "ระบบทำงานปกติ"),
      t("Utility power and WAN A active", "ใช้ไฟหลักและวงจร WAN A"),
    ],
    [
      t("Utility power lost", "ไฟหลักดับ"),
      t("UPS on battery", "UPS จ่ายไฟจากแบตเตอรี่"),
      t("Start generator", "สั่งเดินเครื่องกำเนิดไฟฟ้า"),
    ],
    [
      t("Primary WAN A offline", "วงจรหลัก WAN A ขัดข้อง"),
      t("Traffic rerouted to backup WAN B", "เปลี่ยนไปใช้วงจรสำรอง WAN B"),
    ],
    [
      t("One server offline", "เซิร์ฟเวอร์หยุดทำงาน 1 เครื่อง"),
      t("Restore backup on spare host", "กู้ข้อมูลบนเครื่องสำรอง"),
      t("Verify data", "ตรวจสอบข้อมูล"),
    ],
  ][fault];
  const readings = [
    [
      t("Power source", "แหล่งจ่ายไฟ"),
      fault === 1 ? "UPS" : t("Utility", "ไฟหลัก"),
    ],
    [t("Active WAN", "วงจรที่ใช้งาน"), fault === 2 ? "WAN B" : "WAN A"],
    [t("Online servers", "เซิร์ฟเวอร์ออนไลน์"), fault === 3 ? "2 / 3" : "3 / 3"],
  ];
  const Signal = fault ? CircleAlert : CircleCheck;
  return (
    <section id="tour" className="section frame">
      <p className="kicker">
        {t("Interactive simulation", "แบบจำลองเชิงโต้ตอบ")}
      </p>
      <h2>{t("Inside the data center", "สำรวจภายในศูนย์ข้อมูล")}</h2>
      <p className="lead">
        {t(
          "Drag to rotate, select equipment or simulate an outage. All readings are illustrative.",
          "ลากเพื่อหมุนห้อง เลือกอุปกรณ์ หรือลองจำลองเหตุขัดข้อง ค่าที่แสดงเป็นข้อมูลตัวอย่าง",
        )}
      </p>
      <div
        className="faults"
        role="group"
        aria-label={t("Choose a simulation", "เลือกสถานการณ์จำลอง")}
      >
        {modes.map(([en, thai, device, Icon], i) => (
          <button
            key={en}
            aria-pressed={fault === i}
            aria-controls="simulation-result"
            onClick={() => {
              setFault(i);
              setActive(device);
            }}
          >
            <Icon size={19} aria-hidden />
            {t(en, thai)}
          </button>
        ))}
      </div>
      <div className="tour-layout">
        <div className="room-stage" data-ready={state === "ready"}>
          <div className="room-host" ref={host} aria-hidden />
          {state !== "ready" && (
            <span className="load-note">
              {state === "loading"
                ? t("Loading room…", "กำลังโหลดห้อง…")
                : t(
                    "3D unavailable. Use the equipment controls.",
                    "ไม่สามารถแสดงภาพ 3D เลือกดูอุปกรณ์จากเมนูได้",
                  )}
            </span>
          )}
          <div className="view-controls" hidden={state !== "ready"}>
            <button
              aria-label={t("Zoom in", "ขยาย")}
              onClick={() => engine.current?.zoom(0.2)}
            >
              <Plus />
            </button>
            <button
              aria-label={t("Zoom out", "ย่อ")}
              onClick={() => engine.current?.zoom(-0.2)}
            >
              <Minus />
            </button>
            <button
              aria-label={t("Reset view", "มุมเริ่มต้น")}
              onClick={() => engine.current?.reset()}
            >
              <RotateCcw />
            </button>
          </div>
        </div>
        <div className="tour-info">
          <h3 className="equipment-title">
            {t("Explore equipment", "เลือกดูอุปกรณ์")}
          </h3>
          <div
            className="devices"
            role="group"
            aria-label={t("Equipment", "อุปกรณ์")}
          >
            {devices.map((d, i) => (
              <button
                key={d[0]}
                aria-pressed={i === active}
                onClick={() => setActive(i)}
              >
                {d[th ? 1 : 0]}
              </button>
            ))}
          </div>
          <div aria-live="polite" className="equipment-copy" key={active}>
            <h3>{current[th ? 1 : 0]}</h3>
            <p>{current[th ? 3 : 2]}</p>
          </div>
          <Link className="text-link" href={url("solutions/" + current[4])}>
            {t("Related service", "บริการที่เกี่ยวข้อง")}
            <ArrowUpRight size={17} />
          </Link>
        </div>
      </div>
      <div
        id="simulation-result"
        role="status"
        aria-atomic="true"
        data-incident={fault !== 0}
      >
        <ol key={fault} className="response-path">
          {steps.map((step, i) => (
            <li key={i}>
              {i === 0 ? (
                <Signal size={20} aria-hidden />
              ) : (
                <ArrowRight size={18} aria-hidden />
              )}
              {step}
            </li>
          ))}
        </ol>
        <dl className="readings">
          {readings.map(([label, value], i) => (
            <div key={i}>
              <dt>{label}</dt>
              <dd key={value} data-degraded={i === 2 && fault === 3}>
                {value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
