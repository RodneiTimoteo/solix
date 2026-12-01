# Status do projeto Solix

Atualizado em 30 de novembro de 2026.

## Situação atual

- Site institucional em Next.js App Router e TypeScript, com exportação estática.
- Cinco páginas disponíveis: Home, Sobre, Serviços, Portfólio e Contato.
- Identidade visual baseada na proposta visual 02, com escala tipográfica revisada, linguagem gráfica azul e acentos cromáticos da marca.
- Home com carrossel de quatro artes fornecidas em proporção integral, faixa contínua de serviços e destaques do portfólio.
- Portfólio com sete projetos demonstrativos, imagens de aplicação, ilustrações técnicas e detalhes em painel modal.
- Contato com e-mail, Instagram e LinkedIn funcionais, além de um quarto cartão informativo para o WhatsApp ainda sem número confirmado.
- Controles de movimento, suporte a movimento reduzido, navegação por teclado e foco visível preservados.
- Branch atual: `main`. Não há remoto Git configurado neste checkpoint.

## Último trabalho concluído

Rodada de refinamento do cabeçalho, da Home, do Portfólio e do conteúdo institucional:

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
- `npm run build`: concluído com exportação estática das cinco rotas em uma cópia temporária exata fora do OneDrive; no diretório original, o OneDrive bloqueou intermitentemente a criação de subpastas em `.next`.
- Revisão visual real em navegador nas larguras de 1440 px, 820 px e 390 px, sem rolagem horizontal e sem erros no console.
- Cabeçalho durante a rolagem, menu desktop centralizado, menu recolhível aberto no tablet e ausência da antiga faixa superior conferidos.
- Carrossel alinhado exatamente à logo e ao limite do botão em desktop, mantendo proporção e imagem integral.
- Seções azuis, história completa, composição de 2012 e conexões do Portfólio conferidas visualmente.
- Quatro cartões de contato conferidos em duas colunas no desktop e uma coluna no celular, com dimensões equivalentes, cores corretas e nenhum link no cartão de WhatsApp.
- `prefers-reduced-motion` e as pausas por interação foram revisados em código; a preferência do sistema não foi emulada no navegador nesta rodada.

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
