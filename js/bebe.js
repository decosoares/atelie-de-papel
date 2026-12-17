"use strict";

(() => {
  const { add, part, models } = window.Atelie;
  const baby = ["bebe"];

  models.bebe = `<ellipse cx="130" cy="328" rx="73" ry="8" fill="#e7d9f5"/>
    <g class="art-base">
      <path d="M106 257c-15-2-29 12-30 24-1 10 5 15 16 17l-5 11c-9 2-14 8-11 13 2 5 20 6 28 1 4-2 8-9 11-17l10-36Z"/>
      <path d="M154 257c15-2 29 12 30 24 1 10-5 15-16 17l5 11c9 2 14 8 11 13-2 5-20 6-28 1-4-2-8-9-11-17l-10-36Z"/>
      <path d="M120 180v12l-17 5c-12 1-19 8-23 20l-13 36c-4 4-8 12-4 17 3 4 10 1 14-4l5-10 14-23c0 9-2 19-1 25 2 17 15 25 35 25s33-8 35-25c1-6-1-16-1-25l14 23 5 10c4 5 11 8 14 4 4-5 0-13-4-17l-13-36c-4-12-11-19-23-20l-17-5v-12Z"/>
      <path class="detail" d="M130 241v2m-63 23 5-6m121 6-5-6m-107 60h3m95 0h-3"/>
      <path class="under-bottom" fill="#f5f0fd" d="M95 250q35 9 70 0l1 14q-9 3-17 16-19 8-38 0-8-13-17-16Z"/>
      <path class="detail under-bottom" d="M95 253q35 10 70 0m-66 6 12 4m50-4-12 4"/>
      <path d="M85 140c-13-9-19 3-14 13 2 5 8 7 13 4m92-17c13-9 19 3 14 13-2 5-8 7-13 4"/>
      <path d="M82 134c0-26 20-44 48-44s48 18 48 44l-2 18c-4 21-22 38-46 38s-42-17-46-38Z"/>
      <path class="detail face-detail" d="M119 106q3-7 13-6 7 1 5 6-2 5-8 4m-28 28q5-3 11-1m36 0q6-2 11 1m-30 11-2 7 4 1m-7 9q6 6 12 0m-40-11 3 3m2-5 3 3m55-1-3 3m8-5-3 3"/>
      <path class="face-detail" d="M106 145h.5m47 0h.5" stroke-width="4.5"/>
    </g>`;

  add("bebe-body", "Body de manga curta", "roupas", "outfit", baby, "74 187 112 104", [
    part("Manga esquerda", "M105 197q-18-2-25 17l-4 11 18 7 10-15Z"),
    part("Manga direita", "M155 197q18-2 25 17l4 11-18 7-10-15Z"),
    part("Frente", "m104 197 11-4q15 12 30 0l11 4 11 29-3 17 3 17q-12 4-19 20-18 8-36 0-7-16-19-20l3-17-3-17Z"),
    part("Gola", "M115 193q15 11 30 0l5 2q-20 19-40 0Z"),
    part("Barra com botões", "M111 277q19 5 38 0l-2 6q-17 5-34 0Z"),
  ], "M125 281h.3m5 1h.3m5-1h.3m-58-60 18 7m86-7-18 7");

  add("bebe-pijama", "Pijama macacão", "roupas", "outfit", baby, "59 187 142 137", [
    part("Manga esquerda", "M105 197q-20-2-26 18l-14 39 15 7 16-30 9-11Z"),
    part("Manga direita", "M155 197q20-2 26 18l14 39-15 7-16-30-9-11Z"),
    part("Perna esquerda", "M100 251h31l-4 31-11 26q-15 7-31-1l5-10q-17-4-15-16 2-17 25-30Z"),
    part("Perna direita", "M160 251h-31l4 31 11 26q15 7 31-1l-5-10q17-4 15-16-2-17-25-30Z"),
    part("Frente", "m104 197 11-4q15 12 30 0l11 4 11 27-3 18 4 24q-10 14-38 17-28-3-38-17l4-24-3-18Z"),
    part("Punhos", "m67 249 16 6-3 7-15-6Zm126 0-16 6 3 7 15-6Z"),
    part("Gola", "M115 193q15 12 30 0l5 2q-20 19-40 0Z"),
  ], "M130 204v55q0 11 12 15m-12-64h4m-47 94q15 7 29 0m57 0q-15 7-29 0");

  add("bebe-jardineira", "Jardineira", "roupas", "outfit", baby, "71 189 118 116", [
    part("Perna esquerda", "M98 247h32v35l-14 15q-18 7-40-1-6-22 22-49Z"),
    part("Perna direita", "M162 247h-32v35l14 15q18 7 40-1 6-22-22-49Z"),
    part("Frente", "M107 214q23 3 46 0l5 30 8 15q-10 14-36 15-26-1-36-15l8-15Z"),
    part("Alças", "m102 197 9-3 7 26-10 2Zm47-3 9 3-6 25-10-2Z"),
    part("Bolso", "M116 229h28v12q-14 11-28 0Z"),
  ], "M112 216h.3m35 0h.3m-70 73q20 8 39 0m67 0q-20 8-39 0");

  add("bebe-camiseta", "Camiseta do bebê", "roupas", "top", baby, "73 187 114 75", [
    part("Manga esquerda", "M106 197q-20-1-27 18l-4 11 19 7 11-16Z"),
    part("Manga direita", "M154 197q20-1 27 18l4 11-19 7-11-16Z"),
    part("Frente", "m104 197 11-4q15 13 30 0l11 4 11 30-2 25q-35 9-70 0l-2-25Z"),
    part("Gola", "M115 193q15 12 30 0l5 2q-20 19-40 0Z"),
  ], "M100 248q30 7 60 0m-19-27h12v9l-6 3-6-3Z");

  add("bebe-shorts", "Short do bebê", "roupas", "bottom", baby, "68 238 124 67", [
    part("Perna esquerda", "M98 245h33v33l-12 16q-22 10-45 2-5-25 24-51Z"),
    part("Perna direita", "M162 245h-33v33l12 16q22 10 45 2 5-25-24-51Z"),
    part("Cós", "M96 245q34 7 68 0l3 9q-37 9-74 0Z"),
  ], "M77 290q21 8 39-1m67 1q-21 8-39-1m-16-35-3 9m7-9 3 9");

  add("bebe-fralda", "Fralda de pano", "intimas", "underBottom", baby, "88 242 84 49", [
    part("Tecido", "M95 250q35 9 70 0l1 14q-9 3-17 16-19 8-38 0-8-13-17-16Z"),
    part("Elástico", "M95 250q35 9 70 0l1 6q-36 10-72 0Z"),
    part("Fecho esquerdo", "m96 255 16 4-2 6-15-5Z"),
    part("Fecho direito", "m164 255-16 4 2 6 15-5Z"),
  ], "M116 276q14 6 28 0");

  add("bebe-meias", "Meias do bebê", "calcados", "shoes", baby, "68 294 124 39", [
    part("Meia esquerda", "M92 300q10 5 25 2-4 16-11 21-23 10-32-1-2-8 13-13Z"),
    part("Meia direita", "M168 300q-10 5-25 2 4 16 11 21 23 10 32-1 2-8-13-13Z"),
    part("Barras", "M92 300q10 5 25 2l-2 6q-13 3-25-2Zm76 0q-10 5-25 2l2 6q13 3 25-2Z"),
  ], "M81 314q7 1 10 8m88-8q-7 1-10 8");

  add("bebe-sapatinhos", "Sapatinhos do bebê", "calcados", "shoes", baby, "67 295 126 41", [
    part("Sapatinho esquerdo", "M90 303q11 5 25 1-2 23-20 23-20 1-22-7-1-10 17-17Z"),
    part("Sapatinho direito", "M170 303q-11 5-25 1 2 23 20 23 20 1 22-7 1-10-17-17Z"),
    part("Solado esquerdo", "M73 319q13 8 36 1-1 6-12 8-22 3-24-5Z"),
    part("Solado direito", "M187 319q-13 8-36 1 1 6 12 8 22 3 24-5Z"),
    part("Tiras", "m88 304 6-3 13 10-4 5Zm84 0-6-3-13 10 4 5Z"),
  ]);

  add("bebe-babador", "Babador", "acessorios", "neck", baby, "100 187 60 54", [
    part("Tecido", "M116 193q14 13 28 0l7 4 4 16c1 13-10 23-25 23s-26-10-25-23l4-16Z"),
    part("Acabamento", "M116 193q14 13 28 0l5 3q-19 20-38 0Z"),
    part("Estrela", "m130 208 2.5 5 5.5.8-4 4 1 5.5-5-2.6-5 2.6 1-5.5-4-4 5.5-.8Z"),
  ], "M110 215q2 16 20 17 18-1 20-17");

  add("bebe-touca", "Touca com orelhinhas", "acessorios", "hat", baby, "73 70 114 73", [
    part("Orelha esquerda", "M93 104c-19-6-17-18-10-23 10-6 21 0 23 7Z"),
    part("Orelha direita", "M167 104c19-6 17-18 10-23-10-6-21 0-23 7Z"),
    part("Touca", "M81 130c2-29 21-45 49-45s47 16 49 45Z"),
    part("Barra", "M81 125q49-9 98 0l1 10q-50-9-100 0Z"),
  ], "M98 119q4-15 16-22m32 0q12 7 16 22m-68 8v4m14-6v4m14-5v4m16-4v4m14-3v4m14-2v4");

  add("bebe-chupeta", "Chupeta", "acessorios", "face", baby, "108 152 44 41", [
    part("Escudo", "M130 162c10-8 19-1 16 7-2 7-9 11-16 8-7 3-14-1-16-8-3-8 6-15 16-7Z"),
    part("Argola", "M122 173q-4 13 8 14 12-1 8-14l-4 1q3 8-4 9-7-1-4-9Z"),
    part("Botão", "M130 163a5 5 0 1 0 0 10 5 5 0 1 0 0-10Z"),
  ], "M118 167h.4m23 0h.4");

  add("bebe-chocalho", "Chocalho", "acessorios", "bag", baby, "177 212 48 69", [
    part("Cabo", "m198 241 7 4-13 28q-5 7-10 2Z"),
    part("Corpo", "M204 219a15 15 0 1 0 0 30 15 15 0 1 0 0-30Z"),
    part("Faixa", "M190 227q14 6 28 0l1 7q-15 8-30 0Z"),
  ], "M200 225l2-2m2 0h3");
})();
