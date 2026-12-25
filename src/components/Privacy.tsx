"use client";
import { BRAND } from "@/config/brand";
import { useSite } from "./Language";

type Pair = readonly [string, string];

// Each section: heading, then paragraphs or bullet lists ([en, th] pairs).
const sections: readonly (readonly [Pair, readonly Pair[], readonly Pair[]])[] =
  [
    [
      [
        "What this website does with your information",
        "เว็บไซต์นี้ทำอะไรกับข้อมูลของคุณ",
      ],
      [
        [
          "The quote form does not send anything to a server. What you type stays in your browser until you choose to open the email draft or save the brief as a text file.",
          "แบบฟอร์มขอใบเสนอราคาไม่ส่งข้อมูลไปยังเซิร์ฟเวอร์ สิ่งที่คุณพิมพ์จะอยู่ในเบราว์เซอร์ จนกว่าคุณจะเลือกเปิดร่างอีเมลหรือบันทึกเป็นไฟล์ข้อความ",
        ],
        [
          "When you send the draft from your email app, we receive the name, organisation, work email and project details you included.",
          "เมื่อคุณส่งร่างอีเมลจากแอปอีเมลของคุณเอง เราจะได้รับชื่อ องค์กร อีเมลติดต่อ และรายละเอียดโครงการที่คุณใส่ไว้",
        ],
      ],
      [],
    ],
    [
      ["Information we receive by email", "ข้อมูลที่เราได้รับทางอีเมล"],
      [
        [
          "We use what you send only to reply, to scope and quote a project, and to keep a record of that conversation.",
          "เราใช้ข้อมูลที่คุณส่งเพื่อตอบกลับ ประเมินขอบเขตและเสนอราคา และเก็บบันทึกการสนทนาเท่านั้น",
        ],
      ],
      [
        [
          "We do not sell your information or use it for unrelated marketing.",
          "เราไม่ขายข้อมูลของคุณ และไม่นำไปใช้ทำการตลาดที่ไม่เกี่ยวข้อง",
        ],
        [
          "We share it only with people who work on your request, and with providers that host our email.",
          "เราแบ่งปันเฉพาะกับผู้ที่ทำงานตามคำขอของคุณ และผู้ให้บริการที่ดูแลอีเมลของเรา",
        ],
      ],
    ],
    [
      ["Cookies, analytics and storage", "คุกกี้ การวิเคราะห์ และการจัดเก็บข้อมูล"],
      [
        [
          "This website does not set cookies, does not run analytics or advertising scripts, and does not store data in your browser.",
          "เว็บไซต์นี้ไม่ตั้งคุกกี้ ไม่ใช้สคริปต์วิเคราะห์หรือโฆษณา และไม่เก็บข้อมูลไว้ในเบราว์เซอร์ของคุณ",
        ],
        [
          "Fonts, images and videos are served from this site, not from third-party networks.",
          "ฟอนต์ รูปภาพ และวิดีโอให้บริการจากเว็บไซต์นี้เอง ไม่ได้โหลดจากเครือข่ายภายนอก",
        ],
      ],
      [],
    ],
    [
      ["Server logs", "บันทึกการใช้งานของเซิร์ฟเวอร์"],
      [
        [
          "Like most websites, the hosting provider may keep standard technical logs, such as IP address, time and requested page, for security and reliability. We do not use them to identify individual visitors.",
          "เช่นเดียวกับเว็บไซต์ทั่วไป ผู้ให้บริการโฮสต์อาจเก็บบันทึกทางเทคนิคมาตรฐาน เช่น ที่อยู่ IP เวลา และหน้าที่เปิด เพื่อความปลอดภัยและเสถียรภาพ เราไม่ใช้ข้อมูลนี้เพื่อระบุตัวผู้เยี่ยมชมรายบุคคล",
        ],
      ],
      [],
    ],
    [
      ["How long we keep it", "ระยะเวลาเก็บรักษา"],
      [
        [
          "We keep project correspondence for as long as the project and any related support continue, and for a reasonable period afterwards. Ask us if you want it deleted sooner.",
          "เราเก็บบันทึกการติดต่อตลอดช่วงโครงการและการสนับสนุนที่เกี่ยวข้อง และต่ออีกระยะที่เหมาะสม หากต้องการให้ลบเร็วกว่านั้น แจ้งเราได้",
        ],
      ],
      [],
    ],
    [
      ["Your choices", "สิทธิ์ของคุณ"],
      [
        [
          "You can ask to see, correct or delete the personal information we hold about you, or to stop us contacting you. Write to the address below.",
          "คุณขอดู แก้ไข หรือลบข้อมูลส่วนบุคคลที่เราเก็บไว้ หรือขอให้เราหยุดติดต่อได้ โดยเขียนมาที่อีเมลด้านล่าง",
        ],
      ],
      [],
    ],
  ];

export function Privacy() {
  const { t, th } = useSite();
  const i = th ? 1 : 0;
  return (
    <section className="frame section legal">
      <p className="kicker">{t("Privacy", "ความเป็นส่วนตัว")}</p>
      <h2>{t("Privacy policy", "นโยบายความเป็นส่วนตัว")}</h2>
      <p className="lead">
        {t(
          "A short, plain-language description of what happens to the information you give us through this website.",
          "คำอธิบายสั้น ๆ เข้าใจง่าย ว่าข้อมูลที่คุณให้ผ่านเว็บไซต์นี้ถูกนำไปใช้อย่างไร",
        )}
      </p>
      <p className="note legal-note">
        {t(
          "This website is a demonstration. Monolith Systems is a fictional company, and this text is a template that should be reviewed by a qualified adviser before any real use.",
          "เว็บไซต์นี้เป็นเว็บไซต์สาธิต Monolith Systems เป็นบริษัทสมมติ และข้อความนี้เป็นต้นแบบที่ควรให้ผู้เชี่ยวชาญตรวจสอบก่อนนำไปใช้จริง",
        )}
      </p>
      {sections.map(([title, paragraphs, bullets]) => (
        <div key={title[0]} className="legal-block">
          <h3>{title[i]}</h3>
          {paragraphs.map((p) => (
            <p key={p[0]}>{p[i]}</p>
          ))}
          {bullets.length > 0 && (
            <ul>
              {bullets.map((b) => (
                <li key={b[0]}>{b[i]}</li>
              ))}
            </ul>
          )}
        </div>
      ))}
      <div className="legal-block">
        <h3>{t("Contact", "ติดต่อเรา")}</h3>
        <p>
          <a className="text-link-inline" href={"mailto:" + BRAND.email}>
            {BRAND.email}
          </a>
        </p>
        <p className="note">
          {t("Last updated: 24 December 2026", "ปรับปรุงล่าสุด: 24 ธันวาคม 2569")}
        </p>
      </div>
    </section>
  );
}
