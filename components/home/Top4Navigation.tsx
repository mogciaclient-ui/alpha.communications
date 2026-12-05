"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { recruitNavigation } from "@/components/recruit-content";
import { serviceCategories } from "@/components/service-navigation";

const companyPages = [
  {title:"会社概要",href:"/company"},
  {title:"代表挨拶",href:"/company/message"},
  {title:"営業所案内",href:"/company/offices"},
  {title:"アルファの特徴",href:"/company/features"},
];

function MenuGroup({title,items,close}:{title:string;items:ReadonlyArray<{title:string;href:string}>;close:()=>void}) {
  return <details className="top4NavGroup"><summary>{title}<span aria-hidden="true">＋</span></summary><div>{items.map(({title,href})=><Link href={href} key={href} onClick={close}>{title}</Link>)}</div></details>;
}

export function Top4Navigation() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  useEffect(() => {
    const escape = (event: KeyboardEvent) => { if (event.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", escape);
    return () => window.removeEventListener("keydown", escape);
  }, []);

  return <div className="top4NavInner">
    <div className="top4NavBrand">
      <Link href="/top4" aria-label="アルファコミュニケーションズ ホーム" onClick={close}>
        <Image src="/alpha-logo-header.png" alt="" width={56} height={48}/>
        <span>アルファコミュニケーションズ<small>Alpha Communications</small></span>
      </Link>
    </div>
    <div className="top4RailIdentity"><small>NTT西日本<br/>情報機器特約店</small><p>アルファコミュニケーションズ</p></div>
    <div className="top4RailSocialPlaceholders" aria-label="SNS掲載スペース"><a href="https://www.instagram.com/alpha_commu_recruit/" target="_blank" rel="noopener noreferrer" aria-label="Instagram（新しいタブで開く）"><Image src="/social/instagram.png" alt="" width={28} height={28}/></a><a href="https://www.tiktok.com/@fukuoka_alpha" target="_blank" rel="noopener noreferrer" aria-label="TikTok（新しいタブで開く）"><Image src="/social/tiktok.png" alt="" width={28} height={28}/></a></div>
    <div className="top4RailActions">
      <button className="top4MenuToggle" type="button" aria-expanded={open} aria-controls="top4-site-navigation" aria-label={open ? "メニューを閉じる" : "メニューを開く"} onClick={() => setOpen(!open)}><svg className="top4MenuIcon" width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d={open ? "M4 4 16 16M16 4 4 16" : "M3 5h14M3 10h14M3 15h14"}/></svg><span>{open ? "閉じる" : "メニュー"}</span></button>
      <Link href="/contact" className="top4RailContact"><svg width="15" height="14" viewBox="0 0 24 20" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="m2 4 10 8L22 4"/></svg><span>お問い合わせ</span></Link>
    </div>
    <div className={`top4NavPanel${open ? " isOpen" : ""}`} id="top4-site-navigation">
      <nav className="top4SiteLinks" aria-label="メインナビゲーション">
        <MenuGroup title="サービス" items={[{title:"サービス一覧",href:"/service"},...serviceCategories]} close={close}/>
        <MenuGroup title="会社案内" items={companyPages} close={close}/>
        <MenuGroup title="採用情報" items={[{title:"採用トップ",href:"/recruit"},...recruitNavigation]} close={close}/>
        <Link href="/social-initiatives" onClick={close}>社会へのとりくみ</Link>
        <Link href="/regional-initiatives" onClick={close}>地域へのとりくみ</Link>
        <Link href="/ntt-partner" onClick={close}>NTT特約店</Link>
        <Link href="/news" onClick={close}>お知らせ</Link>
        <Link href="/faq" onClick={close}>よくある質問</Link>
      </nav>
      <div className="top4NavBottom">
        <Link className="top4MobileContact" href="/contact" onClick={close}>お問い合わせ →</Link>
      </div>
    </div>
  </div>;
}
