import { serviceButtonHtml } from "@/components/ServiceButton";
import { productIcon } from "./products/icons";

export const aiProducts = [
  {
    slug: "seqmo", name: "seQmo.", category: "システム監視・セキュリティAI", logo: "/products/ai/seqmo.png",
    catchphrase: "セキュリティにAIという視点を",
    description: "古い業務システムの作り直しから、保守・セキュリティ監視までまとめてサポート。日々の業務を安心して任せられるシステムに整えます",
    concern: "長年使っている業務システムの情報漏えいリスクや安全性が分からず、このまま使い続けていいのか不安がある",
  },
  {
    slug: "selmo", name: "selmo.", category: "営業AI", logo: "/products/ai/selmo.png",
    catchphrase: "営業教育を、仕組みにする",
    description: "商談分析からロープレ・ナレッジ管理まで、AIで営業教育を仕組み化します",
    concern: "営業の振り返りや教育が、上司・担当者の経験に依存している",
  },
  {
    slug: "upmo", name: "upmo", category: "社内AI", logo: "/products/ai/upmo.png",
    catchphrase: "社内の「あれどこ？」に、AIが即答",
    description: "PDFやマニュアルなど、散らばった社内情報をAIが理解。必要な答えをチャットですぐに引き出せます",
    concern: "社内資料が散らばり、必要な情報を探す時間や質問対応が増えている",
  },
  {
    slug: "signal", name: "Signal.", category: "SNS運用AI", logo: "/products/ai/signal.svg",
    catchphrase: "SNSの次の一手を、AIが提案",
    description: "投稿アイデアと分析・改善提案をAIが支援し、何を発信すればよいか分からない状態を解消します",
    concern: "SNSで何を投稿し、どこを改善すべきか判断できない",
  },
  {
    slug: "system-development", name: "システム開発", category: "業務システムの設計・開発", logo: "",
    catchphrase: "日々の業務に、ぴったりの仕組みを",
    description: "業務の流れやお困りごとを整理し、自社に合ったシステムを設計・開発。手作業や情報の分散を減らし、使いやすい業務環境づくりをお手伝いします",
    concern: "Excelや紙での管理が増え、二重入力や転記に手間がかかる。既存のツールでは自社の業務に合わない",
  },
];
const escape = (value: string) => value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
export function aiProductsHtml() {
  return `<div class="service4DetailGrid service4AiGrid">${aiProducts.map((item, index) => `<article class="service4AiProduct"><div class="service4AiBrand" aria-hidden="true">${item.logo ? `<img class="service4AiLogo service4AiLogo${index + 1}" src="${item.logo}" alt="" width="160" height="160" loading="lazy" decoding="async" />` : productIcon("system-development", "service4AiDevelopmentIcon")}</div><div class="service4AiMeta"><span>AIプロダクト</span><span>${escape(item.category)}</span></div><h3>${escape(item.name)}</h3><p class="service4AiCatch">${escape(item.catchphrase)}</p><p class="service4AiDescription">${escape(item.description)}</p><div class="service4AiAction">${serviceButtonHtml({href: `/service4/products/${item.slug}`, label: "詳しく見る", icon: item.logo ? `<img src="${item.logo}" alt="" width="24" height="24" />` : productIcon("system-development", "")})}</div></article>`).join("")}</div>`;
}
