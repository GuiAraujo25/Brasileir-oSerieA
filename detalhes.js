// Página de detalhes de um atleta: detalhes.html?id=<id do atleta>.
// Os dados vêm do arquivo local dados-jogadores.js (ATLETAS_FLUMINENSE).

const buscaAtletaPorId = (id) =>
    ATLETAS_FLUMINENSE.find((atleta) => String(atleta.id) === String(id));

// "28/10/1981" -> 45 (anos completos hoje).
const calculaIdade = (nascimento) => {
    const partes = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(nascimento || '');
    if (!partes) return null;
    const [, dia, mes, ano] = partes.map(Number);
    const hoje = new Date();
    let idade = hoje.getFullYear() - ano;
    const jaFezAniversario = hoje.getMonth() + 1 > mes
        || (hoje.getMonth() + 1 === mes && hoje.getDate() >= dia);
    if (!jaFezAniversario) idade -= 1;
    return idade;
};

// Cada linha da ficha. Quando o site oficial não informa o dado, a linha
// simplesmente não aparece (em vez de mostrar "null" ou "undefined").
const linhasDaFicha = (atleta) => {
    const idade = calculaIdade(atleta.nascimento);
    const linhas = [
        ['Nome completo', atleta.nome_completo],
        ['Nascimento', atleta.nascimento && idade !== null
            ? `${atleta.nascimento} (${idade} anos)`
            : atleta.nascimento],
        ['Naturalidade', atleta.naturalidade],
        ['Clube anterior', atleta.ultimo_clube],
        ['Jogos pelo Fluminense', atleta.n_jogos],
        ['Gols pelo Fluminense', atleta.gols],
    ];
    return linhas.filter(([, valor]) => valor !== null && valor !== undefined && valor !== '');
};

const constroiCard = (atleta) => {
    document.title = `${atleta.nome} - Atletas Fluminense`;

    const card = document.createElement('article');
    card.id = 'card';

    const texto = document.createElement('div');
    texto.className = 'card_texto';

    const voltar = document.createElement('a');
    voltar.className = 'voltar';
    voltar.href = 'jogadores.html';
    voltar.textContent = 'Voltar para o elenco';

    const nome = document.createElement('h1');
    nome.textContent = atleta.nome;

    const resumo = document.createElement('p');
    resumo.className = 'resumo';
    const elenco = atleta.elenco === 'feminino' ? 'Elenco feminino' : 'Elenco masculino';
    resumo.textContent = atleta.numero !== null
        ? `${atleta.posicao}, camisa ${atleta.numero}. ${elenco}.`
        : `${atleta.posicao}. ${elenco}.`;

    const ficha = document.createElement('dl');
    ficha.className = 'ficha';
    linhasDaFicha(atleta).forEach(([rotulo, valor]) => {
        const dt = document.createElement('dt');
        dt.textContent = rotulo;
        const dd = document.createElement('dd');
        dd.textContent = valor;
        ficha.append(dt, dd);
    });

    texto.append(voltar, nome, resumo, ficha);
    card.append(criaFoto(atleta), texto);
    document.querySelector('main').appendChild(card);
};

if (exigeLogin()) {
    document.getElementById('sair').onclick = sair;

    const id = new URLSearchParams(window.location.search).get('id');
    const atleta = id ? buscaAtletaPorId(id) : undefined;

    if (atleta) {
        constroiCard(atleta);
    } else {
        mostraAviso(
            'Atleta não encontrado',
            'Este link não corresponde a nenhum atleta do elenco atual.',
            'Voltar para o elenco',
            'jogadores.html'
        );
    }
}
