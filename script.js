// Adiciona um "ouvinte de evento" ao documento. A função dentro dele só será executada
// quando toda a estrutura HTML (o DOM) estiver completamente carregada e pronta.
// Isso evita que o JavaScript tente encontrar elementos que ainda não existem na página.
document.addEventListener('DOMContentLoaded', function() {

    // --- 1. SELEÇÃO DOS ELEMENTOS HTML ---
    // Armazena uma referência ao elemento <form> em uma constante chamada 'loginForm'.
    const loginForm = document.querySelector('form');
    // Armazena uma referência ao input com id="usuario".
    const userInput = document.querySelector('#usuario');
    // Armazena uma referência ao input com id="senha".
    const passwordInput = document.querySelector('#senha');
    // Armazena uma referência ao elemento div com class="message" para exibir feedback.
    const messageContainer = document.querySelector('.message');


    // --- 2. FUNÇÕES AUXILIARES (REUTILIZÁVEIS) ---

    /**
     * Função para exibir uma mensagem de erro.
     * @param {HTMLElement} input - O elemento de input que causou o erro.
     * @param {string} message - A mensagem de erro a ser exibida.
     */
    const setError = (input, message) => {
        // Define o texto dentro da div de mensagem.
        messageContainer.textContent = message;
        // Altera a classe da div para 'message error', aplicando o estilo de erro do CSS.
        messageContainer.className = 'message error';
        // Limpa a classe de erro de ambos os inputs primeiro.
        userInput.classList.remove('input-error');
        passwordInput.classList.remove('input-error');
        // Adiciona a classe 'input-error' ao input específico que está errado, destacando-o.
        input.classList.add('input-error');
    };

    /**
     * Função para exibir uma mensagem de sucesso.
     */
    const setSuccess = () => {
        // Define o texto de sucesso.
        messageContainer.textContent = 'Login realizado com sucesso! Redirecionando...';
        // Altera a classe da div para 'message success', aplicando o estilo de sucesso do CSS.
        messageContainer.className = 'message success';
        // Remove qualquer destaque de erro dos inputs.
        userInput.classList.remove('input-error');
        passwordInput.classList.remove('input-error');
        // A linha abaixo, se descomentada, redirecionaria o usuário para outra página
        // após 1.5 segundos (1500 milissegundos).
        // setTimeout(() => { window.location.href = 'pagina_logada.html'; }, 1500);
    };


    // --- 3. LÓGICA PRINCIPAL DO FORMULÁRIO ---

    // Adiciona um "ouvinte" ao formulário que espera pelo evento 'submit' (clique no botão "Entrar").
    loginForm.addEventListener('submit', function(event) {
        
        // Impede o comportamento padrão do formulário, que é recarregar a página.
        // Isso nos permite controlar tudo com JavaScript.
        event.preventDefault();
        
        // Pega o texto digitado pelo usuário e remove espaços em branco do início e do fim.
        const username = userInput.value.trim();
        const password = passwordInput.value.trim();

        // Limpa o status de erro/sucesso de tentativas anteriores antes de uma nova validação.
        messageContainer.className = 'message'; // Reseta a classe para esconder a div
        userInput.classList.remove('input-error');
        passwordInput.classList.remove('input-error');

        // --- 4. VALIDAÇÕES EM ETAPAS ---

        // Verifica se o campo de usuário está vazio.
        if (username === '') {
            // Se estiver, chama a função de erro com a mensagem apropriada.
            setError(userInput, 'O campo de usuário é obrigatório.');
            // 'return' para a execução da função aqui. Não continua para as próximas verificações.
            return;
        }

        // Se o usuário não estiver vazio, verifica a senha.
        if (password === '') {
            // Se a senha estiver vazia, chama a função de erro.
            setError(passwordInput, 'O campo de senha é obrigatório.');
            return; // Para a execução.
        }

        // --- 5. SIMULAÇÃO DA VERIFICAÇÃO DO BACK-END ---
        // Esta parte só é executada se ambos os campos estiverem preenchidos.
        // Aqui comparamos os valores digitados com os valores "corretos" que definimos.
        if (username === 'tavohiath' && password === '131418') {
            // Se o login E a senha correspondem, chama a função de sucesso.
            setSuccess();
        } else {
            // Se os dados estiverem preenchidos, mas não corresponderem, chama a função de erro.
            setError(userInput, 'Usuário ou senha inválidos.');
        }
    });
});