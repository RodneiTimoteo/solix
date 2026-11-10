# Solix — instruções do projeto

## Objetivo

Desenvolver um site institucional para Solix Pré-Impressão / Solixpress, partindo da proposta visual 02 aprovada por Rodnei. O cliente quer um site inteiramente novo, preservando a identidade oficial da marca. O site antigo não é referência de layout.

## Stack e escopo

Next.js App Router, TypeScript e exportação estática. Cinco páginas: /, /sobre/, /servicos/, /portfolio/, /contato/. Hospedagem ainda não definida. Sem banco, painel, login, blog, loja ou integrações adicionais sem solicitação.

## Design aprovado

Visual moderno, elegante e organizado. Fundo claro, azul como base, turquesa, magenta, laranja e verde em pontos de destaque. Movimento marcante, mas mantendo leitura e controles: formas flutuantes, faixa animada, entradas ao rolar, efeitos de interação e progresso de leitura. Respeitar prefers-reduced-motion, teclado e controle de pausa.

Preservar a composição aprovada. Não substituir o visual por um template genérico. A tipografia atual (Barlow Condensed e DM Sans) é uma escolha da proposta; o manual indica Akrobat e a decisão final precisa de validação. Não afirmar que as fontes atuais são oficiais.

## Conteúdo e pendências

Atuação informada: arte-final e consultoria técnica em pré-impressão para embalagens e rótulos flexíveis. Público: fabricantes de embalagens e empresas de matrizes para rotogravura/flexografia. Desde novembro de 2012, origem em Recife, atendimento nacional.

Não inventar clientes, projetos, estatísticas, depoimentos ou resultados. A realização de impressão não foi confirmada; não apresentar a Solix como fabricante ou gráfica sem validação.

Carrossel: quatro fotos a escolher pelo cliente. O estudo gráfico atual é provisório. Portfólio ainda não enviado. Contato e-mail existente: solix@solixpress.com.br; WhatsApp, redes e endereço público precisam de confirmação. Não inventar links ou números.

## Execução

Inspecionar os arquivos antes de editar. Preservar trabalho local e mudanças não relacionadas. Agrupar tarefas e evitar refatorações sem objetivo. Instalar dependências apenas quando necessário. Não criar testes que só espelham a implementação. Verificar `npm run typecheck` e `npm run build` após alterações funcionais. Fazer revisão visual quando houver navegador disponível e informar limites do que foi testado.

Sem publicação definitiva ou alteração de domínio/DNS nesta etapa. Criar repositório remoto, enviar código e escolher provedor somente conforme orientação de Rodnei. Não guardar segredos no código.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
