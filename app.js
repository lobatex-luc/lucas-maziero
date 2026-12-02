"use strict";
const config = window.SITE;
const $ = (s, parent = document) => parent.querySelector(s);
const all = (s, parent = document) => Array.from(parent.querySelectorAll(s));
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
const menu = $(".menu");
function closeMenu() {
  $("#main-nav").classList.remove("open");
  menu.setAttribute("aria-expanded", "false");
  menu.setAttribute("aria-label", "Abrir menu");
}
menu.onclick = () => {
  const open = $("#main-nav").classList.toggle("open");
  menu.setAttribute("aria-expanded", String(open));
  menu.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
};
$("#main-nav").addEventListener("click", closeMenu);
document.addEventListener("keydown", e => { if (e.key === "Escape") closeMenu(); });
const appointment = new URL($(".float").href);
function messageURL(message, campaign) {
  const url = new URL(appointment);
  url.searchParams.set("text", message);
  url.searchParams.set("utm_campaign", campaign);
  return url.href;
}
function make(tag, text, className) {
  const el = document.createElement(tag);
  if (text !== undefined) el.textContent = text;
  if (className) el.className = className;
  return el;
}
function external(text, url, classes) {
  const a = make("a", text, classes);
  a.href = url;
  a.target = "_blank";
  a.rel = "noopener noreferrer";
  return a;
}
const regions = [
  ["Pescoço","no pescoço",50,14.77,"Você pode perceber incômodo ao olhar para os lados ou depois de um dia no computador.","Conversamos sobre o início da queixa e observamos como você movimenta o pescoço."],
  ["Ombros","nos ombros",32.5,19.32,"Alcançar uma prateleira ou vestir uma camiseta pode chamar atenção para essa região.","Observamos os movimentos dos braços e conversamos sobre as tarefas que trazem incômodo."],
  ["Costas altas","nas costas altas",50,24.77,"Algumas pessoas notam desconforto entre as escápulas depois de muito tempo na mesma posição.","Podemos observar a mobilidade do tronco e como a sensação muda ao variar a posição."],
  ["Lombar","na região lombar",50,36.36,"É comum relatar incômodo ao levantar da cadeira, ficar em pé ou carregar objetos.","Conversamos sobre quando a dor aparece e observamos os movimentos que fazem parte do seu dia."],
  ["Quadril","no quadril",40.83,45.45,"Caminhar, subir escadas ou se virar na cama pode incomodar essa região.","Conversamos sobre apoio, caminhada e as atividades que você gostaria de retomar."],
  ["Pernas","nas pernas",41.67,60.68,"Você pode notar incômodo ao caminhar, sentar ou mudar de posição.","O Lucas pergunta onde começou, como a sensação se distribui e se é preciso buscar outra avaliação."]
];
function selectRegion(index) {
  const [title, phrase, , , common, assessment] = regions[index];
  all("[data-pain]").forEach(b => b.setAttribute("aria-pressed", String(Number(b.dataset.pain) === index)));
  const link = external("Falar com o Lucas sobre isso", messageURL("Olá, vim do site e sinto dor " + phrase + ". Quero saber mais.", "mapa"), "text-cta");
  $("#pain-card").replaceChildren(make("h3", title), make("p", common), make("p", assessment), link);
}
regions.forEach(([title, , x, y], index) => {
  const opt = make("button", title);
  const spot = make("button", undefined, "spot");
  spot.style.left = x + "%";
  spot.style.top = y + "%";
  spot.setAttribute("aria-label", title);
  [opt, spot].forEach(b => {
    b.type = "button";
    b.dataset.pain = index;
    b.setAttribute("aria-controls", "pain-card");
    b.onclick = () => selectRegion(index);
  });
  $("#hotspots").append(spot);
  $("#choices").append(opt);
});
selectRegion(3);

