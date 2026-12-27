# Gestão da vitrine

Para iniciar a prévia local, execute `python scripts/preview-server.py` na pasta do projeto. Abra `http://127.0.0.1:4173` e selecione **Gerenciar loja**.

O painel edita a identidade, o banner, os produtos, os preços, as imagens, as coleções, as seções, o contato e os textos institucionais. Salvar atualiza `content/site.json` na pasta do projeto. Imagens enviadas são incorporadas ao conteúdo.

Os clientes consultam os preços na vitrine e combinam pedido e pagamento pelo WhatsApp.

## Publicação

A prévia oferece edição local. A publicação estática usa o conteúdo gerado por `npm run build`. O painel permite exportar `site.json` para incorporar ao projeto. Edição online compartilhada ainda depende de uma solução de administração e armazenamento no ambiente de hospedagem.
