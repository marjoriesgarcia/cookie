/**
 * ============================================
 * APLICAÇÃO DIDÁTICA DE COOKIES
 * Gerenciador de cookies com interface interativa
 * ============================================
 */

// ==================== FUNÇÕES DE COOKIE ====================

/**
 * Cria um novo cookie com parâmetros customizáveis
 * @param {string} nome - Nome único do cookie a ser criado
 * @param {string} valor - Valor armazenado no cookie
 * @param {number} dias - Número de dias até expiração (padrão: 7)
 * @param {string} caminho - Caminho do cookie no domínio (padrão: "/")
 * @returns {boolean} True se criado com sucesso, False se houver erro
 */
function definirCookie(nome, valor, dias = 7, caminho = "/") {
    try {
        // Validar entrada: verifica se o nome do cookie não está vazio
        if (!nome || nome.trim() === "") {
            // Exibe notificação de erro se nome estiver vazio
            mostrarNotificacao("Nome do cookie não pode estar vazio!", "error");
            return false;
        }

        // Remover espaços em branco do início e fim do nome
        nome = nome.trim();

        // Criar objeto de data para calcular expiração
        const data = new Date();
        // Adiciona a quantidade de milissegundos equivalentes aos dias especificados
        data.setTime(data.getTime() + dias * 24 * 60 * 60 * 1000);
        // Converte a data para formato UTC (padrão internacional)
        const expires = "expires=" + data.toUTCString();

        // Define o cookie no navegador usando document.cookie
        // Sintaxe: nome=valor; expires=data; path=caminho
        document.cookie = `${nome}=${encodeURIComponent(valor)}; ${expires}; path=${caminho}`;

        // Sucesso: mostra notificação positiva
        mostrarNotificacao(`✅ Cookie "${nome}" criado com sucesso!`, "success");
        // Atualiza a lista visual de cookies
        atualizarListaCookies();
        // Atualiza o console ao vivo
        atualizarConsole();
        // Limpa os campos do formulário
        limparFormulario();
        return true;
    } catch (erro) {
        // Captura e exibe qualquer erro ocorrido
        mostrarNotificacao("Erro ao criar cookie: " + erro.message, "error");
        return false;
    }
}

/**
 * Obtém o valor de um cookie específico pelo nome
 * @param {string} nome - Nome do cookie a ser recuperado
 * @returns {string|null} Valor do cookie ou null se não encontrado
 */
function obterCookie(nome) {
    // Cria a string de busca: "nome="
    const nameEQ = nome + "=";
    // Divide document.cookie em array usando ";" como separador
    const cookies = document.cookie.split(';');
    
    // Itera sobre cada cookie no array
    for (let i = 0; i < cookies.length; i++) {
        // Remove espaços em branco do cookie
        let cookie = cookies[i].trim();
        // Verifica se este cookie começa com o nome procurado
        if (cookie.indexOf(nameEQ) === 0) {
            // Retorna apenas o valor (remove o nome e o "=")
            // decodeURIComponent reverte a codificação da URI
            return decodeURIComponent(cookie.substring(nameEQ.length));
        }
    }
    // Retorna null se o cookie não foi encontrado
    return null;
}

/**
 * Deleta um cookie definindo sua expiração para 0
 * @param {string} nome - Nome do cookie a ser deletado
 */
function deletarCookie(nome) {
    // Define max-age=0 para deletar o cookie imediatamente
    document.cookie = `${nome}=; max-age=0; path=/`;
    // Mostra notificação de sucesso
    mostrarNotificacao(`🗑️ Cookie "${nome}" deletado!`, "success");
    // Atualiza a lista de cookies
    atualizarListaCookies();
    // Atualiza o console ao vivo
    atualizarConsole();
}

/**
 * Obtém todos os cookies armazenados e retorna como objeto
 * @returns {Object} Objeto com pares nome-valor de todos os cookies
 */
function obterTodosCookies() {
    // Cria objeto vazio para armazenar cookies
    const cookies = {};
    
    // Verifica se há cookies armazenados
    if (document.cookie === "") return cookies;

    // Divide document.cookie em array usando ";" como separador
    const cookieArray = document.cookie.split(';');
    
    // Itera sobre cada cookie
    cookieArray.forEach(cookie => {
        // Separa nome e valor usando "="
        const [nome, valor] = cookie.split('=');
        // Verifica se o nome existe e não está vazio
        if (nome.trim()) {
            // Adiciona o cookie ao objeto com nome como chave
            cookies[nome.trim()] = decodeURIComponent(valor || '');
        }
    });
    
    // Retorna objeto com todos os cookies
    return cookies;
}

/**
 * Deleta todos os cookies de uma vez após confirmação
 */
