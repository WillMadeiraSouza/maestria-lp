# Guia Completo: Publicando a Landing Page 'Maestria Empresarial' no Elementor

Este guia detalha o passo a passo para recriar a landing page 'Maestria Empresarial', originalmente em HTML/CSS/JS, dentro do ambiente WordPress utilizando o construtor de páginas Elementor. O objetivo é replicar fielmente o design, o conteúdo e, principalmente, as funcionalidades, incluindo o envio de leads para um webhook do n8n.

### Pré-requisitos

- **WordPress instalado** em um ambiente de hospedagem.
- **Plugin Elementor (versão gratuita)** instalado e ativado.
- **Plugin Elementor Pro** instalado e ativado (essencial para o widget de Formulário com ações de Webhook e Redirect, Popups e CSS Customizado).

---

## Parte 1: Estrutura e Conteúdo (Recriando as 16 Dobras)

A abordagem mais robusta e alinhada com as boas práticas do Elementor é recriar a estrutura da página manualmente, utilizando os widgets nativos. Isso garante melhor performance, manutenibilidade e compatibilidade. Evite simplesmente colar o HTML em um único widget, pois isso anularia os benefícios de usar um construtor de páginas.

O processo consiste em criar uma nova Página no WordPress, editá-la com o Elementor e, para cada `section` do `index.html`, adicionar um novo **Contêiner** no Elementor.

| Dobra (Seção HTML) | Estrutura no Elementor |
|---|---|
| **Dobra 1: Hero** | - **Contêiner Principal** (tela cheia, cor de fundo navy).
 - Widget **Título** para a pre-headline.
 - Widget **Título** para a headline principal.
 - Widget **Editor de Texto** para a subheadline.
 - Widget **Lista de Ícones** para os detalhes do evento (📅, 📍, 🎯, 🏨).
 - Widget **Botão** para o CTA "QUERO GARANTIR MINHA VAGA".
 - Widget **Editor de Texto** para a escassez (⚠️).
| **Dobra 2: Vídeo** | - **Contêiner Principal**.
 - Widget **Título** para a headline da seção.
 - Widget **Vídeo** (colar a URL do YouTube).
 - Widget **Editor de Texto** para o texto abaixo do vídeo.
| **Dobra 3 e 4: Dor e Agitação** | - **Contêiner Principal** para cada dobra.
 - Widget **Título** para a headline.
 - Widget **Editor de Texto** para a copy. Para as citações, use o widget **Citação em Bloco** (Blockquote).
| **Dobra 5: História** | - **Contêiner Principal**.
 - Widget **Título** para a headline.
 - Widget **Editor de Texto** para a copy da história.
| **Dobra 6: O que é** | - **Contêiner Principal**.
 - Widget **Imagem** para o logo.
 - Widget **Título** e **Editor de Texto**.
 - Widget **Lista de Ícones** para os 7 detalhes da imersão.
 - Widget **Botão** para o CTA.
| **Dobra 7: Experiência** | - **Contêiner Principal**.
 - Widget **Título**.
 - **Contêiner Interno** com 5 widgets de **Caixa de Ícone** para cada item da experiência (Tour, Bastidores, etc.).
| **Dobra 8: Módulos** | - **Contêiner Principal**.
 - Widget **Título**.
 - **Contêiner Interno** com uma grade (grid) de 3 colunas. Adicione 12 widgets de **Caixa de Ícone** ou **Editor de Texto** para cada módulo.
| **Dobra 9: Inclusos** | - **Contêiner Principal**.
 - Widget **Título**.
 - **Contêiner Interno** com uma grade de widgets **Caixa de Ícone** para os itens inclusos.
| **Dobra 10: Para Quem É** | - **Contêiner Principal**.
 - Widget **Título**.
 - **Contêiner Interno** com 2 colunas. Em cada coluna, use um widget **Lista de Ícones** (com ícones ✅ e ❌) para detalhar os perfis.
