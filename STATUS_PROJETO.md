# Status do projeto Solix

Atualizado em 1º de dezembro de 2026.

## Situação atual

- Site institucional em Next.js App Router e TypeScript, com exportação estática.
- Cinco páginas disponíveis: Home, Sobre, Serviços, Portfólio e Contato.
- Identidade visual baseada na proposta visual 02, com escala tipográfica revisada, linguagem gráfica azul e acentos cromáticos da marca.
- Home com carrossel de quatro artes fornecidas em proporção integral, faixa contínua de serviços e destaques do portfólio.
- Portfólio com faixa de quatro empresas atendidas confirmadas, sete projetos demonstrativos, imagens de aplicação, ilustrações técnicas e detalhes em painel modal.
- Contato com e-mail, Instagram e LinkedIn funcionais, além de um quarto cartão informativo para o WhatsApp ainda sem número confirmado.
- Controles de movimento, suporte a movimento reduzido, navegação por teclado e foco visível preservados.
- Branch atual: `main`. Não há remoto Git configurado neste checkpoint.

## Último trabalho concluído

Refinamento dos cartões de Contato e dos logos de empresas atendidas:

- cartões reorganizados também no HTML para WhatsApp, E-mail, Instagram e LinkedIn, formando as duas linhas solicitadas no desktop e preservando a mesma sequência em uma coluna no celular;
- faixas superiores, detalhes dos ícones e ações principais receberam as cores específicas `#8CBD3B`, `#E78824`, `#DA1057` e `#04396B`, sem alterar a paleta global;
- quatro ações principais padronizadas em largura e altura, alinhadas à esquerda e à base dos cartões por grid/flex; a ação secundária “Copiar” permaneceu discreta e sem deslocar “Enviar e-mail”;
- WhatsApp mantido como indicação indisponível, sem número, link ou ação, e destinos existentes de e-mail, Instagram e LinkedIn preservados;
- arquivos originais de Rotograv, Tecnograv, Cliche Art e Flexnor inspecionados e confirmados como íntegros; os cortes de Rotograv e Flexnor eram causados pelo enquadramento do layout;
- áreas de imagem passaram a conter integralmente cada marca com `object-fit: contain`, limites explícitos de altura, proporção preservada e escalas individuais, incluindo todas as cópias do ciclo animado.

Rodada anterior — reposicionamento da faixa “Empresas atendidas” no Portfólio:

- a seção existente foi movida para depois da galeria completa dos sete cases técnicos e imediatamente antes da chamada azul final;
- aparência, logos, textos, animação, acessibilidade e comportamento responsivo foram preservados sem duplicação;
- a galeria passou a ocupar diretamente o espaço após o topo azul, sem lacuna deixada na posição anterior;
- abertura, fechamento e devolução de foco do modal de case permaneceram funcionando.

Rodada anterior — implementação da faixa “Empresas atendidas” no Portfólio:

- criada com fundo branco e título em azul Solix;
- incluídas as marcas confirmadas Rotograv, Tecnograv, Cliche Art e Flexnor, usando os arquivos PNG fornecidos, sem filtros e com enquadramentos individuais para equilibrar proporções e margens internas diferentes;
- nomes comerciais e segmentos exibidos abaixo de cada logo, com as razões sociais disponíveis na leitura acessível do primeiro grupo;
- movimento horizontal contínuo, lento e linear estruturado em seis sequências idênticas, com cinco cópias ocultas de leitores de tela;
- pausa por ponteiro e foco, retomada ao sair da faixa e grade responsiva prevista para `prefers-reduced-motion`, sem links ou controles adicionais.

Rodada anterior — refinamento do encerramento das páginas internas:

- removidos os blocos claros redundantes “Vamos entender o seu projeto” de Serviços e “Nossa atuação” de A Solix, sem alterar o conteúdo principal nem a história completa;
- mantida uma única chamada azul “Vamos dar o próximo passo?” imediatamente antes do rodapé, sem lacunas deixadas pelas remoções;
- chamada compartilhada enriquecida com SVG decorativo de linhas contínuas, curvas abertas, arcos e terminações arredondadas, com detalhes em turquesa, magenta, laranja e verde-lima;
- grafismo concentrado à direita e ao fundo, sem foco ou captura de cliques, com simplificação responsiva no celular;
- ação em seta preservada com destino para Contato e nome acessível “Fale com a Solix”.

Rodada anterior — refinamento pontual da Home:

- adicionada uma faixa branca simples de 16 px, em toda a largura, entre a faixa animada de serviços e a seção “O que fazemos”, preservando o fundo azul das duas áreas;
- carrossel restaurado ao limite original de 1672 × 941 px CSS, com redução proporcional em telas menores, margens laterais e sem ampliação acima do tamanho original;
- contêiner ampliado somente na área do carrossel da Home, sem alterar a largura global das demais seções;
- proporção integral das artes, dissolução suave, intervalo de 6 segundos, controles de navegação e ausência de botões de pausar/reproduzir preservados.

