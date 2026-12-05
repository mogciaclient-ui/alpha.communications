import type { Metadata } from "next";
import { WireframeWithHero } from "@/components/home/WireframeWithHero";
import styles from "../service-proposals.module.css";
import typography from "./service4.module.css";
import { css, html } from "./content";

export const metadata: Metadata = {
  title: "サービスページ 案4 イラスト軸・サイドバー（ワイヤーフレーム）",
  robots: { index: false, follow: false },
};

export default function Service4() {
  return (
    <>
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@500;700;900&family=Antonio:wght@700&display=swap"
        precedence="default"
      />
      <style>{css}</style>
      <div className={`${styles.content} ${typography.page}`}><WireframeWithHero html={html} lineColor="#0E5FA3" sidebar /></div>
    </>
  );
}
