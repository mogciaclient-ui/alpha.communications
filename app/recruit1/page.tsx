import type { Metadata } from "next";
import { css, html } from "./content";

export const metadata: Metadata = {
  title: "採用ページ 案1 軌道でつなぐ（ワイヤーフレーム）",
  robots: { index: false, follow: false },
};

export default function Recruit1() {
  return (
    <>
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@500;700;900&display=swap"
        precedence="default"
      />
      <style>{css}</style>
      <div style={{ width: 1280, margin: "0 auto", color: "#222222" }} dangerouslySetInnerHTML={{ __html: html }} />
    </>
  );
}
