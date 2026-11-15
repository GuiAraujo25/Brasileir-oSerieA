// Login: compara o SHA-256 da senha digitada com o hash guardado aqui.
// A senha atual é "tricolor".
const HASH_SENHA = 'dfb4ff35749051e8f0aa5ce66b02397b0e7a7a32d784cc8709538a254b6be266';

const formulario = document.getElementById('form');
const campoSenha = document.getElementById('input_login');
const erroLogin = document.getElementById('erro_login');

// Quem já entrou nesta aba vai direto para o elenco.
if (sessionStorage.getItem('logado') === 'sim') {
    window.location.replace('jogadores.html');
}

const login = () => {
    if (hex_sha256(campoSenha.value) === HASH_SENHA) {
        sessionStorage.setItem('logado', 'sim');
        window.location = 'jogadores.html';
    } else {
        erroLogin.hidden = false;
        campoSenha.setAttribute('aria-invalid', 'true');
        campoSenha.select();
    }
};

// O envio do formulário cobre tanto o clique em "Entrar" quanto a tecla Enter.
formulario.addEventListener('submit', (evento) => {
    evento.preventDefault();
    login();
});

campoSenha.addEventListener('input', () => {
    erroLogin.hidden = true;
    campoSenha.removeAttribute('aria-invalid');
});
