// FAQ topics. Numbers refer to the order of questions in content/faq.*.md (1 = first question).
import { faq } from "../lib/md.js";
import en from "../content/faq.en.md?raw";
import es from "../content/faq.es.md?raw";
import pen from "../content/portal-faq.en.md?raw";
import pes from "../content/portal-faq.es.md?raw";

const GROUPS = [
  { id: "cost", icon: "credit-card", title: { en: "Paying for care & insurance", es: "Pagos y seguros" }, src: "main", nums: [1, 2, 3, 4, 5, 6, 14, 21, 22, 23, 24] },
  { id: "appointments", icon: "calendar-check", title: { en: "Appointments & visits", es: "Citas y consultas" }, src: "main", nums: [7, 8, 9, 13, 25] },
  { id: "services", icon: "stethoscope", title: { en: "Doctors & services", es: "Médicos y servicios" }, src: "main", nums: [10, 11, 12, 15, 16, 19, 20] },
  { id: "health", icon: "heart-pulse", title: { en: "Health tips", es: "Consejos de salud" }, src: "main", nums: [17, 18] },
  { id: "portal", icon: "monitor-smartphone", title: { en: "Patient Portal", es: "Portal del Paciente" }, src: "portal", nums: null },
];

// Questions shown on the homepage ("Common questions").
const HOME = [["main", 7], ["main", 9], ["main", 1], ["main", 12], ["main", 15], ["portal", 13]];

function lists(lang) {
  return { main: faq(lang === "es" ? es : en), portal: faq(lang === "es" ? pes : pen) };
}
export function faqGroups(lang) {
  const L = lists(lang);
  return GROUPS.map((g) => ({ ...g, title: g.title[lang], items: g.nums ? g.nums.map((n) => L[g.src][n - 1]).filter(Boolean) : L[g.src] }));
}
export function faqHome(lang) {
  const L = lists(lang);
  return HOME.map(([s, n]) => L[s][n - 1]).filter(Boolean);
}
