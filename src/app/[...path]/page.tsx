import { notFound } from "next/navigation";
import { BRAND } from "@/config/brand";
import { routes, routeUrl } from "@/data/catalog";
import { Site } from "@/components/Site";
import type { Metadata } from "next";

type Props = { params: Promise<{ path: string[] }> };
export function generateStaticParams() {
  return Object.keys(routes)
    .flatMap((page) => [false, true].map((th) => routeUrl(th, page)))
    .filter((p) => p !== "/")
    .map((p) => ({ path: p.slice(1).split("/") }));
}
async function resolve({ params }: Props) {
  const { path: segments } = await params;
  const th = segments[0] === "th";
  const path = segments.slice(th ? 1 : 0).join("/");
  if (!Object.hasOwn(routes, path)) notFound();
  return { path, th };
}
export async function generateMetadata(props: Props): Promise<Metadata> {
  const { path, th } = await resolve(props);
  const title = routes[path][th ? 1 : 0];
  const canonical = routeUrl(th, path);
  return {
    title: path ? title : { absolute: `${BRAND.wordmark} | ${BRAND.tagline}` },
    description: th
      ? "ออกแบบ ติดตั้ง และดูแลศูนย์ข้อมูล เครือข่าย คลาวด์ และความปลอดภัยสำหรับองค์กร"
      : undefined,
    alternates: {
      canonical,
      languages: { en: routeUrl(false, path), th: routeUrl(true, path) },
    },
    openGraph: {
      title,
      url: canonical,
      locale: th ? "th_TH" : "en_US",
      images: ["/opengraph-image"],
    },
  };
}
export default async function Page(props: Props) {
  const { path } = await resolve(props);
  return <Site path={path} />;
}
