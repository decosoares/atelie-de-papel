"use strict";

(() => {
  const { add, part } = window.Atelie;
  const fem = ["feminino"];
  const masc = ["masculino"];
  const adults = ["feminino", "masculino"];

  add("sutia", "Sutiã básico", "intimas", "underTop", fem, "96 93 68 56", [
    part("Alças", "m106 98 5-2 6 28-5 2Zm43-2 5 2-6 28-5-2Z"),
    part("Faixa", "M102 132q28 5 56 0v10q-28 6-56 0Z"),
    part("Bojo esquerdo", "M102 135q0-17 12-17 10 0 16 13-6 8-16 8-8 0-12-4Z"),
    part("Bojo direito", "M158 135q0-17-12-17-10 0-16 13 6 8 16 8 8 0 12-4Z"),
  ]);

  add("top-alcas", "Top de alças", "intimas", "underTop", fem, "94 92 72 66", [
    part("Alças", "m105 99 7-2 6 26-7 2Zm43-2 7 2-6 26-7-2Z"),
    part("Frente", "M108 118q11 2 22 7 11-5 22-7l9 14-2 14q-29 6-58 0l-2-14Z"),
    part("Elástico", "M101 144q29 5 58 0v7q-29 6-58 0Z"),
  ]);

  add("calcinha", "Calcinha clássica", "intimas", "underBottom", fem, "88 177 84 51", [
    part("Frente", "M97 185q33 8 66 0l2 14q-15 5-27 23h-16q-12-18-27-23Z"),
    part("Cós", "M97 185q33 8 66 0l1 6q-34 8-68 0Z"),
    part("Laço", "M130 198q-8-7-9-2t9 2q8-7 9-2t-9 2Z"),
  ], "M99 198q13 5 25 21m37-21q-13 5-25 21");

  add("calcinha-cintura-alta", "Calcinha de cintura alta", "intimas", "underBottom", fem, "87 166 86 62", [
    part("Frente", "M99 173q31 7 62 0l5 29q-14 4-25 20h-22q-11-16-25-20Z"),
    part("Cós largo", "M99 173q31 7 62 0l2 9q-33 8-66 0Z"),
    part("Painel central", "M115 185q15 2 30 0l-6 36h-18Z"),
  ]);

  add("cueca-boxer", "Cueca boxer", "intimas", "underBottom", masc, "86 180 88 49", [
    part("Tecido", "M94 187q36 7 72 0l2 34q-17 5-31 1l-7-9-7 9q-14 4-31-1Z"),
    part("Elástico", "M94 187q36 7 72 0l1 7q-37 7-74 0Z"),
    part("Painel frontal", "M123 195h14l2 12-9 6-9-6Z"),
  ], "M94 217q14 4 28 1m44-1q-14 4-28 1");

  add("cueca-slip", "Cueca slip", "intimas", "underBottom", masc, "86 180 88 49", [
    part("Frente", "M94 187q36 7 72 0l2 15q-15 4-27 21h-22q-12-17-27-21Z"),
    part("Elástico", "M94 187q36 7 72 0l1 7q-37 7-74 0Z"),
  ], "M96 201q13 4 24 18m44-18q-13 4-24 18m-10-23v20");

  add("samba-cancao", "Samba-canção", "intimas", "underBottom", masc, "85 175 90 69", [
    part("Perna esquerda", "M94 182h36v36l-4 17q-18 4-35-3Z"),
    part("Perna direita", "M166 182h-36v36l4 17q18 4 35-3Z"),
    part("Cós", "M94 181q36 6 72 0l1 8q-37 7-74 0Z"),
  ], "M125 193v12q0 6 5 7m-37 16q15 5 32 3m42-3q-15 5-32 3");

  add("camiseta-interior", "Camiseta interior", "intimas", "underTop", masc, "87 90 86 101", [
    part("Tecido", "m101 99 13-4q2 19 16 19t16-19l13 4q0 26 6 33l-5 24 4 27q-34 6-68 0l4-27-5-24q6-7 6-33Z"),
    part("Viés da gola", "m114 95 4-1q2 16 12 16t12-16l4 1q-2 20-16 20t-16-20Z"),
  ], "M100 178q30 5 60 0m-58-76q1 19-4 29m60-29q-1 19 4 29");

  add("polo", "Camisa polo", "roupas", "top", masc, "62 88 136 108", [
    part("Manga esquerda", "M103 101q-22-1-28 18l-6 19 25 8 9-20Z"),
    part("Manga direita", "M157 101q22-1 28 18l6 19-25 8-9-20Z"),
    part("Frente", "m101 101 16-6h26l16 6 6 31-5 26 5 28q-35 6-70 0l5-28-5-26Z"),
    part("Peitilho", "M125 102h10v28h-10Z"),
    part("Gola", "m116 95 14 10 14-10 7 4-8 15-13-6-13 6-8-15Z"),
  ], "M73 133l20 7m94-7-20 7m-37-26h.2m-.2 8h.2m-31 59q31 4 62 0");

  add("regata-esportiva", "Regata esportiva", "roupas", "top", masc, "87 90 86 109", [
    part("Frente", "M100 99l13-4q3 16 17 16t17-16l13 4q-1 25 8 31l-6 28 5 31q-37 7-74 0l5-31-6-28q9-6 8-31Z"),
    part("Gola", "m113 95 4-1q3 13 13 13t13-13l4 1q-3 17-17 17t-17-17Z"),
    part("Faixa esquerda", "M95 133l7 3 5 24-4 30-10-1 5-31Z"),
    part("Faixa direita", "M165 133l-7 3-5 24 4 30 10-1-5-31Z"),
  ]);

  add("moletom", "Moletom com capuz", "roupas", "top", masc, "50 74 160 148", [
    part("Capuz", "M107 100q-2-11 8-15 15-9 30 0 10 4 8 15l-23 16Z"),
    part("Manga esquerda", "M103 98q-24 0-28 20l-8 45-10 42 17 7 16-46 12-33Z"),
    part("Manga direita", "M157 98q24 0 28 20l8 45 10 42-17 7-16-46-12-33Z"),
    part("Frente", "M103 98l9-3 18 12 18-12 9 3 10 31-5 29 5 35q-37 7-74 0l5-35-5-29Z"),
    part("Bolso canguru", "M113 151h34l9 24q-26 5-52 0Z"),
    part("Barra", "M94 185q36 5 72 0l1 8q-37 7-74 0Z"),
    part("Punhos", "m58 201 18 6-2 7-18-6Zm144 0-18 6 2 7 18-6Z"),
  ], "M119 105l-4 30m26-30 4 30m-32 25-5 11m39-11 5 11");

  add("sueter", "Suéter de gola redonda", "roupas", "top", masc, "50 88 160 134", [
    part("Manga esquerda", "M103 100q-23-1-28 20l-9 46-10 42 19 6 14-48 12-36Z"),
    part("Manga direita", "M157 100q23-1 28 20l9 46 10 42-19 6-14-48-12-36Z"),
    part("Frente", "m101 100 14-5q15 13 30 0l14 5 7 33-5 26 5 32q-36 7-72 0l5-32-5-26Z"),
    part("Gola", "M115 95q15 12 30 0l5 4q-20 19-40 0Z"),
    part("Barra e punhos", "M95 184q35 5 70 0l1 7q-36 7-72 0Zm-37 17 19 6-2 7-19-6Zm144 0-19 6 2 7 19-6Z"),
  ], "M108 126v47m11-54v55m11-54v54m11-55v55m11-48v47");

  add("colete", "Colete acolchoado", "roupas", "jacket", masc, "85 86 90 121", [
    part("Frente esquerda", "M99 100l17-6 14 17v87q-16 5-40-2l7-39-4-24q8-8 6-33Z"),
    part("Frente direita", "M161 100l-17-6-14 17v87q16 5 40-2l-7-39 4-24q-8-8-6-33Z"),
    part("Gola alta", "m114 92 16 10 16-10 2 8-18 17-18-17Z"),
  ], "M99 123q10 3 27 4m35-4q-10 3-27 4m-36 12q12 4 28 3m36-3q-12 4-28 3m-36 13q12 4 28 3m36-3q-12 4-28 3m-27 9-7 13m53-13 7 13m-33-65v75");

  add("calca-cargo", "Calça cargo", "roupas", "bottom", masc, "81 166 98 206", [
    part("Perna esquerda", "M95 174h35v51l-5 65 1 73q-16 5-29-1l2-68-10-73Z"),
    part("Perna direita", "M165 174h-35v51l5 65-1 73q16 5 29-1l-2-68 10-73Z"),
    part("Cós", "M95 174q35 7 70 0l1 8q-36 8-72 0Z"),
    part("Bolso esquerdo", "M93 228l24 3 2 28q-10 7-23-1Z"),
    part("Bolso direito", "M167 228l-24 3-2 28q10 7 23-1Z"),
  ], "M94 234l23 4m49-4-23 4m-42-47 6 13m52-13-6 13m-23-19v25l-5 6m-25 139q12 3 24 0m36 0q-12 3-24 0");

  add("calca-jogger", "Calça jogger", "roupas", "bottom", masc, "83 166 94 205", [
    part("Perna esquerda", "M94 176h36v44l-5 69-2 71q-9 5-20 0l-4-72-9-63Z"),
    part("Perna direita", "M166 176h-36v44l5 69 2 71q9 5 20 0l4-72 9-63Z"),
    part("Cós", "M94 175q36 7 72 0l2 9q-38 8-76 0Z"),
    part("Barras", "M102 353q11 4 22 0l-1 10q-10 4-20 0Zm56 0q-11 4-22 0l1 10q10 4 20 0Z"),
  ], "M112 187q-5 12-16 15m52-15q5 12 16 15m-37-16q-7 6-7 13m13-13q7 6 7 13m-40 80 5 8m55-8-5 8");

  add("short-esportivo", "Short esportivo", "roupas", "bottom", masc, "82 167 96 90", [
    part("Tecido", "M94 176h72l7 68q-16 8-39 4l-4-19-4 19q-23 4-39-4Z"),
    part("Cós", "M94 175q36 7 72 0l1 9q-37 8-74 0Z"),
    part("Faixa esquerda", "M94 187l7 1-4 58-10-2Z"),
    part("Faixa direita", "M166 187l-7 1 4 58 10-2Z"),
  ], "M130 188q-11 0-10 6 5 3 10-6 11 0 10 6-5 3-10-6m-4 3-3 13m11-13 3 13");

  add("oculos", "Óculos de sol", "acessorios", "face", adults, "96 45 68 24", [
    part("Armação", "M102 51q1-3 12-3 10 0 13 4 3-2 6 0 3-4 13-4 11 0 12 3l-2 8q-3 7-12 6-8-1-10-9-4-2-8 0-2 8-10 9-9 1-12-6Z"),
    part("Lente esquerda", "M107 53q7-3 16 0-1 8-8 8-6 0-8-8Z"),
    part("Lente direita", "M153 53q-7-3-16 0 1 8 8 8 6 0 8-8Z"),
  ], "M111 55l4-2m26 2 4-2");

  add("gravata-borboleta", "Gravata borboleta", "acessorios", "neck", adults, "105 87 50 31", [
    part("Laço esquerdo", "M128 101q-11-9-17-8-3 8 0 18 7 1 17-7Z"),
    part("Laço direito", "M132 101q11-9 17-8 3 8 0 18-7 1-17-7Z"),
    part("Nó", "M126 98q4-2 8 0v9q-4 2-8 0Z"),
  ], "M116 101l8 2m20-2-8 2");

  add("relogio", "Relógio", "acessorios", "wrist", adults, "53 194 27 23", [
    part("Pulseira", "M61 197q8-1 15 6l-3 8q-8-5-15-6Z"),
    part("Mostrador", "M67 198a5.5 5.5 0 1 0 0 11 5.5 5.5 0 1 0 0-11Z"),
  ], "M67 200v4l3 1");

  add("cinto", "Cinto com fivela", "acessorios", "waist", adults, "88 167 84 25", [
    part("Tira", "M95 175q35 7 70 0l2 9q-37 7-74 0Z"),
    part("Fivela", "M123 175h14v12h-14Zm3 3v6h8v-6Z"),
  ], "M130 181h6m7 1h.3m4 0h.3m4-1h.3");

  add("gorro", "Gorro de tricô", "acessorios", "hat", adults, "91 -2 78 49", [
    part("Pompom", "M124 12q-5-6 0-9 2-6 8-3 7 0 8 6 2 4-3 7Z"),
    part("Copa", "M100 34q1-14 10-20 20-13 40 0 9 6 10 20Z"),
    part("Barra", "M99 31q31-5 62 0l2 10q-33-4-66 0Z"),
  ], "M112 29q1-11 8-16m10-3v18m18 1q-1-11-8-16m-34 20v4m12-5v4m12-5v4m12-3v4m12-3v4");
})();
