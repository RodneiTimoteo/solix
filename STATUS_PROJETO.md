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

Rodada de refinamento estético e responsivo nas cinco páginas:

- escala compartilhada de títulos, textos, links, menu e rodapé revisada;
- carrossel reduzido e centralizado no desktop, sem corte, distorção ou `transform: scale`;
- faixa animada recomposta com três grupos, repetição contínua e acentos cromáticos;
- cards de serviço compactados, com quatro ícones vetoriais coerentes e específicos;
- aberturas de Sobre, Serviços, Portfólio e Contato enriquecidas com composições gráficas próprias;
- história da Solix reorganizada apenas com informações confirmadas;
- modal dos cases reduzido no desktop, com imagem de apresentação controlada e título livre da barra superior;
- e-mail, Instagram e LinkedIn equilibrados em três cartões de contato;
- rodapé reorganizado, com maior destaque para Mapa do site e Canais oficiais;
- conteúdo de entrada permanece legível sem depender de opacidade ou da execução das animações.

## Verificações desta rodada

- `npm run typecheck`: concluído sem erros.
- `npm run build`: concluído com exportação estática das cinco rotas. Foi necessário limpar apenas o cache gerado `.next` após um bloqueio de arquivo do OneDrive.
- Revisão visual real em navegador: cinco páginas em desktop e em viewport de 390 px, sem rolagem horizontal.
- Interações verificadas em navegador: menu móvel, carrossel e seus controles, faixa contínua, cartões de contato e abertura/fechamento do modal com Escape e retorno de foco.
- Modal verificado com rolagem inicial em zero, barra e título separados, bloqueio do fundo e dimensões específicas para desktop e celular.
- `prefers-reduced-motion` e os destinos externos foram revisados em código; a preferência do sistema não foi emulada no navegador e os links sociais não foram abertos externamente nesta rodada.

## Pendências confirmadas

- Confirmar WhatsApp e endereço público antes de qualquer inclusão.
- Validar tecnicamente os serviços e confirmar se a Solix realiza impressão.
- Validar a tipografia e a padronização das cores digitais com o manual oficial.
- Concluir testes especializados de contraste, movimento reduzido em ambiente emulado e desempenho.
- Obter a aprovação final do cliente, definir hospedagem e realizar a publicação.
- Manter a indexação desativada enquanto o site estiver em revisão.

## Próximo passo

Prosseguir pela validação técnica dos serviços, pela validação da tipografia e pelos testes especializados de acessibilidade e desempenho antes da aprovação final e da definição de hospedagem.
