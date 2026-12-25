"use client";
import { createContext, useContext } from "react";
import { routeUrl } from "@/data/catalog";
export const Language = createContext({ th: false });
export function useSite() {
  const { th } = useContext(Language);
  return {
    th,
    t: (en: string, thai: string) => (th ? thai : en),
    url: (path = "") => routeUrl(th, path),
  };
}
