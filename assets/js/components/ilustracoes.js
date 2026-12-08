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

  /*
   * PERSONAGENS DO BANNER (rena de perfil + trenó com Papai Noel)
   * Estilo: ilustração chapada, formas arredondadas, sombra em dois tons da própria paleta.
   * As pernas são grupos separados para animar a caminhada.
   */
  const T = {
    pelo: "#b07a4f",        // pelo da rena
    peloSombra: "#8f5f3c",  // lado de trás / sombra
    peloLonge: "#7d5136",   // pernas do lado de lá
    chifre: "#d9b27c",
    chifreSombra: "#b98d57",
    casco: "#3b2a22",
    barbaSombra: "#ece5da",
  };

  const perna = (x, fase, longe) => `
    <g class="perna ${fase}" style="transform-origin:${x + 5}px 98px">
      <path d="M${x} 94 H${x + 10} L${x + 8.6} 131 Q${x + 5} 133 ${x + 1.4} 131 Z" fill="${longe ? T.peloLonge : T.pelo}"/>
      <path d="M${x + 0.4} 128 H${x + 9.6} Q${x + 11} 138 ${x + 9} 138 H${x + 1} Q${x - 1} 138 ${x + 0.4} 128 Z" fill="${T.casco}"/>
      ${longe ? "" : `<path d="M${x + 2} 100 V118" stroke="${T.peloSombra}" stroke-width="1.6" stroke-linecap="round" opacity=".45"/>`}
    </g>`;

  const renaPerfil = `
    <g class="rena-lado">
      ${perna(186, "pb", true)}${perna(246, "pa", true)}
      <g class="rena-tronco">
        <path d="M183 83 C175 75 169 79 171 87 C175 88 179 87 183 85 Z" fill="${C.neve}"/>
        <path d="M180 90 C180 74 196 67 217 67 C240 67 262 72 264 90 C266 107 248 114 222 114 C198 114 180 107 180 90 Z" fill="${T.pelo}"/>
        <path d="M185 82 C193 71 214 67 236 69 C250 71 260 76 262 85 C245 78 220 76 196 83 C192 84 188 84 185 82 Z" fill="${T.peloSombra}" opacity=".55"/>
        <path d="M196 106 C211 113 236 113 251 104 C240 99 211 99 196 106 Z" fill="${C.creme}"/>
        <path d="M199 70 C205 89 205 99 199 114" stroke="${C.berry}" stroke-width="7" fill="none" stroke-linecap="round"/>
        <circle cx="202.5" cy="86" r="4.6" fill="${C.ouro}"/><circle cx="201.3" cy="84.8" r="1.3" fill="${C.neve}" opacity=".8"/>
        <path d="M200.5 89.5 h4" stroke="${T.casco}" stroke-width="1.2" stroke-linecap="round" opacity=".5"/>
        <path d="M243 86 C245 67 253 55 264 46 L283 56 C273 66 268 80 266 97 Z" fill="${T.pelo}"/>
        <path d="M255 82 C261 90 268 93 269 101 C262 101 256 97 253 90 Z" fill="${C.creme}"/>
        <path d="M245 70 C256 79 269 77 277 66 L280 75 C271 88 256 89 243 80 Z" fill="${C.berry}"/>
        <path d="M252 77 l1.5 6 M260 79 l.6 6 M268 77 l-.4 6" stroke="${C.ouroClaro}" stroke-width="2" stroke-linecap="round"/>
        <path d="M250 79 C246 88 241 94 236 101 L246 104 C251 97 255 90 258 83 Z" fill="${C.berryEscuro}"/>
        <path d="M237 101 l-1 4 M241 102 l-.5 4 M245 103 l0 4" stroke="${C.berryEscuro}" stroke-width="1.8" stroke-linecap="round"/>
        <g class="rena-cabeca" style="transform-origin:266px 54px">
          <g stroke-linecap="round" fill="none">
            <g stroke="${T.chifreSombra}" stroke-width="5">
              <path d="M263 33 C261 22 257 14 250 8"/><path d="M259 22 C253 21 249 17 247 12"/>
            </g>
            <g stroke="${T.chifre}" stroke-width="5">
              <path d="M274 31 C277 20 283 12 292 8"/><path d="M279 21 C286 21 290 17 293 12"/><path d="M286 14 C289 11 292 9 296 9"/>
            </g>
          </g>
          <ellipse cx="259" cy="37" rx="11" ry="5" transform="rotate(-28 259 37)" fill="${T.pelo}"/>
          <ellipse cx="259.5" cy="37" rx="6.5" ry="2.3" transform="rotate(-28 259.5 37)" fill="${C.rosado}" opacity=".75"/>
          <path d="M258 46 C258 35 266 29 276 29 C288 29 294 37 293 46 C292 55 284 60 274 60 C264 60 258 55 258 46 Z" fill="${T.pelo}"/>
          <path d="M262 38 C266 32 274 30 281 31 C276 34 270 36 262 38 Z" fill="${T.peloSombra}" opacity=".45"/>
          <path d="M279 46 C283 41 295 41 300 47 C304 53 299 60 289 60 C282 60 277 55 279 46 Z" fill="${C.creme}"/>
          <ellipse cx="279.5" cy="41" rx="3.3" ry="3.8" fill="${C.tinta}"/>
          <circle cx="280.7" cy="39.6" r="1.2" fill="${C.neve}"/>
          <path d="M282.5 37.6 L285.6 35.4 M281 37 L283 34.4" stroke="${C.tinta}" stroke-width="1.3" stroke-linecap="round"/>
          <circle cx="281" cy="51" r="3.6" fill="${C.rosado}" opacity=".55"/>
          <circle class="rena-brilho" cx="302" cy="48" r="10.5" fill="${C.berry}" opacity=".16"/>
          <circle class="rena-nariz" cx="302" cy="48" r="6.2" fill="${C.berry}"/>
          <circle cx="300.2" cy="46.2" r="1.8" fill="${C.neve}" opacity=".85"/>
          <path d="M288 56.5 Q292.5 59.5 297 56.5" stroke="${C.tinta}" stroke-width="1.7" fill="none" stroke-linecap="round"/>
        </g>
      </g>
      ${perna(200, "pa", false)}${perna(260, "pb", false)}
    </g>`;

  /* Trenó com Papai Noel e os presentes, puxado pela rena */
  const treno = `
    <g class="treno">
      <path d="M12 128 H128 C144 128 151 116 146 105" stroke="${C.ouro}" stroke-width="4.5" fill="none" stroke-linecap="round"/>
      <path d="M38 113 V128 M112 113 V128" stroke="${C.ouro}" stroke-width="4" stroke-linecap="round"/>
      <g class="treno-presente"><g transform="translate(-2 -12)">
        <rect x="16" y="30" width="36" height="34" rx="4" fill="${C.pinho}"/>
        <rect x="16" y="30" width="36" height="8" rx="3" fill="${C.pinhoEscuro}" opacity=".45"/>
        <rect x="31" y="30" width="6" height="34" fill="${C.ouro}"/>
        <path d="M34 30 C25 19 15 22 19 29 C21 33 29 32 34 30 Z M34 30 C43 19 53 22 49 29 C47 33 39 32 34 30 Z" fill="${C.ouro}"/>
        <circle cx="34" cy="30" r="3.2" fill="${C.ouroClaro}"/>
        <rect x="42" y="46" width="20" height="18" rx="3" fill="${C.neve}"/>
        <rect x="50" y="46" width="4" height="18" fill="${C.berry}"/>
        <rect x="42" y="53" width="20" height="4" fill="${C.berry}"/>
      </g></g>
      <g class="treno-noel">
        <path d="M68 66 C67 52 64 46 70 44" stroke="${C.berryEscuro}" stroke-width="9" fill="none" stroke-linecap="round"/>
        <path d="M62 66 C62 47 72 38 88 38 C104 38 114 47 114 66 Z" fill="${C.berry}"/>
        <path d="M101 40 C110 45 114 54 114 66 L105 66 C106 56 104 47 101 40 Z" fill="${C.berryEscuro}" opacity=".45"/>
        <rect x="84.5" y="44" width="7" height="22" rx="3.5" fill="${C.neve}"/>
        <path d="M104 50 C114 52 122 56 127 61" stroke="${C.berry}" stroke-width="9" fill="none" stroke-linecap="round"/>
        <circle cx="125.5" cy="60" r="5.5" fill="${C.neve}"/>
        <circle cx="131" cy="63" r="5.2" fill="${C.pinho}"/>
        <circle cx="75.5" cy="27" r="3.4" fill="${C.pele}"/>
        <circle cx="88" cy="26" r="13" fill="${C.pele}"/>
        <path d="M74 27 C72 41 78 51 88 53 C98 51 104 41 102 27 C99 34 94 37 88 37 C82 37 77 34 74 27 Z" fill="${C.neve}"/>
        <path d="M78 45 C82 50 85 51 88 51 C91 51 94 50 98 45 C95 49 92 50 88 50 C84 50 81 49 78 45 Z" fill="${T.barbaSombra}"/>
        <path d="M88 33 C84 29 78 30 76.5 34.5 C81 33.4 84.5 35.6 88 34.4 C91.5 35.6 95 33.4 99.5 34.5 C98 30 92 29 88 33 Z" fill="${T.barbaSombra}"/>
        <circle cx="88" cy="30.5" r="3.1" fill="#e58f86"/>
        <circle cx="80.5" cy="30" r="3" fill="${C.rosado}" opacity=".6"/><circle cx="95.5" cy="30" r="3" fill="${C.rosado}" opacity=".6"/>
        <path d="M81.5 24.5 Q83.5 22.5 85.5 24.5 M90.5 24.5 Q92.5 22.5 94.5 24.5" stroke="${C.tinta}" stroke-width="1.8" fill="none" stroke-linecap="round"/>
        <path d="M80.5 20.5 Q83.5 19 86 20.5 M90 20.5 Q92.5 19 95.5 20.5" stroke="${C.neve}" stroke-width="2.2" fill="none" stroke-linecap="round"/>
        <path d="M74 19 C76 7 90 1 102 6 C109 9 113 17 111 26 C108 22 104 19 97 17 Z" fill="${C.berry}"/>
        <path d="M102 6 C109 9 113 17 111 26 C109 21 106 17 102 14 Z" fill="${C.berryEscuro}" opacity=".45"/>
        <rect x="71.5" y="14.5" width="33" height="8" rx="4" fill="${C.neve}"/>
        <circle cx="111" cy="27" r="5" fill="${C.neve}"/>
      </g>
      <path d="M10 72 C10 64 15 60 23 60 H118 C131 60 139 68 139 80 V102 C139 109 134 114 127 114 H22 C15 114 10 109 10 102 Z" fill="${C.berry}"/>
      <rect x="20" y="70" width="108" height="28" rx="9" fill="${C.berryEscuro}" opacity=".32"/>
      <path d="M32 85 q8 -9 16 0 t16 0 t16 0" stroke="${C.ouroClaro}" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".9"/>
      <rect x="10" y="102" width="129" height="4" fill="${C.ouro}"/>
      <path d="M139 80 C151 76 153 62 145 56 C139 52 133 58 137 63" stroke="${C.berryEscuro}" stroke-width="6" fill="none" stroke-linecap="round"/>
    </g>
    <path class="redea" d="M131 63 Q167 86 201 81" stroke="${C.ouro}" stroke-width="2.4" fill="none" stroke-linecap="round"/>`;

  const Ilustracoes = {
    cores: C,

    /* Cena do banner: rena puxando o trenó com Noel e o presente */
    comboio(cls = "") {
      return svg("0 0 310 150", treno + renaPerfil, cls);
    },

    /* Só a rena de perfil */
    renaLado(cls = "") {
      return svg("166 0 142 150", renaPerfil, cls);
    },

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
        <path d="M36 70 C40 32 70 12 104 17 C126 21 139 40 140 60 L147 76 C141 80 133 78 129 72 L124 67 C110 61 66 61 36 70 Z" fill="${C.berry}"/>
        <path d="M104 17 C126 21 139 40 140 60 L147 76 C143 78 139 77 136 74 C133 52 122 33 104 17 Z" fill="${C.berryEscuro}" opacity=".45"/>
        <circle cx="147" cy="80" r="11" fill="${C.neve}"/>
        <circle cx="39" cy="100" r="8" fill="${C.pele}"/><circle cx="121" cy="100" r="8" fill="${C.pele}"/>
        <ellipse cx="80" cy="96" rx="40" ry="38" fill="${C.pele}"/>
        <path d="M40 106 C34 134 52 162 80 164 C108 162 126 134 120 106 C111 118 98 122 80 122 C62 122 49 118 40 106 Z" fill="${C.neve}"/>
        <path d="M54 146 C62 155 71 158 80 158 C89 158 98 155 106 146 C99 154 90 156 80 156 C70 156 61 154 54 146 Z" fill="#ece5da"/>
        <path d="M80 113 C71 105 56 107 52 117 C63 114 72 119 80 116 C88 119 97 114 108 117 C104 107 89 105 80 113 Z" fill="#ece5da"/>
        <circle cx="80" cy="106" r="7.5" fill="#e58f86"/><circle cx="77.5" cy="103.5" r="2" fill="${C.neve}" opacity=".7"/>
        <path d="M61 93 Q67 87.5 73 93 M87 93 Q93 87.5 99 93" stroke="${C.tinta}" stroke-width="3" fill="none" stroke-linecap="round"/>
        <path d="M59 87.5 Q66 84.5 73 87 M87 87 Q94 84.5 101 87.5" stroke="${C.neve}" stroke-width="3.6" fill="none" stroke-linecap="round"/>
        <circle cx="55" cy="104" r="6.5" fill="${C.rosado}" opacity=".55"/><circle cx="105" cy="104" r="6.5" fill="${C.rosado}" opacity=".55"/>
        <rect x="28" y="62" width="104" height="22" rx="11" fill="${C.neve}"/>
        <path d="M34 78 Q80 70 126 78" stroke="#ece5da" stroke-width="4" fill="none" stroke-linecap="round"/>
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
        compartilhar: '<circle cx="17.5" cy="6" r="2.5"/><circle cx="6.5" cy="12" r="2.5"/><circle cx="17.5" cy="18" r="2.5"/><path d="M8.7 10.8 L15.3 7.2 M8.7 13.2 L15.3 16.8"/>',
        calendario: '<path d="M4.5 6.5 H19.5 V19.5 H4.5 Z M4.5 10.5 H19.5 M8.5 4 V8 M15.5 4 V8"/>',
        presente: '<path d="M4.5 10 H19.5 V20 H4.5 Z M3.5 7 H20.5 V10 H3.5 Z M12 7 V20"/><path d="M12 7 C10 3.5 6.5 4.5 8 7 M12 7 C14 3.5 17.5 4.5 16 7"/>',
        coracao: '<path d="M12 19.5 C5 15 3.5 11.5 4.6 8.6 C5.8 5.6 9.6 5.2 12 8.2 C14.4 5.2 18.2 5.6 19.4 8.6 C20.5 11.5 19 15 12 19.5 Z"/>',
        pincel: '<path d="M14.5 4.5 L19.5 9.5 L11 18 L6 13 Z M6 13 C3.5 14 4 17.5 3.5 20.5 C6.5 20 10 20.5 11 18"/>',
      }[nome];
      /* Logo oficial do WhatsApp (vetor preenchido, Simple Icons, CC0) */
      if (nome === "whatsapp") {
        return `<svg class="ico ico-whats ${cls}" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/></svg>`;
      }
      return `<svg class="ico ${cls}" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${p || ""}</svg>`;
    },
  };

  window.Ilustracoes = Ilustracoes;
})();
