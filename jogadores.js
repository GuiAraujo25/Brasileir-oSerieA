// Lista de atletas: filtros por clube, elenco e posição, busca por nome e
// cards. Os dados vêm de dados-clubes.js (CLUBES) e dados-jogadores.js (ATLETAS).

const ELENCOS = [
    { id: 'masculino', rotulo: 'Masculino' },
    { id: 'feminino', rotulo: 'Feminino' },
    { id: 'all', rotulo: 'Todos' },
];

const POSICOES = [
    { id: 'todas', rotulo: 'Todas as posições' },
    { id: 'goleiros', rotulo: 'Goleiros' },
    { id: 'defensores', rotulo: 'Defensores' },
    { id: 'meio-campo', rotulo: 'Meio-campo' },
    { id: 'atacantes', rotulo: 'Atacantes' },
];

const OPCOES_CLUBE = [
    { id: 'todos', rotulo: 'Todos os clubes' },
    ...CLUBES.map((clube) => ({ id: clube.id, rotulo: clube.nome, escudo: clube.escudo })),
];

const clube_botoes = document.getElementById('clubes');
const elenco_botoes = document.getElementById('elencos');
const posicao_botoes = document.getElementById('posicoes');
const container_atletas = document.getElementById('atletas');
const campo_pesquisa = document.getElementById('pesquisa');
const contagem = document.getElementById('contagem');
const titulo = document.getElementById('titulo');

// O que está selecionado agora. Fica guardado na aba para que, ao voltar da
// página de detalhes, a lista apareça do jeito que a pessoa deixou.
const lido = (chave, padrao, validos) => {
    const valor = sessionStorage.getItem(`filtro_${chave}`);
    return validos.some((opcao) => opcao.id === valor) ? valor : padrao;
};
const estado = {
    clube: lido('clube', 'todos', OPCOES_CLUBE),
    elenco: lido('elenco', 'all', ELENCOS),
    posicao: lido('posicao', 'todas', POSICOES),
    busca: sessionStorage.getItem('filtro_busca') || '',
};

const atletasFiltrados = () => {
    const busca = semAcento(estado.busca.trim());
    return ATLETAS.filter((atleta) => {
        const noClube = estado.clube === 'todos' || atleta.clube === estado.clube;
        const noElenco = estado.elenco === 'all' || atleta.elenco === estado.elenco;
        const naPosicao = estado.posicao === 'todas' || atleta.setor === estado.posicao;
        const noNome = busca === ''
            || semAcento(atleta.nome).includes(busca)
            || semAcento(atleta.nome_completo || '').includes(busca);
        return noClube && noElenco && naPosicao && noNome;
    });
};

const criaCardAtleta = (atleta) => {
    const todosOsClubes = estado.clube === 'todos';
    const cardAtleta = document.createElement('a');
    cardAtleta.className = 'card_atleta';
    cardAtleta.href = `detalhes.html?id=${encodeURIComponent(atleta.id)}`;

    const info = document.createElement('div');
    info.className = 'card_info';

    const nome = document.createElement('h2');
    nome.className = 'nome';
    nome.textContent = atleta.nome;

    const posicao = document.createElement('p');
    posicao.className = 'posicao';
    posicao.textContent = atleta.numero !== null
        ? `${atleta.posicao}, camisa ${atleta.numero}`
        : atleta.posicao;

    info.append(nome, posicao);

    if (todosOsClubes) {
        const clube = document.createElement('p');
        clube.className = 'clube';
        clube.textContent = buscaClube(atleta.clube).nome;
        info.appendChild(clube);
    }

    const saibaMais = document.createElement('span');
    saibaMais.className = 'saibaMais';
    saibaMais.textContent = 'Saiba mais';
    info.appendChild(saibaMais);

    cardAtleta.append(criaFoto(atleta, { mostrarClube: todosOsClubes }), info);
    container_atletas.appendChild(cardAtleta);
};

const atualiza_atletas = () => {
    const clube = buscaClube(estado.clube);
    aplicaTema(estado.clube);
    titulo.textContent = clube ? clube.nome : 'Elencos da Série A';
    document.title = clube ? `${clube.nome} - Elencos da Série A` : 'Elencos da Série A';

    const atletas = atletasFiltrados();
    container_atletas.innerHTML = '';

    if (atletas.length === 0) {
        contagem.textContent = '';
        const vazio = document.createElement('p');
        vazio.className = 'vazio';
        vazio.textContent = 'Nenhum atleta encontrado. Tente outro nome ou limpe os filtros.';
        container_atletas.appendChild(vazio);
        return;
    }

    contagem.textContent = atletas.length === 1 ? '1 atleta' : `${atletas.length} atletas`;
    atletas.forEach(criaCardAtleta);
};

const marcaSelecionado = (grupo, valor) => {
    grupo.querySelectorAll('button').forEach((botao) => {
        botao.setAttribute('aria-pressed', String(botao.dataset.valor === valor));
    });
};

const criaBotao = (grupo, opcao, chave) => {
    const botao = document.createElement('button');
    botao.type = 'button';
    botao.className = 'btn';
    botao.dataset.valor = opcao.id;

    if (opcao.escudo) {
        const escudo = document.createElement('img');
        escudo.src = opcao.escudo;
        escudo.alt = '';
        escudo.onerror = () => escudo.remove();
        botao.appendChild(escudo);
    }
    botao.append(opcao.rotulo);

    botao.onclick = () => {
        estado[chave] = opcao.id;
        sessionStorage.setItem(`filtro_${chave}`, opcao.id);
        marcaSelecionado(grupo, opcao.id);
        atualiza_atletas();
    };
    grupo.appendChild(botao);
};

if (exigeLogin()) {
    document.getElementById('sair').onclick = sair;

    OPCOES_CLUBE.forEach((opcao) => criaBotao(clube_botoes, opcao, 'clube'));
    ELENCOS.forEach((opcao) => criaBotao(elenco_botoes, opcao, 'elenco'));
    POSICOES.forEach((opcao) => criaBotao(posicao_botoes, opcao, 'posicao'));
    marcaSelecionado(clube_botoes, estado.clube);
    marcaSelecionado(elenco_botoes, estado.elenco);
    marcaSelecionado(posicao_botoes, estado.posicao);

    campo_pesquisa.value = estado.busca;
    campo_pesquisa.addEventListener('input', (evento) => {
        estado.busca = evento.target.value;
        sessionStorage.setItem('filtro_busca', estado.busca);
        atualiza_atletas();
    });

    atualiza_atletas();
}
