// Lista de atletas: filtros por elenco e por posição, busca por nome e cards.
// Os dados vêm do arquivo local dados-jogadores.js (ATLETAS_FLUMINENSE).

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

const elenco_botoes = document.getElementById('elencos');
const posicao_botoes = document.getElementById('posicoes');
const container_atletas = document.getElementById('atletas');
const campo_pesquisa = document.getElementById('pesquisa');
const contagem = document.getElementById('contagem');

// O que está selecionado agora. Fica guardado na aba para que, ao voltar da
// página de detalhes, a lista apareça do jeito que a pessoa deixou.
const estado = {
    elenco: sessionStorage.getItem('filtro_elenco') || 'all',
    posicao: sessionStorage.getItem('filtro_posicao') || 'todas',
    busca: sessionStorage.getItem('filtro_busca') || '',
};

const fetchData = (elenco) => {
    if (elenco === 'all') return ATLETAS_FLUMINENSE;
    return ATLETAS_FLUMINENSE.filter((atleta) => atleta.elenco === elenco);
};

const atletasFiltrados = () => {
    const busca = semAcento(estado.busca.trim());
    return fetchData(estado.elenco).filter((atleta) => {
        const naPosicao = estado.posicao === 'todas' || atleta.setor === estado.posicao;
        const noNome = busca === ''
            || semAcento(atleta.nome).includes(busca)
            || semAcento(atleta.nome_completo || '').includes(busca);
        return naPosicao && noNome;
    });
};

const criaCardAtleta = (atleta) => {
    const cardAtleta = document.createElement('a');
    cardAtleta.className = 'card_atleta';
    cardAtleta.href = `detalhes.html?id=${atleta.id}`;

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

    const saibaMais = document.createElement('span');
    saibaMais.className = 'saibaMais';
    saibaMais.textContent = 'Saiba mais';

    info.append(nome, posicao, saibaMais);
    cardAtleta.append(criaFoto(atleta), info);
    container_atletas.appendChild(cardAtleta);
};

const atualiza_atletas = () => {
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
    botao.textContent = opcao.rotulo;
    botao.dataset.valor = opcao.id;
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

    ELENCOS.forEach((opcao) => criaBotao(elenco_botoes, opcao, 'elenco'));
    POSICOES.forEach((opcao) => criaBotao(posicao_botoes, opcao, 'posicao'));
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
