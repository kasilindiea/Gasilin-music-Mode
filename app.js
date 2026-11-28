"use strict";

const tones = [
  { label: "03", step: 0 }, { label: "05", step: 2 },
  { label: "07", step: 4 }, { label: "11", step: 8 }, { label: "14", step: 11 }
];
const copy = {
  zh: {
    skip: "跳到正文", navLabel: "主要导航", navIdea: "创作意图", navStructure: "调式结构", navListen: "试听", formatsLabel: "支持的音频格式",
    heroLine: "突然而至，<br><em>无由的失落。</em>",
    heroDescription: "从十七等分的八度中，选出五个音。以不均匀的间距，寻找失衡与伤心的表达。",
    explore: "探索调式", listenLink: "关于试听", createdBy: "设计与命名", orbitCaption: "五个音，十七等分，一个八度。",
    ideaLabel: "创作意图", ideaTitle: "让失衡，<br>成为一种表达。",
    ideaBody: "Gasilin 的创作起点，是一种突兀、没有明确缘由的失落。Kasilindiea 选择这五个音，希望在音乐中留下不安、伤心，以及尚未安定下来的感觉。",
    ideaNote: "这是一种创作意图。实际听感，也取决于旋律、节奏、音色与和声的安排。",
    structureTitle: "五个音的距离", structureIntro: "一个八度等分为 17 步。以主音为起点，听见五个音之间不同的距离。",
    diagramLabel: "一个八度内的音高位置", tonicStart: "主音 · 第 0 步", octaveEnd: "高八度 · 第 17 步",
    diagramHint: "点击圆点，听见五个音的差别。也可以用 Tab 选中，再按回车试听。", gapLabel: "相邻间隔 / 17-EDO 步数",
    gapDescription: "最后的 6 步，连接第五个音与高八度主音。不同的间距，使这五个音呈现出不均匀的分布。",
    relativeLabel: "相对主音的位置", tableCaption: "参考调音", noteHeader: "原选号", stepHeader: "步数",
    tuningNote: "03 号为主音；步数表示每个音相对主音的位置。",
    listenTitle: "留一处，给声音", listenIntro: "用音乐，进一步呈现 Gasilin 的情绪。", comingSoon: "COMING SOON / 即将发布",
    musicPending: "示范音乐准备中", musicPlaceholder: "作品完成后，你可以在这里直接试听。", musicRights: "示范音乐计划仅供试听。商用须事先取得作者许可。",
    creditLabel: "作者", creditBody: "Gasilin 的选音、主音设定与名称由 Kasilindiea 确定。",
    permissionNote: "文字与调音文件的开放许可尚未指定。",
    toneIdle: "竖琴 · 点击圆点试听", toneLoading: "声音加载中…", tonePlaying: "竖琴 · 正在试听", toneError: "声音未能加载，请再点一次。", playTone: "试听",
    backTop: "回到顶部", tonic: "主音", note: "音", originalNote: "原选号", loadError: "试听目录暂时无法加载，请稍后刷新。",
    audioError: "此音频暂时无法播放，请尝试其他浏览器或稍后重试。", audioFallback: "你的浏览器不支持此音频播放器。",
    orbitTitle: "Gasilin：十七等分中的五个音", orbitDescription: "圆周十七个位置中，相对主音的第零、二、四、八和十一步被选中。顺时针相邻间隔为二、二、四、三、六步。"
  },
  en: {
    skip: "Skip to content", navLabel: "Main navigation", navIdea: "The idea", navStructure: "The scale", navListen: "Listen", formatsLabel: "Supported audio formats",
    heroLine: "A sudden sense<br><em>of unexplained loss.</em>",
    heroDescription: "Five tones chosen from seventeen equal divisions of the octave. Uneven distances, exploring imbalance and sadness.",
    explore: "Explore the scale", listenLink: "About listening", createdBy: "Designed & named by", orbitCaption: "Five tones. Seventeen divisions. One octave.",
    ideaLabel: "THE INTENTION", ideaTitle: "Giving imbalance <br>a musical shape.",
    ideaBody: "Gasilin begins with a sudden sense of loss, without an apparent cause. Kasilindiea chose these five tones to explore unease, sadness, and a feeling that has not quite found its resting place.",
    ideaNote: "This is an artistic intention. What a listener feels also depends on melody, rhythm, timbre, and harmony.",
    structureTitle: "The distance between tones", structureIntro: "One octave, divided into 17 equal steps. Starting from the tonic, listen to the uneven distances between five tones.",
    diagramLabel: "Pitch positions within one octave", tonicStart: "Tonic · step 0", octaveEnd: "Octave · step 17",
    diagramHint: "Select a point to hear its tone. You can also use Tab to focus a point and Enter to play it.", gapLabel: "CYCLIC INTERVALS / STEPS OF 17-EDO",
    gapDescription: "The final six steps lead from the fifth tone to the tonic in the next octave. These different gaps give the five tones their uneven distribution.",
    relativeLabel: "Positions from the tonic", tableCaption: "REFERENCE TUNING", noteHeader: "Picker ID", stepHeader: "Steps",
    tuningNote: "Tone 03 is the tonic. Each step number shows a position measured from that tonic.",
    listenTitle: "A place for the sound", listenIntro: "Music will give another expression to Gasilin's emotional intent.", comingSoon: "COMING SOON",
    musicPending: "A demonstration is in preparation", musicPlaceholder: "Listen here when the recording is ready.", musicRights: "Demonstration recordings are planned for listening only. Commercial use requires prior permission from the author.",
    creditLabel: "THE AUTHOR", creditBody: "The selection of tones, tonic, and the name Gasilin were determined by Kasilindiea.",
    permissionNote: "An open license for the text and tuning files has not yet been specified.",
    toneIdle: "Harp · select a point to listen", toneLoading: "Loading sound…", tonePlaying: "Harp · playing", toneError: "Sound could not load. Select a point to retry.", playTone: "Play",
    backTop: "Back to top", tonic: "Tonic", note: "Tone", originalNote: "Picker ID", loadError: "The listening catalog could not be loaded. Please refresh later.",
    audioError: "This audio could not be played. Please try another browser or try again later.", audioFallback: "Your browser does not support this audio player.",
    orbitTitle: "Gasilin: five tones in seventeen equal divisions", orbitDescription: "Of seventeen positions around the circle, steps zero, two, four, eight and eleven from the tonic are selected. The clockwise gaps are two, two, four, three and six steps."
  }
};
let language = "zh";
try { language = new URLSearchParams(location.search).get("lang") || localStorage.getItem("gasilin-language") || "zh"; } catch {}
if (!Object.hasOwn(copy, language)) language = "zh";
let selected = 0;
let tracks = [];
let catalogError = false;
const catalogUrl = new URL("./tracks.json", document.baseURI);
const emptyTrack = document.querySelector(".empty-track").cloneNode(true);
const ns = "http://www.w3.org/2000/svg";

