# Elencos da Série A: como os dados funcionam

O site é só HTML, CSS e JavaScript. Não tem servidor nem banco de dados. Para
abrir, dê dois cliques em `index.html` e clique em **Entrar** (não tem senha).

## Arquivos

| Arquivo | O que tem |
| --- | --- |
| `dados-clubes.js` | Um objeto por clube: nome, escudo, cor e a que se referem os jogos e gols. |
| `dados-jogadores.js` | Todos os atletas (gerado, não edite à mão). |
| `temas.css` | As cores e listras de cada clube. |
| `dados-fonte/*.jsonl` | Os dados copiados dos sites oficiais, um arquivo por clube e elenco. |
| `dados-fonte/gerar_dados.py` | Monta o `dados-jogadores.js` a partir dos `.jsonl`. |

Depois de mexer em algum `.jsonl`, rode, dentro da pasta do site:

```
python3 dados-fonte/gerar_dados.py dados-fonte dados-jogadores.js
```

## Situação em 30/11/2026

Tudo veio do site oficial de cada clube. Quando o clube não publica um dado, o
campo fica `null` e a página de detalhes não mostra aquela linha. Quando a foto
não carrega, aparece o escudo e, se ele também falhar, as listras do clube com
o número da camisa.

| Clube | Masculino | Feminino | O que o site do clube publica |
| --- | --- | --- | --- |
| Botafogo | 32 | 24 | Nome completo, posição, nascimento, naturalidade, clube anterior, jogos e gols pelo Botafogo, foto. **Não publica o número da camisa.** A posição do masculino é genérica ("Defensor"). |
| Flamengo | 27 | 27 | Posição, cidade natal, idade, foto. No masculino também número, jogos e gols **da temporada 2026**. No feminino não tem número, jogos nem gols. Não publica nome completo, data de nascimento nem clube anterior. |
| Fluminense | 31 | 26 | Masculino completo (jogos e gols pelo Fluminense atualizados em 30/11). O feminino continua como em 15/11: as páginas das jogadoras no site do clube seguem com erro, então 13 jogadoras só têm nome, número e posição. |
| Vasco | 34 | 33 | Só nome, número, posição e foto. Ludmila e Thifany, do feminino, estão sem número no site. |

Os escudos vêm de um mesmo banco de imagens (cdn.fanbase.com.br, usado pelo
site do Vasco para mostrar os adversários), para ficarem todos do mesmo
tamanho.

## Como incluir outro clube da Série A

1. Crie `dados-fonte/<clube>-masculino.jsonl` e `dados-fonte/<clube>-feminino.jsonl`,
   uma linha por atleta, com os mesmos campos dos outros arquivos.
2. Em `dados-fonte/gerar_dados.py`, acrescente o id do clube em `CLUBES` e o
   começo do endereço das fotos em `IMAGENS`.
3. Em `dados-clubes.js`, acrescente o clube (nome, escudo, cor, rótulo dos jogos).
4. Em `temas.css`, copie o bloco de um clube e troque o id e as cores.
5. Rode o `gerar_dados.py`.

O campo `setor` (usado pelos botões de posição) é calculado sozinho a partir da
posição. O `id` de cada atleta também, no formato `clube-m-nome` ou
`clube-f-nome`, e vai no link `detalhes.html?id=`.
