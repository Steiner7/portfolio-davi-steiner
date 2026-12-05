const TEMPO_AUTOPLAY = 6000;

export function iniciarCarrossel(raiz: HTMLElement) {
  const trilho = raiz.querySelector<HTMLElement>("[data-trilho]")!;
  const slides = [...raiz.querySelectorAll<HTMLElement>("[data-slide]")];
  const pontos = [...raiz.querySelectorAll<HTMLButtonElement>("[data-ponto]")];
  const atualEl = raiz.querySelector<HTMLElement>("[data-atual]")!;
  const total = slides.length;
  const reduzido = matchMedia("(prefers-reduced-motion: reduce)").matches;

  let ativo = 0;
  let timer: number | undefined;
  let visivel = false;
  let pausado = false;

  raiz.style.setProperty("--tempo", `${TEMPO_AUTOPLAY}ms`);

  const deslocamento = (i: number) => {
    let d = i - ativo;
    if (total > 2) {
      if (d > total / 2) d -= total;
      if (d < -total / 2) d += total;
    }
    return d;
  };

  function render() {
    slides.forEach((slide, i) => {
      const d = deslocamento(i);
      const abs = Math.abs(d);
      slide.style.setProperty("--d", String(d));
      slide.style.setProperty("--abs", String(Math.min(abs, 3)));
      slide.classList.toggle("ativo", d === 0);
      slide.classList.toggle("oculto", abs > 2);
      slide.setAttribute("aria-hidden", String(d !== 0));
      slide.querySelectorAll<HTMLElement>("a, button").forEach((el) => (el.tabIndex = d === 0 ? 0 : -1));
    });
    pontos.forEach((p, i) => p.setAttribute("aria-selected", String(i === ativo)));
    atualEl.textContent = String(ativo + 1).padStart(2, "0");
  }

  function ir(i: number) {
    ativo = (i + total) % total;
    render();
    agendar();
  }

  function reiniciarBarra() {
    const barra = pontos[ativo]?.firstElementChild as HTMLElement | undefined;
    if (!barra) return;
    barra.style.animation = "none";
    void barra.offsetWidth;
    barra.style.animation = "";
  }

  function agendar() {
    window.clearTimeout(timer);
    const parado = reduzido || pausado || !visivel || total < 2;
    raiz.classList.toggle("pausado", parado);
    reiniciarBarra();
    if (parado) return;
    timer = window.setTimeout(() => ir(ativo + 1), TEMPO_AUTOPLAY);
  }

  function pausar(valor: boolean) {
    if (pausado === valor) return;
    pausado = valor;
    agendar();
  }

  raiz.querySelector("[data-anterior]")!.addEventListener("click", () => ir(ativo - 1));
  raiz.querySelector("[data-proximo]")!.addEventListener("click", () => ir(ativo + 1));
  pontos.forEach((p, i) => p.addEventListener("click", () => ir(i)));

  raiz.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") ir(ativo + 1);
    else if (e.key === "ArrowLeft") ir(ativo - 1);
    else return;
    e.preventDefault();
  });

  raiz.addEventListener("mouseenter", () => pausar(true));
  raiz.addEventListener("mouseleave", () => pausar(false));
  raiz.addEventListener("focusin", () => pausar(true));
  raiz.addEventListener("focusout", (e) => {
    if (!raiz.contains(e.relatedTarget as Node)) pausar(false);
  });

  let inicioX = 0;
  let deltaX = 0;
  let arrastando = false;
  let moveu = false;

  trilho.addEventListener("pointerdown", (e) => {
    if (e.button !== 0) return;
    arrastando = true;
    moveu = false;
    inicioX = e.clientX;
    deltaX = 0;
  });

  trilho.addEventListener("dragstart", (e) => e.preventDefault());

  trilho.addEventListener("pointermove", (e) => {
    if (!arrastando) return;
    deltaX = e.clientX - inicioX;
    if (!moveu && Math.abs(deltaX) > 6) {
      moveu = true;
      trilho.classList.add("arrastando");
      trilho.setPointerCapture(e.pointerId);
    }
    if (!moveu) return;
    slides.forEach((s) => s.style.setProperty("--arrasto", `${deltaX * 0.6}px`));
  });

  const soltar = () => {
    if (!arrastando) return;
    arrastando = false;
    trilho.classList.remove("arrastando");
    slides.forEach((s) => s.style.removeProperty("--arrasto"));
    if (Math.abs(deltaX) > 60) ir(deltaX < 0 ? ativo + 1 : ativo - 1);
  };
  trilho.addEventListener("pointerup", soltar);
  trilho.addEventListener("pointercancel", soltar);
  trilho.addEventListener("lostpointercapture", soltar);

  slides.forEach((slide, i) => {
    slide.addEventListener(
      "click",
      (e) => {
        if (i === ativo && !moveu) return;
        e.preventDefault();
        e.stopPropagation();
        if (!moveu) ir(i);
      },
      true,
    );
  });

  new IntersectionObserver(
    ([entrada]) => {
      visivel = entrada.isIntersecting;
      agendar();
    },
    { threshold: 0.35 },
  ).observe(raiz);

  render();
  agendar();
}