const tonePlayer = document.getElementById("tone-player");
let toneState = "toneIdle";
let playbackRequest = 0;
tonePlayer.volume = 0.8;
function renderToneStatus() {
  const status = document.getElementById("tone-status");
  status.textContent = copy[language][toneState];
  status.dataset.state = toneState;
  document.querySelectorAll(".axis-note").forEach((button, index) => {
    button.classList.toggle("is-playing", toneState === "tonePlaying" && index === selected);
  });
}
function stopTone() {
  playbackRequest++;
  tonePlayer.pause();
  toneState = "toneIdle";
  renderToneStatus();
}
async function playTone(index) {
  selectTone(index);
  const request = ++playbackRequest;
  document.querySelectorAll("#tracks audio").forEach(audio => audio.pause());
  tonePlayer.pause();
  tonePlayer.src = new URL(`./audio/tones/${tones[index].label}.mp3`, document.baseURI).href;
  toneState = "toneLoading";
  renderToneStatus();
  try {
    // Called directly from the user's click or keyboard action, including on iOS.
    await tonePlayer.play();
    if (request !== playbackRequest) return;
    toneState = "tonePlaying";
  } catch (error) {
    if (request !== playbackRequest) return;
    toneState = "toneError";
  }
  renderToneStatus();
}
tonePlayer.addEventListener("ended", () => {
  toneState = "toneIdle";
  renderToneStatus();
});
tonePlayer.addEventListener("error", () => {
  if (toneState === "toneIdle") return;
  toneState = "toneError";
  renderToneStatus();
});
document.addEventListener("visibilitychange", () => {
  if (document.hidden) stopTone();
});

