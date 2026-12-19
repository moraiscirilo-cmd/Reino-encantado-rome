# Explicações individuais — Reino Encantado

> Os textos abaixo são rascunhos em primeira pessoa, baseados na divisão de tarefas registrada no documento anterior do grupo. Cada integrante deve revisar e ajustar o relato para que descreva somente o que realmente fez e consegue explicar.

## Sofia Marques

**Minha contribuição:** Fiquei responsável pela página das princesas e ajudei na parte visual do CSS. Organizei os cartões para apresentar as personagens e mantive as descrições que já faziam parte do nosso trabalho.

**Arquivo e trecho/seletor:** `princesas.html`, principalmente a seção `.galeria-princesas` e os elementos `.cartao-princesa`; os estilos correspondentes estão reunidos em `style.css`.

**Decisão de HTML ou CSS e seu efeito:** Usamos elementos `article` para separar os cartões. Assim, cada princesa fica em seu próprio bloco, facilitando a leitura e a organização da galeria.

**Interação que consigo explicar:** O botão “Girar Princesas” recebe o evento `click`, chama a função `girarPrincesas` em `script.js` e adiciona a classe `girando` aos elementos `.cartao-princesa`, fazendo a animação acontecer nos cartões.

**Teste ou problema investigado:** Uma dificuldade foi organizar os cartões sem perder a unidade visual. Para conferir, preciso testar a galeria em uma janela larga e em uma janela menor e registrar o que observei: [preencher após testar].

## Danielly Evelyn

**Minha contribuição:** Fiquei responsável pela página inicial e participei da construção do CSS. A ideia foi apresentar o tema do Reino Encantado de um jeito acolhedor e deixar os caminhos para as outras páginas fáceis de encontrar.

**Arquivo e trecho/seletor:** `index.html`, nas seções `.abertura`, `.boas-vindas` e `.apresentacao`; estilos no arquivo compartilhado `style.css`.

**Decisão de HTML ou CSS e seu efeito:** A página foi dividida em seções com títulos e parágrafos. Isso ajuda a separar a apresentação do site e deixa o conteúdo mais simples de acompanhar.

**Interação que consigo explicar:** O seletor de fundo dispara o evento `change`, chama `mudarFundo` e altera `style.backgroundColor` somente do elemento `#painel-interativo`.

**Teste ou problema investigado:** Uma dificuldade foi manter a aparência da página enquanto os controles eram adicionados. Testar se a cor muda somente no painel e se o restante da página continua igual: [registrar o resultado real].

## Tiago Cirilo

**Minha contribuição:** Fiquei responsável pela página das histórias e ajudei com a parte de CSS. Procurei manter os textos e a apresentação das histórias que o grupo já tinha produzido.

**Arquivo e trecho/seletor:** `historias.html` e os estilos correspondentes reunidos em `style.css`.

**Decisão de HTML ou CSS e seu efeito:** A separação das histórias em seções e cartões deixa cada conteúdo mais organizado e facilita a leitura.

**Interação que consigo explicar:** O botão de destaque recebe `click`, chama `destacarPainel` e modifica `style.color` e `style.fontSize` do painel `#painel-interativo`. O fundo escolhido permanece como estava.

**Teste ou problema investigado:** Uma dificuldade foi reunir os estilos de páginas diferentes em um arquivo só sem perder a aparência. Conferir se a página de histórias continua com o mesmo visual depois da junção: [registrar o resultado observado].

## Maria Clara

**Minha contribuição:** Fiquei responsável pela parte de JavaScript e pelo botão que gira os cartões. Nesta versão, o código ficou reunido no arquivo `script.js`, em vez de ficar escrito dentro do HTML.

**Arquivo e trecho/seletor:** `script.js`, função `girarPrincesas` e associação do evento ao botão `#botao-girar-princesas`.

**Decisão de HTML ou CSS e seu efeito:** O HTML mantém o botão e sua identificação (`id`), enquanto o JavaScript fica separado. Isso deixa cada arquivo com sua função e facilita localizar o código.

**Interação que consigo explicar:** O botão recebe `click`, chama `girarPrincesas`, seleciona os cartões com `document.querySelectorAll` e adiciona a classe `girando` para iniciar o efeito.

**Teste ou problema investigado:** Uma dificuldade foi fazer a animação funcionar novamente quando o botão é clicado mais de uma vez. A função remove a classe e força a atualização do cartão antes de adicioná-la novamente. Confirmar no navegador se o efeito reinicia como esperado: [registrar o resultado real].

---


