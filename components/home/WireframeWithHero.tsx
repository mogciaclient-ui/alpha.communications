"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { createPortal } from "react-dom";
import { Top4Navigation } from "./Top4Navigation";
import { HomeLogoHero } from "./HomeLogoHero";
import sidebarStyles from "./Top4Sidebar.module.css";
import homeStyles from "@/app/home.module.css";

/** 既存の案ごとのHTML構造を保ち、FVだけ共通のReactコンポーネントにする。 */
export function WireframeWithHero({ html, lineColor, sidebar = false }: { html: string; lineColor: string; sidebar?: boolean }) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const [mount, setMount] = useState<HTMLElement | null>(null);
  const [navigationMount, setNavigationMount] = useState<HTMLElement | null>(null);
  // HTML更新時は、差し替わったFV・ナビのマウント先を取り直す。
  const attach = useCallback((node: HTMLDivElement | null) => {
    rootRef.current = node;
    setMount(node?.querySelector<HTMLElement>("[data-main-hero]") ?? null);
    setNavigationMount(node?.querySelector<HTMLElement>("[data-top4-navigation]") ?? null);
  }, [html]);


  useEffect(() => {
    const section = rootRef.current?.querySelector<HTMLElement>("#strength.top4Strength");
    if (!section || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    section.classList.add("top4PopReady");
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      section.classList.add("top4PopVisible");
      observer.disconnect();
    }, { threshold: 0.12 });
    observer.observe(section);
    return () => {
      observer.disconnect();
      section.classList.remove("top4PopReady", "top4PopVisible");
    };
  }, [html]);


  useEffect(() => {
    const section = rootRef.current?.querySelector<HTMLElement>(".top4AboutNumbers");
    if (!section || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const numbers = Array.from(section.querySelectorAll<HTMLElement>("strong"));
    const values = numbers.map(node => ({ node, text: node.textContent ?? "", value: Number((node.textContent ?? "").replaceAll(",", "")) }));
    let frame = 0;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const start = performance.now();
      const tick = (now: number) => {
        const progress = Math.min((now - start) / 1200, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        values.forEach(({ node, text, value }) => {
          const current = Math.round(value * eased);
          node.textContent = progress === 1 ? text : text.includes(",") ? current.toLocaleString("en-US") : String(current);
        });
        if (progress < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    }, { threshold: 0.35 });
    observer.observe(section);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      values.forEach(({ node, text }) => { node.textContent = text; });
    };
  }, [html]);


  return <>
    <div ref={attach} className={sidebar ? sidebarStyles.shell : undefined} style={sidebar ? undefined : { width: "100%", color: "#222222" }} dangerouslySetInnerHTML={{ __html: html }} />
    {navigationMount && createPortal(<Top4Navigation/>, navigationMount)}
    {mount && createPortal(
      <div className={homeStyles.page} style={{ fontSize: 16, lineHeight: "normal", ...(sidebar ? {color: "#222222", "--blue": lineColor} : {}) } as CSSProperties}>
        <HomeLogoHero variant="2-1" loop={false} lineColor={lineColor} regionalCopy={sidebar} />
      </div>, mount,
    )}
  </>;
}
