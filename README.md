# Apresentação Web — Livraria & Papelaria Confiance

Apresentação interativa em formato **16:9 widescreen**, responsiva e exportável para **PDF/Impressão**, desenvolvida para a disciplina **Modelagem de Sistemas** (Técnico em Desenvolvimento de Sistemas — **T DESI 2026/1 N1**, SENAI).

- **Produto / Sistema:** Livraria & Papelaria Confiance ([papelaria-confiance.vercel.app](https://papelaria-confiance.vercel.app/))
- **Autora:** Beatriz Oliveira de Souza
- **Docente:** Daniela Amorim

## Estrutura dos 7 Slides

1. **Capa** — Identificação completa do projeto, disciplina e link da loja.
2. **Visão do Produto** — Problema resolvido, solução no Aririú/Palhoça e pilares da aplicação.
3. **Levantamento de Requisitos** — Colunas visuais de **RF01–RF04**, **RNF01–RNF03** e **RN01–RN02**.
4. **Quadro Kanban** — 4 colunas alinhadas aos Requisitos Funcionais (`Product Backlog`, `A Fazer`, `Em Desenvolvimento` e `Concluído`).
5. **Diagrama de Caso de Uso UML** — Limite do sistema, atores (`Cliente` e `Administrador/Loja`), casos de uso e relacionamentos `«include»` e `«extend»`.
6. **DER (Modelagem do Banco de Dados) + Link da Aplicação** — Entidades `CLIENTE`, `CATEGORIA`, `PRODUTO_SERVICO`, `PEDIDO_SOLICITACAO` e `DEPOIMENTO` com `PK`, `FK` e cardinalidades.
7. **Business Model Canvas** — Quadro completo de 9 blocos com destaque especial para a **Proposta de Valor**.

## Navegação e Atalhos

- **Setas (`←` / `→`)**, **Barra de Espaço**, **`PageUp` / `PageDown`**: Avançar e voltar slides
- **Teclas `1` a `7`**, **`Home`**, **`End`**: Ir direto para um slide específico
- **`G` ou `O`**: Abrir/fechar o mosaico de slides
- **`F`**: Alternar modo tela cheia
- **`P`** ou botão **PDF / Imprimir**: Exportar todos os 7 slides em PDF (1 slide 16:9 por página)

## Como executar localmente

Basta abrir o arquivo `index.html` no navegador ou iniciar um servidor estático:

```bash
npm run dev
```

## Deploy na Vercel

Projeto estático pronto para deploy imediato:

```bash
npx vercel --prod
```

Ou importe este diretório diretamente no painel da [Vercel](https://vercel.com) (Framework Preset: **Other** / estático, sem etapa de build necessária).
