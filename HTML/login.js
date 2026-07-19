const CHAVE_USUARIOS = 'petmatch_usuarios';


function obterUsuarios() {
    const dados = localStorage.getItem(CHAVE_USUARIOS);
    return dados ? JSON.parse(dados) : [];
}


function hashSimples(texto) {
    let hash = 0;
    for (let i = 0; i < texto.length; i++) {
        hash = (hash << 5) - hash + texto.charCodeAt(i);
        hash |= 0;
    }
    return hash.toString(36);
}



function mostrarMensagem(texto, tipo = 'erro') {
    let msgEl = document.querySelector('.msg-feedback');

    if (!msgEl) {
        msgEl = document.createElement('p');
        msgEl.className = 'msg-feedback';
        const form = document.querySelector('.form-login');
        form.insertBefore(msgEl, form.querySelector('.btn-submit-login'));
    }

    msgEl.textContent = texto;
    msgEl.style.color = tipo === 'erro' ? '#d9534f' : '#2e7d32';
    msgEl.style.fontSize = '0.9rem';
    msgEl.style.margin = '8px 0';
}



function inicializarLogin() {
    const form = document.querySelector('.form-login');
    if (!form) return;

    form.addEventListener('submit', function (evento) {
        evento.preventDefault();

        const email = document.getElementById('email').value.trim();
        const senha = document.getElementById('senha').value;

        if (!email || !senha) {
            mostrarMensagem('Preencha e-mail e senha.');
            return;
        }

        const usuarios = obterUsuarios();
        const usuario = usuarios.find(u => u.email.toLowerCase() === email.toLowerCase());

        if (!usuario) {
            mostrarMensagem('E-mail não cadastrado. Crie uma conta primeiro.');
            return;
        }


        if (usuario.senha !== hashSimples(senha)) {
            mostrarMensagem('Senha incorreta.');
            return;
        }


        localStorage.setItem('petmatch_usuario_logado', usuario.email);

        mostrarMensagem(`Bem-vindo(a) de volta, ${usuario.nome}!`, 'sucesso');

        form.reset();

        setTimeout(() => {
            window.location.href = 'index.html';
        }, 1000);
    });

   
    const btnMostrar = document.querySelector('.btn-mostrar-senha');
    const campoSenha = document.getElementById('senha');

    if (btnMostrar && campoSenha) {
        btnMostrar.addEventListener('click', function () {
            const visivel = campoSenha.type === 'text';
            campoSenha.type = visivel ? 'password' : 'text';
            btnMostrar.textContent = visivel ? 'Mostrar' : 'Ocultar';
        });
    }
}

document.addEventListener('DOMContentLoaded', function () {
    inicializarLogin();
});