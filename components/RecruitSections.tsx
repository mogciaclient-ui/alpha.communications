import Link from "next/link";
import { instagramInterviewPosts, recruitmentFlow } from "./recruit-content";

export function RecruitmentFlow() {
  return <section className="recruitFlow" aria-label="応募から採用までの流れ">
    <header><p>APPLICATION FLOW</p><h2>応募から採用までの流れ</h2><span>選考の流れのイメージです。正式な選考手順・日程は、確定後にご案内します。</span></header>
    <ol>{recruitmentFlow.map(({title,text}, index) => <li key={title}><small>STEP {String(index+1).padStart(2,"0")}</small><h3>{title}</h3><p>{text}</p></li>)}</ol>
    <Link href="/contact">採用について問い合わせる <span aria-hidden="true">→</span></Link>
  </section>;
}

export function InstagramInterviews() {
  return <section className="recruitInstagram" aria-label="Instagramをチェック">
    <header><p>INSTAGRAM</p><h2>Instagramをチェック</h2><span>社員の仕事や職場の雰囲気を、Instagramでご紹介します。</span></header>
    <div>{instagramInterviewPosts.map(({title,url}) => {
      const match = /^https:\/\/(?:www\.)?instagram\.com\/(p|reel)\/([\w-]+)\/?(?:\?.*)?$/.exec(url);
      if (!match) return null;
      const postUrl = `https://www.instagram.com/${match[1]}/${match[2]}/`;
      return <article key={postUrl}><iframe src={`${postUrl}embed/`} title={title} loading="lazy" allow="encrypted-media; fullscreen" allowFullScreen referrerPolicy="strict-origin-when-cross-origin"/><a href={postUrl} target="_blank" rel="noopener noreferrer">Instagramでインタビューを見る ↗</a></article>;
    })}</div>
    {instagramInterviewPosts.length === 0 && <div>{[1,2].map((number)=><div className="recruitInstagramPlaceholder" key={number} role="img" aria-label={`Instagram投稿のプレースホルダー${number}`}>
      <svg viewBox="0 0 48 48" width="40" height="40" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><rect x="8" y="8" width="32" height="32" rx="9"/><circle cx="24" cy="24" r="8"/><circle cx="33" cy="15" r="1.5" fill="currentColor" stroke="none"/></svg>
      <span>Instagram</span>
    </div>)}</div>}
  </section>;
}
