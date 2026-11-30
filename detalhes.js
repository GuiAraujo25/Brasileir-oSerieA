// Página de detalhes de um atleta: detalhes.html?id=<id do atleta>.
// Os dados vêm de dados-clubes.js (CLUBES) e dados-jogadores.js (ATLETAS).

const buscaAtletaPorId = (id) => ATLETAS.find((atleta) => atleta.id === id);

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

// Cada linha da ficha. Quando o clube não informa o dado, a linha
// simplesmente não aparece (em vez de mostrar "null" ou "undefined").
const linhasDaFicha = (atleta, clube) => {
    const idade = calculaIdade(atleta.nascimento);
    const linhas = [
        ['Nome completo', atleta.nome_completo],
        ['Nascimento', atleta.nascimento && idade !== null
            ? `${atleta.nascimento} (${idade} anos)`
            : atleta.nascimento],
        // Alguns clubes publicam só a idade, sem a data de nascimento.
        ['Idade', !atleta.nascimento && atleta.idade !== null ? `${atleta.idade} anos` : null],
        ['Naturalidade', atleta.naturalidade],
        ['Clube anterior', atleta.ultimo_clube],
    ];
    if (clube.rotulo_estatisticas) {
        linhas.push([`Jogos ${clube.rotulo_estatisticas}`, atleta.n_jogos]);
        linhas.push([`Gols ${clube.rotulo_estatisticas}`, atleta.gols]);
    }
    return linhas.filter(([, valor]) => valor !== null && valor !== undefined && valor !== '');
};

const constroiCard = (atleta) => {
    const clube = buscaClube(atleta.clube);
    aplicaTema(clube.id);
    document.title = `${atleta.nome} - ${clube.nome} - Elencos da Série A`;

    const card = document.createElement('article');
    card.id = 'card';

    const texto = document.createElement('div');
    texto.className = 'card_texto';

    const voltar = document.createElement('a');
    voltar.className = 'voltar';
    voltar.href = 'jogadores.html';
    voltar.textContent = 'Voltar para os elencos';

    const nome = document.createElement('h1');
    nome.textContent = atleta.nome;

    const resumo = document.createElement('p');
    resumo.className = 'resumo';
    const elenco = atleta.elenco === 'feminino' ? 'elenco feminino' : 'elenco masculino';
    const posicao = atleta.numero !== null
        ? `${atleta.posicao}, camisa ${atleta.numero}`
        : atleta.posicao;
    resumo.textContent = `${posicao}. ${clube.nome}, ${elenco}.`;

    const linhas = linhasDaFicha(atleta, clube);
    const ficha = document.createElement('dl');
    ficha.className = 'ficha';
    linhas.forEach(([rotulo, valor]) => {
        const dt = document.createElement('dt');
        dt.textContent = rotulo;
        const dd = document.createElement('dd');
        dd.textContent = valor;
        ficha.append(dt, dd);
    });

    const fonte = document.createElement('p');
    fonte.className = 'fonte';
    fonte.append(linhas.length > 0
        ? `Dados do site oficial do ${clube.nome}. `
        : `O site oficial do ${clube.nome} não publica mais informações sobre este atleta. `);
    if (atleta.pagina) {
        const link = document.createElement('a');
        link.href = atleta.pagina;
        link.target = '_blank';
        link.rel = 'noopener';
        link.textContent = 'Ver a página do atleta';
        fonte.appendChild(link);
    }

    texto.append(voltar, nome, resumo, ficha, fonte);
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
            'Este link não corresponde a nenhum atleta dos elencos atuais.',
            'Voltar para os elencos',
            'jogadores.html'
        );
    }
}
