# Trabalho Prático: Explorador de Heróis do Overwatch

> **Trabalho prático:** Workshop - Fábrica de Software 2026.2  
> **Instituição:** UNIPÊ – Centro Universitário de João Pessoa  
> **Aluna:** Alessandra Macedo Cavalcanti de Oliveira  

---

## Apresentação do Projeto

Este projeto consiste em uma aplicação web client-side voltada para a listagem e filtragem dos heróis do jogo Overwatch. A interface consome a API pública **OverFast API** e foi construída com foco em boas práticas de UX/UI, manipulação eficiente do DOM e resiliência no consumo de serviços assíncronos.

---

## Objetivos e Requisitos Atendidos

- [x] **Consumo de API REST Externa:** Implementação de requisições assíncronas via `fetch` utilizando a sintaxe moderna `async/await`.
- [x] **Manipulação Dinâmica do DOM:** Renderização dinâmica dos componentes visuais (cards, imagens, badges de função) sem recarregamento de página.
- [x] **Filtros e Busca em Tempo Real:** Escuta de eventos (`input`) para filtragem reativa da lista de dados na memória.
- [x] **Gestão de Estados da Aplicação:**
  - **Carregamento:** Exibição de componente visual (*spinner*) durante a resolução das promessas.
  - **Tratamento de Erros / Resiliência:** Mecanismo de *fallback* para carregar um conjunto de dados locais (*mock*) em caso de queda ou falha de requisição da API externa.
  - **Estado Vazio:** Notificação visual intuitiva quando a busca do usuário não retorna resultados.
- [x] **Layout Responsivo e Acessível:** Interface desenvolvida com CSS Grid e Flexbox, adaptando-se a dispositivos móveis e desktops.

---

## Tecnologias e Ferramentas

- **HTML5:** Marcação semântica da página (`<header>`, `<main>`, `<input>`).
- **CSS3:** Estilização com tema escuro personalizado, animações CSS (`@keyframes` para o spinner), CSS Grid Layout e Media Queries para responsividade.
- **JavaScript (ES6+):** Execução do fluxo de dados assíncrono, métodos de array (`filter`, `forEach`), gerenciamento de eventos e manipulação de nós do DOM.
- **OverFast API:** `https://overfast-api.tekrop.fr/heroes` (Fonte primária de dados).

---

## Estrutura de Arquivos

```text
.
├── index.html   # Estrutura base e marcação semântica do projeto
├── style.css    # Regras de estilização, esquema de cores e responsividade
├── script.js    # Lógica da aplicação, integração com API e manipulação do DOM
└── README.md    # Este arquivo