function limparTodosCookies() {
    // Exibe diálogo de confirmação
    if (confirm("⚠️ Tem certeza que deseja deletar TODOS os cookies?")) {
        // Obtém todos os cookies
        const cookies = obterTodosCookies();
        // Itera sobre cada cookie
        Object.keys(cookies).forEach(nome => {
            // Deleta o cookie definindo max-age=0
            document.cookie = `${nome}=; max-age=0; path=/`;
        });
        // Mostra notificação de sucesso
        mostrarNotificacao("🗑️ Todos os cookies foram deletados!", "success");
        // Atualiza a lista
        atualizarListaCookies();
        // Atualiza o console
        atualizarConsole();
    }
}

// ==================== FUNÇÕES DE INTERFACE ====================

/**
 * Lê valores do formulário e cria um novo cookie
 */
function criarCookie() {
    // Obtém o valor do input de nome
    const nome = document.getElementById("cookieName").value;
    // Obtém o valor do input de valor
    const valor = document.getElementById("cookieValue").value;
    // Obtém o valor do input de dias (padrão: 7 se vazio)
    const dias = parseInt(document.getElementById("cookieDays").value) || 7;
    // Obtém o valor do input de caminho (padrão: "/")
    const caminho = document.getElementById("cookiePath").value || "/";

    // Valida se os campos obrigatórios estão preenchidos
    if (!nome.trim() || !valor.trim()) {
        // Mostra erro se faltarem campos
        mostrarNotificacao("Por favor, preencha nome e valor do cookie!", "error");
        return;
    }

    // Chama a função de definição de cookie com os valores
    definirCookie(nome, valor, dias, caminho);
}

/**
 * Cria um cookie de exemplo com parâmetros pré-definidos
 * @param {string} nome - Nome do cookie exemplo
 * @param {string} valor - Valor do cookie exemplo
 * @param {number} dias - Duração em dias do cookie exemplo
 */
function criarCookieExemplo(nome, valor, dias) {
    // Chama função de definição com parâmetros de exemplo
    definirCookie(nome, valor, dias);
}

/**
 * Limpa todos os inputs do formulário
 */
function limparFormulario() {
    // Reseta o campo de nome
    document.getElementById("cookieName").value = "";
    // Reseta o campo de valor
    document.getElementById("cookieValue").value = "";
    // Reseta o campo de dias para valor padrão
    document.getElementById("cookieDays").value = "7";
    // Reseta o campo de caminho
    document.getElementById("cookiePath").value = "/";
    // Coloca foco no primeiro input
    document.getElementById("cookieName").focus();
}

/**
 * Atualiza a lista visual de cookies exibida na página
 */
function atualizarListaCookies() {
    // Obtém todos os cookies como objeto
    const cookies = obterTodosCookies();
    // Seleciona o elemento HTML onde a lista será exibida
    const lista = document.getElementById("cookiesList");

    // Verifica se não há cookies armazenados
    if (Object.keys(cookies).length === 0) {
        // Exibe mensagem de lista vazia
        lista.innerHTML = '<p class="empty-message">🍪 Nenhum cookie armazenado ainda. Crie um novo!</p>';
        return;
    }

    // Transforma cada cookie em um elemento HTML e junta tudo
    lista.innerHTML = Object.entries(cookies).map(([nome, valor]) => {
        // Chama função que cria o HTML para cada cookie
        return criarElementoCookie(nome, valor);
    }).join('');

    // Adiciona event listeners aos botões de deletar
    document.querySelectorAll('.btn-delete').forEach(btn => {
        // Para cada botão de deletar
        btn.addEventListener('click', function() {
            // Obtém o nome do cookie armazenado no atributo data
            const nome = this.getAttribute('data-cookie-name');
            // Chama função para deletar o cookie
            deletarCookie(nome);
        });
    });
}

/**
 * Cria o HTML para um item individual de cookie
 * @param {string} nome - Nome do cookie
 * @param {string} valor - Valor do cookie
 * @returns {string} HTML formatado do item de cookie
 */
function criarElementoCookie(nome, valor) {
    // Obtém informações sobre expiração (aproximadas)
    const dataExpiracao = obterDataExpiracao(nome);
    // Calcula quanto tempo falta até expiração
    const tempoRestante = calcularTempoRestante(dataExpiracao);

    // Retorna template string com HTML do cookie
    return `
        <div class="cookie-item">
            <!-- Container principal do item de cookie -->
            <div class="cookie-info">
                <!-- Container com informações do cookie -->
                <div class="cookie-name">🍪 ${escaparHTML(nome)}</div>
                <!-- Nome do cookie com escape de caracteres HTML -->
                <div class="cookie-value"><strong>Valor:</strong> ${escaparHTML(valor)}</div>
                <!-- Valor do cookie com escape de caracteres HTML -->
                <div class="cookie-expires">
                    ⏰ ${tempoRestante}
                </div>
                <!-- Tempo até expiração estimado -->
            </div>
            <div class="cookie-actions">
                <!-- Container com botões de ação -->
                <button class="btn btn-small btn-delete" data-cookie-name="${escaparHTML(nome)}">
                    <!-- Botão para deletar, com nome armazenado em data-attribute -->
                    🗑️ Deletar
                </button>
            </div>
        </div>
    `;
}

