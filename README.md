# Reino Encantado — documentação do projeto

## 1. Nome, tema e finalidade

**Nome:** Reino Encantado.  
**Tema:** Princesas e histórias da Disney.  
**Finalidade:** apresentar as princesas, suas histórias, características e ensinamentos em páginas organizadas e com uma interação simples para o visitante.

**Integrantes:** Sofia Marques, Maria Clara, Danielly Evelyn e Tiago Cirilo.  
**Turma:** Infoweb 1V.  
**Professor:** Romerito Campos de Andrade.

## 2. Páginas e arquivos

- `index.html`: apresentação do Reino Encantado e painel com os controles de interação.
- `princesas.html`: galeria das princesas, tendo textos e imagens.
- `historias.html`: histórias das princesas.
- `curiosidades.html`: curiosidades, sendo conteúdo complementar.
- `style.css`: folha de estilo compartilhada pelas quatro páginas. Reúne os estilos que antes estavam separados.
- `script.js`: código JavaScript externo. Os HTMLs apenas fazem a ligação com este arquivo.
- `explicacoes.md`: explicações individuais dos integrantes.

## 3. Como abrir

Abrir a pasta do projeto e clicar em `index.html`. O menu do cabeçalho permite acessar as quatro páginas. Na página inicial, os controles ficam abaixo da apresentação.

## 4. CSS e organização visual

- **Flexbox:** foi mantido nos componentes e menus que já utilizavam esse recurso nos estilos originais.
- **Float:** na página `curiosidades.html`, a imagem de Mérida fica à esquerda e o texto acompanha a imagem. O seletor `.curiosidade-float img` usa `float: left`.
- **Clear:** o elemento `.limpar-float` usa `clear: both` para iniciar o conteúdo seguinte abaixo da imagem e do texto.
- **Position relative/absolute:** os estilos originais foram reunidos no arquivo compartilhado; conferir os seletores herdados no `style.css` ao explicar esse recurso.
- **Foco:** `:focus-visible` deixa o contorno dos controles visível ao navegar pelo teclado.

## 5. Interações JavaScript

O arquivo `script.js` seleciona os elementos com `document.querySelector` e registra os eventos com `addEventListener`.

| Controle | Evento | Função | Alvo/propriedade |
|---|---|---|---|
| Seletor de fundo | `change` | `mudarFundo` | `#painel-interativo` / `style.backgroundColor` |
| Botão de destaque | `click` | `destacarPainel` | `#painel-interativo` / `style.color` e `style.fontSize` |
| Botão de restauração | `click` | `restaurarPainel` | Restaura fundo, texto, fonte e opção do seletor |
| Girar Princesas | `click` | `girarPrincesas` | Cartões `.cartao-princesa` / classe `girando` |

O painel volta ao estilo definido pelo CSS quando a restauração limpa os estilos aplicados diretamente. A opção inicial do seletor é Rosa claro (`#fff0f7`). O destaque usa texto roxo (`#392052`) e fonte de `1.15rem`.

## 6. Testes a realizar e registrar

Preencher depois de testar no navegador; não considerar os itens como realizados apenas por estarem descritos.

| Caso | Resultado esperado | Resultado observado |
|---|---|---|
| Abrir/recarregar | Aparência inicial e opção inicial corretas | A preencher |
| Escolher duas cores | Somente o painel muda de fundo | A preencher |
| Acionar destaque | Texto e tamanho mudam; fundo escolhido permanece | A preencher |
| Restaurar | Fundo, texto, fonte e seletor voltam ao início | A preencher |
| Escolher cor após restaurar | Seletor continua funcionando | A preencher |
| Usar teclado | Controles alcançáveis e foco visível | A preencher |
| Duas larguras de janela | Conteúdo legível e navegação utilizável | A preencher com as larguras usadas |
| Console do navegador | Investigar erros, se houver | A preencher |

## 7. Divisão de tarefas e mudanças

A divisão abaixo foi mantida a partir da documentação anterior do grupo: Sofia — página das princesas e CSS; Danielly — página inicial e CSS; Tiago — página das histórias e CSS; Maria Clara — JavaScript e botão que gira os cartões. 



## 8. Uso de IA e fontes

O grupo utilizou o ChatGPT como apoio para revisão do código. Também houve algumas pesquisas na internet sobre conceitos de Css e java aos quais não conseguíamos executar com clareza.
