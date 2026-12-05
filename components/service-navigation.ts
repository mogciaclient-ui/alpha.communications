export const serviceCategories = [
  { title: "ビジネスインフラ", href: "/service/category/business_support", description: "電話・複合機・ネットワーク・セキュリティ" },
  { title: "オフィス支援", href: "/service/category/top_support", description: "アルファ光・電気・WEB・LED・エアコン" },
  { title: "AIプロダクト", href: "/service/ai-products", description: "AI導入・業務効率化・活用支援" },
] as const;

export function serviceCategoryPath(pathname: string) {
  if (pathname === "/office-security" || pathname === "/service/category/it_support") return serviceCategories[0].href;
  if (pathname.startsWith("/service/detail/")) {
    const id = pathname.split("/").pop();
    return ["alpha-hikari", "alpha-denki", "alpha-web", "led", "air-conditioner", "after-sales"].includes(id ?? "")
      ? serviceCategories[1].href : serviceCategories[0].href;
  }
  return pathname;
}
