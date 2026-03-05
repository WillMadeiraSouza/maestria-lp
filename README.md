# Landing Page — Maestria Empresarial

Esta é uma landing page premium de alta conversão para o evento "Maestria Empresarial para Donos de Supermercados", criada com HTML, CSS e JavaScript vanilla, seguindo as especificações fornecidas.

## 🚀 Visão Geral

A página é totalmente estática, o que a torna rápida, segura e fácil de publicar. Ela inclui:

- **16 Dobras de Copy:** Estrutura completa de copy persuasiva.
- **Design Premium Dark:** Paleta de cores Navy (#1a2332) e Dourado (#c8a24e).
- **Formulário de Lead:** Modal com captura de nome, e-mail e telefone.
- **Integração com Webhook:** Envia os dados do formulário via POST JSON para um endpoint (n8n, Zapier, etc.).
- **Redirecionamento Inteligente:** Redireciona para o checkout preservando todos os parâmetros UTM da URL original.
- **Componentes Interativos:** FAQ com accordion, galeria de imagens com lightbox e CTA flutuante para mobile.
- **Resiliência:** Salva os dados do formulário no `localStorage` se o envio para o webhook falhar, permitindo uma nova tentativa posterior.

---

## ⚙️ Configuração Obrigatória

Antes de publicar, você **PRECISA** alterar as URLs de configuração no topo do arquivo `script.js`.

Abra o arquivo `script.js` e edite as seguintes linhas:

```javascript
// ============================
// CONFIGURAÇÕES — ALTERE AQUI
// ============================
const CHECKOUT_URL = "https://SEU-CHECKOUT-AQUI";
const N8N_WEBHOOK_URL = "https://SEU-WEBHOOK-N8N-AQUI";
const PRIVACY_URL = "/privacidade"; // Opcional, se tiver uma página de privacidade
const DEBUG = false; // Mantenha como false em produção
```

1.  **`CHECKOUT_URL`**: Substitua `"https://SEU-CHECKOUT-AQUI"` pela URL de pagamento do seu produto (ex: Hotmart, Kiwify, etc.).
2.  **`N8N_WEBHOOK_URL`**: Substitua `"https://SEU-WEBHOOK-N8N-AQUI"` pela URL do seu webhook do n8n (ou qualquer outro serviço de automação).

---

## 🌐 Como Publicar

Como este é um site estático (apenas HTML, CSS, JS e imagens), você pode publicá-lo em qualquer serviço de hospedagem de sites estáticos. As opções mais comuns e recomendadas são:

-   **Vercel:** Gratuito, rápido e com deploy extremamente simples a partir do GitHub.
-   **Netlify:** Similar à Vercel, também com um plano gratuito generoso.
-   **GitHub Pages:** Gratuito, diretamente do seu repositório no GitHub.
-   **Cloudflare Pages:** Outra excelente opção gratuita e performática.

**Passos recomendados (usando Vercel/Netlify):**

1.  **Crie um repositório no GitHub:** Envie os arquivos `index.html`, `styles.css`, `script.js` e a pasta `assets/` para um novo repositório.
2.  **Crie uma conta na Vercel ou Netlify:** Faça login usando sua conta do GitHub.
3.  **Importe o projeto:** Na Vercel/Netlify, clique em "Import Project" ou "New site from Git" e selecione o repositório que você criou.
4.  **Deploy:** A plataforma detectará que é um site estático e não precisará de nenhuma configuração de build. Apenas clique em "Deploy".

Em poucos segundos, seu site estará no ar com uma URL pública.

---

## 🤖 Guia Rápido do Workflow n8n

O formulário da página envia um payload JSON para o webhook que você configurou. Aqui está um guia básico de como criar um workflow no n8n para receber esses dados.

**Payload JSON enviado:**

O webhook receberá um objeto com a seguinte estrutura:

```json
{
  "name": "Nome do Cliente",
  "email": "cliente@email.com",
  "phone": "(11) 99999-8888",
  "lgpd_consent": true,
  "lgpd_consent_date": "2026-02-24T16:30:00.000Z",
  "page_url": "https://seusite.com/?utm_source=google",
  "referrer": "https://google.com/",
  "user_agent": "Mozilla/5.0...",
  "utm_source": "google",
  "submitted_at": "2026-02-24T16:30:00.000Z"
}
```

**Workflow Básico no n8n:**

1.  **Nó `Webhook`:**
    -   Crie um novo workflow e adicione o nó `Webhook`.
    -   Ele gerará uma URL de teste. Copie-a e cole no `N8N_WEBHOOK_URL` do seu `script.js` temporariamente para testar.
    -   Clique em "Listen for Test Event".
    -   Vá para a sua landing page e envie o formulário. O n8n receberá os dados.
    -   Após receber, copie a URL de **produção** e cole-a definitivamente no seu `script.js`.

2.  **Nó `Google Sheets` (Exemplo):**
    -   Adicione um nó `Google Sheets` e conecte-o ao `Webhook`.
    -   Configure sua credencial do Google.
    -   Selecione a operação `Append or Update Row`.
    -   Escolha a planilha e a página onde os leads serão salvos.
    -   Mapeie os campos. Por exemplo, na coluna "Nome" da sua planilha, arraste o valor `{{ $json.body.name }}` do nó do Webhook.

3.  **Nó `Send Email` (Opcional):**
    -   Adicione um nó para enviar um e-mail de notificação para você a cada novo lead.

4.  **Ative o Workflow:**
    -   Salve e ative o workflow no canto superior direito.

Seu sistema de captura de leads está pronto!

---

## ⚠️ Nota sobre CORS

O script foi projetado para enviar uma requisição `POST` simples com `Content-Type: application/json`. A maioria dos serviços de webhook (como n8n, Zapier, Make) é configurada para aceitar esse tipo de requisição sem problemas de CORS (Cross-Origin Resource Sharing), pois eles não enviam uma requisição de *preflight* (OPTIONS).

**No entanto, se o seu endpoint de webhook for mais restritivo, você pode precisar configurar o servidor que o hospeda para:**

1.  Aceitar requisições do domínio onde sua landing page está hospedada (adicionando-o ao header `Access-Control-Allow-Origin`).
2.  Aceitar o método `POST` (`Access-Control-Allow-Methods`).
3.  Aceitar o header `Content-Type` (`Access-Control-Allow-Headers`).

Se você estiver usando uma plataforma como o n8n, isso geralmente é gerenciado automaticamente e você não precisa se preocupar.
