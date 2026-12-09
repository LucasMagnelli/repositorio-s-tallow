# Só Tallow

Site estático. Os arquivos publicados ficam em `public/`.

## Cloudflare Pages

Conecte este repositório em **Workers & Pages → Create application → Pages → Connect to Git**. Selecione a branch de produção `main`, o preset `None`, deixe o comando de build vazio e use `public` como diretório de saída. Cada push em `main` dispara uma publicação após a conexão.

Para testar localmente, execute `python3 -m http.server 8000 --directory public`.

Para configurar o checkout e o preço, edite `public/assets/config.js`.
