"use strict";

// Todas as peças usam as coordenadas do palco. A caixa de cada miniatura
// recorta essas mesmas coordenadas, sem criar um segundo desenho.
(() => {
  const categories = [
    { id: "vestidos", label: "Vestidos", icon: "dress" },
    { id: "fantasias", label: "Fantasias", icon: "mask" },
    { id: "cabelos", label: "Cabelos", icon: "hair" },
    { id: "roupas", label: "Roupas", icon: "shirt" },
    { id: "intimas", label: "Íntimas", icon: "underwear" },
    { id: "calcados", label: "Calçados", icon: "shoe" },
    { id: "acessorios", label: "Acessórios", icon: "bag" },
  ];

  const layers = {
    underBottom: 10, underTop: 15, shoes: 20, bottom: 30, top: 40,
    outfit: 45, waist: 47, jacket: 50, neck: 52, wrist: 53, hair: 55,
    headpiece: 58, hat: 60, face: 62, bag: 65,
  };

  const part = (label, path) => ({ label, path });
  const tints = ["#f9eaf4", "#eee8fd", "#fbece7", "#e8f4ed", "#e9f0fd", "#fdf2dd"];
  const pieces = [];

  function add(id, name, category, slot, models, box, parts, details = "", back = [], head = []) {
    pieces.push({
      id, name, category, slot, models, box, parts, details, back, head,
      tint: tints[pieces.filter(piece => piece.category === category).length % tints.length],
    });
  }

  const floor = '<ellipse cx="130" cy="382" rx="75" ry="8" fill="#e7d9f5"/>';
  const head = `
    <path d="M120 76v16l-13 6 10 17h27l10-17-14-6V76"/>
    <path d="M107 55c-8-6-11 5-6 11 1 2 4 2 6 2m46-13c8-6 11 5 6 11-1 2-4 2-6 2"/>
    <path d="M104 45c0-17 12-25 26-25s26 8 26 25l-2 16c-2 12-12 24-24 24s-22-12-24-24Z"/>
    <path class="detail face-detail" d="M112 51q5-3 10-1m16 0q5-2 10 1m-19 3-2 10 4 1m-7 7q6 4 12-1"/>
    <path class="face-detail" d="M116 56h1m26 0h1" stroke-width="3"/>
  `;
  const models = {
    feminino: floor + `<g class="art-base">
      <path d="M98 174C95 192 98 214 104 245l7 41-4 66-5 15c-3 6-9 8-10 13 5 4 22 1 28-3l2-18 6-68 2-67 3 67 6 67 1 19c7 4 23 7 28 3-1-5-8-8-10-14l-5-14-4-66 7-41c5-25 9-51 6-70Z"/>
      <path d="M120 87v5l-26 9c-8 3-12 10-14 21l-8 39-11 42-5 13 1 12c1 2 3 1 4-1l2-10 2 6c1 2 3 1 3-1l-1-11 15-43 10-38c1 10 9 22 9 35 0 10-4 16-5 26l-1 18c13 12 24 16 35 15 12 1 24-3 35-15l-1-18c-1-10-5-16-5-26 0-13 8-25 9-35l10 38 15 43-1 11c0 2 2 3 3 1l2-6 2 10c1 2 3 3 4 1l1-12-5-13-11-42-8-39c-2-11-6-18-14-21l-26-9v-5"/>
      <path class="under-top" fill="#f5f0fd" d="m106 98 4-1 4 23c4-2 9-1 16 3 7-4 12-5 16-3l4-23 4 1-3 24c6 5 8 11 7 19q-28 5-56 0c-1-8 1-14 7-19Z"/>
      <path class="detail under-top" d="M103 134q13 4 27-3 14 7 27 3"/>
      <path class="detail" d="M130 165v3"/>
      <path class="under-bottom" fill="#f5f0fd" d="M97 185q33 11 66 0l2 17q-15 3-27 20h-16q-12-17-27-20Z"/>
      <path class="detail under-bottom" d="M96 191q34 10 68 0"/>
      <path class="detail" d="m111 292 1 6m36-6-1 6"/>
      ${head}
      <g class="base-hair">
        <path d="M103 54c-5-12-2-27 9-34 11-7 30-6 40 4 7 8 9 17 5 30l-3 1c0-10-8-15-17-25-7 9-21 12-30 15l-1 10Z"/>
        <path class="detail" d="M110 37q13-4 19-11m10 0q10 5 14 14"/>
      </g>
      <path class="detail face-detail" d="m110 56 2-1m36 1-2-1"/>
    </g>`,
    masculino: floor + `<g class="art-base">
      <path d="M95 174c-4 19-1 48 6 75l8 43-3 59-5 16c-3 6-10 8-11 13 5 4 24 1 30-3l3-18 5-65 2-66 2 66 5 65 3 18c6 4 25 7 30 3-1-5-8-7-11-13l-5-16-3-59 8-43c7-27 10-56 6-75Z"/>
      <path d="M120 87v5l-29 8q-10 3-14 17l-9 44-9 42-5 13 1 12c1 2 3 1 4-1l2-10 2 6c1 2 3 1 3-1l-1-11 15-43 11-33 7 28-4 29-1 19q37 12 74 0l-1-19-4-29 7-28 11 33 15 43-1 11c0 2 2 3 3 1l2-6 2 10c1 2 3 3 4 1l1-12-5-13-9-42-9-44q-4-14-14-17l-29-8v-5"/>
      <path class="detail" d="M105 106q8 4 15 2m20 0q7 2 15-2m-56 27q13 3 23-2m16 0q10 5 23 2m-31 34v4"/>
      <path class="under-bottom" fill="#f5f0fd" d="M94 187q36 7 72 0l2 34q-17 5-31 1l-7-9-7 9q-14 4-31-1Z"/>
      <path class="detail under-bottom" d="M94 193q36 6 72 0m-36 5v15"/>
      <path class="detail" d="m110 291 1 7m39-7-1 7"/>
      ${head}
    </g>`,
  };

  const fem = ["feminino"];
  const masc = ["masculino"];
  const all = ["feminino", "masculino"];

  add("princesa", "Vestido princesa", "vestidos", "outfit", fem, "31 90 198 267", [
    part("Manga esquerda", "M105 106c-9-11-17-6-22 6l-5 12q8 8 20 5l7-9Z"),
    part("Manga direita", "M155 106c9-11 17-6 22 6l5 12q-8 8-20 5l-7-9Z"),
    part("Corpete", "M103 103q8 2 14 10 8-5 13 3 5-8 13-3 6-8 14-10l6 28q-5 14-2 31H99q3-17-2-31Z"),
    part("Saia", "M99 160h62c4 13 11 25 20 35 23 28 37 74 42 141-20 10-49 16-93 16s-73-6-93-16c5-67 19-113 42-141 9-10 16-22 20-35Z"),
    part("Faixa da cintura", "M99 155q31 6 62 0l2 9q-33 7-66 0Z"),
  ], "M108 124q12 10 16 32m28-32q-12 10-16 32m-28 43c-20 29-31 71-35 143m45-133c-7 37-11 86-10 140m44-150c20 29 31 71 35 143m-45-133c7 37 11 86 10 140M42 329q42 15 88 14 46 1 88-14");

  add("sereia", "Vestido sereia", "vestidos", "outfit", fem, "56 98 148 284", [
    part("Corpete", "M99 112c16-10 26-4 31 2 5-6 15-12 31-2l2 25q-6 13-1 27H98q5-15-1-27Z"),
    part("Saia justa", "M98 160q32 5 64 0c8 18 11 45 7 70l-8 60q-31 13-62 0l-8-60c-4-25-1-52 7-70Z"),
    part("Barra sereia", "M99 284q31 12 62 0c6 35 23 55 36 78-16 11-40 14-67 16-27-2-51-5-67-16 13-23 30-43 36-78Z"),
  ], "M110 116q5 23 13 42m27-42q-5 23-13 42m-23 11q-6 14-6 39m38-39q6 14 6 39m-37 84q-6 41-22 78m37-72v78m15-84q6 41 22 78");

  add("fenda", "Ombro a ombro", "vestidos", "outfit", fem, "67 95 126 281", [
    part("Corpete", "M101 108q14 12 29 8 15 4 29-8l4 24q-6 14-1 28H98q5-14-1-28Z"),
    part("Saia com fenda", "M98 154q32 6 64 0c6 15 12 29 12 51l15 151q-13 10-35 11l-4-158-25 156q-31 1-47-10l11-150q0-30 9-51Z"),
    part("Manga esquerda", "M102 106q-9-5-18 6l-9 13q10 7 23 5l6-17Z"),
    part("Manga direita", "M158 106q9-5 18 6l9 13q-10 7-23 5l-6-17Z"),
  ], "M102 115q15 14 33 21m-30-11q13 14 37 15m-29 26q17 13 31 7m-35 9c-6 47-14 118-14 171m60-157 14 158");

  add("midi", "Vestido midi", "vestidos", "outfit", fem, "69 90 122 204", [
    part("Corpete", "M105 98h6l5 24q14-7 28 0l5-24h6l8 31q-7 18-1 36H98q6-18-1-36Z"),
    part("Saia midi", "M98 161q32 6 64 0c10 28 14 67 22 119q-54 17-108 0c8-52 12-91 22-119Z"),
    part("Faixa da cintura", "M98 153q32 5 64 0l2 11q-34 7-68 0Z"),
  ], "M106 129q11 7 24 0 13 7 24 0m-36 42q-9 53-11 113m23-115v117m12-115q9 53 11 113");

  add("chemise", "Vestido chemise", "vestidos", "outfit", fem, "73 91 114 180", [
    part("Manga esquerda", "M101 101c-11 0-18 8-21 20l-4 19 19 4 9-28Z"),
    part("Manga direita", "M159 101c11 0 18 8 21 20l4 19-19 4-9-28Z"),
    part("Corpo esquerdo", "M105 99l15-5 10 16v145q-19 10-43 0l4-63q6-22 6-39l-4-29Z"),
    part("Corpo direito", "M155 99l-15-5-10 16v145q19 10 43 0l-4-63q-6-22-6-39l4-29Z"),
    part("Gola", "m116 96 14 12 14-12 8 6-9 14-13-7-13 7-9-14Z"),
    part("Cinto", "M97 151q33 6 66 0l1 8q-34 6-68 0Z"),
  ], "M135 125h.5m-.5 10h.5m-.5 11h.5m-.5 24h.5m-.5 15h.5m-.5 15h.5m-.5 15h.5m-.5 15h.5m-.5 15h.5M82 134l15 4m81-4-15 4m-14-14h9v12h-9Z");

  add("casual", "Vestido casual", "vestidos", "outfit", fem, "69 98 122 162", [
    part("Manga esquerda", "M101 104q-17-1-24 15l-4 10 22 8 10-20Z"),
    part("Manga direita", "M159 104q17-1 24 15l4 10-22 8-10-20Z"),
    part("Parte de cima", "M101 104h10q19 19 38 0h10l4 26q-7 18-1 34-32 6-64 0 6-16-1-34Z"),
    part("Saia curta", "M98 160q32 5 64 0c8 20 12 62 15 88q-47 13-94 0c3-26 7-68 15-88Z"),
    part("Bolso esquerdo", "m105 182 13 2-2 13q-8 5-14-2Z"),
    part("Bolso direito", "m155 182-13 2 2 13q8 5 14-2Z"),
  ], "M107 108q23 24 46 0m-62 134q39 10 78 0m-56-67q17 4 34 0");

  add("liso", "Liso longo", "cabelos", "hair", fem, "89 9 82 161", [
    part("Mecha esquerda", "M130 17c-23-7-37 13-36 36-1 32 6 70-2 101q10 6 23 2c0-17-5-26-4-49 0-23-6-43-5-60 13-4 23-10 30-23Z"),
    part("Mecha direita", "M130 17c16-10 37 6 38 29 1 29-4 53-1 83l2 29q-14 7-27 0c6-32 4-57 9-87 2-10 4-18 2-26-10-5-19-11-23-22Z"),
  ], "M126 25q-22 11-23 30c-1 19 4 64-3 89m45-116c14 11 17 16 16 35l-5 81", [
    part("Comprimento atrás", "M113 29q17-12 32 0l13 20 13 98q-19 22-41 12-22 10-41-12l13-98Z"),
  ]);

  add("cacheado", "Cacheado", "cabelos", "hair", fem, "83 10 94 123", [
    part("Cachos à esquerda", "M132 19c-7-8-18-7-20 0-10-2-16 5-15 11-10 0-11 9-7 14-8 6-5 14 0 15-8 8-6 15 0 19-5 11-2 18 5 20-3 10 3 17 9 13 7 8 14 0 12-7 8-5 5-13-1-17 4-7 2-15-5-18 5-6 3-15-4-18 6-1 8-7 8-11 8 2 15-3 14-9Z"),
    part("Cachos à direita", "M130 20c5-9 17-8 21-2 11-1 17 5 15 12 9 1 12 11 7 15 8 5 6 14 0 18 6 6 5 13-1 18 6 9 3 18-4 20 1 10-5 15-12 12-7 5-15-1-12-9-7-5-5-13 1-16-4-7-2-16 5-19-5-6-3-14 3-18-8-1-10-8-9-12-9 2-16-4-14-10Z"),
  ], "M101 41q-9 4-5 12m5 18q-9 6-2 13m5 13q-3 6 5 8m49-67q10 3 6 11m-6 17q11 5 5 13m-8 15q5 8-2 11m-33-80q-5 7-11 7", [
    part("Cachos atrás", "M97 52q33-26 66 0l10 53-9 19q-14 7-34-1-20 8-34 1l-9-19Z"),
  ]);

  add("ondulado", "Ondulado com franja", "cabelos", "hair", fem, "82 12 96 142", [
    part("Ondas à esquerda", "M129 20c-22-13-40 12-37 31 3 24-9 31-8 47 0 16 9 20 4 36 17-2 25-15 22-29-3-15 8-19 4-37-3-14-4-24 1-34Z"),
    part("Ondas à direita", "M133 20c22-13 39 11 37 30-4 25 9 32 9 48 0 14-10 20-4 36-19-2-27-15-23-29 4-16-7-18-3-37 3-14 4-24-1-34Z"),
    part("Franja", "M103 44q-4-20 15-27 10-5 22 0c12 4 20 12 18 29q-9 3-18-6l2 6q-9 1-16-9l2 10q-13 0-25-3Z"),
  ], "M103 55c4 18-10 29-9 45m64-47c-3 19 11 30 10 47m-53-71q5 6 13 9m8-13q4 9 13 11", [
    part("Ondas atrás", "M103 66q27-22 54 0l9 61-6 17q-15 3-30-6-15 9-30 6l-6-17Z"),
  ]);

  add("coque", "Coque", "cabelos", "hair", fem, "96 -2 68 75", [
    part("Coque", "M116 20c-6-9 1-18 13-18s19 8 14 18Z"),
    part("Cabelo preso", "M103 56c-6-9-5-22 3-31 11-13 36-13 47 0 8 9 9 22 3 31l-3-1-2-11q-21-2-25-14-7 12-17 14l-3 12Z"),
  ], "M122 12q7-8 15 0m-11 11q-6 12-17 13m24-12q5 10 16 12");

  add("cabelo-curto", "Curto penteado", "cabelos", "hair", masc, "91 6 78 55", [
    part("Cabelo", "M103 53c-3-5-4-12-2-18-3-5 2-12 7-16 9-7 16-5 20-4 6-6 21-1 28 8 6 8 6 21 2 30l-4 2-1-13c-14 0-25-3-31-12-3 5-8 8-15 10l-1 15Z"),
  ], "M107 33q6-1 12-8m8 2q7 8 19 8m-26-11q3-5 10-5");

  add("cabelo-topete", "Topete", "cabelos", "hair", masc, "91 4 76 54", [
    part("Laterais", "M105 51q-8-8-5-20l16-8h31l12 10q3 10-3 18l-3-1-2-14h-42l-2 16Z"),
    part("Topete", "M102 37c-11-9-5-20 6-23 9-3 24 6 37-5 6 7 3 12 0 15 7-1 12 3 14 9-17 0-26 10-40 6-6-2-10-2-17-2Z"),
  ], "M104 25q5-6 18-1 13 4 24-3m-37 9q9-2 17 2");

  add("cabelo-cachos-curtos", "Cachos curtos", "cabelos", "hair", masc, "89 6 82 54", [
    part("Cachos", "M105 53q-7 0-7-8-9-3-4-12-2-8 7-11 1-8 11-7 6-10 16-4 9-6 17 2 11-1 13 8 9 2 6 12 5 7-3 12-1 8-7 8l-2-11q-6 1-10-4-7 5-13-1-7 6-14 2-2 5-8 4Z"),
  ], "M103 29q4-5 9-1m6-7q5-6 10-1m7 6q5-6 10-1m5 6q5-4 8 0");

  function pants(id, name, people, left, right, notes) {
    add(id, name, "roupas", "bottom", people, "83 168 94 205", [
      part("Perna esquerda", left),
      part("Perna direita", right),
      part("Cós", "M96 173q34 8 68 0l2 9q-36 8-72 0Z"),
    ], notes);
  }

  pants("jeans", "Calça jeans", all,
    "M96 175q17 6 34 5v46l-5 63-3 74q-11 4-21-2l1-78-10-65q-3-22 4-43Z",
    "M164 175q-17 6-34 5v46l5 63 3 74q11 4 21-2l-1-78 10-65q3-22-4-43Z",
    "M111 183q-4 12-15 15m53-15q4 12 15 15m-34-12v21l-5 3m-19 9 7 60-3 75m44-135-7 60 3 75m-47 1 18 2m36-2-18 2");

  pants("social", "Calça social", masc,
    "M96 175h34v51l-5 62-2 76H99l3-76-11-72Z",
    "M164 175h-34v51l5 62 2 76h24l-3-76 11-72Z",
    "m100 186 6 16m54-16-6 16m-38 4 2 69-4 83m30-152-2 69 4 83");

  pants("pantalona", "Calça pantalona", fem,
    "M96 175h34v50l-4 51-2 86q-15 5-33-2l8-85-8-59q-2-21 5-41Z",
    "M164 175h-34v50l4 51 2 86q15 5 33-2l-8-85 8-59q2-21-5-41Z",
    "m108 185-5 23m49-23 5 23m-41 1-2 68-8 78m38-146 2 68 8 78");

  add("bermuda", "Bermuda", "roupas", "bottom", all, "87 167 86 101", [
    part("Perna esquerda", "M96 176h34v49l-6 34q-16 3-27-3l-7-50Z"),
    part("Perna direita", "M164 176h-34v49l6 34q16 3 27-3l7-50Z"),
    part("Cós", "M96 173q34 7 68 0l2 9q-36 8-72 0Z"),
  ], "M111 185q-4 10-15 15m53-15q4 10 15 15m-34-13v21m-32 42q11 4 25 3m39-3q-11 4-25 3");

  function shirt(id, name, people, variant) {
    const variants = {
      cotton: {
        parts: [
          part("Manga esquerda", "M106 101 91 103q-13 3-18 18l-4 14 25 8 10-22Z"),
          part("Manga direita", "M154 101l15 2q13 3 18 18l4 14-25 8-10-22Z"),
          part("Frente", "M101 101l14-5q15 12 30 0l14 5 6 31-6 28 5 27q-34 5-68 0l5-27-6-28Z"),
          part("Gola", "M115 96q15 10 30 0l5 3q-20 17-40 0Z"),
        ], details: "M73 131l22 7m92-7-22 7m-66 43q31 4 62 0",
      },
      striped: {
        parts: [
          part("Manga esquerda", "M105 103q-19-4-26 13l-6 20 20 6 11-21Z"),
          part("Manga direita", "M155 103q19-4 26 13l6 20-20 6-11-21Z"),
          part("Parte superior", "M101 103l14-6q15 17 30 0l14 6 7 33q-36 5-72 0Z"),
          part("Faixa do meio", "M94 136q36 5 72 0l-6 21q-30 4-60 0Z"),
          part("Barra", "M100 157q30 4 60 0l4 26q-34 5-68 0Z"),
        ], details: "m78 131 16 5m88-5-16 5",
      },
      blouse: {
        parts: [
          part("Manga bufante esquerda", "M106 103q-18-3-27 11-7 15-1 24l15 5q11-11 13-24Z"),
          part("Manga bufante direita", "M154 103q18-3 27 11 7 15 1 24l-15 5q-11-11-13-24Z"),
          part("Frente", "M104 101q16 5 26 18 10-13 26-18l12 34q-12 17-7 24l4 20q-35 9-70 0l4-20q5-7-7-24Z"),
          part("Faixa", "M99 156q31 5 62 0l2 8q-33 6-66 0Z"),
        ], details: "M108 109q14 10 22 17m22-17q-14 10-22 17m-44 0-3 9m91-9 3 9",
      },
    };
    const { parts, details } = variants[variant];
    add(id, name, "roupas", "top", people, "63 89 134 106", parts, details);
  }

  shirt("camiseta", "Camiseta básica", all, "cotton");
  shirt("listrada", "Camiseta listrada", all, "striped");
  shirt("blusa", "Blusa bufante", fem, "blouse");

  function buttonUp(id, name, people, type) {
    const isJacket = type === "jacket" || type === "blazer";
    const long = type !== "short";
    const hem = isJacket ? 197 : 187;
    const sleeves = long ? [
      part("Manga esquerda", "M103 101q-19 0-24 14l-9 46-12 45 17 6 14-46 12-32Z"),
      part("Manga direita", "M157 101q19 0 24 14l9 46 12 45-17 6-14-46-12-32Z"),
      part("Punho esquerdo", "m59 201 17 5-2 8-17-5Z"),
      part("Punho direito", "m201 201-17 5 2 8 17-5Z"),
    ] : [
      part("Manga esquerda", "M103 101q-19 0-24 14l-7 24 23 7 6-13Z"),
      part("Manga direita", "M157 101q19 0 24 14l7 24-23 7-6-13Z"),
    ];
    const panels = isJacket ? [
      part("Frente esquerda", `M102 100l16-5 2 28 5 17 2 27-5 ${hem - 167}q-15 5-29-1l5-40-5-25Z`),
      part("Frente direita", `M158 100l-16-5-2 28-5 17-2 27 5 ${hem - 167}q15 5 29-1l-5-40 5-25Z`),
    ] : [
      part("Frente esquerda", `M102 100l16-5 12 14v${hem - 109}q-17 5-34-1l5-29-6-28Z`),
      part("Frente direita", `M158 100l-16-5-12 14v${hem - 109}q17 5 34-1l-5-29 6-28Z`),
    ];
    const collar = type === "blazer" ? [
      part("Lapela esquerda", "m117 95-12 7 3 13-3 4 22 27-6-23Z"),
      part("Lapela direita", "m143 95 12 7-3 13 3 4-22 27 6-23Z"),
    ] : [part("Gola", "m115 95 15 11 15-11 8 5-10 15-13-7-13 7-10-15Z")];
    const pocket = type === "blazer"
      ? "M100 168h15v5h-16Zm45 0h15l1 5h-16Zm-30 13h.8m27 0h.8"
      : "M142 123h14v12l-7 4-7-4Zm-38 0h14v12l-7 4-7-4Z";
    const buttons = isJacket ? "M121 147h.8m0 10h.8m-1 10h.8" : "M134 119h.8m-.8 11h.8m-.8 11h.8m-.8 11h.8m-.8 11h.8m-.8 11h.8";
    add(id, name, "roupas", isJacket ? "jacket" : "top", people, long ? "51 88 158 132" : "65 88 130 108",
      [...sleeves, ...panels, ...collar], pocket + buttons);
  }

  buttonUp("camisa", "Camisa de botão", all, "long");
  buttonUp("camisa-curta", "Camisa de manga curta", masc, "short");
  buttonUp("jaqueta", "Jaqueta jeans", all, "jacket");
  buttonUp("blazer", "Blazer", all, "blazer");

  add("saia-plissada", "Saia plissada", "roupas", "bottom", fem, "72 159 116 104", [
    part("Prega esquerda", "M102 168h12l-10 85q-15 1-27-7l18-60Z"),
    part("Prega central", "M114 168h32l10 85q-26 10-52 0Z"),
    part("Prega direita", "M158 168h-12l10 85q15 1 27-7l-18-60Z"),
    part("Cós", "M102 161q28 7 56 0l4 11q-32 9-64 0Z"),
  ], "M121 177l-5 77m23-77 5 77m-45-71-12 65m74-65 12 65");

  add("saia-midi", "Saia midi", "roupas", "bottom", fem, "72 156 116 147", [
    part("Painel esquerdo", "M99 167h31v127q-29 6-51-9l12-87Z"),
    part("Painel direito", "M161 167h-31v127q29 6 51-9l-12-87Z"),
    part("Cós", "M99 160q31 6 62 0l4 11q-35 8-70 0Z"),
  ], "M97 200q9-3 15-17m51 17q-9-3-15-17m-17 41q-21-14-40-5m74 57q-33 15-75 2");

  function pair(id, name, people, box, sides, details = "") {
    const parts = sides.flatMap(([area, path]) => [
      part(area + " do pé esquerdo", path),
      part(area + " do pé direito", path),
    ]);
    pieces.push({
      id, name, category: "calcados", slot: "shoes", models: people, box,
      tint: tints[pieces.filter(piece => piece.category === "calcados").length % tints.length],
      parts, details, back: [], mirrored: true,
    });
  }

  pair("tenis", "Tênis", all, "81 341 98 51", [
    ["Corpo", "M109 352q6 4 13 0l3 22-4 9H91q-6-3-2-9 3-4 12-7Z"],
    ["Solado", "M88 377q14 4 36 0l-1 7q-21 4-34 0Z"],
  ], "m104 365 12 4m-9-8 12 4m-19 4q4 3 5 7");

  pair("salto", "Salto alto", fem, "85 347 90 44", [
    ["Estrutura", "M108 356q-1 11-8 15-10 2-11 9 2 6 18 3 6-2 9-11l2-2 1 12h5l1-15-3-11q-5 11-14 0Z"],
    ["Tira", "m106 358 17 4 1 5-19-5Z"],
  ]);

  pair("sandalia", "Sandália", all, "83 349 94 42", [
    ["Solado", "M108 355q6 3 15 0l1 24c-4 5-29 8-34 2-2-4 10-10 14-14Z"],
    ["Tira do pé", "m101 370 7-6 10 10-8 5Z"],
    ["Tira do tornozelo", "m108 355 15 1 1 7-18-2Z"],
  ]);

  pair("botas", "Botas", all, "82 305 96 86", [
    ["Cano", "M104 313q12 5 22 1l-3 49-18 2Z"],
    ["Pé", "M105 358q9 6 18 0l2 20-4 7H90q-4-6 2-11 9-5 13-16Z"],
    ["Solado", "M89 379q16 3 35-1l-1 7q-20 4-34 0Z"],
  ], "M112 318l-1 42m-7-31 13 2m-13 5 13 2m-13 5 13 2");

  pair("sapatilha", "Sapatilhas", fem, "84 352 92 38", [
    ["Corpo", "M107 360q6 9 16 0l2 18-4 6H91q-4-4 1-9l10-9Z"],
    ["Bico", "M93 374q9-2 16 4l-2 6H91q-3-4 2-10Z"],
  ], "M99 374q-9-8-2-8l6 6q4-7 8-3 3 5-8 5m0 0-5 5m5-5 4 6");

  add("bone", "Boné", "acessorios", "hat", all, "85 6 85 58", [
    part("Copa", "M101 39c0-19 13-26 29-26s28 9 29 26l-2 6h-54Z"),
    part("Aba", "M103 43q27-10 54-1l9 5q2 5-13 5l-51-1q-15 0-10-4Z"),
    part("Botão", "M126 13q0-5 4-5 5 0 5 5Z"),
  ], "M126 15q-9 8-10 25m20-25q9 8 10 25m-12 6q15-2 25 1");

  add("bolsa", "Bolsa de mão", "acessorios", "bag", all, "171 197 58 81", [
    part("Alça", "M188 232v-16c0-15 22-15 22 0v16h-5v-16c0-8-12-8-12 0v16Z"),
    part("Corpo", "M181 228h37l5 39q-22 9-47 0Z"),
    part("Aba", "M181 228h37l1 12q-19 14-39 0Z"),
    part("Fecho", "M197 240h7v7h-7Z"),
  ], "M181 263q18 6 37 0");

  add("bolsa-tiracolo", "Bolsa tiracolo", "acessorios", "bag", all, "74 96 108 129", [
    part("Alça", "M84 103q5-8 10-2l74 86-5 5Z"),
    part("Corpo", "M143 181q14-6 30 1l4 31q-17 9-35 0Z"),
    part("Aba", "M143 181q14-6 30 1l2 11q-16 12-33 0Z"),
    part("Fecho", "M157 193h6v7h-6Z"),
  ], "M145 209q15 6 28 0");

  const palette = [
    ["Rosa", "#ef5498"], ["Vermelho", "#f15865"], ["Laranja", "#f89649"],
    ["Amarelo", "#f8ca47"], ["Verde", "#65bc76"], ["Turquesa", "#46c8c0"],
    ["Azul", "#5a94f4"], ["Roxo", "#9163ed"], ["Lilás", "#c88aeb"],
    ["Grafite", "#483c5a"], ["Castanho", "#714638"], ["Preto", "#25212b"], ["Branco", "#ffffff"],
  ];
  const skinTones = [
    ["Papel", "#fffefa"], ["Claro rosado", "#f8dbc9"], ["Claro dourado", "#eac3a0"],
    ["Bege oliva", "#d1ab82"], ["Marrom dourado", "#bb8a5e"], ["Marrom quente", "#a77051"],
    ["Marrom avermelhado", "#895544"], ["Marrom profundo", "#694234"],
  ];

  window.Atelie = { add, part, categories, layers, models, pieces, palette, skinTones };
})();
