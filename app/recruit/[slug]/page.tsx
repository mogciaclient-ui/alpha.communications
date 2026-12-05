import type { Metadata } from "next";
import Link from "next/link";
import { InstagramInterviews, RecruitmentFlow } from "@/components/RecruitSections";
import { recruitBenefits } from "@/components/recruit-content";
import { notFound } from "next/navigation";
import { FloatingMenu } from "@/components/FloatingMenu";
import { OfficeAdvisor } from "@/components/OfficeAdvisor";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteEnding } from "@/components/site/SiteEnding";
import styles from "./RecruitDetailPage.module.css";

const pages={
  flow:{no:"05",en:"APPLICATION FLOW",title:"応募から採用までの流れ",lead:"応募から入社まで、一つずつ。",intro:"応募、面接日時のご案内、面接、選考結果のご連絡・採用までの流れをご紹介します。",sections:[]},
  benefits:{no:"02",en:"BENEFITS",title:"福利厚生",lead:"安心して働き、成長できる環境を。",intro:"社会保険、休日・休暇、各種手当など、社員の毎日を支える制度をご紹介します。",sections:[]},
  interviews:{no:"06",en:"INSTAGRAM",title:"Instagramをチェック",lead:"社員の声を、Instagramで。",intro:"社員の仕事や職場の雰囲気を、Instagramのインタビューでご紹介します。",sections:[]},
  training:{no:"04",en:"TRAINING & EVALUATION",title:"研修・人事評価制度",lead:"レベルに応じた、3つの教育制度。",intro:"未経験から早期に仕事へ取り組めるよう、基礎力・応用力・実践力を段階的に育てます。一歩ずつ経験を積み、自信と誇りを持ってお客様へ提案できる力を身につけます。",sections:[["基礎力育成","仕事の土台をつくる研修です。"],["応用力育成","提案力と商品知識を深めます。"],["実践力育成","先輩と現場に入り、商談力を磨きます。"]]},
  evaluation:{no:"04",en:"EVALUATION",title:"人事評価制度",lead:"成長を支え、日々の仕事を成果へ。",intro:"業績だけでなく、行動のプロセスや仕事への姿勢も明文化し、一人ひとりが次の課題と将来像を理解しながら成長できる評価制度を整えています。",sections:[["制度の考え方","成長と成果をつなぐ評価基準です。"],["評価基準の構成","結果と過程の両面を見ます。"],["目指すべき姿","目的意識を持つプロフェッショナル集団を目指します。"]]},
  day:{no:"03",en:"ONE DAY",title:"社員の1日",lead:"連携から始まり、次の準備で終わる一日。",intro:"朝礼で部署間の連携を確認し、午前はお客様へのご連絡、午後は訪問とご提案へ。アルファコミュニケーションズで働く営業社員の1日をご紹介します。",sections:[["朝礼","部署間の協力体制を確認します。"],["午前","お客様へ連絡し、訪問予定を整えます。"],["午後","お客様を訪問し、フォローと提案を行います。"]]},
  requirements:{no:"01",en:"REQUIREMENTS",title:"募集要項",lead:"営業と技術、二つの仕事から地域を支える。",intro:"現在募集している職種、応募資格、給与、勤務時間、勤務地、休日・休暇、待遇、応募方法をご案内します。",sections:[["募集職種","営業スタッフ／技術スタッフ"],["勤務地","福岡・山口・佐賀・長崎・熊本・鹿児島"],["応募方法","必要書類をご用意のうえ、ご応募ください。"]]},
} as const;

const trainingStages=[
  {no:"01",title:"基礎力育成",period:"入社3ヶ月以内",lead:"社会人とアルファの一員として、仕事の土台をつくる。",programs:[
    ["基礎マナー研修","名刺交換、電話対応、接客対応などを基礎から学び、自信を持って仕事へ取り組める状態を目指します。"],
    ["新入社員研修","約3ヶ月の専用カリキュラムで、目標設定から具体的な仕事の進め方まで、実務に直結する12のテーマを集中して学びます。"],
    ["DiSCコミュニケーション研修","行動特性の考え方を通じて相手への理解を深め、社内外の人間関係を円滑にするコミュニケーションを身につけます。"],
    ["経営理念研修","会社が大切にする価値観を学び、アルファコミュニケーションズの一員として判断し、質の高いサービスを届ける姿勢を養います。"],
  ]},
  {no:"02",title:"応用力育成",period:"入社4ヶ月以降",lead:"提案の精度を高め、お客様に合う答えを届ける。",programs:[
    ["営業ロールプレイング","電話対応や提案を先輩社員と繰り返し練習し、お客様の前でも落ち着いて対応できる営業力を磨きます。"],
    ["メーカー研修","メーカー担当者による定期的な勉強会で、幅広い商品への理解を深め、お客様に最適な提案ができる知識を身につけます。"],
  ]},
  {no:"03",title:"実践力育成",period:"実務ステップ",lead:"先輩のフォローを受けながら、現場で使える力へ。",programs:[
    ["OJT研修","先輩社員の商談へ同行し、提案の流れを現場で学びます。見学から始め、少しずつ担当範囲を広げながら実践力を身につけます。"],
  ]},
] as const;

