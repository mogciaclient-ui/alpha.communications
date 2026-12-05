const paths: Record<string, string> = {
  "創業": '<path d="M4 21V7l8-4 8 4v14M2 21h20M9 21v-5h6v5M8 8h1m6 0h1M8 12h1m6 0h1"/>',
  "拠点数": '<path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 0 1 14 0Z"/><circle cx="12" cy="10" r="2.5"/>',
  "取引実績": '<path d="m3 7 5-3 4 2 4-2 5 3-2 9-6 4-5-3-3 1Z"/><path d="m8 10 3-3 5 1-4 4-2-2m2 2 6 5M8 15l4 4"/>',
  "平均年齢": '<circle cx="12" cy="8" r="4"/><path d="M4 21v-2a8 8 0 0 1 16 0v2"/>',
  "初任給": '<rect x="3" y="5" width="18" height="15" rx="3"/><path d="m9 8 3 4 3-4M9 12h6m-6 3h6m-3-3v6"/>',
  "休日": '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4m10-4v4M3 10h18m-13 5 3 3 5-5"/>',
  "賞与": '<path d="M3 9h18v4H3Zm2 4v8h14v-8M12 9v12"/><path d="M12 9C3 9 6 1 10 5Zm0 0c9 0 6-8 2-4Z"/>',
  "手当": '<path d="M4 11V4h7l10 10-7 7Z"/><circle cx="8" cy="8" r="1"/><path d="M13 11v6m-3-3h6"/>',
  "社員数": '<circle cx="9" cy="8" r="3"/><path d="M2 21v-2a7 7 0 0 1 14 0v2M17 5a3 3 0 0 1 0 6m1 3a6 6 0 0 1 4 6v1"/>',
  "年間休日": '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4m10-4v4M3 10h18m-14 4h2m4 0h2m-8 4h2m4 0h2"/>',
  "平均残業時間": '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l4 2"/>',
  "有給取得日数": '<path d="M20 4C7 2 2 9 6 16s14 3 14-12ZM5 21 16 9"/>',
};
export function recruitNumberIcon(label: string) {
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${paths[label] ?? ""}</svg>`;
}