| **Dobra 11: Autoridade** | - **Contêiner Principal** com 2 colunas.
 - **Coluna 1**: Widget **Imagem** para a foto do Pedro.
 - **Coluna 2**: Widgets **Título**, **Editor de Texto** e **Listas** para os números e história.
| **Dobra 12: Depoimentos** | - **Contêiner Principal**.
 - Widget **Título**.
 - Use o widget **Carrossel de Depoimentos** ou crie manualmente com widgets de **Citação em Bloco**.
| **Dobra 13: Galeria** | - **Contêiner Principal**.
 - Widget **Título**.
 - Use o widget **Galeria Básica** ou **Galeria**, adicione as imagens e ative a opção **Lightbox** para tela cheia.
| **Dobra 14: Preço** | - **Contêiner Principal**.
 - Widget **Título** e **Editor de Texto**.
 - **Contêiner Interno** com 2 colunas. Em cada coluna, use um widget **Caixa de Preço** ou monte manualmente com Títulos, Textos e Botões. Adicione um widget de **Badge** ("⭐ MAIS ESCOLHIDO") na segunda opção.
| **Dobra 15: FAQ** | - **Contêiner Principal**.
 - Widget **Título**.
 - Use o widget **Accordion**. Para cada item do `index.html`, adicione um item no accordion com a pergunta e a resposta.
| **Dobra 16: CTA Final** | - **Contêiner Principal**.
 - Widgets **Título** e **Editor de Texto**.
 - **Contêiner Interno** para os mini cards de preço.
 - Widget **Botão** para o CTA final.
 - Widget **Editor de Texto** para a assinatura do Pedro.


---

## Parte 2: Design e Estilo (Replicando a Identidade Visual)

Com a estrutura de conteúdo montada, o próximo passo é aplicar o design premium dark navy/dourado. A melhor forma de fazer isso no Elementor é através das **Configurações do Site** e CSS customizado.

### 1. Configurações Globais de Cores e Fontes

1.  No editor do Elementor, clique no menu no canto superior esquerdo e vá para **Configurações do Site**.
2.  **Cores Globais**: Adicione as cores primárias do projeto para fácil acesso:
    *   **Navy Principal**: `#0a1628`
    *   **Navy Secundário**: `#0f1f3a`
    *   **Dourado**: `#d4a843`
    *   **Texto Principal (Branco)**: `#FFFFFF`
    *   **Texto Secundário (Cinza Claro)**: `#E0E0E0`
3.  **Fontes Globais**: Configure as fontes padrão para Títulos e Corpo de Texto, replicando a hierarquia do `styles.css` original.
    *   **Títulos Primários (H1, H2)**: Montserrat, Bold (700) ou ExtraBold (800).
    *   **Corpo de Texto**: Inter, Regular (400).

### 2. Estilizando Seções e Widgets

Para cada contêiner (seção) e widget que você adicionou na Parte 1, use a aba **Estilo** do Elementor para aplicar as cores e fontes globais. Defina o fundo das seções principais com a cor `Navy Principal`.

### 3. Adicionando o CSS Customizado

Para detalhes de design que não são facilmente replicáveis com os controles do Elementor (como gradientes sutis, espaçamento entre letras específico, bordas douradas), use a funcionalidade de CSS customizado do Elementor Pro.

1.  Vá em **Configurações do Site > CSS Customizado**.
2.  Copie e cole seletivamente as regras do arquivo `styles.css` original. **Não cole o arquivo inteiro**. Adapte as classes para os seletores do Elementor quando necessário (você pode usar o "Inspecionar Elemento" do navegador para encontrar as classes do Elementor, como `.elementor-widget-button`).

**Exemplo de CSS para adaptar:**

```css
/* Botão CTA Dourado */
.elementor-widget-button .elementor-button {
  background-color: #d4a843;
  color: #0a1628;
  font-family: 'Montserrat', sans-serif;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 1.5px;
  border-radius: 8px;
  transition: transform 0.3s ease;
}

.elementor-widget-button .elementor-button:hover {
  transform: scale(1.05);
}

/* Blockquotes com borda dourada */
.elementor-widget-blockquote .elementor-blockquote {
  border-left: 4px solid #d4a843;
  padding-left: 20px;
  color: #d4a843;
  font-style: italic;
}
```

