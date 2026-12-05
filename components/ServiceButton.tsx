import styles from "./ServiceButton.module.css";

type Props = { href: string; label: string; icon?: string; back?: boolean };
const escape = (value: string) => value.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
/** Reactページと既存HTMLページで同じマークアップ・スタイルを共有する。 */
export function serviceButtonHtml({ href, label, icon, back = false }: Props) {
  return `<a class="${styles.button}" href="${escape(href)}">${icon ? `<span class="${styles.icon}" aria-hidden="true">${icon}</span>` : ""}<span class="${styles.label}">${escape(label.replace(/\s*[→←]$/u, ""))}</span><span class="${styles.arrow}" aria-hidden="true">${back ? "←" : "→"}</span></a>`;
}
export function ServiceButton(props: Props) {
  return <div dangerouslySetInnerHTML={{ __html: serviceButtonHtml(props) }} />;
}