const evaluationPrinciples=[
  ["01","次の課題を明確にする","評価基準を理解し、次のステップで取り組む課題と、自分が目指す将来像を明確にします。"],
  ["02","変化に合わせて進化する","社会情勢や業務の変化に合わせ、評価基準そのものも継続的に見直し、更新します。"],
  ["03","段階的に成長する","グレードごとに求める水準を整理し、一段ずつ業務レベルを高められる設計にしています。"],
] as const;

const evaluationCriteria=[
  ["担当業務","組織と業務分掌に基づき、現在の職種で担う役割と必要な仕事を確認します。"],
  ["改善課題","現在の業務でまだ実現できていないことや、改善・改革すべき課題を整理します。"],
  ["職位の役割","部下の育成や業務統括など、職位と権限に応じて期待される水準を示します。"],
  ["経営目標との接続","会社の戦略や計画を個人の行動へ落とし込み、将来へ向けた新しい取り組みにつなげます。"],
] as const;

const daySchedule=[
  {label:"MORNING MEETING",time:"朝礼",title:"一日がスタート！",text:"今日の業務内容に加え、お客様への対応状況と社内の協力体制を確認します。営業・工事・カスタマーサポートが連携し、満足いただけるサービスを届けるための大切な時間です。"},
  {label:"MORNING",time:"午前",title:"お客様へのご連絡とアポイント調整",text:"法人のお客様を中心にお電話し、訪問やフォローの日程を調整します。午前中に予定を整えることで、その後の提案活動をスムーズに進めます。"},
  {label:"BREAK",time:"休憩",title:"昼休みでしっかりリフレッシュ",text:"午後の営業活動に備えて、昼食と休憩の時間をきちんと確保します。オンとオフを切り替えることも、メリハリのある職場づくりの一部です。"},
  {label:"AFTERNOON",time:"午後",title:"お客様を訪問し、フォローとご提案",text:"アポイントをいただいたお客様を訪問し、現在の利用状況を直接伺います。課題に合わせて、通信環境やコスト削減につながる提案を行います。"},
  {label:"CLOSING MEETING",time:"終礼",title:"一日の共有と、明日の営業準備",text:"受注した商品の手配や進捗の共有を行い、翌日の営業活動を準備します。次の日をスムーズに始められる状態へ整えます。"},
  {label:"LEAVE",time:"退社",title:"今日もお疲れさまでした！",text:"一日の業務を終えて退社します。仕事とプライベートを切り替え、どちらも充実させている社員が多いことも特徴です。"},
] as const;

const requirementDetails=[
  ["応募資格","応募資格・必要な免許などは、確定後に掲載します。"],
  ["給与","職種ごとの給与・各種手当は、確定後に掲載します。"],
  ["勤務時間","勤務時間・休憩時間は、確定後に掲載します。"],
  ["勤務地","配属先・募集拠点は、確定後に掲載します。"],
  ["休日・休暇","休日・休暇の詳細は、確定後に掲載します。"],
  ["待遇・諸手当","待遇・福利厚生の適用条件は、確定後に掲載します。"],
] as const;

type Props={params:Promise<{slug:string}>};

export function generateStaticParams(){return Object.keys(pages).map((slug)=>({slug}));}

export async function generateMetadata({params}:Props):Promise<Metadata>{
  const {slug}=await params;
  const page=pages[slug as keyof typeof pages];
  return page?{title:`${page.title}｜採用情報`,description:page.intro}:{};
}

function Placeholder({label}:{label:string}){
  return <div className="recruitEditorialImage" role="img" aria-label={`${label}の画像プレースホルダー`}><span>IMAGE</span><strong>{label}</strong><small>画像を配置</small></div>;
}

function EvaluationContent(){return <section className={styles.evaluation} aria-label="人事評価制度の仕組み">
      <section className={styles.evalPrinciples}><header><p>EVALUATION POLICY</p><h2>人事評価制度とは</h2></header><div>{evaluationPrinciples.map(([no,title,text])=><article key={no}><span>{no}</span><h3>{title}</h3><p>{text}</p></article>)}</div></section>
      <section className={styles.evalComposition}><header><p>STRUCTURE</p><h2>評価基準の構成</h2></header><div><article><small>RESULT</small><h3>結果</h3><strong>業績目標・成果目標</strong><p>達成した数字や成果を確認します。</p></article><article><small>PROCESS</small><h3>過程</h3><strong>能力目標・情意目標</strong><p>成果へ至る能力、行動、姿勢を確認します。</p></article></div></section>
      <section className={styles.evalCriteria}><header><p>CRITERIA</p><h2>4つの評価基準</h2></header><div>{evaluationCriteria.map(([title,text],index)=><article key={title}><span>0{index+1}</span><h3>{title}</h3><p>{text}</p></article>)}</div></section>
      <section className={styles.evalVision}><p>OUR GOAL</p><h2>一人ひとりが目的意識を持ち、<br/>成長し続けるプロフェッショナル集団へ。</h2><div><span>目標・役割・課題を明確にする</span><span>自分の実力以上へ挑戦し続ける</span><span>経営目標を達成する</span><span>会社と社員の夢を実現する</span></div></section>
    </section>;}

