// Funções usadas pela lista de atletas e pela página de detalhes.
// Carregado depois de dados-clubes.js e dados-jogadores.js.

const estaLogado = () => sessionStorage.getItem('logado') === 'sim';

const sair = () => {
    sessionStorage.removeItem('logado');
    window.location = 'index.html';
};

// "Fábio" e "fabio" precisam ser encontrados pela mesma busca.
const semAcento = (texto) =>
    texto.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

// Troca as cores da página para as do clube (ou o tema neutro "serie-a")
// e o escudo do cabeçalho.
const aplicaTema = (clubeId) => {
    const clube = buscaClube(clubeId);
    document.body.dataset.tema = clube ? clube.id : 'serie-a';

    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = clube ? clube.cor_navegador : '#143022';

    const logo = document.getElementById('logo');
    if (logo) {
        logo.hidden = !clube;
        logo.onerror = () => { logo.hidden = true; };
        if (clube) {
            logo.src = clube.escudo;
            logo.alt = `Escudo do ${clube.nome}`;
        } else {
            logo.removeAttribute('src');
            logo.alt = '';
        }
    }
};

// Monta o bloco da foto: listras do clube + número da camisa + foto do site
// oficial. Se a foto falhar entra o escudo; se o escudo falhar ficam só as
// listras com o número, para o card nunca aparecer quebrado.
const criaFoto = (atleta, { mostrarClube = false } = {}) => {
    const clube = buscaClube(atleta.clube);
    const foto = document.createElement('div');
    foto.className = 'foto';
    foto.dataset.tema = atleta.clube;

    if (atleta.numero !== null && atleta.numero !== undefined) {
        const numero = document.createElement('span');
        numero.className = 'foto-numero';
        numero.textContent = atleta.numero;
        numero.setAttribute('aria-hidden', 'true');
        foto.appendChild(numero);
    }

    const imagem = document.createElement('img');
    imagem.alt = `Foto de ${atleta.nome}`;
    imagem.loading = 'lazy';
    const usaEscudo = () => {
        imagem.classList.add('foto-escudo');
        imagem.alt = `Escudo do ${clube.nome}`;
        imagem.src = clube.escudo;
    };
    imagem.onerror = () => {
        if (!imagem.classList.contains('foto-escudo')) {
            usaEscudo();
        } else {
            imagem.remove();
            foto.classList.add('sem-foto');
        }
    };
    if (atleta.imagem) {
        imagem.src = atleta.imagem;
    } else {
        usaEscudo();
    }
    foto.appendChild(imagem);

    // Na lista com todos os clubes, um escudo pequeno no canto identifica o
    // clube. Não aparece quando a foto já virou o escudo.
    if (mostrarClube && atleta.imagem) {
        const selo = document.createElement('img');
        selo.className = 'foto-clube';
        selo.src = clube.escudo;
        selo.alt = clube.nome;
        selo.onerror = () => selo.remove();
        foto.appendChild(selo);
    }

    return foto;
};

// Tela mostrada no lugar do conteúdo quando algo impede a página de abrir.
const mostraAviso = (titulo, texto, rotuloBotao, destino) => {
    const principal = document.querySelector('main');
    principal.innerHTML = '';

    const aviso = document.createElement('div');
    aviso.className = 'aviso';

    const h1 = document.createElement('h1');
    h1.textContent = titulo;

    const p = document.createElement('p');
    p.textContent = texto;

    const link = document.createElement('a');
    link.className = 'botao-principal';
    link.href = destino;
    link.textContent = rotuloBotao;

    aviso.append(h1, p, link);
    principal.appendChild(aviso);
};

// Devolve true se a pessoa passou pela entrada nesta aba. Se não passou,
// troca a página pelo aviso e esconde o botão "Sair".
const exigeLogin = () => {
    if (estaLogado()) return true;
    const botaoSair = document.getElementById('sair');
    if (botaoSair) botaoSair.hidden = true;
    mostraAviso(
        'Entre pela página inicial',
        'Esta página só abre depois de clicar em "Entrar" na página inicial.',
        'Ir para a entrada',
        'index.html'
    );
    return false;
};
