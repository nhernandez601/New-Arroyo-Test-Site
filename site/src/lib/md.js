// Tiny Markdown-to-HTML converter for the legal pages and FAQs (headings, lists, bold, links).
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
export function inline(s) {
  let h = esc(s.trim());
  h = h.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, t, url) => `<a href="${url}"${/^https?:/.test(url) ? ' target="_blank" rel="noopener"' : ""}>${t}</a>`);
  h = h.replace(/(^|[\s(])((?:https?:\/\/|www\.)[^\s<)]+[^\s<).,])/g, (_, p, url) => `${p}<a href="${url.startsWith("www") ? "https://" + url : url}" target="_blank" rel="noopener">${url}</a>`);
  h = h.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>").replace(/\*([^*]+)\*/g, "<em>$1</em>");
  return h;
}
export function md(src, { shift = 0 } = {}) {
  const out = []; let list = null;
  const flush = () => { if (list) { out.push("<ul>" + list.map((i) => `<li>${inline(i)}</li>`).join("") + "</ul>"); list = null; } };
  for (const raw of src.split(/\n/)) {
    const line = raw.trimEnd();
    const h = line.match(/^(#{2,4})\s+(.*)$/);
    if (h) { flush(); const lv = Math.max(2, Math.min(h[1].length + shift, 6)); out.push(`<h${lv}>${inline(h[2].replace(/\*/g, ""))}</h${lv}>`); continue; }
    if (/^[-•]\s+/.test(line)) { (list ||= []).push(line.replace(/^[-•]\s+/, "")); continue; }
    if (!line.trim()) { flush(); continue; }
    flush(); out.push(`<p>${inline(line)}</p>`);
  }
  flush(); return out.join("\n");
}
// FAQ: "### Question" followed by answer lines -> [{q, a(html)}]
export function faq(src) {
  return src.split(/\n(?=### )/).filter((b) => b.startsWith("### ")).map((b) => {
    const [first, ...rest] = b.split("\n");
    return { q: first.replace(/^###\s+/, "").replace(/\*/g, "").trim(), a: md(rest.join("\n")) };
  });
}
