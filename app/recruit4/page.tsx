import type { Metadata } from "next";
import { WireframeWithHero } from "@/components/home/WireframeWithHero";
import base from "../service-proposals.module.css";
import typography from "../service4/service4.module.css";
import styles from "./recruit4.module.css";
import { css, html } from "./content";

export const metadata: Metadata = {
  title: "採用情報｜アルファコミュニケーションズ株式会社",
  robots: { index: false, follow: false },
};

export default function Recruit4() {
  return (
    <>
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@500;700;900&family=Antonio:wght@700&display=swap"
        precedence="default"
      />
      <style>{css}</style>
      <div className={`${base.content} ${typography.page} ${styles.page}`}><WireframeWithHero html={html} lineColor="#0E5FA3" sidebar /></div>
    </>
  );
}
