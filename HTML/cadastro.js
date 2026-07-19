
const CHAVE_USUARIOS = 'petmatch_usuarios';


function obterUsuarios() {
    const dados = localStorage.getItem(CHAVE_USUARIOS);
    return dados ? JSON.parse(dados) : [];
}


function salvarUsuarios(usuarios) {
    localStorage.setItem(CHAVE_USUARIOS, JSON.stringify(usuarios));
}


function emailJaCadastrado(email) {
    const usuarios = obterUsuarios();
    return usuarios.some(u => u.email.toLowerCase() === email.toLowerCase());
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
        const form = document.querySelector('.form-cadastro');
        form.insertBefore(msgEl, form.querySelector('.btn-submit-cadastro'));
    }

    msgEl.textContent = texto;
    msgEl.style.color = tipo === 'erro' ? '#d9534f' : '#2e7d32';
    msgEl.style.fontSize = '0.9rem';
    msgEl.style.margin = '8px 0';
}



function inicializarCadastro() {
    const form = document.querySelector('.form-cadastro');
    if (!form) return; 

    form.addEventListener('submit', function (evento) {
        evento.preventDefault();

        const nome = document.getElementById('nome-input').value.trim();
        const email = document.getElementById('email-input').value.trim();
        const senha = document.getElementById('senha-input').value;
        const termos = document.getElementById('termos').checked;


        if (!nome || !email || !senha) {
            mostrarMensagem('Preencha todos os campos.');
            return;
        }

        if (senha.length < 8) {
            mostrarMensagem('A senha precisa ter pelo menos 8 caracteres.');
            return;
        }

        if (!termos) {
            mostrarMensagem('Você precisa aceitar os Termos de uso e a Política de privacidade.');
            return;
        }
        
        if (emailJaCadastrado(email)) {
            mostrarMensagem('Já existe uma conta com esse e-mail. Tente fazer login.');
            return;
        }


        const novoUsuario = {
            nome: nome,
            email: email,
            senha: hashSimples(senha),
            criadoEm: new Date().toISOString()
        };

        const usuarios = obterUsuarios();
        usuarios.push(novoUsuario);
        salvarUsuarios(usuarios);

        mostrarMensagem('Conta criada com sucesso! Redirecionando...', 'sucesso');

        form.reset();


        setTimeout(() => {
            window.location.href = 'login.html';
        }, 1200);
    });


    const btnMostrar = document.querySelector('.btn-mostrar-senha');
    const campoSenha = document.getElementById('senha-input');

    if (btnMostrar && campoSenha) {
        btnMostrar.addEventListener('click', function (evento) {
            evento.preventDefault();
            const visivel = campoSenha.type === 'text';
            campoSenha.type = visivel ? 'password' : 'text';
            btnMostrar.textContent = visivel ? 'Mostrar' : 'Ocultar';
        });
    }
}


document.addEventListener('DOMContentLoaded', function () {
    inicializarCadastro();
});

