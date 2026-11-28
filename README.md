# Gustavo Gomes — Portfólio React

Portfólio em português, com React, JSX, CSS responsivo e Vite. Projeto novo, sem dependências de UI ou ícones externos. Dados editoriais em `src/data.js`; componentes reutilizáveis em `src/components/` e estado em `src/App.jsx`; estilos em `src/style.css`.

## Rodar o projeto

Node.js 18+ e npm. Em um terminal na pasta do projeto:

```bash
npm install
npm run dev
```

Para compilar e testar a versão de produção:

```bash
npm run build
npm run preview
```

Em Vercel ou Netlify, use Vite, `npm run build` e a pasta de saída `dist`. Não foi publicado automaticamente.

## Prévia sem instalação

Abra `preview/portfolio.html` em um navegador moderno. Essa versão é autocontida e utiliza as bibliotecas React 16 disponíveis no ambiente de geração, com componentes compatíveis; o projeto Vite está configurado para React 18. O build Vite não foi executado neste ambiente porque o acesso ao registry npm não estava disponível. A prévia foi testada em Chromium via conteúdo HTML autocontido (navegação direta local bloqueada pelo ambiente). Os links para sites externos necessitam de internet.

## Atualizar conteúdo

- `src/data.js`: projetos, stack, carreira, GitHub e link de currículo.
- `public/assets/curriculo-gustavo.pdf`: currículo público resumido, baseado nos documentos fornecidos; substitua pelo PDF oficial quando quiser.
- `public/assets/gustavo.jpg`: fotografia fornecida, apenas recortada para apresentação por CSS. Sem filtros de alteração de aparência.
- Os projetos corporativos têm capas conceituais, e os primeiros projetos têm capas editoriais, não capturas reais. Nenhum código ou dado privado de clientes está incluído.
- O contato utiliza apenas o GitHub que foi informado; não foram adicionados e-mail, telefone ou LinkedIn não autorizado. Revise dados e links antes de publicar.
- A demonstração de componentes usa dados fictícios e não apresenta métricas profissionais reais.

## Interações

Menu móvel, navegação por âncoras com progresso de leitura, tema persistente, painel de tecnologias, filtro de projetos, diálogo de detalhes com Escape e retorno de foco, timeline selecionável, catálogo de stack, laboratório de cor, layout e meta de conclusão com indicadores calculados em tempo real. Respeita `prefers-reduced-motion`.

## Revisão azul React

Cor principal #61DAFB no tema escuro e variante #006780 para contraste no tema claro. Seção 04 explica o playground e inclui meta de conclusão controlada por React. Prévia testada em Chromium: 85 cliques, navegação, modais, filtros, timeline, stack, tema, laboratório, menu mobile, e destinos dos links. Links externos interceptados no teste; disponibilidade dos sites não confirmada. PDF embutido verificado. Build Vite não executado.
