export const recruitNavigation = [
  { title: "募集要項", href: "/recruit/requirements" },
  { title: "福利厚生", href: "/recruit/benefits" },
  { title: "社員の1日", href: "/recruit/day" },
  { title: "研修・人事評価制度", href: "/recruit/training" },
  { title: "応募から採用までの流れ", href: "/recruit/flow" },
  { title: "Instagramをチェック", href: "/recruit/interviews" },
] as const;

// 出典: https://alpha-communications.co.jp/requirements （2026-12-02確認）
// 既存の公開募集要項に記載されている制度。最新の適用条件は採用担当へ確認する。
export const recruitBenefits = [
  { title: "社会保険", text: "各種社会保険を完備しています。" },
  { title: "休日・休暇", text: "完全週休二日制（土曜・日曜・祝日）。年末年始・夏季・GW・慶弔・有給休暇があります。" },
  { title: "諸手当", text: "役職・住宅・家族・資格・通勤・誕生日の各種手当を設けています。" },
  { title: "昇給・賞与", text: "随時昇給・賞与年2回の制度があります。" },
  { title: "社員旅行", text: "社員旅行の制度があります。" },
] as const;

// 面接回数・所要日数・追加選考の有無は先方確認後に反映する。
export const recruitmentFlow = [
  { title: "応募・書類の提出", text: "履歴書（写真貼付）・職務経歴書をご用意ください。応募方法は採用窓口へお問い合わせください。" },
  { title: "面接日時のご案内", text: "応募内容を確認し、担当者から面接日時をご連絡します。" },
  { title: "面接", text: "仕事内容や働き方、ご経験・ご希望についてお話を伺います。" },
  { title: "選考結果のご連絡・採用", text: "選考結果をご連絡し、採用の場合は勤務条件や入社日などをご案内します。" },
] as const;

// 先方から指定されたインタビューのInstagram投稿URLを設定する。
export const instagramInterviewPosts: { title: string; url: string }[] = [];
