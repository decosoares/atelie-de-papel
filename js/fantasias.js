"use strict";

(() => {
  const { add, part } = window.Atelie;
  const feminine = ["feminino"];
  const masculine = ["masculino"];

  function costume(id, name, models, parts, { head, back, details } = {}) {
    add(id, name, "fantasias", "outfit", models, "21 -10 218 395", parts, details, back, head);
  }

  function longSleeves() {
    return [
      part("Manga esquerda", "M104 100Q84 97 77 116L69 155 55 207Q64 213 76 211L91 164 100 137Z"),
      part("Manga direita", "M156 100Q176 97 183 116L191 155 205 207Q196 213 184 211L169 164 160 137Z"),
    ];
  }

  function fittedPants() {
    return [
      part("Perna esquerda", "M96 172H130V225L125 286 123 353Q111 361 102 353L103 285 91 214Q91 187 96 172Z"),
      part("Perna direita", "M164 172H130V225L135 286 137 353Q149 361 158 353L157 285 169 214Q169 187 164 172Z"),
    ];
  }

  costume("princesa-estrelas", "Princesa das Estrelas", feminine, [
    part("Corpete", "M99 102L114 98Q125 113 130 117Q138 115 146 98L161 102 165 130Q157 148 163 162H97Q103 148 95 130Z"),
    part("Mangas", "M103 102Q88 96 79 112L75 126Q86 136 100 133L111 118ZM157 102Q172 96 181 112L185 126Q174 136 160 133L149 118Z"),
    part("Saia de baile", "M97 158H163Q168 177 186 205Q207 243 218 321Q191 340 130 344Q69 340 42 321Q53 243 74 205Q92 177 97 158Z"),
    part("Sobressaia", "M99 157Q130 164 161 157Q167 180 181 198L160 232 130 219 100 232 79 198Q93 180 99 157Z"),
    part("Faixa", "M97 153Q130 159 163 153L165 163Q130 172 95 163Z"),
    part("Estrelas bordadas", "M71 269Q73 275 80 278Q73 280 71 287Q68 280 62 278Q68 275 71 269ZM130 281Q133 292 143 294Q133 298 130 308Q127 298 117 294Q127 292 130 281ZM185 248Q187 256 194 258Q187 260 185 268Q182 260 175 258Q182 256 185 248Z"),
  ], {
    head: [
      part("Tiara", "M102 30L103 21 117 26 130 14 144 26 157 21 159 31Q130 26 102 30Z"),
      part("Joia da tiara", "M130 16L136 24 130 29 124 24Z"),
    ],
    details: "M108 116q3 20 10 36m34-36q-3 20-10 36M54 318q76 26 152 0m-99-82q-13 39-16 91m63-91q13 39 16 91",
  });

  costume("princesa-unicornio", "Princesa Unicórnio", feminine, [
    part("Corpete", "M102 103L115 96Q130 112 145 96L158 103 165 127Q158 143 162 164H98Q102 143 95 127Z"),
    part("Mangas de nuvem", "M105 104Q92 94 83 104T77 129Q83 145 99 133L109 117ZM155 104Q168 94 177 104T183 129Q177 145 161 133L151 117Z"),
    part("Faixa da cintura", "M98 151Q130 160 162 151L164 164Q130 171 96 164Z"),
    part("Primeira camada da saia", "M97 165Q130 175 163 165L176 197Q153 214 130 204Q107 214 84 197Z"),
    part("Segunda camada da saia", "M87 194Q113 210 130 202Q149 209 173 194L187 231Q161 249 130 239Q99 249 73 231Z"),
    part("Terceira camada da saia", "M76 229Q100 242 130 237Q160 242 184 229L198 267Q167 287 130 276Q93 287 62 267Z"),
  ], {
    head: [
      part("Orelhas da tiara", "M110 27Q98 20 101 4Q115 8 119 24ZM150 27Q162 20 159 4Q145 8 141 24Z"),
      part("Tiara", "M103 28Q130 11 157 28L156 34Q130 18 104 34Z"),
      part("Chifre", "M121 25Q123 7 132 0Q135 11 138 25Q130 30 121 25Z"),
      part("Gema", "M126 27Q130 22 134 27Q134 33 130 35Q126 33 126 27Z"),
    ],
    details: "M111 110q4 25 9 40m29-40q-4 25-9 40m-52 40q21 17 42 8 21 9 42-8m-94 35q22 17 52 8 30 9 52-8m-113 38q26 18 61 9 35 9 61-9",
  });

  costume("princesa-bosque", "Princesa do Bosque", feminine, [
    part("Corpete de folhas", "M98 133L104 99 113 96 118 119Q132 112 142 118L150 96 158 99 165 133Q158 150 164 165H96Q101 147 98 133Z"),
    part("Saia de pétalas", "M97 161Q130 169 163 161Q178 195 193 269Q165 287 130 293Q95 287 67 269Q82 195 97 161Z"),
    part("Folha esquerda", "M98 161Q130 180 124 226Q111 247 76 270Q78 221 98 161Z"),
    part("Folha direita", "M162 161Q130 180 136 226Q149 247 184 270Q182 221 162 161Z"),
    part("Folha central", "M130 161Q156 192 149 224Q144 244 130 262Q116 244 111 224Q104 192 130 161Z"),
    part("Flor da cintura", "M130 154q5-9 9-3 5 5-3 9 4 5-2 8-5 2-7-5-7 3-8-3-2-6 11-6Z"),
  ], {
    head: [
      part("Coroa de folhas", "M100 32Q108 27 110 20Q116 22 117 25Q121 18 127 15Q131 19 131 24Q135 16 144 16Q147 22 146 26Q155 22 160 26L158 34Q130 25 102 37Z"),
    ],
    details: "M99 166q0 56-14 88m76-88q0 56 14 88m-45-75v64m-11-44 11 15 13-15M104 126q11 1 23 17m29-19q-9 2-17 12",
  });

  costume("felina-lua", "Felina da Lua", feminine, [
    ...longSleeves(),
    ...fittedPants(),
    part("Uniforme", "M102 100L117 95Q130 106 143 95L158 100 166 130Q158 150 168 184Q130 198 92 184Q102 150 94 130Z"),
    part("Cinturão", "M95 165Q130 172 165 165L168 175Q130 184 92 175Z"),
    part("Lua do uniforme", "M135 115Q124 125 139 137Q121 142 118 129Q118 117 135 115Z"),
    part("Punhos", "M58 193L79 199 75 213 55 207ZM202 193L181 199 185 213 205 207Z"),
  ], {
    head: [
      part("Orelhas pontudas", "M103 30L101 5Q113 8 123 24L119 31ZM157 30L159 5Q147 8 137 24L141 31Z"),
      part("Faixa", "M102 28Q130 16 158 28L157 34Q130 24 103 34Z"),
    ],
    back: [
      part("Cauda", "M156 196Q196 204 205 183Q213 170 208 153Q206 146 213 146Q224 149 222 169Q220 209 164 208Z"),
    ],
    details: "M105 141q9 17 12 25m38-25q-9 17-12 25m-24 57-12 9m34-9 12 9",
  });

  costume("guardia-onca", "Guardiã da Onça", feminine, [
    ...longSleeves(),
    ...fittedPants(),
    part("Túnica", "M100 101L117 95Q129 109 143 95L160 101 169 130Q158 151 172 198Q154 216 123 209Q102 214 88 200Q102 151 91 130Z"),
    part("Lenço", "M110 98Q132 108 148 96L153 107Q139 124 124 119L112 138 103 128 115 108Z"),
    part("Fivela", "M130 161l11 10-11 10-11-10Z"),
    part("Pintas da onça", "M104 146q-6 1-5 7 2 4 7 1l3-3-4-2ZM144 123q5-5 10 0l-2 5-4-1-3 4ZM155 147q6 0 7 4l-2 6-5-2-3 1ZM110 187q3-5 8-2l3 6-4 3-6-2ZM147 186q6-3 9 2l-1 5-5-1-4 2Z"),
  ], {
    head: [
      part("Orelhas arredondadas", "M103 30C90 31 91 11 102 12Q111 13 116 24L113 32ZM157 30C170 31 169 11 158 12Q149 13 144 24L147 32Z"),
      part("Faixa", "M101 29Q130 16 159 29L157 34Q130 24 103 34Z"),
    ],
    back: [
      part("Cauda", "M159 196Q191 220 209 202Q216 197 221 201Q226 209 211 215Q188 228 154 206Z"),
    ],
    details: "M99 202l5 6m5-7 5 9m44-11-5 10m12-12-4 6",
  });

  costume("arlequina-circo", "Arlequina do Circo", feminine, [
    part("Manga curta", "M102 101Q86 96 77 115L72 135Q89 142 101 133L113 108Z"),
    part("Manga longa", "M155 100Q177 95 184 117L192 159 205 206 184 212 166 164 160 134Z"),
    part("Painel esquerdo", "M100 100L119 96 130 114V166L97 163Q103 148 92 128Z"),
    part("Painel direito", "M160 100L141 96 130 114V166L163 163Q157 148 168 128Z"),
    part("Saia em pontas", "M97 162Q130 172 163 162L181 230 153 220 130 247 107 220 79 230Z"),
    part("Gola", "M117 95Q130 105 143 95L156 109 145 130 130 122 113 134 104 109Z"),
    part("Margarida do peito", "M134 139q5-6 8 0 7-1 7 4-1 4-7 4 0 5-5 5-4-1-4-6-6 1-6-3 1-4 7-4Z"),
  ], {
    head: [
      part("Chapéu", "M110 18L112 4 133 1 138 17Z"),
      part("Aba do chapéu", "M102 20L146 14 148 21 104 27Z"),
      part("Fita", "M110 14l26-4 2 6-28 4Z"),
    ],
    details: "M105 175l6 44m42-43-4 45m-19-51v65",
  });

  costume("guardiao-trovao", "Guardião do Trovão", masculine, [
    ...longSleeves(),
    ...fittedPants(),
    part("Uniforme", "M99 99L117 93Q130 105 143 93L161 99 170 130Q159 153 169 185Q130 196 91 185Q101 153 90 130Z"),
    part("Escudo do peito", "M113 113Q130 106 147 113L150 131Q144 144 130 151Q116 144 110 131Z"),
    part("Raio", "M130 116H139L132 127H140L123 145 127 132H119Z"),
    part("Cinto", "M94 165Q130 172 166 165L169 180Q130 187 91 180Z"),
    part("Manoplas", "M61 185L82 192 76 212 55 207ZM199 185L178 192 184 212 205 207Z"),
  ], {
    head: [
      part("Visor", "M103 42Q130 33 157 42L155 53Q146 60 137 53L130 50 123 53Q114 60 105 53Z"),
    ],
    back: [
      part("Capa", "M96 100Q130 109 164 100Q173 123 181 170Q190 229 221 298Q192 289 179 310Q151 301 130 322Q105 306 80 313Q64 298 39 308Q70 235 79 170Q87 123 96 100Z"),
    ],
    details: "M100 118l8 16m52-16-8 16M60 199l17 5m123-5-17 5m-67-22h28",
  });

  costume("cavaleiro-sol", "Cavaleiro do Sol", masculine, [
    ...fittedPants(),
    part("Túnica", "M99 101L117 94Q130 109 143 94L161 101 168 134Q159 159 175 222Q151 225 130 215Q109 225 85 222Q101 159 92 134Z"),
    part("Ombreiras", "M102 99Q83 92 73 109L75 129Q93 141 107 125ZM158 99Q177 92 187 109L185 129Q167 141 153 125Z"),
    part("Colete de placas", "M104 109Q130 120 156 109L162 133 155 157Q130 171 105 157L98 133Z"),
    part("Brasão do sol", "M130 117L134 124 142 122 142 130 150 134 143 138 143 146 135 145 130 152 125 145 117 146 117 138 110 134 118 130 118 122 126 124Z"),
    part("Disco solar", "M130 128a6 6 0 1 1 0 12 6 6 0 1 1 0-12Z"),
    part("Cinto de metal", "M95 169q35 8 70 0l3 10q-38 10-76 0Z"),
  ], {
    head: [
      part("Elmo aberto", "M102 52Q95 40 106 25Q117 11 130 12Q143 11 154 25Q165 40 158 52L151 44V37Q130 22 109 37V44Z"),
      part("Crista do elmo", "M125 17Q126 7 142 1Q141 10 135 18Z"),
    ],
    details: "M77 115q11 12 24 8m82-8q-11 12-24 8m-49 65-5 28m45-28 5 28",
  });

  costume("patrulheiro-galactico", "Patrulheiro Galáctico", masculine, [
    ...longSleeves(),
    ...fittedPants(),
    part("Macacão", "M98 101L115 93Q130 103 145 93L162 101 169 134Q159 156 169 184Q130 198 91 184Q101 156 91 134Z"),
    part("Painel de navegação", "M111 121q19-5 38 0v29q-19 6-38 0Z"),
    part("Planeta do painel", "M132 125a8 8 0 1 1 0 16 8 8 0 1 1 0-16ZM121 137q-5 7 4 5 9-3 18-9 5-5-1-4"),
    part("Cinto de utilidades", "M95 165Q130 172 165 165L169 181Q130 190 91 181Z"),
    part("Joelheiras", "M105 274Q115 268 126 275L124 294Q113 299 105 293ZM155 274Q145 268 134 275L136 294Q147 299 155 293Z"),
  ], {
    head: [
      part("Casco do capacete", "M95 53V41q0-32 35-32t35 32v12l-8-5v-7q0-24-27-24t-27 24v7Z"),
      part("Fones do capacete", "M100 47Q94 44 93 52V67Q98 72 105 66V51ZM160 47Q166 44 167 52V67Q162 72 155 66V51Z"),
    ],
    back: [
      part("Mochila de propulsão", "M92 103q-13 1-13 16v48q0 12 17 13h68q17-1 17-13v-48q0-15-13-16Z"),
    ],
    details: "M101 108v57m58-57v57M73 162l17 5m97-5-17 5m-48 7h16v8h-16Z",
  });
})();
