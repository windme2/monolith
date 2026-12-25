"use client";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { Download, ArrowUpRight } from "lucide-react";
import { BRAND } from "@/config/brand";
import { catalog } from "@/data/catalog";
import { useSite } from "./Language";
import { scenarios } from "@/data/scenarios";
import { engagements } from "./Engagement";
import { needs } from "./Finder";

export function ContactFooter() {
  const { th, t, url } = useSite();
  const params = useSearchParams();
  const services = catalog(th);
  const need = params.get("need");
  const needIdx = need !== null && /^\d+$/.test(need) ? Number(need) : -1;
  const selected =
    needIdx >= 0 && needIdx < needs.length ? needs[needIdx] : null;
  const count = Math.max(
    1,
    Math.min(9999, Math.round(Number(params.get("sites"))) || 1),
  );
  const supplied = services.find((s) => s.id === params.get("service"));
  const scope = selected
    ?.slice(2)
    .map((id) => services.find((s) => s.id === id)?.name)
    .join(", ");
  const example = scenarios(th).find((s) => s.slug === params.get("industry"));
  const engagement = engagements.find(
    (item) => item.id === params.get("scope"),
  );
  const consultation = t("Consultation", "ปรึกษาทีมวิศวกร");
  const defaults = selected
    ? [selected[th ? 1 : 0], t("Sites", "สถานที่") + " " + count, scope].join(
        "\n",
      )
    : example
      ? [example.title, ...example.architecture.map((s) => "- " + s)].join("\n")
      : "";
  const [editedNotes, setEditedNotes] = useState<string | null>(null);
  const notes = editedNotes ?? defaults;
  const [review, setReview] = useState<FormData | null>(null);
  const serviceName =
    services.find((s) => s.id === review?.get("service"))?.name ?? consultation;
  const scopePrompt = t("Help me define the scope", "ให้ทีมช่วยประเมินขอบเขตงาน");
  const scopeName =
    engagements.find((item) => item.id === review?.get("scope"))?.name[
      th ? 1 : 0
    ] ?? scopePrompt;
  const brief = review
    ? [
        ...["name", "company", "email"].map((k) =>
          String(review.get(k)).trim(),
        ),
        serviceName,
        scopeName,
        notes.trim(),
      ].join("\r\n")
    : "";
  const subject = t("Quote request", "ขอใบเสนอราคา") + ": " + serviceName;
  // Browsers show their own English text for "required" and "invalid email",
  // so on the Thai page we replace it. Custom messages set elsewhere are kept.
  type Field = HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;
  function localiseInvalid(e: React.FormEvent<HTMLFormElement>) {
    if (!th) return;
    const el = e.target as Field;
    if (el.validity.customError) return;
    const v = el.validity;
    el.setCustomValidity(
      v.valueMissing
        ? el instanceof HTMLSelectElement
          ? "กรุณาเลือกรายการ"
          : "กรุณากรอกข้อมูลในช่องนี้"
        : v.typeMismatch
          ? "กรุณากรอกอีเมลให้ถูกต้อง เช่น name@company.com"
          : v.patternMismatch
            ? "กรุณากรอกข้อมูล ไม่ใช่เว้นว่างอย่างเดียว"
            : "",
    );
  }
  function clearInvalid(e: React.FormEvent<HTMLFormElement>) {
    const el = e.target as Field;
    // The project brief manages its own message for whitespace-only input.
    if (th && !(el instanceof HTMLTextAreaElement)) el.setCustomValidity("");
  }
  function prepare(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setReview(new FormData(e.currentTarget));
  }
  return (
    <section id="contact" className="frame section quote">
      <div>
        <p className="kicker">{t("Contact", "ติดต่อเรา")}</p>
        <h1>{t("Request a project quote", "ขอใบเสนอราคา")}</h1>
        <p className="lead">
          {t(
            "Tell us what you need, where it will run and your target date. Review the brief before sending it from your email app.",
            "ระบุความต้องการ สถานที่ และวันที่ต้องการใช้งาน ตรวจรายละเอียดก่อนกดส่งในแอปอีเมลของคุณ",
          )}
        </p>
        <a className="text-link" href={`mailto:${BRAND.email}`}>
          {BRAND.email}
        </a>
        <p>{t("Bangkok, Thailand", "กรุงเทพมหานคร ประเทศไทย")}</p>
        <ol
          className="quote-next"
          aria-label={t("What happens next", "ขั้นตอนหลังส่งคำขอ")}
        >
          {[
            [
              "We read your brief",
              "เราอ่านรายละเอียดของคุณ",
              "An engineer reviews the sites, systems and target date you describe.",
              "วิศวกรตรวจสถานที่ ระบบ และวันที่ต้องการใช้งานที่คุณระบุ",
            ],
            [
              "A short scoping call",
              "คุยกำหนดขอบเขตสั้น ๆ",
              "We confirm scope, access and constraints, and ask what is missing.",
              "ยืนยันขอบเขต การเข้าพื้นที่ และข้อจำกัด พร้อมถามข้อมูลที่ขาด",
            ],
            [
              "A written proposal",
              "ข้อเสนอเป็นลายลักษณ์อักษร",
              "Design outline, deliverables, schedule and a price range for review.",
              "แนวทางออกแบบ สิ่งที่ส่งมอบ กำหนดการ และช่วงราคาให้พิจารณา",
            ],
          ].map(([en, thTitle, enText, thText]) => (
            <li key={en}>
              <strong>{t(en, thTitle)}</strong>
              <span>{t(enText, thText)}</span>
            </li>
          ))}
        </ol>
      </div>
      <form
        onSubmit={prepare}
        onChange={() => setReview(null)}
        onInvalidCapture={localiseInvalid}
        onInput={clearInvalid}
      >
        {(["name", "company", "email"] as const).map((key, i) => (
          <label key={key}>
            {
              [
                t("Full name", "ชื่อและนามสกุล"),
                t("Organization", "องค์กร"),
                t("Work email", "อีเมลติดต่อ"),
              ][i]
            }
            <input
              name={key}
              autoComplete={key === "company" ? "organization" : key}
              type={key === "email" ? "email" : "text"}
              required
              pattern={i !== 2 ? ".*\\S.*" : undefined}
              maxLength={120}
            />
          </label>
        ))}
        <label>
          {t("Primary service", "บริการหลัก")}
          <select
            name="service"
            defaultValue={supplied?.id ?? (engagement ? "consultation" : "")}
            required
          >
            <option value="" disabled>
              {t("Select a service", "เลือกบริการ")}
            </option>
            {services.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name}
              </option>
            ))}
            <option value="consultation">{consultation}</option>
          </select>
        </label>
        <label>
          {t("Project scope", "ขอบเขตงาน")}
          <select name="scope" defaultValue={engagement?.id ?? ""}>
            <option value="">{scopePrompt}</option>
            {engagements.map((item) => (
              <option key={item.id} value={item.id}>
                {item.name[th ? 1 : 0]}
              </option>
            ))}
          </select>
        </label>
        <label>
          {t("Project brief", "รายละเอียดโครงการ")}
          <textarea
            name="notes"
            placeholder={t(
              "Site locations, existing systems, project goals and target date",
              "สถานที่ ระบบที่ใช้อยู่ เป้าหมาย และวันที่ต้องการใช้งาน",
            )}
            value={notes}
            onChange={(e) => setEditedNotes(e.target.value)}
            rows={5}
            maxLength={1500}
            onInput={(e) =>
              e.currentTarget.setCustomValidity(
                e.currentTarget.value.trim()
                  ? ""
                  : t("Describe your project", "กรุณาระบุรายละเอียดโครงการ"),
              )
            }
            required
          />
        </label>
        {!brief ? (
          <>
            <p className="form-privacy">
              {t(
                "Nothing is sent from this page. Your details stay in your browser until you open the email draft. ",
                "หน้านี้ไม่ส่งข้อมูลใด ๆ รายละเอียดอยู่ในเบราว์เซอร์ของคุณจนกว่าจะเปิดร่างอีเมล ",
              )}
              <Link href={url("privacy")}>
                {t("Privacy policy", "นโยบายความเป็นส่วนตัว")}
              </Link>
            </p>
            <button className="cta" type="submit">
              {t("Review request", "ตรวจสอบคำขอ")}
            </button>
          </>
        ) : (
          <div
            role="status"
            ref={(el) => {
              // Bring the review into view on phones, where it opens below the fold.
              el?.scrollIntoView({
                block: "nearest",
                behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
                  ? "auto"
                  : "smooth",
              });
            }}
          >
            <h3>{subject}</h3>
            <p className="whitespace-pre-wrap break-words my-4">{brief}</p>
            <div className="button-row">
              <a
                className="cta"
                href={`mailto:${BRAND.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(brief)}`}
              >
                {t("Open email draft", "เปิดร่างอีเมล")}
                <ArrowUpRight />
              </a>
              <a
                className="text-link"
                download="monolith-request.txt"
                href={
                  "data:text/plain;charset=utf-8," +
                  encodeURIComponent(subject + "\r\n" + brief)
                }
              >
                <Download size={16} />
                {t("Save brief", "ดาวน์โหลด")}
              </a>
            </div>
            <p className="mt-3">
              {t(
                "Nothing has been sent. Send the draft in your email app or attach the saved file to an email.",
                "ยังไม่ได้ส่งข้อมูล กรุณากดส่งในแอปอีเมล หรือแนบไฟล์สรุปที่ดาวน์โหลดไว้",
              )}
            </p>
          </div>
        )}
      </form>
    </section>
  );
}
