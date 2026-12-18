# Nossa História em Vinho — Gabriel & Renatta

Uma experiência romântica em HTML, CSS e JavaScript puro, preparada para abrir localmente ou publicar no GitHub Pages. O projeto preserva a estrutura original e acrescenta o mural Polaroid 3D, raspadinha, envelope, cápsulas "Abra quando...", quiz de seis perguntas, vales com estado salvo no navegador, modo comemorativo e Easter egg.

## Abrir a prévia

- Abra `index.html` em um navegador moderno; ou
- Abra `previa.html` para uma versão independente em um único arquivo (as fotografias, estilos e scripts estão incorporados nela).

A senha inicial é **1706**. Para desativar a senha, abra `js/config.js` e defina `senhaEntrada: null`.

## Música ambiente

O ZIP original não continha um MP3. O player de vinil já está preparado, mas começa em modo de orientação para não tentar carregar um arquivo inexistente.

1. Coloque sua música em `assets/audio/musica.mp3`.
2. Em `js/config.js`, altere `musica: ""` para `musica: "./assets/audio/musica.mp3"`.
3. Recarregue o site. O botão de vinil terá play/pause e barra de progresso.

A lista de músicas mantém links para buscar as faixas no Spotify e no YouTube; não baixa nem incorpora músicas protegidas.

## Personalizar

As datas, senha, nomes, frases, linha do tempo, 13 legendas do mural, quiz, vales, mensagens e músicas ficam centralizados em `js/config.js`.

As datas configuradas no projeto são `2026-06-10` (primeiro beijo) e `2026-06-17` (início do namoro), seguindo o projeto recebido. Confira os anos antes de publicar, caso sejam diferentes.

Os vales resgatados são guardados no `localStorage` do navegador. Para limpar os resgates, remova a chave `nossaHistoria:vales:v1` nas ferramentas do navegador.

## Estrutura

- `index.html`: página completa e semântica.
- `previa.html`: prévia autônoma, com fotos, CSS e JavaScript embutidos.
- `css/`: estilos originais e camada visual nova em `story.css`.
- `js/`: cronômetros, carrosséis, interações, dados e módulos interativos.
- `assets/fotos/`: 13 fotografias originais preservadas.
- `assets/audio/`: local para adicionar a música ambiente.

## Publicar no GitHub Pages

1. Envie o conteúdo desta pasta para a raiz do repositório.
2. Em **Settings → Pages → Build and deployment**, selecione a branch `main` e a pasta `/ (root)`.
3. Aguarde a publicação e teste o endereço em celular e computador.

> Atenção: o site publicado é público. Qualquer pessoa com o link poderá ver as fotografias e ler as mensagens. A senha de abertura é uma interação afetiva, não uma proteção de segurança dos arquivos.

## Compatibilidade e acessibilidade

- Sem frameworks ou bibliotecas JavaScript externas.
- Layout responsivo, incluindo telas estreitas a partir de 360 px.
- Carrosséis com navegação por toque e teclado.
- Controles e modais com rótulos acessíveis.
- Respeito à preferência `prefers-reduced-motion`.
- Fontes de sistema são usadas; não há requisições externas para carregar fontes ou scripts.
