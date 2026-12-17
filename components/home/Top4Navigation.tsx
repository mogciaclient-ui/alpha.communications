"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const companyPages = [
  {title:"会社概要",href:"/company"},
  {title:"代表挨拶",href:"/company/message"},
  {title:"営業所案内",href:"/company/offices"},
  {title:"アルファの特徴",href:"/company/features"},
];

function MenuGroup({title,href,items,close}:{title:string;href?:string;items:ReadonlyArray<{title:string;href:string}>;close:()=>void}) {
  return <details className="top4NavGroup"><summary>{href ? <Link href={href} onClick={close}>{title}</Link> : title}<span aria-hidden="true">＋</span></summary><div>{items.map(({title,href})=><Link href={href} key={href} onClick={close}>{title}</Link>)}</div></details>;
}

export function Top4Navigation() {
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const close = () => setOpen(false);
  useEffect(() => {
    if (!open) return;
    const closeOutside = (event: PointerEvent) => {
      if (!(event.target instanceof Node)) return;
      if (panelRef.current?.contains(event.target) || toggleRef.current?.contains(event.target)) return;
      setOpen(false);
    };
    document.addEventListener("pointerdown", closeOutside);
    return () => document.removeEventListener("pointerdown", closeOutside);
  }, [open]);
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
      <button ref={toggleRef} className="top4MenuToggle" type="button" aria-expanded={open} aria-controls="top4-site-navigation" aria-label={open ? "メニューを閉じる" : "メニューを開く"} onClick={() => setOpen(!open)}><svg className="top4MenuIcon" width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d={open ? "M4 4 16 16M16 4 4 16" : "M3 5h14M3 10h14M3 15h14"}/></svg><span>{open ? "閉じる" : "メニュー"}</span></button>
      <Link href="/contact" className="top4RailContact"><svg width="15" height="14" viewBox="0 0 24 20" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="m2 4 10 8L22 4"/></svg><span>お問い合わせ</span></Link>
    </div>
    <div ref={panelRef} className={`top4NavPanel${open ? " isOpen" : ""}`} id="top4-site-navigation">
      <nav className="top4SiteLinks" aria-label="メインナビゲーション">
        <MenuGroup title="サービス" href="/service4" items={[{title:"サービス一覧",href:"/service4"},{title:"ビジネスインフラ",href:"/service4#infra"},{title:"オフィス支援",href:"/service4#office"},{title:"AIプロダクト",href:"/service4#ai"}]} close={close}/>
        <MenuGroup title="会社案内" items={companyPages} close={close}/>
        <MenuGroup title="採用情報" href="/recruit4" items={[{title:"採用トップ",href:"/recruit4"},{title:"募集要項",href:"/recruit4#req"},{title:"社員の1日",href:"/recruit4#day"},{title:"先輩社員の声",href:"/recruit4#voice"},{title:"研修・成長支援",href:"/recruit4#growth"},{title:"応募から入社まで",href:"/recruit4#flow"},{title:"Instagramをチェック",href:"/recruit4#recruit-social"}]} close={close}/>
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
