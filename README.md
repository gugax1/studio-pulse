# Landing page Studio Pulse

Página estática em português brasileiro, preparada para celular e desktop. Para pré-visualizar, abra `index.html` no navegador ou use um servidor local de sua preferência.

## Antes de publicar

1. O mapa interativo já é incorporado na página por um iframe do Google Maps. Uma chave restrita da **Maps Embed API** pode ser adicionada em `config.js` para usar o endpoint oficial com Place ID. Para fotografias do Google, ative **Maps JavaScript API** e **Places API (New)** e preencha `mapsJavaScriptApiKey`. Chaves de navegador aparecem no código da página; não use uma credencial secreta de servidor.
2. Confirme o Place ID `ChIJz9bmOAMHmQARskjOzg4UmCc` contra o perfil correto do Studio Pulse, Av. Barão do Rio Branco, 1602, Petrópolis. O código também verifica nome e cidade antes de mostrar fotografias. O mapa e a galeria têm alternativas clicáveis quando a API não está configurada.
3. **Situação em 14/12/2026:** o perfil fornecido no Google Maps exibe apenas um logotipo enviado pelo proprietário e uma imagem do Street View; não há fotos dos ambientes ou da quadra para usar no hero e na galeria. Solicite fotos originais autorizadas da academia ou a publicação de fotos reais no perfil. Depois, confira visualmente quais fotos mostram a unidade e registre somente os índices aprovados em `approvedPhotoIndexes` em `config.js`, por exemplo `[0, 2, 4]`. O primeiro índice aprovado alimenta o hero. Os índices podem mudar conforme a seleção retornada pela API; revise após ativar e periodicamente. A página solicita as fotos diretamente pela API, mostra crédito do autor quando fornecido e link da foto original. Nunca copie as URLs retornadas para o projeto.
4. Se a academia fornecer fotos originais autorizadas, substitua a integração de fotografias por arquivos próprios otimizados, com autorização de uso. Não use fotos de outras unidades nem as capturas de referência como fotos da academia.
5. Providencie os termos de uso e a política de privacidade públicos exigidos para o uso da Maps JavaScript API, incorporando os termos e a política do Google. Valide créditos e links antes da publicação.

Os cartões não exibem preços ou condições contratuais. Todos os CTAs de modalidade iniciam uma conversa no WhatsApp oficial informado pelo cliente. A URL de rota aponta para o perfil enviado pelo cliente.

Fontes técnicas: [Place Photos na Maps JavaScript API](https://developers.google.com/maps/documentation/javascript/place-photos), [regras de atribuição](https://developers.google.com/maps/documentation/javascript/policies), [Maps Embed API](https://developers.google.com/maps/documentation/embed/embedding-map).