/**
 * Escapa caracteres especiais de HTML para evitar injeção de código
 * @param {string} texto - Texto a ser escapado
 * @returns {string} Texto com caracteres HTML escapados
 */
function escaparHTML(texto) {
    // Cria um elemento div temporário
    const div = document.createElement('div');
    // Coloca o texto no textContent (converte caracteres especiais)
    div.textContent = texto;
    // Retorna o innerHTML (texto com caracteres escapados)
    return div.innerHTML;
}

/**
 * Obtém a data de expiração estimada de um cookie
 * Nota: JavaScript não tem acesso direto aos metadados dos cookies
 * @param {string} nome - Nome do cookie
 * @returns {string} String descritiva da expiração
 */
function obterDataExpiracao(nome) {
    // Como não temos acesso direto à data de expiração do cookie,
    // retornamos uma string padrão
    return "Data de expiração desconhecida";
}

/**
 * Calcula e formata o tempo restante até expiração
 * Nota: Este é um valor aproximado
 * @param {string} dataExpiracao - Data de expiração
 * @returns {string} String formatada do tempo restante
 */
function calcularTempoRestante(dataExpiracao) {
    // Retorna mensagem padrão (em uma aplicação real, seria calculado)
    return "Será expirado em breve...";
}

/**
 * Atualiza o console ao vivo com conteúdo de document.cookie
 */
function atualizarConsole() {
    // Verifica se document.cookie está vazio
    const cookieString = document.cookie === "" ? 
        "Nenhum cookie armazenado" : 
        document.cookie;
    
    // Seleciona o elemento do console
    const consoleOutput = document.getElementById("consoleOutput");
    // Atualiza o conteúdo do console com os cookies ou mensagem vazia
    consoleOutput.textContent = cookieString || "Nenhum cookie armazenado";
}

/**
 * Exibe uma notificação temporária na tela
 * @param {string} mensagem - Texto da notificação
 * @param {string} tipo - Tipo de notificação ("success", "error", "info")
 */
function mostrarNotificacao(mensagem, tipo = "info") {
    // Cria um novo elemento div para a notificação
    const notificacao = document.createElement("div");
    // Adiciona as classes CSS (notification + tipo)
    notificacao.className = `notification ${tipo}`;
    // Define o texto da notificação
    notificacao.textContent = mensagem;
    // Adiciona a notificação ao corpo da página
    document.body.appendChild(notificacao);

    // Agenda a remoção da notificação após 3 segundos
    setTimeout(() => {
        // Aplica animação de saída (slideInRight reversa)
        notificacao.style.animation = "slideInRight 0.3s ease reverse";
        // Aguarda a animação terminar
        setTimeout(() => notificacao.remove(), 300);
    }, 3000);
}

// ==================== INICIALIZAÇÃO ====================

/**
 * Função principal de inicialização da aplicação
 * Executa quando a página termina de carregar
 */
function inicializar() {
    // Atualiza a lista de cookies exibida
    atualizarListaCookies();
    // Atualiza o console ao vivo
    atualizarConsole();

    // Event listener para o campo de nome do cookie
    document.getElementById("cookieName").addEventListener("keypress", function(e) {
        // Se a tecla pressionada for Enter
        if (e.key === "Enter") criarCookie();
    });

    // Event listener para o campo de valor do cookie
    document.getElementById("cookieValue").addEventListener("keypress", function(e) {
        // Se a tecla pressionada for Enter
        if (e.key === "Enter") criarCookie();
    });

    // Nota: JavaScript não possui evento nativo de mudança de cookies
    // seria necessário implementar soluções mais complexas para monitorar mudanças
}

// ==================== EXECUTAR NO CARREGAMENTO ====================

// Executa a função de inicialização quando o DOM está completamente carregado
document.addEventListener("DOMContentLoaded", inicializar);

// Exportar funções para uso externo (opcional, para testes ou uso em Node.js)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        definirCookie,      // Função de criação de cookie
        obterCookie,        // Função de leitura de cookie
        deletarCookie,      // Função de deleção de cookie
        obterTodosCookies,  // Função de obtenção de todos os cookies
        limparTodosCookies  // Função de limpeza total de cookies
    };
}