// Respostas ficam apenas na memória desta aba. Nunca são incluídas na URL ou em eventos de medição.
const questions = [
  ["Quantas horas do seu dia você passa sentado?", ["Menos de 3 horas","De 3 a 6 horas","Mais de 6 horas"]],
  ["Quanto do seu trabalho envolve celular ou computador?", ["Pouco ou nenhum","Parte do dia","A maior parte do dia"]],
  ["Você costuma acordar com dor?", ["Raramente ou nunca","Algumas vezes","Com frequência"]],
  ["Com que frequência você pratica esporte ou atividade física?", ["Na maioria das semanas","De vez em quando","Não tenho praticado"]],
  ["Há quanto tempo percebe essa dor?", ["Não sinto dor atualmente","Começou nas últimas semanas","Há mais de um mês"]]
];
let answers = [];
let question = 0;
function renderQuiz(focus = false) {
  const quiz = $("#quiz");
  quiz.replaceChildren();
  if (question === questions.length) {
    const [hours, screen, morning, exercise, duration] = answers;
    let orientation = "Observe em quais momentos do dia você se movimenta com mais conforto.";
    if (hours === 2 || screen === 2) orientation = "O tempo sentado ou em frente às telas apareceu na sua rotina. Observe quando consegue variar de posição.";
    if (morning === 2 || duration === 2) orientation = "Você mencionou incômodo frequente ao acordar ou dor que já dura algum tempo. Vale conversar sobre essa experiência em uma avaliação individual.";
    if (exercise === 2) orientation += " Uma conversa também pode ajudar a escolher movimentos que façam sentido para você.";
    const heading = make("h3","Seu perfil de sobrecarga");
    const again = make("button","Refazer o teste","under");
    again.onclick = () => { answers = []; question = 0; renderQuiz(true); };
    const controls = make("div",undefined,"actions");
    controls.append(external("Agendar uma avaliação", appointment, "button primary"), again);
    quiz.append(make("span","Orientação sobre a rotina","micro"), heading, make("p",orientation), make("p","Este resumo não mede risco nem identifica a causa de uma dor."),controls);
  } else {
    const [title, options] = questions[question];
    const track = make("div", undefined, "track");
    questions.forEach((_,i) => track.append(make("i",undefined,i <= question ? "on" : "")));
    const opts = make("div",undefined,"quiz-options");
    const next = make("button",question === 4 ? "Ver minha orientação" : "Continuar","button primary");
    next.disabled = answers[question] === undefined;
    options.forEach((t,i) => {
      const b = make("button",t);
      b.setAttribute("aria-pressed", String(answers[question] === i));
      b.onclick = () => {
        answers[question] = i;
        all("button", opts).forEach((el,n) => el.setAttribute("aria-pressed", String(i === n)));
        next.disabled = false;
      };
      opts.append(b);
    });
    const back = make("button","Voltar","under");
    back.disabled = question === 0;
    back.onclick = () => { question--; renderQuiz(true); };
    next.onclick = () => { question++; renderQuiz(true); };
    const nav = make("div", undefined, "quiz-nav");
    nav.append(back,next);
    quiz.append(make("span","Pergunta " + (question + 1) + " de 5","micro"),track,make("h3",title),opts,nav);
  }
  const h = $("h3",quiz);
  h.tabIndex = -1;
  if (focus) h.focus({preventScroll:true});
}
renderQuiz();

const movements = [
  ["Abra o peito","Apoie os pés no chão. Abra os braços com suavidade e leve os ombros um pouco para trás. Relaxe e repita."],
  ["Gire o tronco","Cruze os braços sobre o peito. Com o quadril apoiado, vire suavemente para um lado, volte ao centro e alterne."],
  ["Movimente o tornozelo","Estenda uma perna até onde for confortável. Aponte o pé e traga a ponta de volta. Troque de perna."]
];
let remaining = 60000, deadline = 0, interval = null, previousStep = -1;
function drawTimer() {
  const seconds = Math.max(0, Math.ceil(remaining / 1000));
  $("#time").textContent = seconds === 60 ? "01:00" : "00:" + String(seconds).padStart(2,"0");
  const step = remaining <= 0 ? 3 : Math.min(2,Math.floor((60000 - remaining) / 20000));
  if (step === previousStep) return;
  previousStep = step;
  $("#stretch-step").textContent = step === 3 ? "Pausa concluída" : "Movimento " + (step + 1) + " de 3";
  $("#stretch-name").textContent = step === 3 ? "Pausa concluída" : movements[step][0];
  $("#stretch-text").textContent = step === 3 ? "Volte à sua atividade no seu ritmo." : movements[step][1];
  $("#stretch-img").src = "assets/stretch-" + (Math.min(2, step) + 1) + ".svg";
}
function stopTimer() { clearInterval(interval); interval = null; }
function tick() {
  remaining = Math.max(0, deadline - performance.now());
  if (!remaining) { stopTimer(); $("#timer-toggle").textContent = "Repetir pausa"; }
  drawTimer();
}
$("#timer-toggle").onclick = () => {
  if (interval !== null) { tick(); stopTimer(); if (remaining) $("#timer-toggle").textContent = "Continuar pausa"; return; }
  if (!remaining) remaining = 60000;
  deadline = performance.now() + remaining;
  interval = setInterval(tick,200);
  $("#timer-toggle").textContent = "Pausar";
  tick();
};
$("#timer-reset").onclick = () => { stopTimer(); remaining = 60000; drawTimer(); $("#timer-toggle").textContent = "Iniciar pausa"; };
drawTimer();

