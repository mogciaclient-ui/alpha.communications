import Link from "next/link";
import { InstagramInterviews } from "@/components/RecruitSections";
import { FloatingMenu } from "@/components/FloatingMenu";
import { OfficeAdvisor } from "@/components/OfficeAdvisor";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteEnding } from "@/components/site/SiteEnding";

const recruitItems=[
  {no:"01",slug:"requirements",title:"募集要項",text:"営業スタッフ・技術スタッフの仕事内容と募集条件をご案内します。",image:"募集要項イメージ"},
  {no:"02",slug:"benefits",title:"福利厚生",text:"休日・休暇、社会保険、各種手当など、働く毎日を支える制度をご紹介します。",image:"福利厚生イメージ"},
  {no:"03",slug:"day",title:"社員の1日",text:"先輩社員の1日のスケジュールや、仕事の流れをご紹介します。",image:"社員の1日イメージ"},
  {no:"04",slug:"training",title:"研修・人事評価制度",text:"段階的な研修と、成長・成果につながる人事評価制度をご紹介します。",image:"研修・人事評価制度イメージ"},
  {no:"05",slug:"flow",title:"応募から採用までの流れ",text:"応募から面接、採用までのステップをご案内します。",image:"応募から採用までの流れイメージ"},
];

function Arrow(){return <span aria-hidden="true">→</span>}

function RecruitPlaceholder({label,className=""}:{label:string;className?:string}){
  return <div className={`recruitEditorialImage ${className}`} role="img" aria-label={`${label}の画像プレースホルダー`}>
    <span>IMAGE</span><strong>{label}</strong><small>画像を配置</small>
  </div>;
}

export function RecruitPage(){return <main className="recruitEditorialPage" id="top">
  <SiteHeader demo4/>

  <section className="recruitEditorialHero">
    <div className="recruitEditorialHeroCopy">
      <p>ALPHA COMMUNICATIONS RECRUIT</p>
      <h1>一人ひとりの挑戦が<br/><span>未来をつくる</span></h1>
      <div/>
      <small>私たちは、変化を楽しみ、成長し続ける仲間を求めています。<br/>あなたの可能性を、ここで広げてみませんか？</small>
    </div>
    <RecruitPlaceholder label="採用メインビジュアル" className="recruitEditorialHeroImage"/>
  </section>

  <section className="recruitEditorialMenu" aria-label="採用情報">
    {recruitItems.map((item,index)=><article className={`recruitEditorialRow ${index%2?"isReverse":""}`} key={item.no}>
      <RecruitPlaceholder label={item.image}/>
      <div className="recruitEditorialRowCopy">
        <span>{item.no}</span><h2>{item.title}</h2><i/><p>{item.text}</p>
        <Link href={`/recruit/${item.slug}`}>詳しく見る <Arrow/></Link>
      </div>
    </article>)}
  </section>

  <InstagramInterviews/>

  <section className="recruitEditorialEntry" id="entry" style={{background:"linear-gradient(110deg,#1786dd,#0759b5)"}}>
    <p>JOIN OUR TEAM</p><h2>私たちと一緒に、未来に挑戦しませんか？</h2>
    <Link href="/contact">採用について問い合わせる <Arrow/></Link>
  </section>

  <SiteEnding whiteContact/>
  <OfficeAdvisor/><FloatingMenu demo4/>
</main>}
