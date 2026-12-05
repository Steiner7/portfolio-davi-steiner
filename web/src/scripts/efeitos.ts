const reduzido = matchMedia("(prefers-reduced-motion: reduce)").matches;
const ponteiroFino = matchMedia("(pointer: fine)").matches;
const raiz = document.documentElement;

function navegacao() {
  const nav = document.querySelector<HTMLElement>("[data-nav]");
  const menu = document.querySelector<HTMLElement>("[data-menu]");
  const botao = document.querySelector<HTMLButtonElement>("[data-menu-btn]");
  if (!nav || !menu || !botao) return;

  const aoRolar = () => nav.classList.toggle("rolado", scrollY > 30);
  aoRolar();
  addEventListener("scroll", aoRolar, { passive: true });

  const alternar = (abrir: boolean) => {
    menu.classList.toggle("aberto", abrir);
    botao.setAttribute("aria-expanded", String(abrir));
    botao.setAttribute("aria-label", abrir ? "Fechar menu" : "Abrir menu");
    document.body.style.overflow = abrir ? "hidden" : "";
  };
  botao.addEventListener("click", () => alternar(!menu.classList.contains("aberto")));
  menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => alternar(false)));
  addEventListener("keydown", (e) => e.key === "Escape" && alternar(false));

  const links = [...menu.querySelectorAll<HTMLAnchorElement>('a[href*="#"]:not(.btn)')];
  const secoes = links
    .map((a) => document.getElementById(a.hash.slice(1)))
    .filter((s): s is HTMLElement => Boolean(s));
  if (!secoes.length) return;
  const observador = new IntersectionObserver(
    (entradas) => {
      entradas.forEach((e) => {
        if (!e.isIntersecting) return;
        links.forEach((a) => a.classList.toggle("ativo", a.hash === `#${e.target.id}`));
      });
    },
    { rootMargin: "-45% 0px -50% 0px" },
  );
  secoes.forEach((s) => observador.observe(s));
}

function tema() {
  const botao = document.querySelector<HTMLButtonElement>("[data-tema-btn]");
  botao?.addEventListener("click", () => {
    const novo = raiz.dataset.tema === "claro" ? "escuro" : "claro";
    const aplicar = () => {
      raiz.dataset.tema = novo;
      localStorage.setItem("tema", novo);
    };
    const doc = document as Document & { startViewTransition?: (cb: () => void) => unknown };
    if (doc.startViewTransition && !reduzido) doc.startViewTransition(aplicar);
    else aplicar();
  });
}

function revelar() {
  const elementos = document.querySelectorAll<HTMLElement>(".revelar");
  if (reduzido) {
    elementos.forEach((el) => el.classList.add("visivel"));
    return;
  }
  const observador = new IntersectionObserver(
    (entradas) => {
      entradas.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.classList.add("visivel");
        observador.unobserve(e.target);
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
  );
  elementos.forEach((el) => observador.observe(el));
}

function digitar() {
  const alvo = document.querySelector<HTMLElement>("[data-digitar]");
  if (!alvo || reduzido) return;
  const frases: string[] = JSON.parse(alvo.dataset.frases ?? "[]");
  if (frases.length < 2) return;

  let indice = 0;
  let letras = frases[0].length;
  let apagando = true;

  const passo = () => {
    const frase = frases[indice];
    letras += apagando ? -1 : 1;
    alvo.textContent = frase.slice(0, letras);

    let espera = apagando ? 35 : 70;
    if (!apagando && letras === frase.length) {
      apagando = true;
      espera = 2200;
    } else if (apagando && letras === 0) {
      apagando = false;
      indice = (indice + 1) % frases.length;
      espera = 350;
    }
    setTimeout(passo, espera);
  };
  setTimeout(passo, 2600);
}

function ponteiro() {
  if (!ponteiroFino || reduzido) return;
  let quadro = 0;
  addEventListener(
    "pointermove",
    (e) => {
      cancelAnimationFrame(quadro);
      quadro = requestAnimationFrame(() => {
        raiz.style.setProperty("--mx", `${e.clientX}px`);
        raiz.style.setProperty("--my", `${e.clientY}px`);
      });
    },
    { passive: true },
  );

  document.querySelectorAll<HTMLElement>("[data-holofote]").forEach((el) => {
    el.addEventListener("pointermove", (e) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty("--hx", `${e.clientX - r.left}px`);
      el.style.setProperty("--hy", `${e.clientY - r.top}px`);
    });
  });

  document.querySelectorAll<HTMLElement>("[data-tilt]").forEach((el) => {
    el.addEventListener("pointermove", (e) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width;
      const y = (e.clientY - r.top) / r.height;
      el.style.transform = `perspective(900px) rotateY(${(x - 0.5) * 12}deg) rotateX(${(0.5 - y) * 12}deg)`;
      el.style.setProperty("--gx", `${x * 100}%`);
      el.style.setProperty("--gy", `${y * 100}%`);
    });
    el.addEventListener("pointerleave", () => (el.style.transform = ""));
  });

  document.querySelectorAll<HTMLElement>("[data-magnetico]").forEach((el) => {
    el.addEventListener("pointermove", (e) => {
      const r = el.getBoundingClientRect();
      const x = e.clientX - r.left - r.width / 2;
      const y = e.clientY - r.top - r.height / 2;
      el.style.transform = `translate(${x * 0.2}px, ${y * 0.3}px)`;
    });
    el.addEventListener("pointerleave", () => (el.style.transform = ""));
  });
}

function linhaDoTempo() {
  const linha = document.querySelector<HTMLElement>("[data-linha-tempo]");
  if (!linha) return;
  const atualizar = () => {
    const r = linha.getBoundingClientRect();
    const progresso = (innerHeight * 0.6 - r.top) / r.height;
    linha.style.setProperty("--p", String(Math.min(Math.max(progresso, 0), 1)));
  };
  atualizar();
  addEventListener("scroll", atualizar, { passive: true });
}

navegacao();
tema();
revelar();
digitar();
ponteiro();
linhaDoTempo();
