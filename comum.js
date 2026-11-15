// Funções usadas pela lista de atletas e pela página de detalhes.
// Carregado depois de dados-jogadores.js e antes do script de cada página.

const ESCUDO_FLUMINENSE = "https://assets-fluminense.s3.amazonaws.com/assets/fluminense-d99518426e66fb3576697742f31b8b1d2b8b53d34f409072c52711764f1bdf32.svg";

const estaLogado = () => sessionStorage.getItem('logado') === 'sim';

const sair = () => {
    sessionStorage.removeItem('logado');
    window.location = 'index.html';
};

// "Fábio" e "fabio" precisam ser encontrados pela mesma busca.
const semAcento = (texto) =>
    texto.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

// Monta o bloco da foto: listras + número da camisa + foto do site oficial.
// Se a foto falhar entra o escudo; se o escudo falhar ficam só as listras
// com o número, para o card nunca aparecer quebrado.
const criaFoto = (atleta) => {
    const foto = document.createElement('div');
    foto.className = 'foto';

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
    imagem.onerror = () => {
        if (!imagem.classList.contains('foto-escudo')) {
            imagem.classList.add('foto-escudo');
            imagem.alt = 'Escudo do Fluminense';
            imagem.src = ESCUDO_FLUMINENSE;
        } else {
            imagem.remove();
            foto.classList.add('sem-foto');
        }
    };
    imagem.src = atleta.imagem || ESCUDO_FLUMINENSE;
    if (!atleta.imagem) imagem.classList.add('foto-escudo');

    foto.appendChild(imagem);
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

// Devolve true se a pessoa está logada. Se não estiver, troca a página
// pelo aviso de login e esconde o botão "Sair".
const exigeLogin = () => {
    if (estaLogado()) return true;
    const botaoSair = document.getElementById('sair');
    if (botaoSair) botaoSair.hidden = true;
    mostraAviso(
        'Indisponível, faça login',
        'Esta página só abre depois de entrar com a senha.',
        'Ir para o login',
        'index.html'
    );
    return false;
};
