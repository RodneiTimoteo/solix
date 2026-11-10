# Solix — site institucional

Código da proposta visual 02 aprovada por Rodnei como direção de desenvolvimento. A aprovação final do cliente ainda será necessária.

## Abrir no Windows

Extraia o conteúdo deste pacote diretamente em `C:\Users\rodro\OneDrive\Documentos\Desenvolvimento\Solix` e abra essa pasta no VS Code. Se já houver arquivos de outro projeto, preserve-os e peça ao Codex para inspecionar antes de integrar.

Com Node.js LTS instalado, use o terminal PowerShell:

```powershell
npm install
npm run dev
```

Abra `http://localhost:3000`. Para verificar e compilar:

```powershell
npm run typecheck
npm run build
```

O build gera o site estático em `out/`. A hospedagem ainda será escolhida. Não há autenticação, banco de dados ou configuração de provedor neste pacote.

## Arquivos principais

- `app/site.tsx`: componentes, conteúdo, navegação, carrossel e movimentos.
- `app/globals.css`: identidade visual, responsividade e animações.
- `app/page.tsx`: página inicial.
- `app/[slug]/page.tsx`: quatro páginas internas, com rotas estáticas.
- `public/assets/solix-logo.png`: logo oficial recebida.
- `AGENTS.md`: instruções permanentes do projeto para o Codex.
- `PROMPT_INICIAL_CODEX.md`: primeira tarefa sugerida para o Codex no VS Code.

## Escopo

Home, Sobre, Serviços, Portfólio e Contato; carrossel de quatro fotos na abertura; preparação para WhatsApp e redes sociais; contato por e-mail; SEO básico e versão responsiva. Fotos e trabalhos não foram inventados: o desenho animado da abertura é um estudo visual provisório, e os estados pendentes são exclusivos da etapa de revisão.

## Pendências

- Quatro fotos escolhidas pelo cliente, com autorização de uso e enquadramento.
- Trabalhos do portfólio e descrição da participação da Solix em cada projeto.
- Confirmação de WhatsApp, Instagram, LinkedIn e endereço público.
- Validação técnica dos serviços e confirmação sobre realização ou não de impressão.
- Validação da tipografia e padronização das cores digitais com o manual oficial. Fontes de interface usadas nesta proposta: Barlow Condensed e DM Sans, carregadas via Google Fonts; não são a Akrobat do manual.
- Revisão visual no celular, testes de teclado, contraste, movimento reduzido e desempenho.
- Aprovação final do cliente, hospedagem e publicação.

A diretiva `robots` está em modo não indexável para revisão. Liberar a indexação somente na entrega final. A sinalização de proposta, os textos de pendência e os gráficos provisórios precisam ser resolvidos antes da publicação definitiva.

## Transferência técnica

A prévia foi construída em Vinext. Este pacote contém a adaptação para Next.js convencional e exportação estática, com dependências reduzidas ao necessário. Não inclui credenciais, código de autenticação do ambiente de prévia, banco de dados ou arquivos de hospedagem do Sites. As dependências e os arquivos gerados serão instalados/criados localmente.
