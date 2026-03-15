# Documentação do Site — As 3 Mosqueteiras

Última atualização: 03/12/2025

## Resumo

Site estático de fã temático sobre "As 3 Mosqueteiras" (Clash Royale). Conteúdo focado em perfis, estatísticas, estratégias e galeria de imagens.

## Estrutura do repositório

- `index.html` — página principal e ponto único de entrada. Contém as seções:

  - `#top` — âncora superior
  - `nav` — navegação principal (links para `#categories`, `#mosqueteira-*`, `#gallery`, `#contact`)
  - `#categories` — grid com cartões das mosqueteiras
  - `#mosqueteira-emo`, `#mosqueteira-lider`, `#mosqueteira-arqueira` — seções de detalhe
  - `#gallery` — galeria de imagens
  - `#contact` — rodapé com informações do site

- `css/styles.css` — estilos principais do site (tema pastel/rosa). Contém variáveis, regras para nav, hero/banner, grid, cartões, detalhes e galeria.
- `img/` — imagens usadas pelo site. Importante: `img/musketeers/` contém as imagens das mosqueteiras e `background.jpg`.
- `scripts/script.js` — scripts do site (funções de menu mobile ou comportamentos). (Se não existir, verifique `scripts/`.)
- Arquivos auxiliares/README — arquivos adicionais de documentação criados durante a transformação.

## Como editar conteúdo

- Alterar textos: edite `index.html` nas seções correspondentes (por exemplo, alterar descrições em `#mosqueteira-emo`).
- Trocar imagens: substitua ou adicione arquivos em `img/musketeers/` e atualize os `src` correspondentes em `index.html`.
- Customizar estilo: edite `css/styles.css`. Recomendação: alterar variáveis no topo (`--primary-color`, `--secondary-color`, etc.) para ajustar tema global.

## Melhorias e comportamento implementado

- Navegação fixa no topo com links internos (scroll suave via `scroll-behavior: smooth;`).
- Banner com overlay escuro para contraste (usa `background-blend-mode: multiply`).
- Cards reduzidos e responsivos (media queries para ≤768px e ≤480px).
- Botões "Ver Mais" que linkam para as seções de detalhe; botões "← Voltar" nas seções retornam para `#categories`.
- Galeria com grid responsivo e efeito de hover.

## Como testar localmente

1. Abra `index.html` no navegador (abra via `File → Open File` ou arrastando para o navegador). A navegação com âncoras funciona sem servidor.
2. Para testar rotações/mobile/responsividade, abra DevTools (F12) e ative o modo dispositivo.

## Observações e próximos passos

- Problema conhecido: pequenas variações no zoom podem causar diferenças sutis na sobreposição do banner e do divisor rosa. Se ocorrer, a solução mais robusta é usar a imagem do banner como `background-image` do `.hero-section` em vez de `<img>`.
- Melhorias sugeridas: adicionar lightbox para galeria, harmonizar fontes (subir fontes locais para entregar melhor controle), otimizar imagens (compressão) e adicionar um arquivo `README.md` com instruções de contribuição.

## Licença e direitos

- Este é um projeto de fã. Certifique-se de ter direitos para usar as imagens e atribuir crédito apropriado quando necessário.

## Contato

- E-mail de contato de demonstração: `contato@3mosqueteiras.local`

---
