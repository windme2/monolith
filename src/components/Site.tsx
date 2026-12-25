"use client";
import { Suspense, useLayoutEffect, useRef, useEffect } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Language, useSite } from "./Language";
import { catalog, routes, routeUrl } from "@/data/catalog";
import { BRAND } from "@/config/brand";
import { Navbar, Logo } from "./Navbar";
import { Hero, SystemOverview } from "./Hero";
import { Engagement } from "./Engagement";
import { Ecosystem } from "./Ecosystem";
import { Room } from "./Room";
import { Capabilities } from "./Capabilities";
import { Finder } from "./Finder";
import { Deployments } from "./Deployments";
import { Methodology } from "./Methodology";
import { Architecture } from "./Architecture";
import { ContactFooter } from "./ContactFooter";
import { Privacy } from "./Privacy";
import { SafetyLine } from "./SafetyLine";
import { ProjectScale } from "./ProjectScale";
import {
  AboutInsights,
  Glossary,
  IndustryInsights,
  PlanningChecklists,
  ProjectFaq,
  SectorPriorities,
  ServiceInsights,
} from "./Insights";
import { IndustriesDirectory } from "./Industries";

export function Site({ path }: { path: string }) {
  const main = useRef<HTMLElement>(null);
  useEffect(() => {
    // Enhance visible content once, without hiding server-rendered content.
    if (
      !window.IntersectionObserver ||
      matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.setAttribute("data-presented", "");
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -6% 0px" },
    );
    main.current
      ?.querySelectorAll(
        ".stack,.ecosystem,#deployments,.finder-layout,.process,.osi-layout,.catalog,.resources,.product,.quote",
      )
      .forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [path]);
  const th = usePathname() === routeUrl(true, path);
  useLayoutEffect(() => {
    document.documentElement.lang = th ? "th" : "en";
    document.title = !path
      ? BRAND.wordmark + " | " + BRAND.tagline
      : routes[path][th ? 1 : 0] + " | " + BRAND.wordmark;
    const canonical = document.querySelector<HTMLLinkElement>(
      'link[rel="canonical"]',
    );
    if (canonical)
      canonical.href = new URL(
        routeUrl(th, path),
        BRAND.url ?? location.origin,
      ).href;
  }, [path, th]);
  return (
    <Language.Provider value={{ th }}>
      <div lang={th ? "th" : "en"} className="site">
        <SafetyLine />
        <Navbar path={path} />
        <main ref={main} id="main" className={path ? "inside" : ""}>
          {path && !path.startsWith("solutions/") && path !== "contact" && (
            <h1 className="sr-only">{routes[path][th ? 1 : 0]}</h1>
          )}
          <Content path={path} />
        </main>
        <Footer path={path} />
      </div>
    </Language.Provider>
  );
}
function Content({ path }: { path: string }) {
  const { url, th, t } = useSite();
  const service = catalog(th).find((s) => path === "solutions/" + s.id);
  if (service)
    return (
      <>
        <section className="section frame product about-intro">
          <header>
            <Link href={url("solutions")} className="kicker">
              {t("All solutions", "บริการทั้งหมด")}
            </Link>
            <h1>{service.name}</h1>
          </header>
          <Image
            src={"/images/" + service.image + ".webp"}
            width={950}
            height={650}
            quality={90}
            sizes="(max-width:900px) 94vw, 48vw"
            alt=""
          />
          <div>
            <p className="lead">{service.summary}</p>
            <Link
              className="cta mt-6"
              href={url("contact") + "?service=" + service.id}
            >
              {t("Request a quote", "ขอใบเสนอราคา")}
            </Link>
          </div>
          <div>
            <h2 className="sub-title">{t("What we deliver", "สิ่งที่ส่งมอบ")}</h2>
            <ul>
              {service.deliverables.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="sub-title">
              {t("Project timeline", "ระยะเวลาโครงการ")}
            </h2>
            <p>{service.timeline}</p>
            <h3 className="label-title">{t("Technology", "เทคโนโลยี")}</h3>
            <p>{service.tags}</p>
            <Link className="text-link" href={url("case-studies")}>
              {t("Explore scenarios", "ดูกรณีศึกษา")}
              <ArrowRight size={16} />
            </Link>
          </div>
        </section>
        <ServiceInsights id={service.id} />
      </>
    );
  switch (path) {
    case "":
      return (
        <>
          <Hero />
          <ProjectScale />
          <SystemOverview />
          <Ecosystem />
          <Engagement />
          <div className="wash">
            <Deployments />
          </div>
          <Room />
          <div className="wash">
            <Finder />
          </div>
          <Methodology />
          <ProjectFaq preview />
        </>
      );
    case "finder":
      return <Finder />;
    case "solutions":
      return (
        <>
          <Capabilities />
          <Engagement />
          <div className="wash">
            <Finder />
          </div>
        </>
      );
    case "data-center-tour":
      return <Room />;
    case "industries":
      return (
        <>
          <IndustriesDirectory />
          <IndustryInsights />
        </>
      );
    case "case-studies":
      return <Deployments />;
    case "knowledge/osi":
      return <Architecture />;
    case "knowledge/checklists":
      return <PlanningChecklists />;
    case "knowledge/glossary":
      return <Glossary />;
    case "knowledge/faq":
      return <ProjectFaq />;
    case "privacy":
      return <Privacy />;
    case "knowledge/priorities":
      return <SectorPriorities />;
    case "contact":
      return (
        <Suspense
          fallback={
            <section className="frame section quote">
              <h1>{t("Request a project quote", "ขอใบเสนอราคา")}</h1>
            </section>
          }
        >
          <ContactFooter />
        </Suspense>
      );
    case "about":
      return (
        <>
          <section className="section frame product about-intro">
            <header>
              <p className="kicker">{t("About", "เกี่ยวกับเรา")}</p>
              <h2>
                {t(
                  "Engineers who plan, build and run your systems",
                  "ทีมวิศวกรที่ออกแบบ ติดตั้ง และดูแลระบบของคุณ",
                )}
              </h2>
            </header>
            <Image
              src="/images/network-installation.webp"
              alt=""
              width={900}
              height={600}
              quality={90}
              sizes="(max-width:900px) 94vw, 48vw"
            />
            <div>
              <p className="lead">
                {t(
                  "Monolith Systems brings facilities, networks, cloud and operations teams together on one project. Our work starts with a site survey and ends with a tested handover and a clear escalation plan.",
                  "Monolith Systems ทำงานร่วมกับทีมอาคาร เครือข่าย คลาวด์ และฝ่ายปฏิบัติการ ตั้งแต่สำรวจหน้างานจนถึงทดสอบ ส่งมอบ และกำหนดผู้รับผิดชอบเมื่อเกิดเหตุ",
                )}
              </p>
              <Link href={url("contact")} className="text-link">
                {t("Talk to an engineer", "คุยกับวิศวกร")}
                <ArrowRight size={16} />
              </Link>
            </div>
          </section>
          <Methodology />
          <AboutInsights />
        </>
      );
    case "partners":
      return (
        <>
          <section className="frame section intro-section">
            <p className="kicker">{t("Technology ecosystem", "เทคโนโลยี")}</p>
            <h2>{t("Technologies we integrate", "เทคโนโลยีที่เราเชื่อมต่อ")}</h2>
            <p className="lead">
              {t(
                "This demo groups technologies by their role in a project. Platform selection depends on existing equipment and support needs.",
                "เว็บไซต์สาธิตนี้แสดงหมวดเทคโนโลยีตามหน้าที่ในโครงการ การเลือกแพลตฟอร์มขึ้นอยู่กับอุปกรณ์เดิมและการดูแลที่ต้องการ",
              )}
            </p>
          </section>
          <Ecosystem />
          <Capabilities />
        </>
      );
    case "knowledge":
      return (
        <section className="frame section">
          <p className="kicker">{t("Knowledge center", "ศูนย์ความรู้")}</p>
          <h2>
            {t(
              "Understand your infrastructure before you plan it",
              "เข้าใจระบบโครงสร้างพื้นฐานก่อนวางแผน",
            )}
          </h2>
          <div className="industry-bento even-grid">
            {(
              [
                [
                  "knowledge/osi",
                  "fiber",
                  "Trace a branch network issue through all seven layers.",
                  "ไล่ตรวจปัญหาเครือข่ายสาขาครบทั้งเจ็ดชั้น",
                ],
                [
                  "data-center-tour",
                  "aisle",
                  "Operate the rack and simulate three incidents.",
                  "เปิดตู้ rack และจำลองเหตุขัดข้องสามรูปแบบ",
                ],
                [
                  "finder",
                  "cable-tray",
                  "Pick a priority and see the design and services it needs.",
                  "เลือกโจทย์แล้วดูแนวทางออกแบบและบริการที่ต้องใช้",
                ],
                [
                  "partners",
                  "facility",
                  "The technology areas we design with and where they connect.",
                  "กลุ่มเทคโนโลยีที่เราใช้ออกแบบและจุดเชื่อมต่อ",
                ],
                [
                  "knowledge/checklists",
                  "survey-equipment",
                  "Practical lists to adapt before a survey or change window.",
                  "รายการใช้งานจริงที่ปรับใช้ก่อนสำรวจหรือก่อนเปลี่ยนระบบ",
                ],
                [
                  "knowledge/glossary",
                  "hero-corridor",
                  "Plain-language terms you will hear in a project.",
                  "คำศัพท์ที่จะได้ยินในโครงการ อธิบายด้วยภาษาง่าย ๆ",
                ],
                [
                  "knowledge/faq",
                  "project-design",
                  "Answers to what clients usually ask before starting.",
                  "คำตอบสำหรับเรื่องที่ลูกค้ามักถามก่อนเริ่มโครงการ",
                ],
                [
                  "knowledge/priorities",
                  "factory",
                  "How priorities and standards change from sector to sector.",
                  "ลำดับความสำคัญและมาตรฐานที่ต่างกันในแต่ละอุตสาหกรรม",
                ],
              ] as const
            ).map(([p, image, en, thText]) => (
              <Link key={p} id={p.split("/")[1]} href={url(p)}>
                <Image
                  fill
                  alt=""
                  quality={90}
                  src={"/images/" + image + ".webp"}
                  sizes="(max-width:560px) 94vw, (max-width:960px) 48vw, 24vw"
                />
                <ArrowUpRight aria-hidden />
                <h3>{routes[p][th ? 1 : 0]}</h3>
                <div className="bento-desc">
                  <div>
                    <p>{t(en, thText)}</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      );
  }
}
function Footer({ path }: { path: string }) {
  const { url, t, th } = useSite();
  return (
    <footer className="site-footer">
      {path !== "contact" && (
        <div className="closing-band">
          <div className="closing frame">
            <div>
              <h2>{t("Plan your next project", "เริ่มวางแผนโครงการของคุณ")}</h2>
              <p>
                {t(
                  "Outline your goals, sites and timeline to prepare a quote request.",
                  "ระบุเป้าหมาย จำนวนสถานที่ และช่วงเวลาที่ต้องการ เพื่อเตรียมคำขอใบเสนอราคา",
                )}
              </p>
            </div>
            <Link href={url("contact")} className="cta">
              {t("Request a quote", "ขอใบเสนอราคา")}
            </Link>
          </div>
        </div>
      )}
      <div className="frame">
        <div className="foot-nav">
          <div>
            <Logo />
            <p className="foot-desc">
              {t(
                "Enterprise data center, networking, cloud and security systems integrator, from site survey to 24/7 operation.",
                "ผู้เชี่ยวชาญด้านออกแบบ ติดตั้ง และดูแลระบบศูนย์ข้อมูล เครือข่าย คลาวด์ และความปลอดภัยสำหรับองค์กรครบวงจร",
              )}
            </p>
            <a href={"mailto:" + BRAND.email}>{BRAND.email}</a>
            <p>{t("Bangkok, Thailand", "กรุงเทพมหานคร ประเทศไทย")}</p>
          </div>
          {[
            [
              t("Explore", "สำรวจ"),
              ["solutions", "finder", "data-center-tour"],
            ],
            [t("Work", "ผลงาน"), ["industries", "case-studies", "partners"]],
            [
              t("Company", "บริษัท"),
              ["knowledge", "knowledge/osi", "about", "contact", "privacy"],
            ],
          ].map(([heading, group]) => (
            <div key={heading as string}>
              <p className="foot-heading">{heading as string}</p>
              {(group as string[]).map((p) => (
                <Link key={p} href={url(p)}>
                  {routes[p][th ? 1 : 0]}
                </Link>
              ))}
            </div>
          ))}
        </div>
        <small>© {BRAND.copyrightYear} Monolith by windyoncloud</small>
      </div>
    </footer>
  );
}
