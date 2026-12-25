"use client";
import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Download, FileCheck2 } from "lucide-react";
import Image from "next/image";
import { scenarios, slugs } from "@/data/scenarios";
import { Industries } from "./Industries";
import { ScenarioBrief, type Scenario } from "./Intro";
import { useSite } from "./Language";

function Handover({ project: p }: { project: Scenario }) {
  const { t } = useSite();
  const heading = t("Handover documents", "เอกสารส่งมอบ");
  const brief = [
    "MONOLITH SYSTEMS",
    t("Illustrative project scope", "ตัวอย่างขอบเขตงาน"),
    p.title,
    p.challenge,
    ...(p.scale ? [p.scale] : []),
    t("Design target", "เป้าหมายการออกแบบ"),
    p.outcome,
    t("Proposed design", "แนวทางออกแบบ"),
    ...p.architecture.map((s) => "- " + s),
    t("Acceptance test", "เกณฑ์ทดสอบและตรวจรับ"),
    p.test,
    heading,
    ...p.documents.map((s) => "[ ] " + s),
    t("Technology", "เทคโนโลยี"),
    p.stack.join(", "),
  ].join("\r\n");
  return (
    <div className="handover">
      <h3>{heading}</h3>
      <ul key={p.id}>
        {p.documents.map((item) => (
          <li key={item}>
            <FileCheck2 size={18} aria-hidden />
            {item}
          </li>
        ))}
      </ul>
      <a
        download={"monolith-" + p.slug + ".txt"}
        href={
          "data:text/plain;charset=utf-8," +
          encodeURIComponent("\uFEFF" + brief)
        }
        className="text-link"
      >
        <Download size={17} />
        {t("Download sample scope", "ดาวน์โหลดตัวอย่างขอบเขตงาน")}
      </a>
    </div>
  );
}

type CasePhoto = { index: number; order: number; failed?: boolean };

function Cases({ initial }: { initial: number }) {
  const { t, th } = useSite();
  const projects = scenarios(th);
  const [photos, setPhotos] = useState<{
    requested: CasePhoto;
    visible: CasePhoto;
    previous: CasePhoto | null;
  }>(() => {
    const initialPhoto = { index: initial, order: 0 };
    return {
      requested: initialPhoto,
      visible: initialPhoto,
      previous: null,
    };
  });
  const project = projects[photos.requested.index];
  const visibleProject = projects[photos.visible.index];
  const pending = photos.requested.order !== photos.visible.order;

  function selectIndustry(index: number) {
    setPhotos((current) =>
      index === current.requested.index
        ? current
        : {
            ...current,
            requested: { index, order: current.requested.order + 1 },
          },
    );
  }

  function revealPhoto(photo: CasePhoto, failed = false) {
    setPhotos((current) =>
      photo.order === current.requested.order &&
      photo.order !== current.visible.order
        ? {
            ...current,
            previous: current.visible,
            visible: { ...photo, failed },
          }
        : current,
    );
  }

  return (
    <section
      id="deployments"
      className="section frame"
      aria-labelledby="cases-heading"
    >
      <p className="kicker">{t("Case studies", "กรณีศึกษา")}</p>
      <h2 id="cases-heading">
        {t("Integration projects by industry", "ตัวอย่างงานวางระบบตามอุตสาหกรรม")}
      </h2>
      <p className="note">
        {t(
          "Simulated projects for illustration. Figures are examples, not client results.",
          "โครงการจำลองเพื่ออธิบายแนวทาง ตัวเลขเป็นตัวอย่าง ไม่ใช่ผลงานของลูกค้าจริง",
        )}
      </p>
      <Industries selected={photos.requested.index} onSelect={selectIndustry} />
      <article id="scenario" className="scenario" aria-live="polite">
        <div className="case-art">
          <div className="scene">
            {[
              photos.previous,
              photos.visible,
              pending ? photos.requested : null,
            ].map(
              (photo) =>
                photo && (
                  <div
                    key={photo.order}
                    className="case-photo"
                    data-layer={
                      photo === photos.visible
                        ? "visible"
                        : photo === photos.previous
                          ? "previous"
                          : "pending"
                    }
                  >
                    {!photo.failed && (
                      <Image
                        src={`/images/${projects[photo.index].image}.webp`}
                        alt=""
                        fill
                        quality={90}
                        sizes="(min-width:900px) 44vw, 94vw"
                        className="object-cover"
                        loading={photo.order > 0 ? "eager" : "lazy"}
                        onLoad={() => revealPhoto(photo)}
                        onError={() => revealPhoto(photo, true)}
                      />
                    )}
                  </div>
                ),
            )}
            <div className="scene-caption">
              <span>{t("Design target", "เป้าหมายการออกแบบ")}</span>
              <strong>{visibleProject.outcome}</strong>
            </div>
          </div>
          <Handover project={project} />
        </div>
        <ScenarioBrief key={project.id} project={project} />
      </article>
    </section>
  );
}
function RoutedCases() {
  const query = useSearchParams();
  const id = slugs.indexOf(query.get("industry") ?? "manufacturing");
  return <Cases key={id} initial={id < 0 ? 1 : id} />;
}
export function Deployments() {
  return (
    <Suspense fallback={<Cases initial={1} />}>
      <RoutedCases />
    </Suspense>
  );
}