export default async function RecruitDetailPage({params}:Props){
  const {slug}=await params;
  const page=pages[slug as keyof typeof pages];
  if(!page)notFound();

  return <main className="recruitDetailPage" id="top">
    <SiteHeader demo4/>
    <section className="recruitDetailHero">
      <div><p>{page.no} / {page.en}</p><h1>{page.title}</h1><strong>{page.lead}</strong><nav className="recruitDetailBreadcrumb" aria-label="パンくずリスト"><Link href="/">HOME</Link><span>→</span><Link href="/recruit">採用情報</Link><span>→</span><b>{page.title}</b></nav></div>
      <Placeholder label={`${page.title} メインイメージ`}/>
    </section>
    <section className="recruitDetailIntro"><p>{page.en}</p><h2>{page.lead}</h2><span>{page.intro}</span></section>
    {slug==="flow"?<RecruitmentFlow/>:slug==="interviews"?<InstagramInterviews/>:slug==="benefits"?<section className="recruitBenefits" aria-label="福利厚生の制度">
      <p className="recruitPublicationNote">制度の内容・適用条件は、採用窓口へお問い合わせください。</p>
      <div>{recruitBenefits.map(({title,text})=><article key={title}><h2>{title}</h2><p>{text}</p></article>)}</div>
    </section>:slug==="training"?<><section className={styles.programs} aria-label="3つの教育制度">
      {trainingStages.map((stage)=><article className={styles.program} key={stage.no}>
        <Placeholder label={`${stage.title}の研修イメージ`}/>
        <div className={styles.programBody}><div className={styles.programHeading}><span>{stage.no}</span><p>{stage.period}</p></div><h2>{stage.title}</h2><strong>{stage.lead}</strong>
          <div className={styles.programList}>{stage.programs.map(([title,text])=><section key={title}><h3>{title}</h3><p>{text}</p></section>)}</div>
        </div>
      </article>)}
    </section><EvaluationContent/></>:slug==="evaluation"?<EvaluationContent/>:slug==="day"?<section className={styles.dayTimeline} aria-label="社員の1日の流れ">
      <header><p>ONE DAY SCHEDULE</p><h2>社員の1日を知る</h2></header>
      <div>{daySchedule.map((step,index)=><article className={styles.dayStep} key={step.label}>
        <div className={styles.dayMarker}><span>{String(index+1).padStart(2,"0")}</span><strong>{step.time}</strong><small>{step.label}</small></div>
        <Placeholder label={`${step.time}の仕事風景`}/>
        <div className={styles.dayCopy}><h3>{step.title}</h3><p>{step.text}</p></div>
      </article>)}</div>
    </section>:slug==="requirements"?<section className={styles.requirements} aria-label="募集要項">
      <p className="recruitPublicationNote">募集条件は準備中です。職種ごとの詳細は、確定後に掲載します。</p>
      <header><p>OPEN POSITIONS</p><h2>募集職種</h2></header>
      <div className={styles.positionGrid}>
        <article><span>01</span><small>SALES STAFF</small><h3>営業スタッフ</h3><p>NTT西日本の情報機器特約店として、一般企業のお客様へNTT西日本の情報機器や各種サービスをご提案します。</p></article>
        <article><span>02</span><small>TECHNICAL STAFF</small><h3>技術スタッフ</h3><p>お客様先でNTT西日本の情報機器の設置工事を行い、導入後の保守・メンテナンスまで担当します。</p></article>
      </div>
      <section className={styles.requirementTable}><header><p>WORKING CONDITIONS</p><h2>募集条件</h2></header><dl>{requirementDetails.map(([label,value])=><div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl></section>
      <section className={styles.application}><div><p>APPLICATION</p><h2>応募方法</h2><span>応募方法・必要書類・受付窓口は、確定後に掲載します。</span><address>〒812-0863 福岡県福岡市博多区金の隈1-28-50<br/>TEL：092-514-1788　FAX：092-514-1789<br/>アルファコミュニケーションズ株式会社　採用担当</address></div><Link href="/contact">応募・採用について問い合わせる <b>→</b></Link></section>
    </section>:<section className="recruitDetailSections">{page.sections.map(([title,text],index)=><article className={index%2?"isReverse":""} key={title}><Placeholder label={`${title} イメージ`}/><div><span>0{index+1}</span><h2>{title}</h2><p>{text}</p></div></article>)}</section>}
    {slug === "requirements" && <div className="recruitDetailBack"><Link href="/recruit/flow">応募から採用までの流れを見る →</Link></div>}
    <section className="recruitDetailBack"><p>RECRUIT INFORMATION</p><h2>その他の採用情報を見る</h2><Link href="/recruit">採用トップへ戻る <span>→</span></Link></section>
    <SiteEnding whiteContact/>
    <OfficeAdvisor/><FloatingMenu demo4/>
  </main>;
}
