import { serviceButtonHtml } from "@/components/ServiceButton";
import type { Metadata } from "next";
import { WireframeWithHero } from "@/components/home/WireframeWithHero";
import { css, html as serviceHtml } from "../service4/content";
import base from "../service-proposals.module.css";
import typography from "../service4/service4.module.css";
import { productIcon } from "../service4/products/icons";
import { risks, networkItems, defenseRoles, products, faqs } from "./data";
import styles from "./security.module.css";

export const metadata: Metadata = { title: "オフィスセキュリティ対策｜アルファコミュニケーションズ株式会社", description: "ネットワークからオフィスの空間まで、情報と仕事環境を守るセキュリティ対策をご紹介します" };
const e = (text: string) => text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replace(/。$/u, "");
const heading = (label: string, title: string, description = "") => `<header class="securityHeading"><p class="service4SectionLabel">${label}</p><h2>${title}</h2>${description ? `<p>${description}</p>` : ""}</header>`;
const roles = (items: string[][]) => `<div class="securityRoles">${items.map(([title, text], index) => `<article><small>${String(index + 1).padStart(2, "0")}</small><div><h3>${e(title)}</h3><p>${e(text)}</p></div></article>`).join("")}</div>`;

export default function OfficeSecurity4() {
  const body = `<section class="securityHero" id="top"><nav aria-label="パンくずリスト"><a href="/top4">ホーム</a><span>/</span><a href="/service4">サービス</a><span>/</span><span>オフィスセキュリティ対策</span></nav><div class="securityHeroGrid"><div><p class="service4SectionLabel">OFFICE SECURITY</p><h1>情報と空間を、<span>まとめて守る</span></h1><p>オフィスセキュリティ対策</p><p>ネットワークへの脅威からオフィスの防犯まで<br>一社一社の環境に合わせて、必要な対策を組み合わせます</p></div><div class="securityHeroIcon" aria-hidden="true">${productIcon("office-security", "securityIcon")}</div></div></section>
  <section>${heading("SECURITY RISKS", "オフィスを取り巻く<span>セキュリティリスク</span>", "情報漏えいやウイルス感染、不正アクセスなど、企業を狙う脅威は日々変化しています")}<div class="securityRiskGrid">${risks.map(([title,text],index)=>`<article><small>${String(index+1).padStart(2,"0")}</small><h3>${e(title)}</h3><p>${e(text)}</p></article>`).join("")}</div></section>
  <section>${heading("NETWORK STRUCTURE", "オフィス全体を守る<span>ネットワーク構成</span>", "複数の機器を適切に組み合わせ、安全で快適なネットワーク環境をつくります")}<div class="securityDiagramLayout"><a class="securityDiagram" href="/alphaservice1.png" target="_blank" rel="noopener" aria-label="ネットワーク構成図を拡大（新しいタブで開く）"><img src="/alphaservice1.png" alt="複合機・サーバー・PC・カメラなどのオフィスネットワーク構成" width="1672" height="941" loading="lazy" /></a>${roles(networkItems)}</div></section>
  <section>${heading("MULTI-LAYERED DEFENSE", "多層防御で、<span>仕事の安心を支える</span>", "ネットワークの入口から社内ネットワーク、Wi-Fi、PCまで、各ポイントで対策を重ねます")}<div class="securityDiagramLayout securityDefense"><a class="securityDiagram" href="/alphaservice2.png" target="_blank" rel="noopener" aria-label="多層防御の図を拡大（新しいタブで開く）"><img src="/alphaservice2.png" alt="UTM・IPS・セキュリティスイッチなどによる多層防御" width="1024" height="1536" loading="lazy" /></a>${roles(defenseRoles)}</div></section>
  <section>${heading("SECURITY SOLUTIONS", "オフィスを守る<span>6つの対策</span>")}<div class="securitySolutionGrid">${products.map(([title,text],index)=>`<article><div class="securitySolutionIcon" aria-hidden="true">${productIcon(index===4?"alpha-hikari":index===5?"alpha-web":"security","securityIcon")}</div><small>${String(index+1).padStart(2,"0")}</small><h3>${e(title)}</h3><p>${e(text)}</p></article>`).join("")}</div><div class="securityAction">${serviceButtonHtml({href: "/service4/products/security", label: "商品詳細を見る", icon: productIcon("security", "")})}</div></section>
  <section>${heading("FAQ", "よくある<span>ご質問</span>")}<div class="securityFaq">${faqs.map(([q,a])=>`<details><summary>${e(q)}</summary><p>${e(a)}</p></details>`).join("")}</div><div class="securityAction">${serviceButtonHtml({href: "/service4#infra", label: "サービス一覧に戻る", icon: productIcon("service-tiles", ""), back: true})}</div></section>`;
  const html = serviceHtml.slice(0, serviceHtml.indexOf('<section id="top"')) + body + serviceHtml.slice(serviceHtml.indexOf('<section id="contact"'));
  return <><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@500;700;900&family=Antonio:wght@700&display=swap" precedence="default" /><style>{css}</style><div className={`${base.content} ${typography.page} ${styles.page}`}><WireframeWithHero html={html} lineColor="#0E5FA3" sidebar /></div></>;
}
