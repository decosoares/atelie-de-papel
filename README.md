# Meu provador

Abra `index.html` no navegador para brincar. O protótipo roda localmente e dispensa instalação, servidor e bibliotecas externas.

## Instalar

Abra o [provador no GitHub Pages](https://decosoares.github.io/atelie-de-papel/) e use **Instalar**. No iPhone ou iPad, abra no Safari e use **Compartilhar → Adicionar à Tela de Início**. Ative **Abrir como App da Web** se aparecer.

Abra o app pelo ícone **Ateliê**. Ele usa tela cheia quando o navegador oferece esse modo e abre em uma janela própria nos demais navegadores compatíveis. Depois do primeiro acesso com internet, também funciona offline.

## Arquivos

| Arquivo | Responsabilidade |
| --- | --- |
| `index.html` | Palco, guarda-roupa, paleta e instruções. |
| `styles.css` | Interface responsiva e estilos dos desenhos. |
| `js/catalogo.js` | Desenhos SVG, áreas pintáveis, categorias e camadas. |
| `js/fantasias.js` | Fantasias originais, com tiaras, visores e capas pintáveis quando presentes. |
| `js/provador.js` | Looks, troca de modelo, pintura e arraste com Pointer Events. |
| `manifest.webmanifest` e `icons/` | Nome, ícones e modo de abertura do app instalado. |
| `js/instalacao.js` e `sw.js` | Instalação e arquivos disponíveis offline. |

Ao alterar arquivos do app, atualize suas versões no HTML e em `appFiles` no service worker. Incremente também a versão do cache e a da página salva para uso offline.

## Como brincar

1. Escolha o modelo feminino ou masculino. Cada modelo tem seu próprio look e seu catálogo de peças.
2. Em **Tom de pele**, escolha uma cor pronta ou use **+** para criar um tom. A opção **Papel** volta à cor inicial. Cada modelo mantém seu próprio tom durante a brincadeira.
3. Toque em uma peça ou arraste a ilustração até o palco. Ela se encaixa no lugar do corpo correspondente. No celular, deslize pelos nomes das peças ou pelas margens para rolar a página.
4. Escolha uma cor e toque em uma parte da peça no palco. A borracha devolve aquela parte ao branco. Para limpar a peça inteira, selecione-a pela lista abaixo do palco e use **Limpar cor da peça**.
5. Use o **×** na lista para tirar uma peça ou **Limpar look** para tirar todas. As pinturas continuam disponíveis durante a sessão. Ao recarregar a página, começa uma nova brincadeira.

Na categoria **Fantasias**, cada conjunto é vestido de uma vez. Ele combina com cabelos, calçados e acessórios e ocupa o lugar do vestido ou da combinação de blusa e parte de baixo.

As peças também podem ser vestidas pelo teclado. Na figura do palco, use Tab para passar pelas áreas pintáveis e Enter ou Espaço para aplicar a cor.