function filled(value) { return Boolean(value && !value.startsWith("[")); }
all(".profile dd").forEach((el,i) => el.textContent = [config.formacao,config.registro,config.experiencia][i]);
config.depoimentos.filter(filled).forEach(text => {
  $("#quotes").hidden = false;
  $("#quote-list").append(make("blockquote",text));
});
$("#address").textContent = config.endereco;
$("#hours").textContent = config.horarios;
const address = filled(config.endereco) ? config.endereco + ", Santa Fé do Sul, SP" : "Santa Fé do Sul, SP";
if (filled(config.endereco)) {
  $("#directions").href = "https://www.google.com/maps/dir/?api=1&destination=" + encodeURIComponent(address) + "&utm_source=site";
  $("#map-desc").textContent = address;
} else {
  $("#directions").href = messageURL("Olá, vim do site. Pode me enviar o endereço do consultório em Santa Fé do Sul e explicar como chegar?", "como_chegar");
}
$("#load-map").onclick = () => {
  const iframe = make("iframe");
  iframe.title = "Mapa de " + address;
  iframe.referrerPolicy = "no-referrer";
  iframe.src = "https://maps.google.com/maps?q=" + encodeURIComponent(address) + "&output=embed&z=" + (filled(config.endereco) ? 16 : 12);
  $("#map").replaceChildren(iframe);
  iframe.focus();
};
const guideRegions = all("[data-guide]");
const guideLinks = all(".guide nav a");
const bones = all(".rail-spine .bone");
let currentRegion = "";
let frame = 0;
function updateGuide() {
  frame = 0;
  const distance = document.documentElement.scrollHeight - innerHeight;
  const progress = Math.max(0, Math.min(1, scrollY / Math.max(1,distance)));
  const marker = innerHeight * .36;
  const active = progress >= .985 ? "Cóccix" : (guideRegions.filter(s => s.getBoundingClientRect().top <= marker).at(-1) || guideRegions[0]).dataset.guide;
  document.documentElement.style.setProperty("--progress", progress);
  document.documentElement.style.setProperty("--misalign", 1 - progress);
  if (active === currentRegion) return;
  currentRegion = active;
  $(".guide").dataset.active = active;
  $(".guide").classList.toggle("armed",active === "Cóccix");
  guideLinks.forEach(a => {
    if (a.getAttribute("aria-label") === active) a.setAttribute("aria-current","location");
    else a.removeAttribute("aria-current");
  });
  bones.forEach(b => b.classList.toggle("lit", b.dataset.region === active));
}
function scheduleGuide() { if (!frame) frame = requestAnimationFrame(updateGuide); }
window.addEventListener("scroll",scheduleGuide,{passive:true});
window.addEventListener("resize",scheduleGuide);
window.addEventListener("load",scheduleGuide);
updateGuide();
const art = $(".portrait");
function moveSpine(x,y) {
  if (reduced.matches) return;
  $(".hero-spine").style.setProperty("--mx", x + "px");
  $(".hero-spine").style.setProperty("--my", y + "px");
}
art.addEventListener("pointermove", e => {
  const b = art.getBoundingClientRect();
  moveSpine(((e.clientX-b.left)/b.width-.5)*8, ((e.clientY-b.top)/b.height-.5)*6);
},{passive:true});
art.addEventListener("pointerleave", () => moveSpine(0,0));
if ("DeviceOrientationEvent" in window && typeof DeviceOrientationEvent.requestPermission !== "function") {
  window.addEventListener("deviceorientation", e => {
    if (scrollY < innerHeight && e.gamma != null) moveSpine(Math.max(-4,Math.min(4,e.gamma/10)),0);
  }, {passive:true});
}
if ("IntersectionObserver" in window && !reduced.matches) {
  const observer = new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("arrived"); observer.unobserve(e.target); }
  }), {threshold:.12});
  all(".stage,.timeline li").forEach(el => observer.observe(el));
}

const privacy = $("#privacy");
$("#privacy-open").onclick = () => privacy.showModal();
privacy.addEventListener("click", e => { if (e.target === privacy) privacy.close(); });
const gaEnabled = /^G-[A-Z0-9]+$/.test(config.analytics);
const metaEnabled = /^\d{8,20}$/.test(config.pixel);
if (gaEnabled || metaEnabled) {
  const consentKey = "lm-consent-v1";
  const banner = $("#consent");
  let choice = null;
  try { choice = localStorage.getItem(consentKey); } catch { /* Navegação privada. */ }
  // Página isolada: os fornecedores não observam cliques ou respostas nos controles da página principal.
  function visit() {
    if ($("#measurement")) return;
    const f = make("iframe");
    f.id = "measurement";
    f.title = "Medição de visita autorizada";
    f.hidden = true;
    f.referrerPolicy = "no-referrer";
    f.src = "medicao.html";
    document.body.append(f);
  }
  function decide(allow) {
    try { localStorage.setItem(consentKey, allow ? "yes" : "no"); } catch { /* Vale nesta visita. */ }
    banner.hidden = true;
    if (allow) visit(); else $("#measurement")?.remove();
  }
  $("#tracking-note").textContent = "A medição opcional registra visitas após o seu aceite. Os fornecedores habilitados são " + [gaEnabled && "Google Analytics",metaEnabled && "Meta Pixel"].filter(Boolean).join(" e ") + ". Guardamos sua preferência no navegador. Você pode alterá-la a qualquer momento.";
  $("#preferences").hidden = false;
  $("#preferences").onclick = () => { privacy.close(); banner.hidden = false; $("#reject").focus(); };
  $("#accept").onclick = () => decide(true);
  $("#reject").onclick = () => decide(false);
  if (choice === "yes") visit();
  else banner.hidden = choice === "no";
}
