// Página de entrada: não tem senha, só o botão "Entrar". Ele marca a aba
// como liberada (sessionStorage) e as páginas internas conferem essa marca.

if (sessionStorage.getItem('logado') === 'sim') {
    window.location.replace('jogadores.html');
}

document.getElementById('entrar').addEventListener('click', () => {
    sessionStorage.setItem('logado', 'sim');
    window.location = 'jogadores.html';
});

// Coluna de cada clube com as listras e o escudo.
const camisas = document.getElementById('camisas');
CLUBES.forEach((clube) => {
    const coluna = document.createElement('div');
    coluna.className = 'camisa';
    coluna.dataset.tema = clube.id;

    const escudo = document.createElement('img');
    escudo.src = clube.escudo;
    escudo.alt = '';
    escudo.onerror = () => escudo.remove();

    coluna.appendChild(escudo);
    camisas.appendChild(coluna);
});
