// روابط التحميل: المكان الوحيد اللي بيتغيّر لما نرفع نسخة جديدة. الفاضي بيستخبّى من الصفحة لوحده.
const LINKS = {
  main: "https://huggingface.co/MohamedGold50/CleanScene/resolve/main/CleanScene-3.0.zip?download=true",  // Hugging Face
  drive: "https://drive.google.com/uc?export=download&id=1tW7RRJa9B-HsXBfbuNP6KfmrXJhemslf",  // Google Drive: نفس الملف
  part1: "https://github.com/cleanscene-app/cleanscene-app.github.io/releases/download/v3.0/CleanScene-3.0-part1.zip", part2: "https://github.com/cleanscene-app/cleanscene-app.github.io/releases/download/v3.0/CleanScene-3.0-part2.zip",  // GitHub: آخر حل، البرنامج على جزأين
};
const $ = id => document.getElementById(id);

// اللي يختار لغة بنفسه بنفتكر اختياره
$("lang").addEventListener("click", () => { try { localStorage.lang = $("lang").hreflang; } catch {} });

// ---- التحميل: لو المكان الأساسي مش بيرد، الزرار نفسه بيروح للاحتياطي ----
const alive = url => fetch(url, { method: "HEAD", signal: AbortSignal.timeout(8000) }).then(r => r.ok, () => false);
for (const a of document.querySelectorAll("[data-link]")) {
  const url = LINKS[a.dataset.link];
  if (url) a.href = url; else (a.closest("li") || a).hidden = true;
}
$("spare").hidden = !LINKS.drive && !LINKS.part1;
const now = $("now"), say = $("say");
const use = (url, text) => { now.href = url; now.removeAttribute("aria-disabled"); say.textContent = text; };
if (LINKS.main) {
  use(LINKS.main, say.dataset.ok);
  alive(LINKS.main).then(ok => {
    if (ok || !LINKS.drive) return;
    use(LINKS.drive, say.dataset.spare);
    $("spare").open = true;
  });
}

