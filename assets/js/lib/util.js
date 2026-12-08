/* Utilitários compartilhados pelos componentes */
(function () {
  const brl = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });

  const U = {
    preco(v) {
      return brl.format(Math.round(v * 100) / 100).replace(/ /g, " ");
    },

    esc(s) {
      return String(s == null ? "" : s)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
    },

    /* Cria elemento a partir de HTML */
    html(str) {
      const t = document.createElement("template");
      t.innerHTML = str.trim();
      return t.content.firstElementChild;
    },

    $(sel, root = document) {
      return root.querySelector(sel);
    },
    $$(sel, root = document) {
      return Array.from(root.querySelectorAll(sel));
    },

    normalizar(s) {
      return String(s || "")
        .toLowerCase()
        .normalize("NFD")
        .replace(/[̀-ͯ]/g, "");
    },

    movimentoReduzido() {
      return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    },

    /* Resumo curto de um produto para os cards */
    resumo(p, n = 3) {
      const itens = (p.itens || []).filter((i) => !/^personaliza/i.test(i));
      if (!itens.length) return "Consulte os itens pelo WhatsApp.";
      const r = itens.slice(0, n).join(", ");
      return itens.length > n ? r + " e mais." : r + ".";
    },

    personalizavel(p) {
      const pz = p.personalizacao || {};
      return !!(pz.campos && pz.campos.length) || !!(pz.variacoes && pz.variacoes.length) || !!(pz.substituicoes && pz.substituicoes.length);
    },

    /* Trava o scroll da página quando um painel está aberto */
    /* Trava a página por trás de gavetas e janelas.
       No iPhone "overflow: hidden" não basta: a página de fundo continuava rolando junto
       e a gaveta parecia "em zoom". Por isso o corpo fica fixo na posição atual e volta ao soltar. */
    travarScroll(on) {
      const html = document.documentElement;
      const body = document.body;
      const travado = html.classList.contains("sem-scroll");
      if (on && !travado) {
        U._yTravado = window.scrollY;
        body.style.top = `-${U._yTravado}px`;
        html.classList.add("sem-scroll");
      } else if (!on && travado) {
        html.classList.remove("sem-scroll");
        body.style.top = "";
        window.scrollTo({ top: U._yTravado || 0, behavior: "instant" });
      }
    },

    /* Prende o foco do teclado dentro de um painel (modal, gaveta) */
    prenderFoco(container) {
      const sel = 'a[href], button:not([disabled]), input:not([disabled]), textarea, select, [tabindex]:not([tabindex="-1"])';
      function onKey(e) {
        if (e.key !== "Tab") return;
        const els = U.$$(sel, container).filter((el) => el.offsetParent !== null);
        if (!els.length) return;
        const first = els[0], last = els[els.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
      container.addEventListener("keydown", onKey);
      return () => container.removeEventListener("keydown", onKey);
    },

    imagem(img, alt, opts = {}) {
      if (!img) return "";
      const { classe = "", eager = false, sizes = "" } = opts;
      return `<img class="${classe}" src="${U.esc(img.src)}" alt="${U.esc(alt)}" width="${img.w}" height="${img.h}" ${
        eager ? 'fetchpriority="high"' : 'loading="lazy"'
      } decoding="async" ${sizes ? `sizes="${sizes}"` : ""}>`;
    },

    hojeISO(diasAFrente = 0) {
      const d = new Date();
      d.setDate(d.getDate() + diasAFrente);
      const pad = (n) => String(n).padStart(2, "0");
      return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
    },

    dataBR(iso) {
      if (!iso) return "";
      const [y, m, d] = iso.split("-");
      return `${d}/${m}/${y}`;
    },
  };

  window.U = U;
})();