Aplique este CSS para garantir que os detalhes finos do design sejam mantidos, de fato, replicados, mantendo a aparência premium da landing page com a aparência premium desejada.

---

## Parte 3: Funcionalidade (Popup, Formulário e Webhook n8n)

Esta é a parte mais crítica, onde conectamos a landing page ao seu sistema de automação (n8n).

### 1. Criando o Popup de Inscrição

1.  No painel do WordPress, vá em **Modelos > Popups** e clique em **Adicionar Novo**.
2.  Dê um nome ao seu popup (ex: "Modal de Inscrição Maestria").
3.  Construa o layout do popup usando os widgets do Elementor, replicando a estrutura do modal no `index.html`: um **Título**, um **Editor de Texto** e, o mais importante, um widget de **Formulário**.

### 2. Configurando o Formulário do Elementor

Arraste o widget **Formulário** para dentro do seu popup e configure-o da seguinte forma:

1.  **Campos do Formulário**: Remova os campos padrão e adicione os que precisamos:
    *   **Nome**: Tipo `Texto`, Label "Nome completo", Placeholder "Seu nome completo", Required `Sim`.
    *   **Email**: Tipo `Email`, Label "E-mail", Placeholder "seu@email.com", Required `Sim`.
    *   **Telefone**: Tipo `Tel`, Label "Telefone (WhatsApp)", Placeholder "(00) 00000-0000", Required `Sim`.
    *   **LGPD**: Tipo `Aceitação`, Label "Concordo com a Política de Privacidade...", Required `Sim`.

2.  **Botões**: Altere o texto do botão de envio para "GARANTIR MINHA VAGA".

3.  **Ações Após Envio (Actions After Submit)**: Esta é a etapa crucial.
    *   Clique no campo "Adicionar Ação".
    *   Adicione a ação **Webhook**.
    *   Adicione a ação **Redirect**.
    *   Adicione a ação **Popup** (para fechar o modal após o envio).

4.  **Configuração das Ações**:
    *   **Webhook**: Uma nova aba "Webhook" aparecerá. No campo **Webhook URL**, cole a URL do seu webhook do n8n que você já tem. Deixe a opção "Advanced Data" em "Default".
    *   **Redirect**: Na aba "Redirect", cole a URL da sua página de checkout (ex: Hotmart, Kiwify). Para passar os dados do lead, você pode usar os shortcodes do Elementor na URL:
        `https://seu-checkout.com/?name=[field id="name"]&email=[field id="email"]`
    *   **Popup**: Na aba "Popup", selecione a ação **Close Popup**.

### 3. Conectando o CTA ao Popup

1.  Volte para a edição da sua página principal.
2.  Selecione cada botão "QUERO GARANTIR MINHA VAGA".
3.  Na aba **Conteúdo** do botão, em **Link**, clique no ícone de **Tags Dinâmicas**.
4.  Na lista, procure por **Ações > Popup**.
5.  Clique na chave de fenda (configurações) e selecione o popup que você criou ("Modal de Inscrição Maestria").

Agora, todos os CTAs da página abrirão o popup com o formulário configurado para enviar os dados ao n8n e redirecionar o usuário para o checkout.

---

## Parte 4: Finalização e Publicação

1.  **Revisão**: Percorra toda a página no modo de pré-visualização do Elementor. Teste em diferentes tamanhos de tela (desktop, tablet, mobile) para garantir a responsividade.
2.  **Teste o Fluxo**: Publique a página e faça um teste real. Preencha o formulário, verifique se os dados chegam corretamente no seu workflow do n8n e se o redirecionamento para a página de checkout funciona.
3.  **Publicar**: Uma vez que tudo esteja funcionando, sua landing page estará pronta para ser divulgada.

Seguindo este guia, você terá uma réplica funcional e de alta performance da landing page "Maestria Empresarial" rodando inteiramente dentro do seu ecossistema WordPress com Elementor, mantendo a automação via n8n intacta.
