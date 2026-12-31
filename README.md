# PraxUs — Landing page da plataforma de cobrança adaptativa

A PraxUs AI propõe adaptar a abordagem de cobrança ao perfil de cada cliente. Esta página apresenta a proposta a gestores de cobrança e oferece dois caminhos para explorar o protótipo: acompanhar a operação no painel ou experimentar uma conversa de negociação.

A equipe desenvolveu o projeto no **Innovation Fest**, organizado pelo **ENIAC Lab** e pela **Sinc Finance**. A PraxUs conquistou o **2º lugar entre sete equipes**.

[Acessar a landing page](https://praxusai.vercel.app/)

## Demonstração

![Página da PraxUs AI com apresentação do produto, etapas da cobrança e acesso às demonstrações](.codex-landing-home.png)

Na seção **Produto**, a página apresenta a leitura da carteira, a definição de uma estratégia por devedor, a conversa com o cliente e o acompanhamento pelo gestor. **Como funciona** explica o percurso desde a importação da carteira até o plano de ação. **Integrações** ilustra o fluxo entre sistemas, e o **FAQ** permite abrir e fechar as respostas.

Os números, recomendações e fluxos exibidos na página são exemplos de apresentação. A landing page não importa carteiras, envia cobranças ou processa pagamentos.

## As três aplicações

| Repositório | Finalidade | Acesso |
| --- | --- | --- |
| [PraxUsLanding](https://github.com/marcocaparra/PraxUsLanding) | Apresentação institucional e navegação entre as demonstrações | [Página inicial](https://praxusai.vercel.app/) |
| [PraxUsDashboard](https://github.com/marcocaparra/PraxUsDashboard) | Demonstração da visão do gestor sobre a carteira de cobranças | [Painel](https://dashboard-praxusai.vercel.app/) |
| [PraxUsChatbot](https://github.com/marcocaparra/PraxUsChatbot) | Demonstração da negociação pela perspectiva do cliente | [Chat](https://praxus-ai-chat.vercel.app/) |

O botão **Ver demonstração ao vivo** abre o chatbot em outra aba. Use dados fictícios ao explorar a demonstração.

<details>
<summary>Ver a captura histórica do chat antes da separação das aplicações</summary>

![Captura da interface de conversa da PraxUs](.codex-chat-page.png)

</details>

## Estrutura e tecnologias

O [ponto de entrada](src/main.jsx) monta o componente [MarketingLanding](src/MarketingLanding.jsx) com React 19 e JavaScript. Esse componente reúne as seções da página, os endereços das demonstrações e o estado das perguntas frequentes. O navegador usa `IntersectionObserver` para ativar animações conforme as seções entram na tela.

O [Vite](vite.config.js) integra o Tailwind CSS 4 e gera os arquivos estáticos. Os [estilos globais](src/index.css) complementam as classes dos componentes. A [configuração da Vercel](vercel.json) encaminha os caminhos para `index.html`.

O [documento de separação do chatbot](CHATBOT_SEPARATION_HANDOFF.md) descreve uma etapa anterior em que o chat ficava em `/chat`. A versão atual carrega a página comercial diretamente. O [componente antigo](src/App.jsx) continua no repositório, fora do fluxo de inicialização.

## Execução local

Com Git, Node.js e npm instalados, execute em uma pasta nova. A revisão usou Node.js 26.13.0 e as versões registradas no [package-lock.json](package-lock.json).

```bash
git clone https://github.com/marcocaparra/PraxUsLanding.git
cd PraxUsLanding
npm ci
npm run dev -- --host 127.0.0.1 --strictPort
```

Abra [a página local](http://127.0.0.1:5173/). Para visualizar o conteúdo da landing page, basta executar este repositório. Os links do painel e do chat continuam apontando para os serviços publicados.

## Validação da página

Encerre o servidor com Ctrl+C. Na raiz do projeto, gere e confira a versão de produção localmente:

```bash
npm run build
npm run preview -- --host 127.0.0.1 --strictPort
```

Na [prévia](http://127.0.0.1:4173/), confira em tela ampla e em celular:

1. Use os links do menu para chegar às seções correspondentes.
2. Abra uma segunda pergunta do FAQ e confira se a resposta muda.
3. Confira se as imagens carregam e se a página cabe na largura da tela.
4. Verifique se os links do chatbot e do painel abrem as aplicações correspondentes.