function svgElement(tag, attrs) {
  const el = document.createElementNS(ns, tag);
  Object.entries(attrs).forEach(([name, value]) => el.setAttribute(name, String(value)));
  return el;
}
function circlePoint(step, radius) {
  const angle = step / 17 * Math.PI * 2 - Math.PI / 2;
  return { x: 260 + Math.cos(angle) * radius, y: 260 + Math.sin(angle) * radius };
}
function buildDiagrams() {
  const geometry = document.getElementById("orbit-geometry");
  for (let step = 0; step < 17; step++) {
    const a = circlePoint(step, 177), b = circlePoint(step, 191);
    geometry.append(svgElement("line", {x1:a.x,y1:a.y,x2:b.x,y2:b.y,class:"orbit-tick"}));
    const tick = document.createElement("span");
    tick.className = "axis-tick"; tick.style.left = `${step / 17 * 100}%`; tick.setAttribute("aria-hidden", "true");
    document.getElementById("scale-axis").append(tick);
  }
  tones.forEach((tone, index) => {
    const p = circlePoint(tone.step,184), inner = circlePoint(tone.step,126), label = circlePoint(tone.step,245);
    const next = index < tones.length - 1 ? tones[index + 1].step : 17;
    const arcA = circlePoint(tone.step + .15,205), arcB = circlePoint(next - .15,205);
    geometry.append(svgElement("path", {d:`M ${arcA.x} ${arcA.y} A 205 205 0 0 1 ${arcB.x} ${arcB.y}`,class:"orbit-gap"}));
    geometry.append(svgElement("line",{x1:inner.x,y1:inner.y,x2:p.x,y2:p.y,class:"orbit-ray"}));
    geometry.append(svgElement("circle",{cx:p.x,cy:p.y,r:index === 0 ? 7:5,class:`orbit-node${index === 0 ? " tonic":""}`}));
    const text = svgElement("text",{x:label.x,y:label.y+5,"text-anchor":"middle",class:"orbit-label"});
    text.textContent = tone.label; geometry.append(text);
    const button = document.createElement("button");
    button.type = "button"; button.className = "axis-note"; button.dataset.index = index;
    button.style.left = `${tone.step / 17 * 100}%`;
    const labelEl = document.createElement("span"); labelEl.className = "axis-label"; labelEl.textContent = tone.step; labelEl.setAttribute("aria-hidden", "true");
    button.append(labelEl); button.addEventListener("click", () => playTone(index));
    document.getElementById("scale-axis").append(button);
  });
  const octave = document.createElement("span"); octave.className = "octave-marker"; octave.setAttribute("aria-hidden", "true");
  document.getElementById("scale-axis").append(octave);
}
function selectTone(index) {
  selected = index;
  const tone = tones[index], c = copy[language];
  document.getElementById("selected-label").textContent = language === "zh" ? `${index === 0 ? "主音" : `第 ${index+1} 音`} · ${tone.label} 号` : `${index === 0 ? "Tonic" : `Tone ${index+1}`} · picker ${tone.label}`;
  document.querySelectorAll(".axis-note").forEach((button, i) => {
    button.setAttribute("aria-pressed", String(i === index));
    button.setAttribute("aria-label", `${c.playTone} · ${c.originalNote} ${tones[i].label} · ${tones[i].step} ${c.stepHeader}`);
  });
  document.querySelectorAll("#tone-table tr").forEach((row,i) => row.classList.toggle("selected", i === index));
}
function renderTable() {
  const tbody = document.getElementById("tone-table"); tbody.replaceChildren();
  tones.forEach((tone,index) => {
    const row = document.createElement("tr");
    [tone.label, tone.step].forEach((value,cellIndex) => {
      const td = document.createElement("td"); td.textContent = value;
      if (index === 0 && cellIndex === 0) { const tag = document.createElement("span"); tag.className = "tonic-tag"; tag.textContent = copy[language].tonic; td.append(tag); }
      row.append(td);
    }); tbody.append(row);
  });
}
function localized(value) { return typeof value === "string" ? value : value?.[language] || value?.en || value?.zh || ""; }
function validSource(source) {
  if (!source || typeof source.src !== "string" || !["audio/mpeg", "audio/wav", "audio/x-wav", "audio/wave"].includes(source.type)) return false;
  try { const url = new URL(source.src, catalogUrl); return url.origin === location.origin && /\.(mp3|wav)$/i.test(url.pathname); } catch { return false; }
}
function renderTracks() {
  const target = document.getElementById("tracks");
  target.querySelectorAll("audio").forEach(audio => audio.pause());
  target.replaceChildren();
  if (!tracks.length) {
    const placeholder = emptyTrack.cloneNode(true);
    placeholder.querySelector(".format-pills").setAttribute("aria-label", copy[language].formatsLabel);
    placeholder.querySelectorAll("[data-i18n]").forEach(el => el.textContent = copy[language][el.dataset.i18n]);
    if (catalogError) placeholder.querySelector(".empty-track-copy>p:last-child").textContent = copy[language].loadError;
    target.append(placeholder); return;
  }
  tracks.forEach(track => {
    const article = document.createElement("article"); article.className = "track-card";
    const heading = document.createElement("h3"); heading.textContent = localized(track.title); article.append(heading);
    const description = localized(track.description);
    if (description) { const p = document.createElement("p"); p.textContent = description; article.append(p); }
    const audio = document.createElement("audio"); audio.controls = true; audio.preload = "none";
    audio.setAttribute("controlsList", "nodownload"); audio.setAttribute("aria-label", localized(track.title));
    track.sources.filter(validSource).forEach(source => { const el = document.createElement("source"); el.src = new URL(source.src, catalogUrl).href; el.type = source.type; audio.append(el); });
    audio.append(document.createTextNode(copy[language].audioFallback));
    audio.addEventListener("play", () => { stopTone(); document.querySelectorAll("audio").forEach(other => { if (other !== audio) other.pause(); }); });
    const error = document.createElement("p"); error.className = "track-error"; error.setAttribute("role", "status"); error.hidden = true;
    const showError = () => { error.textContent = copy[language].audioError; error.hidden = false; };
    audio.addEventListener("error", showError);
    const sources = Array.from(audio.querySelectorAll("source")); let failed = 0;
    sources.forEach(source => source.addEventListener("error", () => { failed++; if (failed >= sources.length) showError(); }));
    article.append(audio, error); target.append(article);
  });
}
function setLanguage(next, persist = true) {
  language = next; document.documentElement.lang = next === "zh" ? "zh-CN" : "en";
  document.querySelectorAll("[data-i18n]").forEach(el => { const text = copy[next][el.dataset.i18n]; if (text) el.innerHTML = text; });
  document.querySelectorAll("[data-i18n-aria]").forEach(el => el.setAttribute("aria-label", copy[next][el.dataset.i18nAria]));
  document.querySelectorAll("[data-lang]").forEach(button => button.setAttribute("aria-pressed", String(button.dataset.lang === next)));
  document.getElementById("orbit-title").textContent = copy[next].orbitTitle;
  document.getElementById("orbit-description").textContent = copy[next].orbitDescription;
  renderTable(); selectTone(selected); renderToneStatus(); renderTracks();
  if (persist) {
    try { localStorage.setItem("gasilin-language",next); const url = new URL(location.href); url.searchParams.set("lang",next); history.replaceState(null,"",url); } catch {}
  }
}
buildDiagrams();
document.querySelectorAll("[data-lang]").forEach(button => button.addEventListener("click", () => setLanguage(button.dataset.lang)));
setLanguage(language,false);
fetch(catalogUrl).then(response => { if (!response.ok) throw new Error("Catalog unavailable"); return response.json(); }).then(data => {
  if (!data || !Array.isArray(data.tracks)) throw new Error("Invalid catalog");
  tracks = data.tracks.filter(track => track && localized(track.title) && Array.isArray(track.sources) && track.sources.some(validSource)); renderTracks();
}).catch(() => { catalogError = true; renderTracks(); });
