# 🍪 Aplicação Didática de Cookies

Uma aplicação interativa e educacional para aprender sobre **cookies em JavaScript**. Crie, gerencie e compreenda como funcionam os cookies no navegador.

## 🎯 Objetivo

Esta aplicação foi desenvolvida para:
- **Ensinar** os conceitos fundamentais de cookies
- **Demonstrar** na prática como criar, ler, atualizar e deletar cookies
- **Fornecer** exemplos práticos e funcionais
- **Permitir** experimentação interativa

## 🚀 Recursos

### ✨ Funcionalidades Principais

- **📝 Criar Cookies**: Interface simples para criar novos cookies
- **👀 Visualizar Cookies**: Veja todos os cookies armazenados no navegador
- **🗑️ Deletar Cookies**: Remova cookies individuais ou todos de uma vez
- **💡 Exemplos Práticos**: Botões com exemplos prontos para usar
- **📜 Console ao Vivo**: Veja o conteúdo de `document.cookie` em tempo real
- **📚 Documentação Integrada**: Aprenda sobre cookies direto na aplicação

### 📋 Conteúdo Educacional

A aplicação inclui seções sobre:
- O que são cookies
- Características dos cookies
- Usos comuns de cookies
- Sintaxe JavaScript para manipular cookies
- Exemplos de código

## 🛠️ Como Usar

### Instalação

1. Clone ou baixe este repositório
2. Abra o arquivo `index.html` no seu navegador
3. Comece a explorar!

### Criando um Cookie

1. Preencha o formulário:
   - **Nome**: Nome único do cookie
   - **Valor**: Dados a armazenar
   - **Dias**: Quantos dias o cookie deve durar
   - **Caminho**: Caminho do domínio (padrão: `/`)

2. Clique em **"➕ Criar Cookie"**

3. Veja o cookie aparecer na lista de "Cookies Armazenados"

### Usando Exemplos

Clique em qualquer um dos botões de exemplo:
- 👤 **Usuário** (30 dias)
- 🌙 **Tema Dark** (365 dias)
- 🌐 **Idioma** (90 dias)
- 🔔 **Notificações** (7 dias)

### Gerenciando Cookies

- **Visualizar**: A lista atualiza automaticamente
- **Deletar**: Clique em "🗑️ Deletar" em qualquer cookie
- **Limpar Tudo**: Remova todos os cookies com um clique

## 💻 Códigos JavaScript Principais

### Criar Cookie
```javascript
document.cookie = "nome=valor; max-age=86400; path=/";
```

### Ler Cookie
```javascript
document.cookie // Retorna todos os cookies
```

### Deletar Cookie
```javascript
document.cookie = "nome=; max-age=0; path=/";
```

### Obter Valor Específico
```javascript
function obterCookie(nome) {
    const nameEQ = nome + "=";
    const cookies = document.cookie.split(';');
    
    for (let i = 0; i < cookies.length; i++) {
        let cookie = cookies[i].trim();
        if (cookie.indexOf(nameEQ) === 0) {
            return decodeURIComponent(cookie.substring(nameEQ.length));
        }
    }
    return null;
}
```

## 🎓 Conceitos Abordados

### O que são Cookies?
Cookies são pequenos arquivos de dados armazenados no navegador do usuário. Eles são enviados automaticamente ao servidor em cada requisição HTTP.

### Características
- **Tamanho**: ~4KB por cookie
- **Persistência**: Podem durar dias, meses ou anos
- **Domínio**: Associados a um domínio específico
- **Privacidade**: Lidos apenas pelo domínio que os criou

### Casos de Uso Comuns
1. **Autenticação**: Armazenar tokens de sessão
2. **Preferências**: Tema, idioma, configurações do usuário
3. **Rastreamento**: Análise de comportamento do usuário
4. **Publicidade**: Direcionamento de anúncios
5. **Análise**: Dados de tráfego e uso

## 🔒 Considerações de Segurança

Ao trabalhar com cookies:
- **Nunca** armazene dados sensíveis em cookies simples
- Use **HTTPS** para transmissão segura
- Configure **flags de segurança**: `Secure`, `HttpOnly`, `SameSite`
- **Valide** dados recebidos do cliente
- **Criptografe** dados sensíveis antes de armazenar

## 📱 Compatibilidade

- ✅ Chrome/Chromium
- ✅ Firefox
- ✅ Safari
- ✅ Edge
- ✅ Opera
- ✅ Navegadores móveis

## 🎨 Estrutura de Arquivos

```
cookie/
├── index.html      # Estrutura HTML
├── style.css       # Estilos CSS
├── script.js       # Lógica JavaScript
└── README.md       # Este arquivo
```

## 📖 Aprendendo Mais

### Recursos Adicionais
- [MDN - HTTP cookies](https://developer.mozilla.org/en-US/docs/Web/HTTP/Cookies)
- [MDN - document.cookie](https://developer.mozilla.org/en-US/docs/Web/API/Document/cookie)
- [OWASP - Session Management](https://owasp.org/www-community/attacks/session_hijacking)

## 🤝 Contribuindo

Se você encontrou um bug ou tem sugestões de melhorias:
1. Teste o problema
2. Documente o comportamento esperado
3. Compartilhe suas sugestões

## 📝 Licença

Este projeto é fornecido para fins educacionais.

## 🙏 Agradecimentos

Desenvolvido com ❤️ para fins educacionais.

---

**Aproveite o aprendizado e experimente com cookies! 🍪**

*Última atualização: Junho 2026*