// ---- شريط الفيلم ----
{
  const svg = $("reel"), t = JSON.parse(svg.dataset.text), rtl = document.dir === "rtl", W = 224, S = 231, Y = 84, H = 150;
  svg.closest(".strip").style.setProperty("--d", rtl ? 1 : -1);  // اتجاه القفل: ناحية أول الفيلم
  const at = i => rtl ? 1160 - 6 - W - i * S : 6 + i * S;
  const back = c => `<rect y="${Y}" width="${W}" height="${H}" rx="5" fill="${c}"/>`;
  const hill = `<path d="M0 ${Y + H}v-46q60-34 ${W / 2} -8t${W / 2} -14v68z" fill="#1c8f7d"/>`;
  const sun = `<circle cx="60" cy="${Y + 38}" r="17" fill="#f6edc9"/>`;
  const house = `<path d="M80 ${Y + 70}h62v52h-62z" fill="#e6edf2"/><path d="m70 ${Y + 72} 41-34 41 34z" fill="#e2674a"/>`;
  const person = (x, c) => `<circle cx="${x}" cy="${Y + 52}" r="20" fill="#c08a68"/><path d="M${x - 21} ${Y + 50}q0-28 21-28t21 28l4 22h-10l-4-24h-24l-4 24h-10z" fill="#3a2114"/><path d="M${x - 42} ${Y + H}q0-68 42-68t42 68z" fill="${c}"/>`;
  const word = (n, was, is) => `<text x="${W / 2}" y="292" class="was o${n}">${was}</text><text x="${W / 2}" y="292" class="m${n}">${is}</text>`;
  const same = `<text x="${W / 2}" y="292">${t.same}</text>`;
  // كل لقطة معاها حتة الشريط بتاعتها، عشان لما تتشال أو تتحرك الشريط يتحرك معاها
  const frame = (i, cls, inside) => `<g transform="translate(${at(i)} 0)"><g class="${cls}"><rect x="-3.5" y="54" width="${S}" height="210" fill="#07111a"/><path d="M4.5 66h${S - 16}M4.5 252h${S - 16}" stroke="#cfdbe4" stroke-width="11" stroke-dasharray="14 14.875"/>${inside}</g></g>`;
  const mid = W / 2;
  svg.innerHTML = `<g class="reel">`
    + `<g transform="translate(${at(1)} 0)"><rect class="gap" x="0" y="56" width="${W}" height="206" fill="none" stroke="var(--cut)" stroke-width="3" stroke-dasharray="9 8"/></g>`
    + frame(0, "", back("#86bfd9") + hill + house + same)
    + frame(2, "next", back("#d9bd86") + `<g class="sway">${person(mid, "#2f6fa8")}<rect class="m2" x="${mid - 48}" y="${Y + 78}" width="96" height="${H - 78}" fill="#000"/></g>` + word(2, t.dress, t.box))
    + frame(3, "next", back("#9cc9bf") + person(76, "#6d4a9c") + person(152, "#c9502f") + `<rect class="m3" x="34" y="${Y + 116}" width="${W - 68}" height="25" fill="#000"/><text class="was o3" x="${mid}" y="${Y + 136}" style="fill:#fff;stroke:#000;stroke-width:4;paint-order:stroke">@#$%!</text>`
      + `<g class="m3" transform="translate(${W - 40} ${Y + 10})"><circle cx="14" cy="14" r="16" fill="#07111a"/><path d="M5 11h5l7-6v18l-7-6H5z" fill="#fff"/><path d="m4 24 20-20" stroke="var(--cut)" stroke-width="4" stroke-linecap="round"/></g>` + word(3, t.curse, t.mute))
    + frame(4, "next", back("#7ba6cc") + hill + sun + same) + frame(5, "next", back("#c79a7a") + hill + house + same)
    + frame(1, "cut", back("#7a3a52") + `<path class="was o1" d="M${mid} ${Y + 108}c-52-34-44-70-20-70 12 0 18 8 20 16 2-8 8-16 20-16 24 0 32 36-20 70z" fill="#e58aa0"/><g class="m1"><rect y="${Y}" width="${W}" height="${H}" rx="5" fill="var(--cut)"/><path d="m${mid - 26} ${Y + 49} 52 52m0-52-52 52" stroke="#fff" stroke-width="12" stroke-linecap="round"/></g>`)
    + `<g transform="translate(${at(1)} 0)"><g class="tag">${word(1, t.bad, t.cut)}</g></g>`
    + `<g transform="translate(${rtl ? 1158 : 2} 0)"><g class="scan"><rect x="-16" y="46" width="32" height="226" fill="#7fd0ff" opacity=".22"/><rect x="-2" y="46" width="4" height="226" fill="#9adcff"/></g></g></g>`;
  const box = $("film"), stop = $("stop");
  if (!matchMedia("(prefers-reduced-motion:reduce)").matches) {
    stop.hidden = false;
    stop.addEventListener("click", () => { stop.textContent = stop.dataset[box.classList.toggle("paused") ? "go" : "stop"]; });
    // بيبدأ من الأول لما الزائر يوصله
    new IntersectionObserver((e, me) => { if (e.some(x => x.isIntersecting)) { me.disconnect(); for (const el of [box, svg.parentNode]) el.classList.add("play"); } }, { threshold: .4 }).observe(svg.parentNode);  // مش الشريط نفسه: على الموبايل أعرض من الشاشة
  }
}

// ---- الصورة والعنوان بيتبدّلوا مع بعض: العيلة، الصحاب، لوحدك. اللي يدوس على زرار بتقف على اختياره ----
{
  const tabs = [...$("show").querySelectorAll("button")], pics = $("show").querySelectorAll("img"), swaps = document.querySelectorAll(".swap");
  let i = 0;
  const go = n => { i = n; tabs.forEach((b, k) => { b.setAttribute("aria-pressed", k === n); for (const el of [pics[k], ...[...swaps].map(s => s.children[k])]) el.classList.toggle("on", k === n); }); };
  const timer = matchMedia("(prefers-reduced-motion:reduce)").matches ? 0 : setInterval(() => go((i + 1) % tabs.length), 5000);
  tabs.forEach((b, k) => b.addEventListener("click", () => { clearInterval(timer); go(k); }));
  tabs[0].parentNode.hidden = false;
}
