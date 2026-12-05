// Monta a página a partir de js/conteudo.js. Normalmente não precisa editar aqui.
(function () {
  var C = window.CONTEUDO;

  function el(tag, attrs, filhos) {
    var e = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) {
      if (k === "texto") e.textContent = attrs[k];
      else e.setAttribute(k, attrs[k]);
    });
    (filhos || []).forEach(function (f) { if (f) e.appendChild(f); });
    return e;
  }

  // textos simples
  document.querySelectorAll("[data-campo]").forEach(function (n) {
    var v = C[n.dataset.campo];
    if (v) n.textContent = v;
  });
  document.title = C.nome + " · Portfólio";
  var foto = document.getElementById("foto");
  foto.src = C.foto;
  foto.alt = "Foto de " + C.nome;

  // sobre
  var bio = document.getElementById("bio");
  C.bio.forEach(function (p) { bio.appendChild(el("p", { texto: p })); });
  var hab = document.getElementById("habilidades");
  C.habilidades.forEach(function (h) { hab.appendChild(el("li", { texto: h })); });

  // projetos
  var lista = document.getElementById("lista-projetos");
  C.projetos.forEach(function (p, i) {
    var capa = p.imagem
      ? el("img", { src: p.imagem, alt: p.titulo, loading: "lazy" })
      : el("div", { class: "capa-vazia", texto: String(i + 1).padStart(2, "0") });
    var links = el("div", { class: "card-links" }, [
      p.link ? el("a", { href: p.link, target: "_blank", rel: "noopener", texto: "Ver projeto ↗" }) : null,
      p.codigo ? el("a", { href: p.codigo, target: "_blank", rel: "noopener", texto: "Código ↗" }) : null,
    ]);
    var tags = el("ul", { class: "chips chips-pequenos" },
      (p.tags || []).map(function (t) { return el("li", { texto: t }); }));
    var card = el("article", { class: "card revelar", style: "--atraso:" + i * 80 + "ms" }, [
      el("div", { class: "card-capa" }, [capa]),
      el("div", { class: "card-corpo" }, [
        el("h3", { texto: p.titulo }),
        el("p", { texto: p.descricao }),
        tags,
        links,
      ]),
    ]);
    lista.appendChild(card);
  });

  // contato
  var email = document.getElementById("email");
  email.href = "mailto:" + C.contato.email;
  var redes = document.getElementById("redes");
  C.contato.links.forEach(function (l) {
    redes.appendChild(el("li", {}, [el("a", { href: l.url, target: "_blank", rel: "noopener", texto: l.nome })]));
  });
  document.getElementById("ano").textContent = new Date().getFullYear();

  // menu mobile
  var menuBtn = document.querySelector(".menu-btn");
  var navLinks = document.querySelector(".nav-links");
  menuBtn.addEventListener("click", function () {
    var aberto = navLinks.classList.toggle("aberto");
    menuBtn.setAttribute("aria-expanded", aberto);
  });
  navLinks.querySelectorAll("a").forEach(function (a) {
    a.addEventListener("click", function () { navLinks.classList.remove("aberto"); });
  });

  // tema claro/escuro
  document.querySelector(".tema-btn").addEventListener("click", function () {
    var novo = document.documentElement.dataset.tema === "claro" ? "escuro" : "claro";
    document.documentElement.dataset.tema = novo;
    localStorage.setItem("tema", novo);
  });

  // animação ao rolar
  var alvos = document.querySelectorAll(".revelar");
  if ("IntersectionObserver" in window) {
    var obs = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("visivel"); obs.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    alvos.forEach(function (a) { obs.observe(a); });
  } else {
    alvos.forEach(function (a) { a.classList.add("visivel"); });
  }
})();
