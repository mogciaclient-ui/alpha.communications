import type { Metadata } from "next";
import { WireframeWithHero } from "@/components/home/WireframeWithHero";
import { css, html } from "./content";

export const metadata: Metadata = {
  title: "トップページ 案4 イラスト軸・サイドバー（ワイヤーフレーム）",
  robots: { index: false, follow: false },
};

export default function Top4() {
  return (
    <>
      <link key="instagram-preconnect" rel="preconnect" href="https://www.instagram.com" />
      <link key="instagram-dns-prefetch" rel="dns-prefetch" href="https://www.instagram.com" />
      <link
        key="top4-fonts"
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@500;700;900&family=Antonio:wght@700&display=swap"
        precedence="default"
      />
      <style>{css}</style>
      <WireframeWithHero html={html} lineColor="#0E5FA3" sidebar />
    </>
  );
}
