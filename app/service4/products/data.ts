import { aiProducts } from "../ai-products";
export type Product = { slug: string; title: string; label: string; category: "infra" | "office" | "ai"; logo?: string; lead: string; description: string; sections: { title: string; text: string; points?: string[] }[] };

export const products: Product[] = [
  { slug: "business-phone", title: "ビジネスフォン", label: "BUSINESS PHONE", category: "infra", lead: "電話対応を、もっとスムーズに", description: "事業規模や働き方に合わせた電話システムで、オフィスのコミュニケーションを支えます", sections: [
    { title: "αZXⅡ typeS/M", text: "日々の電話業務を効率化するビジネスフォンシステムです", points: ["クラウドサービスとの連携による機能拡張", "音声AIを活用した通話内容のテキスト化", "着信への応答業務を効率化"] },
    { title: "αZX typeL", text: "中規模・大規模オフィスに対応する電話システムです", points: ["外線最大144ch・内線最大480台に対応", "スマートフォンと連携した電話環境", "音声メールや拠点間連携を活用"] },
    { title: "αZX Home", text: "SOHOや店舗併設住宅など、仕事と暮らしの両方で使える多機能な電話システムです", points: ["2人同時の通話や用途ごとの使い分け", "留守番電話・録音通知機能", "おまたせメッセージ機能"] },
  ] },
  { slug: "multifunction-printer", title: "複合機・FAX", label: "MULTIFUNCTION PRINTER", category: "infra", lead: "文書管理から、仕事を効率よく", description: "コピー・プリント・スキャン・FAXを組み合わせ、オフィスの文書業務を支えます", sections: [
    { title: "ビジネス複合機 OFISTARシリーズ", text: "クラウドサービスとの連携を通じて、社内外での情報活用や文書管理をサポートするビジネス複合機です", points: ["コピー・プリンター・スキャナー・FAXの機能を集約", "クラウドとつながる文書活用", "オフィスワークの効率化を支援"] },
    { title: "ビジネスFAX", text: "オフィスや店舗での利用に対応する感熱紙ファクスです", points: ["ビジネスに必要なセキュリティ機能", "日々の運用に合わせた経費の効率化"] },
  ] },
  { slug: "security", title: "ネットワーク・オフィスセキュリティ", label: "NETWORK SECURITY", category: "infra", lead: "情報とオフィスを、安心できる環境へ", description: "情報漏えい・データ消失・不正アクセスなどのリスクに、オフィスの環境に合った対策をご提案します", sections: [
    { title: "UTM・ネットワークの対策", text: "利用している回線や機器、業務の状況を確認し、情報資産を守るためのセキュリティ対策をお手伝いします" },
    { title: "サーバー・データの保護", text: "業務で扱う大切な情報を守るため、現在の利用環境に合わせた対策をご相談いただけます" },
    { title: "カメラなどのセキュリティ機器", text: "オフィスの安全を支える機器についても、設置環境やご要望に合わせてご相談を承ります" },
  ] },
  { slug: "alpha-hikari", title: "アルファ光", label: "ALPHA HIKARI", category: "office", lead: "回線の品質を保ち、通信費を見直す", description: "NTT西日本の光回線を利用した、アルファオリジナルの光回線サービスです", sections: [
    { title: "光回線をオリジナル料金で", text: "NTT西日本の「フレッツ光」の提供を受け、アルファコミュニケーションズがオリジナル料金で提供するサービスです" },
    { title: "現在のご利用状況からご提案", text: "現在お使いの回線や契約内容を確認し、通信費の見直しについてご案内します", points: ["安定した光回線の品質", "現在の回線・料金の確認", "利用環境に合わせた切り替えのご相談"] },
  ] },
  { slug: "alpha-denki", title: "アルファ電気", label: "ALPHA DENKI", category: "office", lead: "毎月の電気代を、見直してみませんか", description: "電気の安定した品質を保ちながら、オフィスの電気代の見直しをお手伝いします", sections: [
    { title: "料金と電力の使い方を見直す", text: "現在の契約・使用状況を確認し、オフィスに合った電力サービスをご案内します", points: ["料金の割引についてご案内", "解約手数料についてのご相談", "電力の使用状況の見える化"] },
    { title: "ご契約条件をご確認いただけます", text: "割引・解約手数料などの適用条件は、ご契約内容に合わせてご案内します" },
  ] },
  { slug: "alpha-web", title: "アルファWEB", label: "ALPHA WEB", category: "office", lead: "会社の魅力を伝える、ホームページを", description: "経営戦略に合ったホームページをご提案し、制作から管理までお手伝いします", sections: [
    { title: "24時間、会社の魅力を届ける", text: "ホームページを情報発信や営業活動の接点として活用できるよう、会社の目的に合わせた構成と内容をご提案します" },
    { title: "スマートフォンにも使いやすく", text: "スマートフォンからの閲覧も踏まえ、見る人に必要な情報が伝わるホームページづくりをお手伝いします" },
    { title: "制作から公開後の管理まで", text: "ホームページの提案・制作・管理をまとめてご相談いただけます" },
  ] },
  { slug: "led", title: "LED照明", label: "LED LIGHTING", category: "office", lead: "明るいオフィスと、省エネを", description: "LED照明の導入を通じて、電気代とCO₂排出量の削減に取り組みます", sections: [
    { title: "照明から、環境とコストを見直す", text: "オフィスの照明を見直し、省エネルギーと快適な仕事環境づくりをお手伝いします", points: ["照明にかかる電気代の見直し", "CO₂排出量の削減に貢献", "使用環境に合わせた照明のご相談"] },
  ] },
  { slug: "air-conditioner", title: "エアコン", label: "AIR CONDITIONING", category: "office", lead: "働く場所を、もっと快適に", description: "オフィスのご利用状況を踏まえ、快適な空調環境をご提案します", sections: [
    { title: "オフィスに合わせた空調環境", text: "エアコンは仕事をする場所の快適さに関わる設備です。設置場所や利用状況を踏まえて、オフィス環境づくりをお手伝いします" },
  ] },
  ...aiProducts.map(item => ({
    slug: item.slug, title: item.name, label: "AI PRODUCTS", category: "ai" as const, logo: item.logo,
    lead: item.catchphrase, description: item.category,
    sections: [{title: item.catchphrase, text: item.description}],
  })),
];
