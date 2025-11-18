// Mudança do tema Claro / Escuro
// Seleciona o botão e o corpo da página
const btnTema = document.getElementById('btn-tema');
const body = document.body;

// Adiciona o clique ao botão
btnTema.addEventListener('click', () => {
    // A classe 'dark-mode' muda as cores (definidas no CSS)
    body.classList.toggle('dark-mode');

    // Muda o texto do botão
    if (body.classList.contains('dark-mode')) {
        btnTema.innerText = "Mudar para Tema Claro";
    } else {
        btnTema.innerText = "Mudar para Tema Escuro";
    }
});


const formulario = document.getElementById('form-contato');

formulario.addEventListener('submit', (event) => {
    // Previne que a página recarregue
    event.preventDefault();

    // Guarda valores digitados nos campos
    const nome = document.getElementById('nome').value;
    const email = document.getElementById('email').value;
    const mensagem = document.getElementById('mensagem').value;

    // Verifica se algum campo está vazio
    if (nome === '' || email === '' || mensagem === '') {
        alert("Erro: Por favor, preencha todos os campos antes de enviar.");
        return; // Para a execução do código aqui
    }

    // VVerifica se o e-mail contem '@' e '.'
    if (!email.includes('@') || !email.includes('.')) {
        alert("Erro: Por favor, insira um e-mail válido (exemplo: nome@dominio.com).");
        return;
    }

    // Enviado com sucesso
    alert("Sucesso! Sua mensagem foi enviada, " + nome + ".");
    
    formulario.reset();
});