Rodada anterior de refinamento do cabeçalho, da Home, do Portfólio e do conteúdo institucional:

- faixa de revisão e controle visual de movimento removidos, sem retirar `prefers-reduced-motion`, pausas por interação ou a lógica compartilhada de proteção;
- cabeçalho com fundo em toda a largura, conteúdo interno em três áreas e menu centralizado independentemente da logo e do botão;
- navegação adaptada para menu recolhível em tablet e celular, sem sobreposições ou rolagem horizontal;
- carrossel alinhado ao mesmo contêiner do cabeçalho, da linha inicial da logo ao limite externo do botão em desktop, preservando as artes integrais e o intervalo de 6 segundos;
- conexões do Portfólio reforçadas com traços arredondados e trechos em turquesa, magenta e laranja atrás dos três exemplos;
- ações de e-mail, Instagram e LinkedIn ajustadas para azul, magenta e laranja, respectivamente, com contraste equivalente;
- quarto cartão de contato preparado para WhatsApp, sem número, link ou ação fictícia;
- história completa fornecida pelo cliente incorporada somente à página A Solix, preservando “massa”, “cheiro” e “trelas”;
- seções “O que fazemos” e “A nossa origem” da Home aplicadas sobre o azul da marca, com cards claros e textos de alto contraste;
- logo ampliada, sete cases, modal, faixa contínua, conteúdos técnicos e canais oficiais existentes preservados.

## Verificações desta rodada

- `npm run typecheck`: concluído sem erros.
- `npm run build`: concluído sem erros no diretório do projeto, com geração estática das cinco rotas.
- Contato conferido em navegador em 1440 × 1000 e 390 × 844 px: ordem correta, botões principais com 230 × 54 px no desktop e 196 × 54 px no celular, textos em uma linha, alinhamento comum por linha e margens inferiores equivalentes.
- Cores computadas no navegador coincidiram com os quatro valores solicitados; textos azul-escuro foram preservados no verde e laranja, e textos brancos no magenta e azul.
- Portfólio conferido nas mesmas larguras: os 24 usos dos quatro logos no ciclo ficaram contidos em suas áreas de imagem, com `object-fit: contain`, sem transformação ou distorção.
- Ordem da faixa após os sete cases, animação `clients-marquee`, ausência de rolagem horizontal e carregamento dos quatro arquivos do primeiro grupo foram confirmados.
- Nenhum erro foi observado no console durante a revisão.

## Ajustes e verificações pendentes

- Validar tecnicamente as descrições dos quatro serviços e confirmar se a Solix realiza impressão; até lá, manter a comunicação restrita a arte-final, consultoria técnica e pré-impressão.
- Validar a tipografia e a padronização das cores digitais com o manual oficial; Barlow Condensed e DM Sans continuam sendo escolhas da proposta, não fontes declaradas como oficiais.
- Executar testes especializados de contraste, navegação completa por teclado, movimento reduzido em ambiente emulado e desempenho.
- Confirmar com o cliente se as quatro artes atuais do carrossel são as versões finais e substituir apenas mediante novo material aprovado.
- Substituir os sete cases demonstrativos quando o portfólio definitivo for fornecido, sem inventar clientes, resultados ou estatísticas.
- Manter a indexação desativada enquanto o site estiver em revisão.

## Informações pendentes do cliente

- Número oficial do WhatsApp. O cartão está preparado, mas permanece apenas como “WhatsApp — em breve”, sem link ou ação funcional.
- Endereço público que poderá ser divulgado no site.
- Confirmação técnica dos serviços e da eventual realização de impressão.
- Validação final de tipografia e cores digitais conforme o manual da marca.
- Confirmação das artes definitivas do carrossel e envio do portfólio final.
- Aprovação final do site, definição de hospedagem e autorização expressa antes de qualquer publicação, configuração de domínio ou envio para remoto.

## Orientações para retomar amanhã

1. Ler `AGENTS.md` e este arquivo, conferir `git status` e partir do checkpoint mais recente da branch `main`.
2. Preservar a proposta visual 02, os arquivos oficiais, os sete cases demonstrativos, o modal, o carrossel de 6 segundos e as proteções de movimento existentes.
3. Priorizar o retorno do cliente e as pendências acima; não criar números, links, clientes, projetos, resultados ou informações comerciais não confirmadas.
4. Inspecionar os componentes e estilos afetados antes de editar e evitar refatorações sem relação com o ajuste solicitado.
5. Após novas alterações funcionais, executar `npm run typecheck`, `npm run build` e revisão visual proporcional em desktop, tablet e celular. Se o OneDrive voltar a bloquear `.next`, usar uma cópia temporária exata fora da pasta sincronizada e registrar essa limitação.
6. Não publicar, não configurar domínio ou DNS e não enviar para remoto sem orientação expressa de Rodnei.
