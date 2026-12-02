# Lucas Maziero · Coluna Blindada

Landing page em português, com HTML, CSS e JavaScript estáticos. Abra index.html para uma prévia local. A incorporação do mapa depende de conexão. O botão do mapa pede ao visitante que confirme o carregamento do Google Maps.

## Publicar no GitHub Pages

Descompacte o ZIP e coloque seu conteúdo na raiz da branch main. Em Settings → Pages, selecione Deploy from a branch, main e /(root). O projeto não exige compilação ou instalação. Ao usar HostGator, os mesmos arquivos podem ficar em uma pasta própria como public_html/consulta/. O domínio principal do profissional já possui conteúdo, portanto preserve a página existente.

## Personalizar

- config.js centraliza formação, registro, experiência, endereço completo, horários, depoimentos autorizados e identificadores de audiência. Os campos entre colchetes são editáveis. Os cartões de depoimentos aparecem individualmente quando preenchidos. A página não exibe contadores de resultados.
- index.html contém os textos, o menu, os links oficiais, o JSON-LD e os metadados de compartilhamento. Antes de publicar em outro domínio ou subpasta, substitua todas as ocorrências de https://lobatex-luc.github.io/lucas-maziero pela URL pública final sem barra no fim. Isso atualiza o endereço canônico e os cartões para redes sociais. Acrescente o endereço ao JSON-LD quando confirmado. O tipo LocalBusiness evita atribuir título médico.
- O contato geral é 5517956936912. As âncoras estáticas e o botão flutuante estão em index.html. O mapa interativo e a orientação de chegada reutilizam o destino desse botão em app.js. O número 5517956941207 é exclusivo do botão do programa. Mantenha a mensagem do programa ao trocar o número.
- O mapa mostra a cidade até configurar o consultório. Nesse período, “Como chegar” solicita o endereço pelo WhatsApp. Com endereço preenchido, o botão e a incorporação usam o Google Maps.
- style.css controla as cores, as fontes locais, o leiaute e as animações. assets/lm.svg é o monograma e favicon. A foto profissional foi obtida em https://linktr.ee/lucasmaziero (arquivo lucas-maziero-foto-site.png). Substitua assets/lucas-maziero.webp e assets/lucas-maziero-mobile.webp preservando o enquadramento vertical. O compartilhamento usa assets/social.jpg (1200 × 630). Fontes Google Fonts distribuídas localmente, com licenças na pasta assets/fonts.
- app.js contém as regiões clicáveis, o teste e o cronômetro. As respostas não saem da página, e recarregar a aba limpa as escolhas. Abrir uma conversa pelo mapa passa a mensagem sugerida ao WhatsApp.
- Com IDs de medição vazios ou em formato de placeholder não há banner, scripts de análise nem pixel. Com ID válido, a pessoa pode aceitar, recusar ou rever a escolha na Política de Privacidade. A integração em medicao.html recebe apenas a visualização da página. Não ative coleta automática de informações de saúde.
- As etapas de cuidado e as informações do atendimento devem ser revisadas pelo profissional antes da divulgação pública. Referências para a redação: https://www.nccih.nih.gov/health/spinal-manipulation-what-you-need-to-know e https://www.nhs.uk/live-well/exercise/sitting-exercises/.
