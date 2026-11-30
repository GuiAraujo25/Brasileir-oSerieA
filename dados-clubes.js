// Clubes do site. Para incluir outro clube da Série A:
// 1. acrescente um objeto aqui (o "id" é usado nos dados e no CSS);
// 2. crie o tema dele em temas.css ([data-tema="<id>"]);
// 3. acrescente os atletas em dados-jogadores.js com clube: "<id>".
//
// rotulo_estatisticas diz a que se referem os jogos e gols que o site do
// clube publica: no Fluminense e no Botafogo é o total pelo clube; no
// Flamengo, a temporada atual. null quando o clube não publica esses números.

const CLUBES = [
  {
    id: 'botafogo',
    nome: 'Botafogo',
    escudo: 'https://cdn.fanbase.com.br/businessentities/shield_33240245c6e0440eab91593c3153cf83.png',
    cor_navegador: '#000000',
    site: 'https://www.botafogo.com.br/elenco/futebol',
    conferido_em: '30/11/2026',
    rotulo_estatisticas: 'pelo Botafogo',
  },
  {
    id: 'flamengo',
    nome: 'Flamengo',
    escudo: 'https://cdn.fanbase.com.br/businessentities/shield_ed4b0b2dde854ff28e39ee74b66e8a5e.png',
    cor_navegador: '#b5121b',
    site: 'https://www.flamengo.com.br/futebol/elenco',
    conferido_em: '30/11/2026',
    rotulo_estatisticas: 'na temporada 2026',
  },
  {
    id: 'fluminense',
    nome: 'Fluminense',
    escudo: 'https://cdn.fanbase.com.br/businessentities/shield_f6cc8c69218a44be8b19c7162feb72c2.png',
    cor_navegador: '#6e182c',
    site: 'https://www.fluminense.com.br/o-time/futebol/profissional',
    conferido_em: '30/11/2026',
    rotulo_estatisticas: 'pelo Fluminense',
  },
  {
    id: 'vasco',
    nome: 'Vasco',
    escudo: 'https://cdn.fanbase.com.br/businessentities/shield_55b88ca5f3da448aba4fa2b164fc4c40.png',
    cor_navegador: '#000000',
    site: 'https://vasco.com.br/elenco/profissional-masculino',
    conferido_em: '30/11/2026',
    rotulo_estatisticas: null,
  },
];

const buscaClube = (id) => CLUBES.find((clube) => clube.id === id);
