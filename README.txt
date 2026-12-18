PEGADINHA DOS AMIGOS — COMO PUBLICAR

O projeto tem dois endereços:
1) index.html — link que você manda aos amigos.
2) resultados.html — painel privado para consultar respostas.

IMPORTANTE
A brincadeira usa uma pergunta leve ("Você é o(a) mais enrolado(a) da turma?").
A pessoa pode fechar a página sem responder. Não use este projeto para coletar orientação sexual ou outros dados íntimos.
Os nomes e respostas ficam guardados no banco. Avise os participantes que a resposta será registrada.

PASSO 1 — CRIAR O BANCO
1. Acesse https://supabase.com e crie uma conta/projeto.
2. No projeto, abra SQL Editor > New query.
3. Copie todo o conteúdo de supabase.sql, cole e clique em Run.
4. Vá em Authentication > Users e crie um usuário administrador com e-mail e senha.
   Use esse login somente no painel resultados.html.

PASSO 2 — CONFIGURAR O SITE
1. No Supabase, abra Project Settings > API.
2. Copie Project URL e a chave anon/public (NÃO copie service_role).
3. Abra config.js e substitua:
   COLE_A_URL_DO_SEU_PROJETO
   COLE_A_CHAVE_ANON_PUBLIC
4. Salve o arquivo.

PASSO 3 — PUBLICAR GRATUITAMENTE NA VERCEL
1. Crie uma conta em https://vercel.com.
2. Crie um repositório no GitHub em https://github.com e envie TODOS os arquivos desta pasta.
3. Na Vercel, escolha Add New > Project e importe o repositório.
4. Clique em Deploy. Não precisa framework; deixe as configurações padrão.
5. O endereço fornecido pela Vercel será o link público do site.
6. Para abrir o painel, use o mesmo domínio seguido de /resultados.html
   Exemplo: https://seu-projeto.vercel.app/resultados.html

COMPARTILHAR
Envie o endereço principal no Discord ou Instagram. Para ver as respostas, entre em /resultados.html com o usuário administrador.

OBSERVAÇÕES
- A atualização do painel acontece ao clicar em Atualizar.
- O painel lista até as 500 respostas mais recentes.
- Para respostas em tempo real, pode-se adicionar Supabase Realtime depois.
- A chave anon/public pode ficar no navegador porque as permissões são controladas por RLS.
- NUNCA coloque a chave service_role no config.js ou em arquivos públicos.
- Se quiser apagar os dados de teste, faça isso pelo Table Editor do Supabase.
