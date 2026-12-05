import { serviceButtonHtml } from "@/components/ServiceButton";
import { productImages } from "../images";
import { productIcon } from "../icons";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { WireframeWithHero } from "@/components/home/WireframeWithHero";
import { css, html as serviceHtml } from "../../content";
import base from "../../../service-proposals.module.css";
import typography from "../../service4.module.css";
import styles from "../products.module.css";
import { products } from "../data";

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() { return products.map(({ slug }) => ({ slug })); }
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = products.find(item => item.slug === slug);
  return { title: product ? `${product.title}｜アルファコミュニケーションズ株式会社` : "商品が見つかりません", description: product?.description };
}
const escapeHtml = (value: string) => value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = products.find(item => item.slug === slug);
  if (!product) notFound();
  const e = escapeHtml;
  const heroVisual = product.logo ? `<img class="productHeroLogo" src="${product.logo}" alt="" width="240" height="240" />` : productIcon(slug, "productHeroIcon");
  const body = `<section class="productHero" id="top"><nav aria-label="パンくずリスト"><a href="/top4">ホーム</a><span>/</span><a href="/service4">サービス</a><span>/</span><span>${e(product.title)}</span></nav><div class="productHeroGrid"><div class="productHeroCopy"><p class="service4SectionLabel">${product.label}</p><h1>${e(product.title)}</h1><p class="productLead">${e(product.lead)}</p><p>${e(product.description)}</p></div><div class="productHeroArt" aria-hidden="true">${heroVisual}</div></div></section>
  <section class="productFeatures"><p class="service4SectionLabel">FEATURES</p><h2>サービスのご紹介</h2><div class="productFeatureGrid">${product.sections.map((section, index) => {
    const image = productImages[slug]?.[index];
    const visual = image ? `<a class="productFeatureArt productActualArt" href="${image.src}" target="_blank" rel="noopener" aria-label="${e(section.title)}の画像を拡大（新しいタブで開く）"><img src="${image.src}" width="${image.width}" height="${image.height}" alt="${e(section.title)}" loading="lazy" decoding="async" /></a>` : "";
    return `<article${image ? "" : ' class="productFeatureTextOnly"'}>${visual}<div class="productFeatureCopy"><small>${String(index + 1).padStart(2, "0")}</small><h3>${e(section.title)}</h3><p>${e(section.text)}</p>${section.points ? `<ul>${section.points.map(point => `<li>${e(point)}</li>`).join("")}</ul>` : ""}</div></article>`; }).join("")}</div></section>
  <section class="productRelated"><header class="productRelatedHeading"><div class="productRelatedMark" aria-hidden="true">${productIcon("service-tiles", "productRelatedMarkIcon")}</div><div><p class="service4SectionLabel">OTHER SERVICES</p><h2>ほかの<span>商品・サービス</span></h2></div></header><nav aria-label="商品ナビゲーション">${products.filter(item => item.slug !== slug && item.category !== "ai").map(item => serviceButtonHtml({ href: `/service4/products/${item.slug}`, label: item.title, icon: productIcon(item.slug, "") })).join("")}${serviceButtonHtml({ href: "/service4#ai", label: "AIプロダクト", icon: productIcon("ai-automation", "") })}</nav><div class="productBackWrap">${serviceButtonHtml({href: `/service4#${product.category}`, label: "サービス一覧に戻る", icon: productIcon("service-tiles", ""), back: true})}</div></section>`;
  // 一覧と同じサイドバー・CTA・フッターを利用する。
  const start = serviceHtml.indexOf('<section id="top"');
  const ending = serviceHtml.indexOf('<section id="contact"');
  const html = serviceHtml.slice(0, start) + body + serviceHtml.slice(ending);
  return <><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@500;700;900&family=Antonio:wght@700&display=swap" precedence="default" /><style>{css}</style><div className={`${base.content} ${typography.page} ${styles.page}`}><WireframeWithHero html={html} lineColor="#0E5FA3" sidebar /></div></>;
}
