# Sobre os dados do elenco (dados-jogadores.js)

O site antigo buscava os jogadores numa API externa (mange.li) que saiu do
ar. Agora os dados ficam no arquivo `dados-jogadores.js`, carregado antes de
`comum.js`, `jogadores.js` e `detalhes.js`. Não precisa de servidor.

Senha de login: `tricolor`.

## Situação em 15/11/2026

**Masculino (31 jogadores): completo.** Tudo copiado hoje das páginas
individuais do site oficial (www.fluminense.com.br): número, posição,
nascimento, naturalidade, clube anterior, jogos, gols e foto. O site não
informa gols dos goleiros nem os jogos de Marcelo Pitaluga, e não informa o
clube anterior de Júlio Fidelis, Matheus Reis e John Kennedy.

**Feminino (26 jogadoras): elenco e números conferidos hoje, fichas
incompletas.** A lista do elenco e os números de camisa vêm da página
oficial do time feminino. As páginas individuais das jogadoras estavam fora
do ar hoje, então:

- 11 jogadoras têm posição, nascimento, naturalidade, clube anterior e foto
  copiados do site oficial em 30/06/2026: Driely, Sochor, Dani Venturini,
  Beatriz Colares, Kaline, Kemelli, Sophia, Bruna Pelé, Anny, Louvain e
  Camilla.
- Xerife e Cacau têm a ficha do site oficial, mas sem foto.
- As outras 13 têm só nome, número e posição, sem foto. A posição delas veio
  de fontes secundárias (FBref, Sofascore e notícias) e pode estar genérica
  ("Defensora", "Meio-campista"): Thainá, Raquel, Nath Rodrigues, Tatá,
  Chú Santos, Lelê, Keké, Sorriso, Cotrim, Karina, Letícia Bussatto,
  Claudinha e Gislaine.
- Jogos e gols do feminino ficaram em branco, porque não deu para conferir
  os números atuais.

Onde o dado falta, o campo fica `null` e a página de detalhes não mostra
aquela linha. Onde a foto falta ou não carrega, aparece o escudo e, se ele
também falhar, as listras com o número da camisa.

## Como completar ou atualizar um atleta

1. Abra `https://www.fluminense.com.br/jogador/<nome>` (por exemplo
   `/jogador/gislaine` ou `/jogador/ph-ganso`).
2. Copie posição, naturalidade, nascimento, último clube, jogos e gols.
3. Para a foto, clique com o botão direito na imagem do atleta e copie o
   endereço da imagem.
4. Edite a linha do atleta em `dados-jogadores.js`.

O campo `setor` decide em qual botão de posição o atleta aparece:
`goleiros`, `defensores`, `meio-campo` ou `atacantes`. O `id` é o que vai no
link `detalhes.html?id=`; cada atleta precisa de um `id` diferente.
