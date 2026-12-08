/*
 * ILUSTRAÇÕES 2D (SVG) E ÍCONES
 * Personagens chapados com a mesma paleta e traço: sem gradientes, sem sombras 3D.
 * Uso: Ilustracoes.rena(), Ilustracoes.icone("carrinho"), etc. Retornam strings SVG.
 */
(function () {
  const C = {
    pinho: "#1d4a3b",
    pinhoClaro: "#2f6b55",
    pinhoEscuro: "#123328",
    berry: "#b4233c",
    berryEscuro: "#8c1a2e",
    ouro: "#d4ac55",
    ouroClaro: "#ecd497",
    neve: "#fffdf8",
    pele: "#f3c9a6",
    rosado: "#ec9a9a",
    caramelo: "#a8714a",
    caramelEscuro: "#7d5136",
    creme: "#ead2b4",
    tinta: "#2a1e18",
  };

  const svg = (vb, body, cls = "", label = "") =>
    `<svg class="ilu ${cls}" viewBox="${vb}" xmlns="http://www.w3.org/2000/svg" ${
      label ? `role="img" aria-label="${label}"` : 'aria-hidden="true" focusable="false"'
    }>${body}</svg>`;

  const Ilustracoes = {
    cores: C,

    rena(cls = "") {
      return svg(
        "0 0 160 200",
        `
        <g stroke="${C.caramelEscuro}" stroke-width="7" stroke-linecap="round" fill="none">
          <path d="M60 44 C54 30 54 18 47 8"/><path d="M54 28 C46 26 40 20 37 12"/>
          <path d="M100 44 C106 30 106 18 113 8"/><path d="M106 28 C114 26 120 20 123 12"/>
        </g>
        <ellipse cx="49" cy="58" rx="15" ry="7" transform="rotate(-28 49 58)" fill="${C.caramelo}"/>
        <ellipse cx="111" cy="58" rx="15" ry="7" transform="rotate(28 111 58)" fill="${C.caramelo}"/>
        <ellipse cx="49" cy="58" rx="8" ry="3.2" transform="rotate(-28 49 58)" fill="${C.creme}"/>
        <ellipse cx="111" cy="58" rx="8" ry="3.2" transform="rotate(28 111 58)" fill="${C.creme}"/>
        <ellipse cx="80" cy="150" rx="38" ry="36" fill="${C.caramelo}"/>
        <ellipse cx="80" cy="158" rx="22" ry="24" fill="${C.creme}"/>
        <rect x="52" y="176" width="14" height="20" rx="6" fill="${C.caramelEscuro}"/>
        <rect x="94" y="176" width="14" height="20" rx="6" fill="${C.caramelEscuro}"/>
        <rect x="52" y="188" width="14" height="8" rx="3" fill="${C.tinta}"/>
        <rect x="94" y="188" width="14" height="8" rx="3" fill="${C.tinta}"/>
        <ellipse cx="80" cy="72" rx="31" ry="33" fill="${C.caramelo}"/>
        <ellipse cx="80" cy="92" rx="21" ry="15" fill="${C.creme}"/>
        <circle cx="68" cy="66" r="4" fill="${C.tinta}"/><circle cx="92" cy="66" r="4" fill="${C.tinta}"/>
        <circle cx="69.4" cy="64.6" r="1.3" fill="${C.neve}"/><circle cx="93.4" cy="64.6" r="1.3" fill="${C.neve}"/>
        <circle cx="60" cy="80" r="5" fill="${C.rosado}" opacity=".55"/><circle cx="100" cy="80" r="5" fill="${C.rosado}" opacity=".55"/>
        <circle cx="80" cy="83" r="8.5" fill="${C.berry}"/><circle cx="77" cy="80" r="2.4" fill="${C.neve}" opacity=".8"/>
        <path d="M74 97 Q80 101 86 97" stroke="${C.tinta}" stroke-width="2.4" fill="none" stroke-linecap="round"/>
        <path d="M48 110 Q80 124 112 110 L112 121 Q80 135 48 121 Z" fill="${C.berry}"/>
        <path d="M94 122 L104 150 L92 152 L86 126 Z" fill="${C.berry}"/>
        <path d="M95 132 L101 131 M97 141 L103 140" stroke="${C.ouroClaro}" stroke-width="3" stroke-linecap="round"/>
        <path d="M60 115 L60 125 M72 118 L72 128 M88 118 L88 128 M100 115 L100 125" stroke="${C.ouroClaro}" stroke-width="3" stroke-linecap="round"/>
        `,
        cls
      );
    },

    noel(cls = "") {
      return svg(
        "0 0 160 170",
        `
        <path d="M34 70 C40 30 70 12 104 18 C124 22 136 40 138 58 L146 74 C140 78 132 76 128 70 L124 66 C112 60 64 60 34 70 Z" fill="${C.berry}"/>
        <path d="M104 18 C124 22 136 40 138 58" stroke="${C.berryEscuro}" stroke-width="6" fill="none" stroke-linecap="round" opacity=".5"/>
        <circle cx="146" cy="78" r="11" fill="${C.neve}"/>
        <ellipse cx="80" cy="96" rx="40" ry="38" fill="${C.pele}"/>
        <path d="M30 70 Q80 52 130 70 Q132 84 126 88 Q80 72 34 88 Q28 82 30 70 Z" fill="${C.neve}"/>
        <path d="M40 104 C34 132 52 160 80 162 C108 160 126 132 120 104 C110 116 100 120 80 120 C60 120 50 116 40 104 Z" fill="${C.neve}"/>
        <path d="M80 112 C72 106 58 108 54 116 C64 114 72 118 80 116 C88 118 96 114 106 116 C102 108 88 106 80 112 Z" fill="#f1ece3"/>
        <circle cx="80" cy="106" r="7" fill="${C.rosado}"/>
        <path d="M62 94 Q67 89 72 94 M88 94 Q93 89 98 94" stroke="${C.tinta}" stroke-width="3" fill="none" stroke-linecap="round"/>
        <circle cx="56" cy="104" r="6" fill="${C.rosado}" opacity=".55"/><circle cx="104" cy="104" r="6" fill="${C.rosado}" opacity=".55"/>
        `,
        cls
      );
    },

    presente(cls = "", cor = C.berry) {
      return svg(
        "0 0 140 140",
        `
        <rect x="18" y="58" width="104" height="74" rx="8" fill="${cor}"/>
        <rect x="10" y="42" width="120" height="26" rx="7" fill="${cor === C.berry ? C.berryEscuro : C.pinhoEscuro}"/>
        <rect x="61" y="42" width="18" height="90" fill="${C.ouro}"/>
        <path d="M70 42 C52 18 30 22 34 36 C37 46 56 44 70 42 Z" fill="${C.ouro}"/>
        <path d="M70 42 C88 18 110 22 106 36 C103 46 84 44 70 42 Z" fill="${C.ouro}"/>
        <circle cx="70" cy="42" r="8" fill="${C.ouroClaro}"/>
        <path d="M30 80 h20 M30 92 h12" stroke="${C.neve}" stroke-width="4" stroke-linecap="round" opacity=".35"/>
        `,
        cls
      );
    },

    arvore(cls = "") {
      return svg(
        "0 0 140 180",
        `
        <rect x="60" y="150" width="20" height="24" rx="4" fill="${C.caramelEscuro}"/>
        <path d="M70 46 L122 156 Q70 166 18 156 Z" fill="${C.pinho}"/>
        <path d="M70 34 L110 116 Q70 126 30 116 Z" fill="${C.pinhoClaro}"/>
        <path d="M70 22 L98 78 Q70 86 42 78 Z" fill="${C.pinho}"/>
        <path d="M36 134 Q70 146 106 126" stroke="${C.ouroClaro}" stroke-width="3" fill="none" stroke-linecap="round"/>
        <path d="M42 100 Q70 110 98 94" stroke="${C.ouroClaro}" stroke-width="3" fill="none" stroke-linecap="round"/>
        <circle cx="52" cy="122" r="6" fill="${C.berry}"/><circle cx="92" cy="138" r="6" fill="${C.ouro}"/>
        <circle cx="82" cy="104" r="5" fill="${C.berry}"/><circle cx="56" cy="88" r="5" fill="${C.ouro}"/>
        <circle cx="76" cy="66" r="4.5" fill="${C.berry}"/>
        <path class="ilu-brilho" d="M70 2 L75 14 L88 15 L78 23 L81 36 L70 29 L59 36 L62 23 L52 15 L65 14 Z" fill="${C.ouro}"/>
        `,
        cls
      );
    },

    estrela(cls = "", cor = C.ouro) {
      return svg(
        "0 0 40 40",
        `<path d="M20 2 L24.6 14.2 L37.6 14.8 L27.4 22.9 L30.9 35.5 L20 28.4 L9.1 35.5 L12.6 22.9 L2.4 14.8 L15.4 14.2 Z" fill="${cor}"/>`,
        cls
      );
    },

    brilho(cls = "", cor = C.ouroClaro) {
      return svg(
        "0 0 40 40",
        `<path d="M20 0 C21.5 13 27 18.5 40 20 C27 21.5 21.5 27 20 40 C18.5 27 13 21.5 0 20 C13 18.5 18.5 13 20 0 Z" fill="${cor}"/>`,
        cls
      );
    },

    enfeite(cls = "", cor = C.berry) {
      return svg(
        "0 0 100 150",
        `
        <path d="M50 0 V38" stroke="${C.ouro}" stroke-width="2.5"/>
        <rect x="38" y="36" width="24" height="14" rx="3" fill="${C.ouro}"/>
        <circle cx="50" cy="96" r="46" fill="${cor}"/>
        <path d="M6 88 Q50 104 94 88 L94 100 Q50 116 6 100 Z" fill="${C.ouro}"/>
        <path d="M14 70 Q50 82 86 70" stroke="${C.neve}" stroke-width="3" fill="none" opacity=".35" stroke-linecap="round"/>
        <ellipse cx="32" cy="72" rx="7" ry="11" transform="rotate(30 32 72)" fill="${C.neve}" opacity=".3"/>
        `,
        cls
      );
    },

    laco(cls = "") {
      return svg(
        "0 0 120 90",
        `
        <path d="M60 40 C40 6 6 10 10 34 C13 52 42 50 60 40 Z" fill="${C.berry}"/>
        <path d="M60 40 C80 6 114 10 110 34 C107 52 78 50 60 40 Z" fill="${C.berry}"/>
        <path d="M56 44 L40 88 L52 82 L58 90 L62 46 Z" fill="${C.berryEscuro}"/>
        <path d="M64 44 L80 88 L68 82 L62 90 L58 46 Z" fill="${C.berryEscuro}"/>
        <circle cx="60" cy="41" r="10" fill="${C.berryEscuro}"/>
        `,
        cls
      );
    },

    /* Marca: estrela dentro de um selo, usada no cabeçalho e rodapé */
    marca(cls = "") {
      return svg(
        "0 0 48 48",
        `
        <circle cx="24" cy="24" r="23" fill="${C.pinho}"/>
        <circle cx="24" cy="24" r="18.5" fill="none" stroke="${C.ouro}" stroke-width="1.4" stroke-dasharray="2 3"/>
        <path d="M24 10 L27.3 19.2 L37 19.5 L29.3 25.6 L32 35 L24 29.6 L16 35 L18.7 25.6 L11 19.5 L20.7 19.2 Z" fill="${C.ouro}"/>
        `,
        cls
      );
    },

    /* Ícones de interface: traço único 1.8px, cantos arredondados */
    icone(nome, cls = "") {
      const p = {
        busca: '<circle cx="11" cy="11" r="6.5"/><path d="M16 16 L20.5 20.5"/>',
        carrinho: '<path d="M5 8 H19 L18 20 H6 Z"/><path d="M9 8 V6.5 A3 3 0 0 1 15 6.5 V8"/>',
        menu: '<path d="M4 7 H20 M4 12 H20 M4 17 H14"/>',
        fechar: '<path d="M6 6 L18 18 M18 6 L6 18"/>',
        esquerda: '<path d="M15 5 L8 12 L15 19"/>',
        direita: '<path d="M9 5 L16 12 L9 19"/>',
        mais: '<path d="M12 5 V19 M5 12 H19"/>',
        menos: '<path d="M5 12 H19"/>',
        lixo: '<path d="M5 7 H19 M10 7 V5 H14 V7 M7 7 L8 20 H16 L17 7"/>',
        editar: '<path d="M5 19 L5.5 15.5 L15 6 L18 9 L8.5 18.5 Z M13 8 L16 11"/>',
        conversa: '<path d="M4 18.5 L5.3 15 A8 8 0 1 1 8.6 18 Z"/><path d="M9 10.5 H15 M9 13.5 H13"/>',
        check: '<path d="M5 12.5 L10 17 L19 7.5"/>',
        voltar: '<path d="M10 6 L4 12 L10 18 M4 12 H20"/>',
        camera: '<path d="M4 8 H8 L9.5 6 H14.5 L16 8 H20 V18 H4 Z"/><circle cx="12" cy="13" r="3"/>',
        info: '<circle cx="12" cy="12" r="8.5"/><path d="M12 11 V16 M12 8 V8.2"/>',
        caminhao: '<path d="M3 7 H14 V16 H3 Z M14 10 H18 L21 13 V16 H14"/><circle cx="7" cy="17.5" r="1.6"/><circle cx="17" cy="17.5" r="1.6"/>',
        loja: '<path d="M4 9 L5.5 5 H18.5 L20 9 M4 9 H20 V19 H4 Z M10 19 V14 H14 V19"/>',
      }[nome];
      return `<svg class="ico ${cls}" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${p || ""}</svg>`;
    },
  };

  window.Ilustracoes = Ilustracoes;
})();
