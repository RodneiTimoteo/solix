# Status do projeto Solix

Atualizado em 30 de novembro de 2026.

## Situação atual

- Site institucional em Next.js App Router e TypeScript, com exportação estática.
- Cinco páginas disponíveis: Home, Sobre, Serviços, Portfólio e Contato.
- Identidade visual baseada na proposta visual 02, com escala tipográfica revisada, linguagem gráfica azul e acentos cromáticos da marca.
- Home com carrossel de quatro artes fornecidas em proporção integral, faixa contínua de serviços e destaques do portfólio.
- Portfólio com sete projetos demonstrativos, imagens de aplicação, ilustrações técnicas e detalhes em painel modal.
- Contato com e-mail, Instagram e LinkedIn em cartões equivalentes, centralizados em configuração compartilhada.
- Controles de movimento, suporte a movimento reduzido, navegação por teclado e foco visível preservados.
- Branch atual: `main`. Não há remoto Git configurado neste checkpoint.

## Último trabalho concluído

Rodada de consolidação da identidade visual nas cinco páginas:

- logo oficial ampliada no cabeçalho e no rodapé, sem recorte ou alteração do arquivo;
- carrossel mantido na escala aprovada, com intervalo automático de 6 segundos e sem controle individual de reprodução;
- setas, indicadores, toque, teclado, pausa por interação e integração ao controle geral de movimentos preservados;
- família compartilhada de curvas conectivas em SVG, com terminações arredondadas e a paleta Solix;
- composição de 2012 ampliada e conectada, mantendo Recife · Brasil legível;
- abertura de Serviços reforçada com camadas de preparação gráfica, registros e separação de cores;
- cartões reais do Portfólio conectados por curvas discretas posicionadas atrás das imagens;
- abertura de Contato diferenciada por três módulos conectados, representando os canais oficiais;
- cartões de contato mantidos com dimensões equivalentes e ícones reconhecíveis de Instagram e LinkedIn;
- descrições dos cards de serviços alinhadas e comentário de construção do layout removido do conteúdo comercial;
- alinhamentos laterais das aberturas e do bloco final harmonizados com cabeçalho, conteúdo e rodapé.

## Verificações desta rodada

- `npm run typecheck`: concluído sem erros.
- `npm run build`: concluído com exportação estática das cinco rotas. O cache `.next` precisou ser limpo e o build repetido após bloqueios intermitentes do OneDrive; a tentativa final passou.
- Revisão visual real em navegador: cinco páginas em desktop e em viewport de 390 px, sem rolagem horizontal e sem erros no console.
- Cabeçalho, logo, quatro composições internas, ícones sociais, cartões de contato e rodapé conferidos visualmente.
- Carrossel verificado no navegador: avanço após aproximadamente 6,4 segundos, ausência do botão individual e pausa mantida após interação manual.
- Modal revalidado em desktop e celular, com rolagem inicial em zero, barra e título separados e largura sem overflow.
- `prefers-reduced-motion` foi revisado em código; a preferência do sistema não foi emulada no navegador nesta rodada.

## Pendências confirmadas

- Confirmar WhatsApp e endereço público antes de qualquer inclusão.
- Validar tecnicamente os serviços e confirmar se a Solix realiza impressão.
- Validar a tipografia e a padronização das cores digitais com o manual oficial.
- Concluir testes especializados de contraste, movimento reduzido em ambiente emulado e desempenho.
- Obter a aprovação final do cliente, definir hospedagem e realizar a publicação.
- Manter a indexação desativada enquanto o site estiver em revisão.

## Próximo passo

Prosseguir pela validação técnica dos serviços, pela validação da tipografia e pelos testes especializados de acessibilidade e desempenho antes da aprovação final e da definição de hospedagem.
